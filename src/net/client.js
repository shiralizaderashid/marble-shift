import { step, DT } from '../sim/race.js';
import { circuits, activeCircuit } from '../sim/course.js';
import { RADIUS, LENGTH, height, sector, worldAt } from '../sim/track.js';
import {
  getActiveFirebaseConfig,
  saveFirebaseConfig,
  clearFirebaseConfig,
  parseFirebaseInput
} from './firebase-config.js';
import { FirebaseTransport, LocalTransport } from './transport.js';

const NAME_STORAGE_KEY = 'ms_player_name_v1';
const UID_STORAGE_KEY = 'ms_player_uid_v1';

const ROOM_SIZES = [2, 3, 4, 5, 6, 8, 10, 12];

const GRID = [
  [0, 0],
  [-2.25, 1.62],
  [2.18, 1.81],
  [-4.52, 2.78],
  [4.4, 3.06],
  [0.05, 4.3],
  [-3.24, 5.68],
  [3.35, 5.93],
  [-1.34, 6.86],
  [1.55, 7.34],
  [-4.39, 8.12],
  [4.43, 8.38]
];

const DIFF_LABELS = ['Easy', 'Normal', 'Hard'];

function getOrCreateUid() {
  try {
    // Use sessionStorage so two tabs on the same PC get distinct player IDs automatically
    let id = sessionStorage.getItem(UID_STORAGE_KEY);
    if (!id) {
      id = 'p_' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
      sessionStorage.setItem(UID_STORAGE_KEY, id);
    }
    return id;
  } catch {
    return 'p_' + Math.random().toString(36).slice(2, 10);
  }
}

function loadSavedName() {
  try {
    const n = localStorage.getItem(NAME_STORAGE_KEY);
    if (n && n.trim()) return n.trim().slice(0, 16);
  } catch {}
  return 'Player ' + (10 + Math.floor(Math.random() * 89));
}

function savePlayerName(name) {
  const clean = String(name || '').trim().slice(0, 16);
  if (clean) {
    try {
      localStorage.setItem(NAME_STORAGE_KEY, clean);
    } catch {}
  }
  return clean;
}

function randomRoomCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let out = '';
  for (let i = 0; i < 4; i++) {
    out += chars[Math.floor(Math.random() * chars.length)];
  }
  return out;
}

