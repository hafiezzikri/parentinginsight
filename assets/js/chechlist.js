(function () {
  const STORAGE_KEY = "pi_checklist_state_v1";

  const LISTS = {
    diaper: [
      { id: "d1", label: "Popok cadangan (3–5 pcs) & perlak lipat" },
      { id: "d2", label: "Tisu basah non-alkohol & tisu kering" },
      { id: "d3", label: "Krim ruam popok" },
      { id: "d4", label: "Baju ganti 1–2 setel + kaos kaki" },
      { id: "d5", label: "Kain bedong / selimut tipis" },
      { id: "d6", label: "Botol minum / perlengkapan MPASI & bib" },
    ],
    vaccine: [
      { id: "v1", label: "Buku KIA / catatan imunisasi" },
      { id: "v2", label: "KTP / kartu identitas orang tua" },
      { id: "v3", label: "Baju berkancing depan / mudah dibuka" },
      { id: "v4", label: "Mainan kecil penenang saat antre" },
      { id: "v5", label: "Termometer & catatan suhu rumah" },
    ],
  };

  let activeCat = "diaper";
  let checkedIds = loadState();

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
      return [];
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(checkedIds));
    } catch (_) {}
  }

  function render() {
    const listEl = document.getElementById("checklistItems");
    const labelEl = document.getElementById("checklistLabel");
    const percentEl = document.getElementById("checklistPercent");
    const fillEl = document.getElementById("checklistFill");
    if (!listEl) return;

    const esc = window.PIHub ? window.PIHub.esc : (v) => String(v || "");
    const items = LISTS[activeCat] || [];
    const doneCount = items.filter((item) =>
      checkedIds.includes(item.id),
    ).length;
    const pct = items.length ? Math.round((doneCount / items.length) * 100) : 0;

    if (labelEl)
      labelEl.textContent = `${doneCount} dari ${items.length} selesai`;
    if (percentEl) percentEl.textContent = `${pct}%`;
    if (fillEl) fillEl.style.width = `${pct}%`;

    listEl.innerHTML = items
      .map((item) => {
        const isDone = checkedIds.includes(item.id);
        return `
          <label class="check-item ${isDone ? "is-done" : ""}">
            <input type="checkbox" data-id="${esc(item.id)}" ${isDone ? "checked" : ""} />
            <span>${esc(item.label)}</span>
          </label>
        `;
      })
      .join("");
  }

  function bindEvents() {
    const tabs = document.getElementById("checklistTabs");
    if (tabs) {
      tabs.addEventListener("click", (e) => {
        const btn = e.target.closest(".tab-pill");
        if (!btn) return;
        activeCat = btn.dataset.cat || "diaper";
        tabs.querySelectorAll(".tab-pill").forEach((el) => {
          el.classList.toggle("is-active", el === btn);
        });
        render();
      });
    }

    const listEl = document.getElementById("checklistItems");
    if (listEl) {
      listEl.addEventListener("change", (e) => {
        const cb = e.target.closest("input[type='checkbox']");
        if (!cb) return;
        const id = cb.dataset.id;
        if (!id) return;

        if (cb.checked) {
          if (!checkedIds.includes(id)) checkedIds.push(id);
        } else {
          checkedIds = checkedIds.filter((x) => x !== id);
        }
        saveState();
        render();
      });
    }

    const resetBtn = document.getElementById("resetChecklistBtn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        const idsInCat = (LISTS[activeCat] || []).map((x) => x.id);
        checkedIds = checkedIds.filter((id) => !idsInCat.includes(id));
        saveState();
        render();
        if (window.PIHub && window.PIHub.showToast) {
          window.PIHub.showToast("Checklist kategori ini direset");
        }
      });
    }

    const copyBtn = document.getElementById("copyChecklistBtn");
    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        const items = LISTS[activeCat] || [];
        const lines = items.map((item) => {
          const mark = checkedIds.includes(item.id) ? "[x]" : "[ ]";
          return `${mark} ${item.label}`;
        });
        if (window.PIHub && window.PIHub.copyText) {
          window.PIHub.copyText(lines.join("\n"), "Daftar checklist disalin");
        }
      });
    }
  }

  function initChecklist() {
    if (window.PIHub && window.PIHub.initHub) {
      window.PIHub.initHub({
        activeTab: "checklist",
        shareText: "Checklist Bayi & Imunisasi — ParentingInsight",
      });
    }
    bindEvents();
    render();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initChecklist);
  } else {
    initChecklist();
  }
})();
