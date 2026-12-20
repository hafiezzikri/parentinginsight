(function () {
  const PREFIX = "parentinginsight_v1:";
  const memoryStore = new Map();

  function getStorage() {
    try {
      const testKey = `${PREFIX}__test__`;
      window.localStorage.setItem(testKey, "1");
      window.localStorage.removeItem(testKey);
      return window.localStorage;
    } catch (_) {
      return null;
    }
  }

  const storageBackend = getStorage();

  function makeKey(key) {
    return `${PREFIX}${String(key ?? "")}`;
  }

  window.hubStorage = {
    get(key, fallback = null) {
      const fullKey = makeKey(key);
      try {
        const raw = storageBackend
          ? storageBackend.getItem(fullKey)
          : (memoryStore.get(fullKey) ?? null);
        if (raw === null || raw === undefined) return fallback;
        return JSON.parse(raw);
      } catch (_) {
        return fallback;
      }
    },

    set(key, value) {
      const fullKey = makeKey(key);
      try {
        const serialized = JSON.stringify(value);
        if (storageBackend) {
          storageBackend.setItem(fullKey, serialized);
        } else {
          memoryStore.set(fullKey, serialized);
        }
        return true;
      } catch (_) {
        return false;
      }
    },

    remove(key) {
      const fullKey = makeKey(key);
      try {
        if (storageBackend) {
          storageBackend.removeItem(fullKey);
        }
        memoryStore.delete(fullKey);
        return true;
      } catch (_) {
        return false;
      }
    },

    clearAll() {
      try {
        if (storageBackend) {
          const keysToRemove = [];
          for (let i = 0; i < storageBackend.length; i += 1) {
            const k = storageBackend.key(i);
            if (k && k.startsWith(PREFIX)) keysToRemove.push(k);
          }
          keysToRemove.forEach((k) => storageBackend.removeItem(k));
        }
        memoryStore.clear();
        return true;
      } catch (_) {
        return false;
      }
    },
  };
})();
