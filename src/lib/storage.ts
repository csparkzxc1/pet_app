import { Platform } from "react-native";

interface KVStorage {
  getString: (key: string) => string | undefined;
  set: (key: string, value: string) => void;
  delete: (key: string) => void;
}

let mmkvInstance: KVStorage | null = null;

function getStorage(): KVStorage {
  if (mmkvInstance) return mmkvInstance;

  if (Platform.OS !== "web") {
    try {
      // eslint-disable-next-line @typescript-eslint/no-require-imports
      const { MMKV } = require("react-native-mmkv");
      mmkvInstance = new MMKV() as KVStorage;
      return mmkvInstance;
    } catch {
      // Fallback to in-memory
    }
  }

  const memoryStore: Record<string, string> = {};
  mmkvInstance = {
    getString: (key: string) => memoryStore[key],
    set: (key: string, value: string) => {
      memoryStore[key] = value;
    },
    delete: (key: string) => {
      delete memoryStore[key];
    },
  };
  return mmkvInstance;
}

export function createMMKVStorage() {
  return {
    getItem: (key: string): string | null => {
      const storage = getStorage();
      return storage.getString(key) ?? null;
    },
    setItem: (key: string, value: string): void => {
      const storage = getStorage();
      storage.set(key, value);
    },
    removeItem: (key: string): void => {
      const storage = getStorage();
      storage.delete(key);
    },
  };
}
