(function () {
  const STORAGE_KEY = "pi_checklist_state_v2";

  const DEFAULT_LISTS = {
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

  function cloneDefaults() {
    return {
      diaper: DEFAULT_LISTS.diaper.map((x) => ({ ...x })),
      vaccine: DEFAULT_LISTS.vaccine.map((x) => ({ ...x })),
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { lists: cloneDefaults(), checked: [] };
      const parsed = JSON.parse(raw);
      return {
        lists: {
          diaper: Array.isArray(parsed?.lists?.diaper)
            ? parsed.lists.diaper
            : cloneDefaults().diaper,
          vaccine: Array.isArray(parsed?.lists?.vaccine)
            ? parsed.lists.vaccine
            : cloneDefaults().vaccine,
        },
        checked: Array.isArray(parsed?.checked) ? parsed.checked : [],
      };
    } catch (_) {
      return { lists: cloneDefaults(), checked: [] };
    }
  }

  let activeCat = "diaper";
  let state = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  function render() {
    const listEl = document.getElementById("checklistItems");
    const labelEl = document.getElementById("checklistLabel");
    const percentEl = document.getElementById("checklistPercent");
    const fillEl = document.getElementById("checklistFill");
    if (!listEl) return;

    const esc = window.PIHub ? window.PIHub.esc : (v) => String(v || "");
    const items = state.lists[activeCat] || [];
    const doneCount = items.filter((item) =>
      state.checked.includes(item.id),
    ).length;
    const pct = items.length ? Math.round((doneCount / items.length) * 100) : 0;

    if (labelEl)
      labelEl.textContent = `${doneCount} dari ${items.length} selesai`;
    if (percentEl) percentEl.textContent = `${pct}%`;
    if (fillEl) fillEl.style.width = `${pct}%`;

    if (!items.length) {
      listEl.innerHTML = `
        <p style="margin:0;padding:16px;text-align:center;color:var(--ink-muted);border:1px dashed var(--line);border-radius:12px;">
          Belum ada item di kategori ini. Tambahkan item baru di atas.
        </p>
      `;
      return;
    }

    listEl.innerHTML = items
      .map((item) => {
        const isDone = state.checked.includes(item.id);
        return `
          <div class="check-item ${isDone ? "is-done" : ""}">
            <label class="check-label">
              <input type="checkbox" data-id="${esc(item.id)}" ${isDone ? "checked" : ""} />
              <span>${esc(item.label)}</span>
            </label>
            <button
              type="button"
              class="btn-remove-item"
              data-remove-id="${esc(item.id)}"
              aria-label="Hapus ${esc(item.label)}"
              title="Hapus item"
            >
              <i class="fa-regular fa-trash-can"></i>
            </button>
          </div>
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

    const addForm = document.getElementById("addChecklistForm");
    const addInput = document.getElementById("newChecklistInput");
    if (addForm && addInput) {
      addForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const text = addInput.value.trim();
        if (!text) return;

        const newItem = {
          id: `${activeCat}_custom_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
          label: text,
        };
        state.lists[activeCat].push(newItem);
        addInput.value = "";
        saveState();
        render();

        if (window.PIHub && window.PIHub.showToast) {
          window.PIHub.showToast("Item ditambahkan");
        }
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
          if (!state.checked.includes(id)) state.checked.push(id);
        } else {
          state.checked = state.checked.filter((x) => x !== id);
        }
        saveState();
        render();
      });

      listEl.addEventListener("click", (e) => {
        const delBtn = e.target.closest("[data-remove-id]");
        if (!delBtn) return;
        const id = delBtn.dataset.removeId;
        if (!id) return;

        state.lists[activeCat] = state.lists[activeCat].filter(
          (item) => item.id !== id,
        );
        state.checked = state.checked.filter((x) => x !== id);
        saveState();
        render();

        if (window.PIHub && window.PIHub.showToast) {
          window.PIHub.showToast("Item dihapus");
        }
      });
    }

    const resetBtn = document.getElementById("resetChecklistBtn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        const idsInCat = (state.lists[activeCat] || []).map((x) => x.id);
        state.checked = state.checked.filter((id) => !idsInCat.includes(id));
        saveState();
        render();
        if (window.PIHub && window.PIHub.showToast) {
          window.PIHub.showToast("Centang kategori ini direset");
        }
      });
    }

    const restoreBtn = document.getElementById("restoreDefaultBtn");
    if (restoreBtn) {
      restoreBtn.addEventListener("click", () => {
        const oldIds = (state.lists[activeCat] || []).map((x) => x.id);
        state.lists[activeCat] = DEFAULT_LISTS[activeCat].map((x) => ({
          ...x,
        }));
        state.checked = state.checked.filter((id) => !oldIds.includes(id));
        saveState();
        render();
        if (window.PIHub && window.PIHub.showToast) {
          window.PIHub.showToast("Daftar bawaan dipulihkan");
        }
      });
    }

    const copyBtn = document.getElementById("copyChecklistBtn");
    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        const items = state.lists[activeCat] || [];
        const lines = items.map((item) => {
          const mark = state.checked.includes(item.id) ? "[x]" : "[ ]";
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
