(function () {
  const SCRIPTS = [
    {
      topic: "tantrum",
      label: "Tantrum",
      quote:
        '"Bunda lihat adik lagi kecewa banget. Bunda tetap di sini, tapi memukul tetap tidak boleh."',
    },
    {
      topic: "tantrum",
      label: "Tantrum",
      quote:
        '"Kita tunggu sebentar sampai napasnya pelan, baru kita bicarakan lagi."',
    },
    {
      topic: "gtm",
      label: "Susah Makan",
      quote:
        '"Tidak apa-apa cuma dua suap hari ini. Tubuh adik yang paling tahu kapan kenyang."',
    },
    {
      topic: "gtm",
      label: "Susah Makan",
      quote:
        '"Mau coba gigit sendiri atau pakai sendok kecil? Pilihan ada di adik."',
    },
    {
      topic: "burnout",
      label: "Orang Tua Lelah",
      quote:
        '"Aku tidak harus sempurna untuk menjadi orang tua yang cukup baik hari ini."',
    },
    {
      topic: "burnout",
      label: "Orang Tua Lelah",
      quote:
        '"Merasa kewalahan bukan berarti gagal—itu tanda aku butuh jeda sebentar."',
    },
  ];

  let activeTopic = "all";
  let breathTimer = null;
  let breathStep = 0;

  function getFilteredScripts() {
    if (activeTopic === "all") return SCRIPTS;
    return SCRIPTS.filter((s) => s.topic === activeTopic);
  }

  function renderScripts() {
    const grid = document.getElementById("calmGrid");
    if (!grid) return;

    const esc = window.PIHub ? window.PIHub.esc : (v) => String(v || "");
    const list = getFilteredScripts();

    grid.innerHTML = list
      .map(
        (item, idx) => `
          <article class="script-card">
            <span class="script-tag">${esc(item.label)}</span>
            <p class="script-quote">${esc(item.quote)}</p>
            <div class="script-foot">
              <button type="button" class="btn-copy-sm" data-script-idx="${idx}">
                <i class="fa-regular fa-copy"></i> Salin Kalimat
              </button>
            </div>
          </article>
        `,
      )
      .join("");
  }

  function stopBreathing() {
    clearInterval(breathTimer);
    breathTimer = null;
    breathStep = 0;

    const orb = document.getElementById("breathOrb");
    const label = document.getElementById("breathLabel");
    const hint = document.getElementById("breathHint");
    const btn = document.getElementById("toggleBreathBtn");

    if (orb) {
      orb.className = "breath-orb";
      orb.textContent = "4-4";
    }
    if (label) label.textContent = "Siap mulai jeda napas";
    if (hint)
      hint.textContent = "Tarik napas 4 detik, hembuskan perlahan 4 detik.";
    if (btn)
      btn.innerHTML = '<i class="fa-solid fa-wind"></i><span>Mulai Jeda</span>';
  }

  function tickBreathing() {
    const orb = document.getElementById("breathOrb");
    const label = document.getElementById("breathLabel");
    const hint = document.getElementById("breathHint");
    const isInhale = breathStep % 2 === 0;

    if (orb) {
      orb.className = `breath-orb ${isInhale ? "is-inhale" : "is-exhale"}`;
      orb.textContent = isInhale ? "Tarik" : "Buang";
    }
    if (label) {
      label.textContent = isInhale
        ? "Tarik napas pelan (4 detik)"
        : "Hembuskan perlahan (4 detik)";
    }
    if (hint) {
      hint.textContent = "Lakukan 3–5 putaran sambil menurunkan bahu.";
    }
    breathStep += 1;
  }

  function toggleBreathing() {
    if (breathTimer) {
      stopBreathing();
      return;
    }

    const btn = document.getElementById("toggleBreathBtn");
    if (btn)
      btn.innerHTML = '<i class="fa-solid fa-stop"></i><span>Selesai</span>';

    tickBreathing();
    breathTimer = setInterval(tickBreathing, 4000);
  }

  function bindEvents() {
    const filters = document.getElementById("calmFilters");
    if (filters) {
      filters.addEventListener("click", (e) => {
        const btn = e.target.closest(".filter-chip");
        if (!btn) return;
        activeTopic = btn.dataset.topic || "all";
        filters.querySelectorAll(".filter-chip").forEach((el) => {
          el.classList.toggle("is-active", el === btn);
        });
        renderScripts();
      });
    }

    const grid = document.getElementById("calmGrid");
    if (grid) {
      grid.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-script-idx]");
        if (!btn) return;
        const list = getFilteredScripts();
        const item = list[Number(btn.dataset.scriptIdx)];
        if (item && window.PIHub) {
          window.PIHub.copyText(item.quote, "Kalimat penenang disalin");
        }
      });
    }

    const breathBtn = document.getElementById("toggleBreathBtn");
    if (breathBtn) {
      breathBtn.addEventListener("click", toggleBreathing);
    }

    window.addEventListener("beforeunload", stopBreathing);
  }

  function initCalm() {
    if (window.PIHub && window.PIHub.initHub) {
      window.PIHub.initHub({
        activeTab: "calm",
        shareText: "Calm Corner — ParentingInsight",
      });
    }
    bindEvents();
    renderScripts();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initCalm);
  } else {
    initCalm();
  }
})();
