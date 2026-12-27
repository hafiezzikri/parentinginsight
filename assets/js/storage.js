(function () {
  const KEY = "PI_HUB_STATE_V2";
  const seed = window.PI_SEED_DATA || {};

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function initDefault() {
    return {
      mpasi: clone(seed.mpasi || []),
      checklist: clone(
        seed.checklist || {
          diaper: [],
          immunization: [],
        },
      ),
      calmCards: clone(seed.calmCards || []),
      products: clone(seed.products || seed.ebooks || []),
    };
  }

  function normalizeState(rawState) {
    const defaults = initDefault();
    if (!rawState || typeof rawState !== "object") {
      return defaults;
    }

    const checklistRaw =
      rawState.checklist && typeof rawState.checklist === "object"
        ? rawState.checklist
        : {};

    const productsSource = Array.isArray(rawState.products)
      ? rawState.products
      : Array.isArray(rawState.ebooks)
        ? rawState.ebooks
        : defaults.products;

    return {
      mpasi:
        Array.isArray(rawState.mpasi) && rawState.mpasi.length
          ? rawState.mpasi
          : defaults.mpasi,
      checklist: {
        diaper: Array.isArray(checklistRaw.diaper)
          ? checklistRaw.diaper
          : defaults.checklist.diaper,
        immunization: Array.isArray(checklistRaw.immunization)
          ? checklistRaw.immunization
          : defaults.checklist.immunization,
      },
      calmCards:
        Array.isArray(rawState.calmCards) && rawState.calmCards.length
          ? rawState.calmCards
          : defaults.calmCards,
      products: productsSource,
    };
  }

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) {
        const fresh = initDefault();
        save(fresh);
        return fresh;
      }
      return normalizeState(JSON.parse(raw));
    } catch (_) {
      return initDefault();
    }
  }

  function save(state) {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch (_) {
      // Abaikan jika storage penuh atau diblokir browser
    }
  }

  function isValidCheckoutUrl(url) {
    if (!url || typeof url !== "string") return false;
    const trimmed = url.trim();
    if (!trimmed || trimmed === "#") return false;
    return /^https?:\/\//i.test(trimmed);
  }

  window.PIStorage = {
    getBrand: () => clone(seed.brand || {}),

    getMpasi: () => load().mpasi,

    getChecklist: (tab) => {
      const st = load();
      return st.checklist[tab] || [];
    },

    setChecklist: (tab, items) => {
      const st = load();
      st.checklist[tab] = Array.isArray(items) ? items : [];
      save(st);
    },

    getCalmCards: () => load().calmCards,

    getProducts: (filterType = "all") => {
      const list = load().products || [];
      if (!filterType || filterType === "all") return list;
      return list.filter((item) => item.type === filterType);
    },

    getFeaturedProducts: (limit = 4) => {
      const list = load().products || [];
      const featured = list.filter((item) => item.featured);
      return (featured.length ? featured : list).slice(0, limit);
    },

    getProductById: (id) => {
      const list = load().products || [];
      return list.find((item) => item.id === id) || null;
    },

    isValidCheckoutUrl,

    resetAll: () => {
      const fresh = initDefault();
      save(fresh);
      return fresh;
    },
  };
})();
