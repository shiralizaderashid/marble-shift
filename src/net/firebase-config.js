/**
 * Firebase Realtime Database configuration for Marble Shift Online Multiplayer.
 *
 * To connect your own Firebase project permanently for all players:
 * 1. Open https://console.firebase.google.com and create a project.
 * 2. Build -> Realtime Database -> Create Database (start in test mode or add rules for /rooms).
 * 3. Paste your Firebase Web App config below (at minimum `databaseURL` is required).
 *
 * You can ALSO configure Firebase directly inside the in-game Online Lobby ("Firebase Setup")
 * without editing this file — and shared room invite links automatically carry the database URL!
 */
export const DEFAULT_FIREBASE_CONFIG = {
  apiKey: 'AIzaSyC3_zhCewUxRHrZTharfeE4l4CYCQ6ZkKA',
  authDomain: 'marble-shift-mp-1238.firebaseapp.com',
  databaseURL: 'https://marble-shift-mp-1238-default-rtdb.europe-west1.firebasedatabase.app',
  projectId: 'marble-shift-mp-1238',
  storageBucket: 'marble-shift-mp-1238.firebasestorage.app',
  messagingSenderId: '1072718571391',
  appId: '1:1072718571391:web:6953bf5dec2c24fd0c1c4a'
};

const STORAGE_KEY = 'ms_firebase_config_v1';

function isValidConfig(cfg) {
  return Boolean(
    cfg &&
      typeof cfg === 'object' &&
      typeof cfg.databaseURL === 'string' &&
      /^https:\/\/[a-z0-9.-]+(firebaseio\.com|firebasedatabase\.app)\/?$/i.test(
        cfg.databaseURL.trim()
      )
  );
}

/**
 * Accepts either:
 * - A bare Realtime Database URL: "https://my-app-default-rtdb.firebaseio.com"
 * - A JSON object: '{"apiKey":"...","databaseURL":"https://..."}'
 * - A pasted JS snippet from Firebase Console: 'const firebaseConfig = { apiKey: "...", databaseURL: "..." };'
 */
export function parseFirebaseInput(raw) {
  if (!raw || typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;

  // Bare URL
  if (/^https?:\/\//i.test(trimmed)) {
    const cleanUrl = trimmed.replace(/\/+$/, '');
    const cfg = { databaseURL: cleanUrl };
    return isValidConfig(cfg) ? cfg : null;
  }

  // Extract object literal from pasted JS/JSON snippet
  const start = trimmed.indexOf('{');
  const end = trimmed.lastIndexOf('}');
  if (start === -1 || end <= start) return null;

  let body = trimmed.slice(start, end + 1);
  // Try strict JSON first
  try {
    const parsed = JSON.parse(body);
    if (parsed.databaseURL) parsed.databaseURL = String(parsed.databaseURL).trim().replace(/\/+$/, '');
    return isValidConfig(parsed) ? parsed : null;
  } catch {
    // Convert relaxed JS object literal keys/single-quotes to valid JSON
    try {
      const normalized = body
        .replace(/\/\/[^\n]*/g, '')
        .replace(/\/\*[\s\S]*?\*\//g, '')
        .replace(/(['"])?([a-zA-Z0-9_]+)\1\s*:/g, '"$2":')
        .replace(/'([^']*)'/g, '"$1"')
        .replace(/,\s*}/g, '}');
      const parsed = JSON.parse(normalized);
      if (parsed.databaseURL) parsed.databaseURL = String(parsed.databaseURL).trim().replace(/\/+$/, '');
      return isValidConfig(parsed) ? parsed : null;
    } catch {
      return null;
    }
  }
}

export function getActiveFirebaseConfig() {
  // 1. URL query param (?fb=...) so invite links auto-connect friends
  try {
    const params = new URLSearchParams(location.search);
    const fbParam = params.get('fb');
    if (fbParam) {
      const parsed = parseFirebaseInput(fbParam);
      if (parsed) {
        saveFirebaseConfig(parsed);
        return parsed;
      }
    }
  } catch {}

  // 2. Saved config in localStorage (via in-game Firebase Setup drawer)
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (isValidConfig(parsed)) return parsed;
    }
  } catch {}

  // 3. Hardcoded default config in this file
  if (isValidConfig(DEFAULT_FIREBASE_CONFIG)) {
    return {
      ...DEFAULT_FIREBASE_CONFIG,
      databaseURL: DEFAULT_FIREBASE_CONFIG.databaseURL.trim().replace(/\/+$/, '')
    };
  }

  return null;
}

export function saveFirebaseConfig(cfg) {
  if (!isValidConfig(cfg)) return false;
  const clean = { ...cfg, databaseURL: cfg.databaseURL.trim().replace(/\/+$/, '') };
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(clean));
  } catch {}
  return true;
}

export function clearFirebaseConfig() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {}
}