function escapeHtml(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

function aheadBall(a, b) {
  if (a.finish !== b.finish) {
    return b.finish === null || (a.finish !== null && a.finish < b.finish);
  }
  if (a.finish === null && a.s !== b.s) return a.s > b.s;
  return a.id < b.id;
}

export function network(settings, callbacks) {
  const myUid = getOrCreateUid();
  let playerName = loadSavedName();
  let selectedMaxPlayers = 2; // Default 2-player room when creating

  let transport = null;
  let fbConfig = getActiveFirebaseConfig();
  let showFbSetup = false;

  let roomCode = null;
  let roomData = null;
  let unsubRoom = null;

  let inRoom = false;
  let playing = false;
  let warm = false;
  let paused = false;
  let autoStartTimer = null;
  let autoStartPending = false;
  let startingLock = false;

  // Race runtime state
  let activeRaceId = null;
  let activeRaceInfo = null;
  let raceInitialized = false;
  let lastFrameMs = 0;
  let acc = 0;
  let lastPublishMs = 0;
  let localFinishedSent = false;
  let ballMap = [];

  let errorMsg = '';
  let infoMsg = '';
  let pendingRoomCode = '';

  // Check URL invite params (?room=XXXX)
  try {
    const params = new URLSearchParams(location.search);
    const r = params.get('room');
    if (r) pendingRoomCode = r.trim().toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8);
  } catch {}

  function initTransport() {
    if (transport) {
      transport.dispose?.();
      transport = null;
    }
    fbConfig = getActiveFirebaseConfig();
    if (fbConfig) {
      try {
        transport = new FirebaseTransport(fbConfig);
      } catch (err) {
        console.warn('[MP] Failed to init Firebase, falling back to LocalTransport:', err);
        errorMsg = 'Firebase connection failed: ' + (err?.message || err);
        transport = new LocalTransport();
      }
    } else {
      transport = new LocalTransport();
    }
  }

  initTransport();

  function cancelAutoStart() {
    if (autoStartTimer) {
      clearTimeout(autoStartTimer);
      autoStartTimer = null;
    }
    autoStartPending = false;
  }

  // Persistent DOM dialog & warm-up pill
  const dialog = document.createElement('dialog');
  dialog.className = 'ms-mp-dialog';
  dialog.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      closeDialog();
    } else {
      e.stopPropagation();
    }
  });
  document.body.appendChild(dialog);

  const warmPill = document.createElement('div');
  warmPill.className = 'mp-warm-pill';
  warmPill.hidden = true;
  document.body.appendChild(warmPill);

  function getRoomMaxPlayers() {
    return clamp(Number(roomData?.meta?.maxPlayers) || selectedMaxPlayers || 2, 2, 12);
  }

  function updateWarmPill() {
    if (inRoom && warm && !playing && !dialog.open) {
      const playersCount = Object.keys(roomData?.players || {}).length;
      const maxP = getRoomMaxPlayers();
      warmPill.innerHTML = `<span>Room <b>${escapeHtml(roomCode)}</b> · ${playersCount}/${maxP}</span><button type="button" data-mp="open-lobby">Lobby</button>`;
      warmPill.hidden = false;
    } else {
      warmPill.hidden = true;
    }
  }

  warmPill.addEventListener('click', (e) => {
    if (e.target.closest('[data-mp="open-lobby"]')) {
      open();
    }
  });

  function isHost() {
    return Boolean(inRoom && roomData?.meta?.hostId === myUid);
  }

  function sortedPlayers() {
    const map = roomData?.players || {};
    return Object.values(map).sort((a, b) => (a.joinedAt || 0) - (b.joinedAt || 0));
  }

  function buildInviteLink() {
    const u = new URL(location.href);
    u.searchParams.set('room', roomCode);
    if (fbConfig?.databaseURL) {
      u.searchParams.set('fb', fbConfig.databaseURL);
    }
    return u.toString();
  }

  function clearInviteParam() {
    try {
      const u = new URL(location.href);
      if (u.searchParams.has('room')) {
        u.searchParams.delete('room');
        history.replaceState(null, '', u);
      }
    } catch {}
  }

  function closeDialog() {
    if (dialog.open) dialog.close();
    updateWarmPill();
  }

  function renderDialog() {
    const modeKind = transport?.kind === 'firebase' ? 'firebase' : 'local';
    const modeLabel = modeKind === 'firebase' ? 'Firebase Online' : 'Local Multi-Tab';

    let bodyHtml = '';

    if (errorMsg) {
      bodyHtml += `<div class="mp-error">${escapeHtml(errorMsg)}</div>`;
    }
    if (infoMsg) {
      bodyHtml += `<div class="mp-notice">${escapeHtml(infoMsg)}</div>`;
    }

    if (showFbSetup) {
      bodyHtml += `
        <div class="mp-fb-panel">
          <div class="mp-label">Firebase Realtime Database Setup</div>
          <p class="mp-fb-help">
            1. Open Firebase Console &rarr; <b>Build &rarr; Realtime Database</b> &rarr; Create Database.<br/>
            2. Paste your Database URL (e.g. <code>https://your-app-default-rtdb.firebaseio.com</code>) or full <code>firebaseConfig</code> object below.<br/>
            3. Invite links automatically share your Firebase URL with friends!
          </p>
          <textarea class="mp-textarea" id="mp-fb-input" placeholder="https://your-project-default-rtdb.firebaseio.com&#10;or paste const firebaseConfig = { ... }">${escapeHtml(
            fbConfig ? (fbConfig.apiKey ? JSON.stringify(fbConfig, null, 2) : fbConfig.databaseURL) : ''
          )}</textarea>
          <div class="mp-row">
            <button type="button" class="mp-btn mp-btn-cyan mp-btn-sm" data-mp="save-fb">Connect Firebase</button>
            <button type="button" class="mp-btn mp-btn-sm" data-mp="clear-fb">Local Mode</button>
            <button type="button" class="mp-btn mp-btn-sm" data-mp="toggle-fb">Done</button>
          </div>
        </div>
      `;
    }

    if (!inRoom) {
      // Entry screen: Name + Room Player Count + Create / Join Room
      const sizeButtons = ROOM_SIZES.map(
        (n) =>
          `<button type="button" class="mp-size-btn" data-mp="pick-size" data-size="${n}" aria-pressed="${
            selectedMaxPlayers === n
          }">${n} Players</button>`
      ).join('');

      bodyHtml += `
        <div class="mp-field">
          <label class="mp-label" for="mp-name-input">Your Name (shown above marble)</label>
          <input id="mp-name-input" class="mp-input" type="text" maxlength="16" value="${escapeHtml(
            playerName
          )}" placeholder="Enter your name" />
        </div>

        <div class="mp-field">
          <div class="mp-label">Room Size (Race starts when all join)</div>
          <div class="mp-size-grid">${sizeButtons}</div>
        </div>

        <button type="button" class="mp-btn mp-btn-gold" data-mp="create">
          + Create ${selectedMaxPlayers}-Player Room
        </button>

        <div class="mp-divider">Or Join Friend's Room</div>

        <div class="mp-row">
          <input id="mp-code-input" class="mp-input mp-code-input" type="text" maxlength="8" value="${escapeHtml(
            pendingRoomCode
          )}" placeholder="CODE" />
          <button type="button" class="mp-btn mp-btn-cyan" data-mp="join">Join Room</button>
        </div>

        ${
          modeKind === 'local' && !showFbSetup
            ? `<div class="mp-notice">
                 Running in <b>Local Multi-Tab Mode</b> (open two browser tabs to test immediately).
                 Click <b>Firebase</b> above to connect your Firebase Realtime Database and race friends online across devices!
               </div>`
            : ''
        }
      `;
    } else {
      // Inside Room Lobby
      const meta = roomData?.meta || {};
      const players = sortedPlayers();
      const host = isHost();
      const maxP = getRoomMaxPlayers();
      const remaining = Math.max(0, maxP - players.length);
      const isFull = players.length >= maxP;
      const round = Number(meta.round) || 0;
      const currentTrackKey = meta.track || activeCircuit();
      const diffIdx = meta.difficulty ?? settings.difficulty ?? 1;
      const fillBots = meta.fillBots !== false;

      const trackOptions = Object.entries(circuits)
        .map(
          ([key, c]) =>
            `<option value="${key}" ${key === currentTrackKey ? 'selected' : ''}>${escapeHtml(
              c.name
            )} (${c.length} m)</option>`
        )
        .join('');

      const diffOptions = DIFF_LABELS.map(
        (lbl, idx) => `<option value="${idx}" ${idx === diffIdx ? 'selected' : ''}>${lbl}</option>`
      ).join('');

      const sizeOptions = ROOM_SIZES.filter((n) => n >= Math.max(2, players.length))
        .map(
          (n) => `<option value="${n}" ${n === maxP ? 'selected' : ''}>${n} Players</option>`
        )
        .join('');

      const filledSlotsHtml = players
        .map((p) => {
          const isMe = p.uid === myUid;
          const pHost = p.uid === meta.hostId;
          const skinIdx = Number.isInteger(p.skin) ? p.skin : 0;
          return `
            <div class="mp-player" data-self="${isMe}">
              <img src="./assets/skins/${skinIdx}.webp" alt="" draggable="false" />
              <span class="mp-player-name">${escapeHtml(p.name || 'Player')}</span>
              ${pHost ? '<span class="mp-player-tag host">HOST</span>' : ''}
              ${isMe ? '<span class="mp-player-tag">YOU</span>' : ''}
            </div>
          `;
        })
        .join('');

      const emptySlotsHtml = Array.from({ length: remaining }, (_, idx) => {
        const slotNum = players.length + idx + 1;
        return `
          <div class="mp-player mp-player-empty">
            <span class="mp-slot-circle">${slotNum}</span>
            <span class="mp-player-name">Waiting for player…</span>
          </div>
        `;
      }).join('');

      const waitBannerText = isFull
        ? round === 0 || autoStartPending
          ? 'All players joined! Starting race…'
          : 'All players ready! Host can start next race.'
        : `Waiting for ${remaining} more ${remaining === 1 ? 'player' : 'players'} to join…`;

      bodyHtml += `
        <div class="mp-code-card">
          <div>
            <div class="mp-label">Room Code</div>
            <div class="mp-code-big">${escapeHtml(roomCode)}</div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end">
            <button type="button" class="mp-btn mp-btn-cyan mp-btn-sm" data-mp="copy-link">Copy Invite</button>
          </div>
        </div>

        <div class="mp-wait-banner" data-ready="${isFull}">
          <span>${isFull ? '✓' : '⏳'} ${escapeHtml(waitBannerText)}</span>
          <span class="mp-wait-count">${players.length} / ${maxP}</span>
        </div>

        <div class="mp-field">
          <div class="mp-label">Players (${players.length} / ${maxP})</div>
          <div class="mp-players">${filledSlotsHtml}${emptySlotsHtml}</div>
        </div>

        <div class="mp-config-box">
          <div class="mp-row">
            <div class="mp-field">
              <label class="mp-label" for="mp-track">Track</label>
              <select id="mp-track" class="mp-select" ${host ? '' : 'disabled'}>${trackOptions}</select>
            </div>
            <div class="mp-field">
              <label class="mp-label" for="mp-room-size">Room Size</label>
              <select id="mp-room-size" class="mp-select" ${host ? '' : 'disabled'}>${sizeOptions}</select>
            </div>
          </div>
          <div class="mp-row">
            <div class="mp-field">
              <label class="mp-label" for="mp-diff">Bot Skill</label>
              <select id="mp-diff" class="mp-select" ${host ? '' : 'disabled'}>${diffOptions}</select>
            </div>
            <label class="mp-toggle-row" style="align-self:end;padding-bottom:10px">
              <span>AI bots</span>
              <input id="mp-bots" type="checkbox" ${fillBots ? 'checked' : ''} ${host ? '' : 'disabled'} />
            </label>
          </div>
        </div>

        <div class="mp-row">
          ${
            host
              ? `<button type="button" class="mp-btn mp-btn-gold" data-mp="start-race" ${
                  isFull && !autoStartPending ? '' : 'disabled'
                }>${
                  autoStartPending
                    ? 'Starting…'
                    : isFull
                    ? '🏁 Start Race'
                    : `Waiting (${players.length}/${maxP})`
                }</button>`
              : `<button type="button" class="mp-btn mp-btn-cyan" data-mp="warmup" ${
                  isFull ? 'disabled' : ''
                }>Warm Up</button>`
          }
          <button type="button" class="mp-btn mp-btn-danger" data-mp="leave">Leave</button>
        </div>
      `;
    }

    dialog.innerHTML = `
      <div class="mp-head">
        <div class="mp-title-wrap">
          <h2 class="mp-title">Online Room</h2>
          <span class="mp-badge" data-mode="${modeKind}"><i class="mp-dot"></i>${modeLabel}</span>
        </div>
        <div style="display:flex;gap:8px;align-items:center">
          ${
            !inRoom
              ? `<button type="button" class="mp-btn mp-btn-sm" data-mp="toggle-fb">Firebase</button>`
              : ''
          }
          <button type="button" class="mp-icon-btn" data-mp="close" aria-label="Close">×</button>
        </div>
      </div>
      <div class="mp-body">${bodyHtml}</div>
    `;
  }

  function maybeAutoStartWhenFull(data) {
    if (!inRoom || !isHost() || playing || startingLock) {
      cancelAutoStart();
      return;
    }
    const meta = data?.meta;
    if (!meta || meta.status !== 'lobby') {
      cancelAutoStart();
      return;
    }
    const maxP = clamp(Number(meta.maxPlayers) || 2, 2, 12);
    const count = Object.keys(data.players || {}).length;
    const round = Number(meta.round) || 0;

    // Auto-start once the chosen number of players have joined (round 0),
    // and never start if fewer than maxP players are in the room!
    if (count >= maxP && round === 0) {
      if (!autoStartTimer) {
        autoStartPending = true;
        autoStartTimer = setTimeout(() => {
          autoStartTimer = null;
          // Re-verify still full and in lobby before firing race start
          const curCount = Object.keys(roomData?.players || {}).length;
          const curMax = getRoomMaxPlayers();
          if (inRoom && isHost() && !playing && roomData?.meta?.status === 'lobby' && curCount >= curMax) {
            doStartRace();
          } else {
            autoStartPending = false;
            if (dialog.open) renderDialog();
          }
        }, 1100);
      }
    } else {
      cancelAutoStart();
    }
  }

  function handleRoomUpdate(data) {
    roomData = data;
    if (!inRoom) return;

    if (!data || !data.meta) {
      cancelAutoStart();
      cleanupRoomLocal();
      errorMsg = 'Room was closed.';
      renderDialog();
      return;
    }

    // Sync track selection from host
    const desiredTrack = data.meta.track;
    if (desiredTrack && circuits[desiredTrack] && desiredTrack !== activeCircuit() && !playing) {
      Promise.resolve(callbacks.track?.(desiredTrack)).catch(() => {});
    }

    // Detect synchronized race start!
    const race = data.race;
    if (
      data.meta.status === 'racing' &&
      race &&
      race.id &&
      race.id !== activeRaceId &&
      race.slots &&
      race.slots[myUid]
    ) {
      cancelAutoStart();
      beginOnlineRace(race);
      return;
    }

    maybeAutoStartWhenFull(data);

    if (dialog.open) {
      renderDialog();
    }
    updateWarmPill();
  }

  async function beginOnlineRace(raceInfo) {
    activeRaceId = raceInfo.id;
    activeRaceInfo = raceInfo;
    raceInitialized = false;
    playing = true;
    warm = false;
    startingLock = false;
    lastFrameMs = performance.now();
    acc = 0;
    lastPublishMs = 0;
    localFinishedSent = false;

    if (dialog.open) dialog.close();
    updateWarmPill();

    // Ensure correct track is loaded BEFORE starting race
    if (raceInfo.track && circuits[raceInfo.track] && raceInfo.track !== activeCircuit()) {
      await Promise.resolve(callbacks.track?.(raceInfo.track));
    }

    const mySlotInfo = raceInfo.slots[myUid];
    const mySlot = mySlotInfo ? mySlotInfo.slot : 0;

    // Build deterministic mapping from race.balls index -> player/bot metadata
    const allHumans = Object.entries(raceInfo.slots)
      .map(([uid, s]) => ({ uid, ...s }))
      .sort((a, b) => a.slot - b.slot);

    const others = allHumans.filter((h) => h.uid !== myUid);
    const usedSlots = new Set(allHumans.map((h) => h.slot));
    const freeSlots = [];
    for (let i = 0; i < 12; i++) {
      if (!usedSlots.has(i)) freeSlots.push(i);
    }

    const usedSkins = new Set(allHumans.map((h) => h.skin));
    const freeSkins = [];
    for (let s = 0; s < 14; s++) {
      if (!usedSkins.has(s)) freeSkins.push(s);
    }

    ballMap = [];
    // ball 0 is ALWAYS local player
    ballMap.push({
      uid: myUid,
      slot: mySlot,
      name: mySlotInfo?.name || playerName,
      skin: mySlotInfo?.skin ?? (settings.skin || 0),
      isHuman: true,
      isLocal: true
    });
    // balls 1..others.length are remote human friends
    for (const r of others) {
      ballMap.push({
        uid: r.uid,
        slot: r.slot,
        name: r.name || 'Friend',
        skin: r.skin ?? 1,
        isHuman: true,
        isLocal: false
      });
    }
    // Remaining balls are AI bots (or out if fillBots === false)
    let botIdx = 0;
    while (ballMap.length < 12) {
      const slot = freeSlots[botIdx] ?? ballMap.length;
      const skin = freeSkins[botIdx] ?? (ballMap.length % 12);
      ballMap.push({
        uid: null,
        slot,
        name: null,
        skin,
        isHuman: false,
        isLocal: false
      });
      botIdx++;
    }

    callbacks.start?.({
      id: mySlot,
      seed: raceInfo.seed,
      difficulty: raceInfo.difficulty ?? 1
    });
  }

  function applyInitialGrid(race) {
    const fillBots = activeRaceInfo?.fillBots !== false;
    for (let i = 0; i < race.balls.length; i++) {
      const b = race.balls[i];
      const info = ballMap[i];
      if (!info) continue;

      const [gx, gs] = GRID[info.slot] || GRID[i] || [0, 0];
      b.x = gx;
      b.s = gs;
      b.prevS = gs;
      b.y = height(gs, gx) + RADIUS;
      b.vx = 0;
      b.vs = 0;
      b.vy = 0;
      b.world = worldAt(gs);
      b.sector = sector(gs);
      b.paintId = info.skin;
      b.playerName = info.isHuman ? info.name : null;
      b.isHuman = info.isHuman;
      b.isLocal = info.isLocal;
      b.out = !info.isHuman && !fillBots;
    }
    recomputeStandings(race);
    raceInitialized = true;
  }

  function recomputeStandings(race) {
    race.active = 0;
    race.finished = 0;
    for (const b of race.balls) {
      if (b.out) continue;
      race.active++;
      if (b.finish !== null) race.finished++;
    }
    for (const b of race.balls) {
      if (b.out) continue;
      let rank = 1;
      for (const other of race.balls) {
        if (!other.out && aheadBall(other, b)) rank++;
      }
      b.rank = rank;
    }
  }

  function syncRemoteHumans(race, subDt, nowMs) {
    const states = roomData?.states || {};
    const alphaPos = 1 - Math.exp(-subDt * 18);
    const alphaVel = 1 - Math.exp(-subDt * 14);

    for (let i = 1; i < race.balls.length; i++) {
      const info = ballMap[i];
      if (!info || !info.isHuman) continue;
      const b = race.balls[i];
      b.paintId = info.skin;
      b.playerName = info.name;
      b.isHuman = true;
      b.isLocal = false;

      const st = states[info.uid];
      if (!st) continue;

      const age = clamp((nowMs - (st.t || nowMs)) / 1000, 0, 0.22);
      const targetS = (st.s ?? b.s) + (st.vs ?? 0) * age * (st.finish == null ? 1 : 0);
      const targetX = clamp((st.x ?? b.x) + (st.vx ?? 0) * age * 0.5, -5.5, 5.5);
      const targetY = st.y ?? b.y;

      b.prevS = b.s;
      if (Math.abs(targetS - b.s) > 16) {
        b.s = targetS;
        b.x = targetX;
        b.y = targetY;
      } else {
        b.s += (targetS - b.s) * alphaPos;
        b.x += (targetX - b.x) * alphaPos;
        b.y += (targetY - b.y) * alphaPos;
      }

      b.vs += ((st.vs ?? 0) - b.vs) * alphaVel;
      b.vx += ((st.vx ?? 0) - b.vx) * alphaVel;
      b.vy += ((st.vy ?? 0) - b.vy) * alphaVel;
      b.spin = st.spin ?? 0;
      b.roll = st.roll ?? 0;
      b.rollS = st.rollS ?? b.vs;
      b.rollX = st.rollX ?? b.vx;
      b.boost = st.boost ?? 0;
      b.grounded = st.grounded ?? true;
      b.world = st.world ?? worldAt(b.s);
      b.sector = st.sector ?? sector(b.s);
      if (st.finish !== undefined && st.finish !== null) {
        b.finish = st.finish;
        b.s = Math.max(b.s, LENGTH);
      }
    }
  }

  function publishLocalState(race, nowMs, force = false) {
    if (!inRoom || !roomCode || !transport) return;
    if (!force && nowMs - lastPublishMs < 50) return;
    lastPublishMs = nowMs;

    const b = race.balls[0];
    if (!b) return;
    transport.publishState(roomCode, myUid, {
      s: Math.round(b.s * 1000) / 1000,
      x: Math.round(b.x * 1000) / 1000,
      y: Math.round(b.y * 1000) / 1000,
      vx: Math.round(b.vx * 100) / 100,
      vs: Math.round(b.vs * 100) / 100,
      vy: Math.round(b.vy * 100) / 100,
      spin: Math.round((b.spin || 0) * 100) / 100,
      roll: Math.round((b.roll || 0) * 100) / 100,
      rollS: Math.round((b.rollS || 0) * 100) / 100,
      rollX: Math.round((b.rollX || 0) * 100) / 100,
      boost: Math.round((b.boost || 0) * 100) / 100,
      grounded: Boolean(b.grounded),
      world: b.world ?? 0,
      sector: b.sector ?? 0,
      finish: b.finish !== null ? Math.round(b.finish * 1000) / 1000 : null,
      t: nowMs
    });
  }

  function update(race, localInput) {
    if (!playing || !activeRaceInfo || !race) return null;

    if (!raceInitialized) {
      applyInitialGrid(race);
    }

    const nowMs = transport.now();
    const countdown = Math.max(0, (activeRaceInfo.startAt - nowMs) / 1000);

    if (countdown > 0) {
      lastFrameMs = performance.now();
      acc = 0;
      return { countdown, delivered: false };
    }

    const perfNow = performance.now();
    const dt = clamp((perfNow - lastFrameMs) / 1000, 0, 0.1);
    lastFrameMs = perfNow;
    acc += dt;

    const frameEvents = [];
    let stepped = false;
    const fillBots = activeRaceInfo.fillBots !== false;

    let steps = 0;
    while (acc + 1e-9 >= DT && steps < 12) {
      acc -= DT;
      steps++;
      stepped = true;

      const inputs = [];
      inputs[0] = localInput || {};
      for (let i = 1; i < ballMap.length; i++) {
        if (ballMap[i]?.isHuman) {
          inputs[i] = { steer: 0, jump: false, held: false, brake: false, launch: false };
        }
      }

      step(race, inputs);

      const me = race.balls[0];
      if (me && ballMap[0]) {
        me.paintId = ballMap[0].skin;
        me.playerName = ballMap[0].name;
        me.isHuman = true;
        me.isLocal = true;
      }

      syncRemoteHumans(race, DT, nowMs);

      if (!fillBots) {
        for (let i = 1; i < race.balls.length; i++) {
          if (!ballMap[i]?.isHuman) race.balls[i].out = true;
        }
      }

      if (race.events.length) {
        for (const ev of race.events) frameEvents.push(ev);
      }
    }

    if (stepped) {
      recomputeStandings(race);
      race.events = frameEvents;

      const me = race.balls[0];
      const justFinished = Boolean(me && me.finish !== null && !localFinishedSent);
      if (justFinished) localFinishedSent = true;
      publishLocalState(race, nowMs, justFinished);
    }

    return { countdown: 0, delivered: stepped };
  }

  function cleanupRoomLocal() {
    cancelAutoStart();
    if (unsubRoom) {
      unsubRoom();
      unsubRoom = null;
    }
    inRoom = false;
    playing = false;
    warm = false;
    startingLock = false;
    roomCode = null;
    roomData = null;
    activeRaceId = null;
    activeRaceInfo = null;
    raceInitialized = false;
    clearInviteParam();
    updateWarmPill();
  }

  async function doCreateRoom() {
    errorMsg = '';
    infoMsg = '';
    cancelAutoStart();
    const nameInput = dialog.querySelector('#mp-name-input');
    const cleanName = savePlayerName(nameInput ? nameInput.value : playerName);
    if (!cleanName) {
      errorMsg = 'Please enter your player name first.';
      renderDialog();
      return;
    }
    playerName = cleanName;
    const maxP = clamp(selectedMaxPlayers, 2, 12);

    try {
      let code = randomRoomCode();
      for (let tries = 0; tries < 5; tries++) {
        if (!(await transport.roomExists(code))) break;
        code = randomRoomCode();
      }
      roomCode = code;
      await transport.createRoom(
        roomCode,
        {
          hostId: myUid,
          track: activeCircuit(),
          difficulty: settings.difficulty ?? 1,
          fillBots: true,
          maxPlayers: maxP,
          round: 0,
          status: 'lobby'
        },
        {
          uid: myUid,
          name: playerName,
          skin: settings.skin || 0,
          ready: true
        }
      );
      inRoom = true;
      playing = false;
      warm = false;
      activeRaceId = null;
      activeRaceInfo = null;
      unsubRoom = transport.subscribeRoom(roomCode, handleRoomUpdate);
      renderDialog();
    } catch (err) {
      roomCode = null;
      errorMsg = 'Could not create room: ' + (err?.message || err);
      renderDialog();
    }
  }

  async function doJoinRoom(rawCode) {
    errorMsg = '';
    infoMsg = '';
    cancelAutoStart();
    const nameInput = dialog.querySelector('#mp-name-input');
    const codeInput = dialog.querySelector('#mp-code-input');
    const cleanName = savePlayerName(nameInput ? nameInput.value : playerName);
    if (!cleanName) {
      errorMsg = 'Please enter your player name first.';
      renderDialog();
      return;
    }
    playerName = cleanName;

    const code = String(rawCode ?? (codeInput ? codeInput.value : ''))
      .trim()
      .toUpperCase()
      .replace(/[^A-Z0-9]/g, '');
    if (!code || code.length < 3) {
      errorMsg = 'Enter a valid room code.';
      renderDialog();
      return;
    }

    try {
      await transport.joinRoom(code, {
        uid: myUid,
        name: playerName,
        skin: settings.skin || 0,
        ready: true
      });
      roomCode = code;
      inRoom = true;
      playing = false;
      warm = false;
      pendingRoomCode = '';
      unsubRoom = transport.subscribeRoom(roomCode, handleRoomUpdate);
      renderDialog();
    } catch (err) {
      if (err?.message === 'ROOM_NOT_FOUND') {
        errorMsg = `Room "${code}" not found. Check the code or Firebase connection.`;
      } else if (err?.message === 'ROOM_FULL') {
        errorMsg = `Room "${code}" is already full.`;
      } else if (err?.message === 'RACE_IN_PROGRESS') {
        errorMsg = `Room "${code}" already started racing. Wait for the next round.`;
      } else {
        errorMsg = 'Could not join room: ' + (err?.message || err);
      }
      renderDialog();
    }
  }

  async function doLeaveRoom() {
    const code = roomCode;
    const hostFlag = isHost();
    const others = sortedPlayers()
      .map((p) => p.uid)
      .filter((id) => id !== myUid);

    cleanupRoomLocal();
    if (code) {
      await transport.leaveRoom(code, myUid, hostFlag, others);
    }
    callbacks.home?.();
    renderDialog();
  }

  async function doStartRace() {
    if (!isHost() || !inRoom || !roomCode || startingLock || playing) return;
    const players = sortedPlayers();
    const maxP = getRoomMaxPlayers();
    if (players.length < maxP) {
      errorMsg = `Waiting for players (${players.length}/${maxP}).`;
      renderDialog();
      return;
    }

    startingLock = true;
    cancelAutoStart();
    errorMsg = '';
    infoMsg = '';

    const slots = {};
    players.forEach((p, idx) => {
      slots[p.uid] = {
        slot: idx,
        name: p.name || `Player ${idx + 1}`,
        skin: Number.isInteger(p.skin) ? p.skin : idx % 14
      };
    });

    const meta = roomData?.meta || {};
    const nextRound = (Number(meta.round) || 0) + 1;
    const raceInfo = {
      id: 'r_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 6),
      seed: (Math.random() * 0x7fffffff) | 0 || 1337,
      track: meta.track || activeCircuit(),
      difficulty: meta.difficulty ?? settings.difficulty ?? 1,
      fillBots: meta.fillBots !== false,
      startAt: transport.now() + 3400,
      slots
    };

    try {
      await transport.updateMeta(roomCode, { round: nextRound });
      await transport.startRace(roomCode, raceInfo);
    } catch (err) {
      startingLock = false;
      errorMsg = 'Failed to start race: ' + (err?.message || err);
      renderDialog();
    }
  }

  // Event delegation inside Lobby Dialog
  dialog.addEventListener('click', async (e) => {
    const btn = e.target.closest('[data-mp]');
    if (!btn) return;
    const act = btn.dataset.mp;

    if (act === 'close') {
      closeDialog();
      return;
    }
    if (act === 'pick-size') {
      const n = Number(btn.dataset.size);
      if (ROOM_SIZES.includes(n)) {
        selectedMaxPlayers = n;
        renderDialog();
      }
      return;
    }
    if (act === 'toggle-fb') {
      showFbSetup = !showFbSetup;
      errorMsg = '';
      infoMsg = '';
      renderDialog();
      return;
    }
    if (act === 'save-fb') {
      const ta = dialog.querySelector('#mp-fb-input');
      const parsed = parseFirebaseInput(ta ? ta.value : '');
      if (!parsed) {
        errorMsg = 'Invalid Firebase URL or config. Paste your Realtime Database URL (https://...-rtdb.firebaseio.com) or firebaseConfig JSON.';
        renderDialog();
        return;
      }
      saveFirebaseConfig(parsed);
      errorMsg = '';
      infoMsg = 'Connected to Firebase Realtime Database! You can now create or join rooms with friends.';
      showFbSetup = false;
      initTransport();
      renderDialog();
      return;
    }
    if (act === 'clear-fb') {
      clearFirebaseConfig();
      errorMsg = '';
      infoMsg = 'Switched to Local Multi-Tab test mode.';
      showFbSetup = false;
      initTransport();
      renderDialog();
      return;
    }
    if (act === 'create') {
      await doCreateRoom();
      return;
    }
    if (act === 'join') {
      await doJoinRoom();
      return;
    }
    if (act === 'leave') {
      await doLeaveRoom();
      return;
    }
    if (act === 'start-race') {
      await doStartRace();
      return;
    }
    if (act === 'warmup') {
      warm = true;
      closeDialog();
      callbacks.warm?.();
      updateWarmPill();
      return;
    }
    if (act === 'copy-link') {
      const link = buildInviteLink();
      try {
        await navigator.clipboard.writeText(link);
        infoMsg = 'Invite link copied! Send it to your friends.';
      } catch {
        infoMsg = 'Share code ' + roomCode + ' or URL: ' + link;
      }
      renderDialog();
      return;
    }
  });

  dialog.addEventListener('change', async (e) => {
    if (!inRoom || !isHost() || !roomCode) return;
    const el = e.target;
    if (el.id === 'mp-track') {
      await transport.updateMeta(roomCode, { track: el.value });
      callbacks.track?.(el.value);
    } else if (el.id === 'mp-room-size') {
      const n = clamp(Number(el.value) || 2, Math.max(2, sortedPlayers().length), 12);
      selectedMaxPlayers = n;
      await transport.updateMeta(roomCode, { maxPlayers: n });
    } else if (el.id === 'mp-diff') {
      await transport.updateMeta(roomCode, { difficulty: Number(el.value) });
    } else if (el.id === 'mp-bots') {
      await transport.updateMeta(roomCode, { fillBots: Boolean(el.checked) });
    }
  });

  dialog.addEventListener('input', (e) => {
    if (e.target.id === 'mp-name-input') {
      playerName = e.target.value.slice(0, 16);
    }
  });

  function open() {
    errorMsg = '';
    infoMsg = '';
    if (inRoom && roomCode && roomData?.players?.[myUid]) {
      if (roomData.players[myUid].skin !== (settings.skin || 0)) {
        transport.updatePlayer(roomCode, myUid, { skin: settings.skin || 0 }).catch(() => {});
      }
      if (isHost() && roomData?.meta?.status === 'racing' && !playing) {
        transport.resetToLobby(roomCode).catch(() => {});
      }
    }
    renderDialog();
    if (!dialog.open) dialog.showModal();
    updateWarmPill();
  }

  function drop() {
    cancelAutoStart();
    playing = false;
    warm = false;
    startingLock = false;
    activeRaceInfo = null;
    raceInitialized = false;
    updateWarmPill();
  }

  function pause(isPaused) {
    paused = Boolean(isPaused);
  }

  window.addEventListener('beforeunload', () => {
    if (inRoom && roomCode && transport?.kind === 'local') {
      const others = sortedPlayers()
        .map((p) => p.uid)
        .filter((id) => id !== myUid);
      transport.leaveRoom(roomCode, myUid, isHost(), others);
    }
  });

  // Auto-open lobby if arrived via a friend's invite link (?room=XXXX)
  if (pendingRoomCode) {
    setTimeout(() => {
      if (!dialog.open && !playing) open();
    }, 550);
  }

  return {
    open,
    drop,
    pause,
    update,
    get inRoom() {
      return inRoom;
    },
    get playing() {
      return playing;
    },
    get warm() {
      return warm;
    },
    get status() {
      return {
        offline: !transport?.connected,
        mode: transport?.kind || 'local',
        room: roomCode,
        paused
      };
    }
  };
}
