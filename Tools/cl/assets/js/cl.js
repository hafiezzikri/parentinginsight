(function () {
  let activeCategory = 'diaper';
  let checklistsData = { diaper: [], imunisasi: [] };

  function loadData() {
    if (window.ParentingStorage) {
      checklistsData = window.ParentingStorage.getChecklists();
    }
    if (!Array.isArray(checklistsData.diaper)) checklistsData.diaper = [];
    if (!Array.isArray(checklistsData.imunisasi)) checklistsData.imunisasi = [];
  }

  function persistData() {
    if (window.ParentingStorage) {
      window.ParentingStorage.saveChecklists(checklistsData);
    }
  }

  function getCurrentItems() {
    return checklistsData[activeCategory] || [];
  }

  function updateProgress(items) {
    const total = items.length;
    const doneCount = items.filter(item => Boolean(item.done)).length;
    const percent = total > 0 ? Math.round((doneCount / total) * 100) : 0;

    document.getElementById('progressText').textContent = `${doneCount} dari ${total} selesai`;
    document.getElementById('progressPercent').textContent = `${percent}%`;
    document.getElementById('progressBarFill').style.width = `${percent}%`;
  }

  function renderChecklist() {
    const items = getCurrentItems();
    const container = document.getElementById('checklistItemsContainer');
    updateProgress(items);

    if (items.length === 0) {
      container.innerHTML = `
        <li class="checklist-empty">
          Belum ada item di daftar ini. Tambahkan perlengkapan atau catatan baru di atas.
        </li>
      `;
      return;
    }

    container.innerHTML = items
      .map((item, idx) => {
        const doneClass = item.done ? 'is-done' : '';
        const checkIcon = item.done ? '<i class="fa-solid fa-check"></i>' : '';
        return `
          <li class="checklist-row ${doneClass}">
            <button type="button" class="checklist-toggle-btn" data-index="${idx}" aria-pressed="${Boolean(item.done)}">
              <span class="check-box-icon">${checkIcon}</span>
              <span class="item-label-text">${window.escapeHtml(item.text)}</span>
            </button>
            <button type="button" class="btn-delete-item" data-delete-index="${idx}" title="Hapus item" aria-label="Hapus item">
              <i class="fa-regular fa-trash-can"></i>
            </button>
          </li>
        `;
      })
      .join('');

    container.querySelectorAll('.checklist-toggle-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-index'));
        const list = getCurrentItems();
        if (!list[idx]) return;
        list[idx].done = !list[idx].done;
        persistData();
        renderChecklist();
      });
    });

    container.querySelectorAll('.btn-delete-item').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-delete-index'));
        const list = getCurrentItems();
        if (!list[idx]) return;
        list.splice(idx, 1);
        persistData();
        renderChecklist();
        window.showToast('Item dihapus dari checklist.');
      });
    });
  }

  function handleAddItem(event) {
    event.preventDefault();
    const input = document.getElementById('newChecklistInput');
    const text = input.value.trim();
    if (!text) return;

    getCurrentItems().push({ text, done: false });
    persistData();
    input.value = '';
    renderChecklist();
    window.showToast('Item baru ditambahkan.');
  }

  function resetChecks() {
    const list = getCurrentItems();
    if (list.length === 0) return;
    list.forEach(item => {
      item.done = false;
    });
    persistData();
    renderChecklist();
    window.showToast('Semua centang di daftar ini direset.');
  }

  function copyCurrentChecklist() {
    const items = getCurrentItems();
    if (items.length === 0) {
      window.showToast('Daftar masih kosong.');
      return;
    }

    const title = activeCategory === 'diaper' ? 'Checklist Tas Diaper' : 'Checklist Imunisasi Dasar';
    const lines = items.map(item => `${item.done ? '[x]' : '[ ]'} ${item.text}`);
    const payload = `${title}\n${lines.join('\n')}\n— ParentingInsight`;
    window.copyToClipboard(payload, 'Checklist berhasil disalin!');
  }

  function setupCategoryChips() {
    document.querySelectorAll('#checklistCategoryGroup .chip').forEach(chip => {
      chip.addEventListener('click', () => {
        activeCategory = chip.getAttribute('data-list') || 'diaper';
        document.querySelectorAll('#checklistCategoryGroup .chip').forEach(c => {
          c.classList.toggle('active', c === chip);
        });
        renderChecklist();
      });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    window.initGlobalHub({
      pageTitle: 'Checklist Praktis — ParentingInsight',
      activeKey: 'checklist',
      brandName: 'ParentingInsight',
      tagline: 'Sahabat Bunda & Ayah',
      subTagline: 'Teman bertumbuh si Kecil tanpa drama',
      igHandle: '@parenting.bunda',
      igUrl: 'https://instagram.com',
      showIgBanner: false
    });

    loadData();
    setupCategoryChips();
    renderChecklist();

    document.getElementById('addChecklistForm').addEventListener('submit', handleAddItem);
    document.getElementById('resetChecklistBtn').addEventListener('click', resetChecks);
    document.getElementById('copyChecklistBtn').addEventListener('click', copyCurrentChecklist);
  });
})();