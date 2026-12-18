import { initializeApp, deleteApp, getApps } from 'firebase/app';
import {
  getDatabase,
  ref,
  set,
  update,
  remove,
  get,
  onValue,
  onDisconnect
} from 'firebase/database';

/**
 * Firebase Realtime Database transport for worldwide online multiplayer rooms.
 * Room structure:
 *   /rooms/{code}/meta       -> { hostId, track, difficulty, fillBots, status, createdAt }
 *   /rooms/{code}/players/{uid} -> { uid, name, skin, ready, joinedAt }
 *   /rooms/{code}/race       -> { seed, track, difficulty, fillBots, startAt, slots: { [uid]: { slot, name, skin } } }
 *   /rooms/{code}/states/{uid}  -> { s, x, y, vx, vs, vy, spin, roll, rollS, rollX, boost, grounded, world, sector, finish, t }
 */
export class FirebaseTransport {
  constructor(config) {
    this.kind = 'firebase';
    this.config = config;
    this.offset = 0;
    this.connected = false;
    this._unsubs = [];
    this._appName = 'marble-shift-mp-' + Math.random().toString(36).slice(2, 8);
    this._app = initializeApp(config, this._appName);
    this._db = getDatabase(this._app);

    // Track server time offset for millisecond-accurate synchronized countdowns
    const offRef = ref(this._db, '.info/serverTimeOffset');
    const unsubOff = onValue(offRef, (snap) => {
      const val = snap.val();
      if (typeof val === 'number' && Number.isFinite(val)) {
        this.offset = val;
      }
    });
    const connRef = ref(this._db, '.info/connected');
    const unsubConn = onValue(connRef, (snap) => {
      this.connected = Boolean(snap.val());
    });
    this._unsubs.push(unsubOff, unsubConn);
  }

  now() {
    return Date.now() + this.offset;
  }

  async roomExists(code) {
    const snap = await get(ref(this._db, `rooms/${code}/meta`));
    return snap.exists();
  }

  async createRoom(code, meta, player) {
    const roomRef = ref(this._db, `rooms/${code}`);
    await set(roomRef, {
      meta: { ...meta, createdAt: this.now() },
      players: { [player.uid]: { ...player, joinedAt: this.now() } },
      race: null,
      states: null
    });
    await this._bindDisconnect(code, player.uid);
  }

  async joinRoom(code, player) {
    const metaSnap = await get(ref(this._db, `rooms/${code}/meta`));
    if (!metaSnap.exists()) {
      throw new Error('ROOM_NOT_FOUND');
    }
    const meta = metaSnap.val() || {};
    const maxPlayers = Math.max(2, Math.min(12, Number(meta.maxPlayers) || 12));
    const playersSnap = await get(ref(this._db, `rooms/${code}/players`));
    const existing = playersSnap.val() || {};
    if (meta.status === 'racing' && !existing[player.uid]) {
      throw new Error('RACE_IN_PROGRESS');
    }
    if (Object.keys(existing).length >= maxPlayers && !existing[player.uid]) {
      throw new Error('ROOM_FULL');
    }
    await set(ref(this._db, `rooms/${code}/players/${player.uid}`), {
      ...player,
      joinedAt: this.now()
    });
    await this._bindDisconnect(code, player.uid);
    return meta;
  }

  async _bindDisconnect(code, uid) {
    try {
      await onDisconnect(ref(this._db, `rooms/${code}/players/${uid}`)).remove();
      await onDisconnect(ref(this._db, `rooms/${code}/states/${uid}`)).remove();
    } catch {}
  }

  async leaveRoom(code, uid, wasHost, remainingPlayerIds = []) {
    try {
      await remove(ref(this._db, `rooms/${code}/players/${uid}`));
      await remove(ref(this._db, `rooms/${code}/states/${uid}`));
      if (remainingPlayerIds.length === 0) {
        await remove(ref(this._db, `rooms/${code}`));
      } else if (wasHost) {
        await update(ref(this._db, `rooms/${code}/meta`), {
          hostId: remainingPlayerIds[0]
        });
      }
    } catch {}
  }

  async updateMeta(code, patch) {
    await update(ref(this._db, `rooms/${code}/meta`), patch);
  }

  async updatePlayer(code, uid, patch) {
    await update(ref(this._db, `rooms/${code}/players/${uid}`), patch);
  }

  async startRace(code, raceInfo) {
    await update(ref(this._db, `rooms/${code}`), {
      'meta/status': 'racing',
      race: raceInfo,
      states: null
    });
  }

  async resetToLobby(code) {
    await update(ref(this._db, `rooms/${code}`), {
      'meta/status': 'lobby',
      race: null,
      states: null
    });
  }

  publishState(code, uid, state) {
    set(ref(this._db, `rooms/${code}/states/${uid}`), state).catch(() => {});
  }

  subscribeRoom(code, onRoomData) {
    const r = ref(this._db, `rooms/${code}`);
    const unsub = onValue(
      r,
      (snap) => {
        onRoomData(snap.val());
      },
      (err) => {
        console.warn('[FirebaseTransport] room subscription error:', err);
      }
    );
    return () => unsub();
  }

