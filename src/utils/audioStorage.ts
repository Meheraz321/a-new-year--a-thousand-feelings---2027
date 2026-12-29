// IndexedDB persistence for user-uploaded background audio files.
// Handles large audio blobs cleanly across browser refreshes without hitting localStorage's 5MB limit.

export interface SavedAudioRecord {
  blob: Blob;
  title: string;
  mimeType: string;
  savedAt: number;
}

const DB_NAME = 'new-year-2027-audio-db';
const STORE_NAME = 'tracks';
const TRACK_KEY = 'custom-background-song';
const MODE_STORAGE_KEY = 'new-year-2027-audio-mode';

function openAudioDB(): Promise<IDBDatabase | null> {
  return new Promise((resolve) => {
    if (typeof window === 'undefined' || !window.indexedDB) {
      resolve(null);
      return;
    }

    try {
      const req = window.indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

export async function saveAudioFile(file: File, title: string): Promise<boolean> {
  const db = await openAudioDB();
  if (!db) return false;

  const record: SavedAudioRecord = {
    blob: file,
    title,
    mimeType: file.type || 'audio/mpeg',
    savedAt: Date.now(),
  };

  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const putReq = store.put(record, TRACK_KEY);
      putReq.onsuccess = () => {
        setSavedAudioMode('custom');
        db.close();
        resolve(true);
      };
      putReq.onerror = () => {
        db.close();
        resolve(false);
      };
    } catch {
      db.close();
      resolve(false);
    }
  });
}

export async function loadSavedAudioFile(): Promise<SavedAudioRecord | null> {
  const db = await openAudioDB();
  if (!db) return null;

  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const getReq = store.get(TRACK_KEY);
      getReq.onsuccess = () => {
        const result = getReq.result as SavedAudioRecord | undefined;
        db.close();
        if (result && result.blob instanceof Blob) {
          resolve(result);
        } else {
          resolve(null);
        }
      };
      getReq.onerror = () => {
        db.close();
        resolve(null);
      };
    } catch {
      db.close();
      resolve(null);
    }
  });
}

export async function clearSavedAudioFile(): Promise<void> {
  const db = await openAudioDB();
  if (!db) return;

  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const delReq = store.delete(TRACK_KEY);
      delReq.onsuccess = () => {
        setSavedAudioMode('ambient');
        db.close();
        resolve();
      };
      delReq.onerror = () => {
        db.close();
        resolve();
      };
    } catch {
      db.close();
      resolve();
    }
  });
}

export function getSavedAudioMode(): 'ambient' | 'custom' {
  try {
    return window.localStorage.getItem(MODE_STORAGE_KEY) === 'ambient' ? 'ambient' : 'custom';
  } catch {
    return 'custom';
  }
}

export function setSavedAudioMode(mode: 'ambient' | 'custom'): void {
  try {
    window.localStorage.setItem(MODE_STORAGE_KEY, mode);
  } catch {
    /* ignore storage errors */
  }
}
