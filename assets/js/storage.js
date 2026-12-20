(function () {
  const KEY = "PI_HUB_STATE_V2";
  const seed = window.PI_SEED_DATA || {};

  function clone(v) {
    return JSON.parse(JSON.stringify(v));
  }

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return initDefault();
      return Object.assign(initDefault(), JSON.parse(raw));
    } catch (_) {
      return initDefault();
    }
  }

  function initDefault() {
    return {
      mpasi: clone(seed.mpasi || []),
      checklist: clone(seed.checklist || { diaper: [], immunization: [] }),
      ebooks: clone(seed.ebooks || []),
    };
  }

  function save(state) {
    localStorage.setItem(KEY, JSON.stringify(state));
  }

  window.PIStorage = {
    getMpasi: () => load().mpasi,
    getChecklist: (tab) => {
      const st = load();
      return st.checklist[tab] || [];
    },
    setChecklist: (tab, items) => {
      const st = load();
      st.checklist[tab] = items;
      save(st);
    },
    getEbooks: () => load().ebooks,
    addEbook: (item) => {
      const st = load();
      st.ebooks.unshift(item);
      save(st);
    },
    resetAll: () => {
      const fresh = initDefault();
      save(fresh);
      return fresh;
    },
  };
})();