  async dispose() {
    for (const u of this._unsubs) {
      try { u(); } catch {}
    }
    this._unsubs = [];
    try {
      if (getApps().some((a) => a.name === this._appName)) {
        await deleteApp(this._app);
      }
    } catch {}
  }
}

/**
 * Local multi-tab transport using BroadcastChannel + localStorage.
 * Lets players test Create Room / Join Room / Multiplayer racing across browser tabs
 * on the same device immediately, even before pasting a Firebase databaseURL.
 */
const LOCAL_PREFIX = 'ms_local_room_v1_';

export class LocalTransport {
  constructor() {
    this.kind = 'local';
    this.connected = true;
    this.offset = 0;
    this._channel =
      typeof BroadcastChannel !== 'undefined'
        ? new BroadcastChannel('marble-shift-local-mp')
        : null;
    this._listeners = new Map();

    if (this._channel) {
      this._channel.onmessage = (ev) => {
        const msg = ev.data;
        if (!msg || !msg.code) return;
        const cbs = this._listeners.get(msg.code);
        if (cbs) {
          const data = this._read(msg.code);
          for (const cb of cbs) cb(data);
        }
      };
    }

    this._onStorage = (ev) => {
      if (!ev.key || !ev.key.startsWith(LOCAL_PREFIX)) return;
      const code = ev.key.slice(LOCAL_PREFIX.length);
      const cbs = this._listeners.get(code);
      if (cbs) {
        const data = this._read(code);
        for (const cb of cbs) cb(data);
      }
    };
    window.addEventListener('storage', this._onStorage);
  }

  now() {
    return Date.now();
  }

  _read(code) {
    try {
      const raw = localStorage.getItem(LOCAL_PREFIX + code);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  _write(code, data) {
    try {
      if (data === null) {
        localStorage.removeItem(LOCAL_PREFIX + code);
      } else {
        localStorage.setItem(LOCAL_PREFIX + code, JSON.stringify(data));
      }
    } catch {}
    if (this._channel) {
      this._channel.postMessage({ code, t: Date.now() });
    }
    const cbs = this._listeners.get(code);
    if (cbs) {
      for (const cb of cbs) cb(data);
    }
  }

  async roomExists(code) {
    const r = this._read(code);
    return Boolean(r && r.meta);
  }

  async createRoom(code, meta, player) {
    this._write(code, {
      meta: { ...meta, createdAt: this.now() },
      players: { [player.uid]: { ...player, joinedAt: this.now() } },
      race: null,
      states: {}
    });
  }

  async joinRoom(code, player) {
    const r = this._read(code);
    if (!r || !r.meta) throw new Error('ROOM_NOT_FOUND');
    r.players = r.players || {};
    const maxPlayers = Math.max(2, Math.min(12, Number(r.meta.maxPlayers) || 12));
    if (r.meta.status === 'racing' && !r.players[player.uid]) {
      throw new Error('RACE_IN_PROGRESS');
    }
    if (Object.keys(r.players).length >= maxPlayers && !r.players[player.uid]) {
      throw new Error('ROOM_FULL');
    }
    r.players[player.uid] = { ...player, joinedAt: this.now() };
    this._write(code, r);
    return r.meta;
  }

  async leaveRoom(code, uid, wasHost, remainingPlayerIds = []) {
    const r = this._read(code);
    if (!r) return;
    if (r.players) delete r.players[uid];
    if (r.states) delete r.states[uid];
    const left = Object.keys(r.players || {});
    if (left.length === 0) {
      this._write(code, null);
    } else {
      if (wasHost && r.meta) {
        r.meta.hostId = remainingPlayerIds[0] || left[0];
      }
      this._write(code, r);
    }
  }

  async updateMeta(code, patch) {
    const r = this._read(code);
    if (!r || !r.meta) return;
    r.meta = { ...r.meta, ...patch };
    this._write(code, r);
  }

  async updatePlayer(code, uid, patch) {
    const r = this._read(code);
    if (!r || !r.players || !r.players[uid]) return;
    r.players[uid] = { ...r.players[uid], ...patch };
    this._write(code, r);
  }

  async startRace(code, raceInfo) {
    const r = this._read(code);
    if (!r) return;
    r.meta = { ...(r.meta || {}), status: 'racing' };
    r.race = raceInfo;
    r.states = {};
    this._write(code, r);
  }

  async resetToLobby(code) {
    const r = this._read(code);
    if (!r) return;
    r.meta = { ...(r.meta || {}), status: 'lobby' };
    r.race = null;
    r.states = {};
    this._write(code, r);
  }

  publishState(code, uid, state) {
    const r = this._read(code);
    if (!r) return;
    r.states = r.states || {};
    r.states[uid] = state;
    this._write(code, r);
  }

  subscribeRoom(code, onRoomData) {
    let setForCode = this._listeners.get(code);
    if (!setForCode) {
      setForCode = new Set();
      this._listeners.set(code, setForCode);
    }
    setForCode.add(onRoomData);
    // Emit initial state async
    queueMicrotask(() => onRoomData(this._read(code)));
    return () => {
      setForCode.delete(onRoomData);
      if (setForCode.size === 0) this._listeners.delete(code);
    };
  }

  async dispose() {
    window.removeEventListener('storage', this._onStorage);
    if (this._channel) this._channel.close();
    this._listeners.clear();
  }
}
