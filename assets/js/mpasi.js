(function () {
  const MENUS = [
    {
      id: "hati-ayam-bayam",
      title: "Bubur Hati Ayam, Bayam & Santan",
      age: "6–8 Bulan",
      focus: "zat-besi",
      focusLabel: "Zat Besi",
      texture: "Puree / Lumat kental",
      note: "Tumis hati ayam dengan bawang putih dan sedikit minyak, lalu haluskan bersama nasi dan bayam.",
    },
    {
      id: "sup-telur-keju",
      title: "Tim Nasi Telur Puyuh & Tahu Sutra",
      age: "6–9 Bulan",
      focus: "bb-booster",
      focusLabel: "BB Booster",
      texture: "Nasi tim lembek",
      note: "Kukus nasi, telur puyuh, dan tahu sutra dengan kaldu bening serta tambahkan unsalted butter.",
    },
    {
      id: "bola-daging-wortel",
      title: "Bola-Bola Daging Sapi & Wortel",
      age: "9–12 Bulan",
      focus: "zat-besi",
      focusLabel: "Zat Besi",
      texture: "Cincang / Finger food",
      note: "Bentuk adonan daging cincang dan wortel parut seukuran genggaman lalu panggang atau kukus.",
    },
    {
      id: "pancake-pisang-oat",
      title: "Mini Pancake Pisang & Oat",
      age: "9–18 Bulan",
      focus: "anti-gtm",
      focusLabel: "Anti GTM",
      texture: "Finger food lembut",
      note: "Lumatkan pisang matang, campur telur dan oat halus, masak tipis di teflon anti lengket.",
    },
    {
      id: "salmon-alpukat-ricebowl",
      title: "Rice Bowl Salmon, Alpukat & Wijen",
      age: "12–24 Bulan",
      focus: "bb-booster",
      focusLabel: "BB Booster",
      texture: "Nasi hangat + suwiran",
      note: "Sajikan salmon panggang suwir di atas nasi hangat dengan irisan alpukat dan taburan wijen.",
    },
    {
      id: "nugget-ayam-brokoli",
      title: "Homemade Nugget Ayam & Brokoli",
      age: "12–24 Bulan",
      focus: "anti-gtm",
      focusLabel: "Anti GTM",
      texture: "Potongan gigitan",
      note: "Alternatif camilan lauk gurih tanpa pengawet yang mudah dinikmati anak saat bosan makan.",
    },
  ];

  let activeFocus = "all";
  let pickedMenu = null;

  function getFilteredMenus() {
    if (activeFocus === "all") return MENUS;
    return MENUS.filter((m) => m.focus === activeFocus);
  }

  function renderGrid() {
    const grid = document.getElementById("mpasiGrid");
    if (!grid) return;

    const esc = window.PIHub ? window.PIHub.esc : (v) => String(v || "");
    const items = getFilteredMenus();

    grid.innerHTML = items
      .map(
        (m, idx) => `
          <article class="menu-card">
            <div class="menu-tags">
              <span class="menu-tag">${esc(m.age)}</span>
              <span class="menu-tag is-pink">${esc(m.focusLabel)}</span>
            </div>
            <h3>${esc(m.title)}</h3>
            <p>${esc(m.note)}</p>
            <div class="menu-foot">
              <span class="menu-texture">${esc(m.texture)}</span>
              <button type="button" class="btn-copy-sm" data-menu-index="${idx}">
                <i class="fa-regular fa-copy"></i> Salin
              </button>
            </div>
          </article>
        `,
      )
      .join("");
  }

  function formatMenuText(m) {
    return `${m.title} (${m.age} · ${m.focusLabel})\nTekstur: ${m.texture}\nCara singkat: ${m.note}`;
  }

  function pickRandomMenu() {
    const pool = getFilteredMenus();
    if (!pool.length) return;

    const next = pool[Math.floor(Math.random() * pool.length)];
    pickedMenu = next;

    const banner = document.getElementById("randomBanner");
    const titleEl = document.getElementById("randomTitle");
    if (banner && titleEl) {
      titleEl.textContent = `${next.title} — ${next.age}`;
      banner.classList.add("is-visible");
    }
  }

  function bindEvents() {
    const filters = document.getElementById("mpasiFilters");
    if (filters) {
      filters.addEventListener("click", (e) => {
        const btn = e.target.closest(".filter-chip");
        if (!btn) return;

        activeFocus = btn.dataset.focus || "all";
        filters.querySelectorAll(".filter-chip").forEach((el) => {
          el.classList.toggle("is-active", el === btn);
        });
        renderGrid();
      });
    }

    const randomBtn = document.getElementById("randomMenuBtn");
    if (randomBtn) {
      randomBtn.addEventListener("click", pickRandomMenu);
    }

    const copyRandomBtn = document.getElementById("copyRandomBtn");
    if (copyRandomBtn) {
      copyRandomBtn.addEventListener("click", () => {
        if (!pickedMenu || !window.PIHub) return;
        window.PIHub.copyText(formatMenuText(pickedMenu), "Menu MPASI disalin");
      });
    }

    const grid = document.getElementById("mpasiGrid");
    if (grid) {
      grid.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-menu-index]");
        if (!btn) return;
        const items = getFilteredMenus();
        const menu = items[Number(btn.dataset.menuIndex)];
        if (menu && window.PIHub) {
          window.PIHub.copyText(formatMenuText(menu), "Menu MPASI disalin");
        }
      });
    }
  }

  function initMpasi() {
    if (window.PIHub && window.PIHub.initHub) {
      window.PIHub.initHub({
        activeTab: "mpasi",
        shareText: "Ide Menu MPASI Harian — ParentingInsight",
      });
    }
    bindEvents();
    renderGrid();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initMpasi);
  } else {
    initMpasi();
  }
})();
