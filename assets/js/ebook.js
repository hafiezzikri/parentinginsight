(function () {
  let activeFilter = "all";
  let searchQuery = "";

  function renderStoreLink() {
    const link = document.getElementById("lynkStoreLink");
    if (!link || !window.PIStorage) return;

    const brand = window.PIStorage.getBrand();
    const url = brand.lynkProfileUrl || "";
    if (window.PIStorage.isValidCheckoutUrl(url)) {
      link.href = url;
    } else {
      link.classList.add("hidden");
    }
  }

  function renderProducts() {
    const grid = document.getElementById("productGrid");
    const countEl = document.getElementById("productCount");
    if (!grid || !window.PIStorage) return;

    const esc = window.PIHub ? window.PIHub.esc : (v) => String(v || "");
    const allByType = window.PIStorage.getProducts(activeFilter);
    const q = searchQuery.trim().toLowerCase();

    const filtered = q
      ? allByType.filter((item) => {
          const hay = [
            item.title,
            item.desc,
            item.category,
            item.ageRange,
            item.typeLabel,
          ]
            .join(" ")
            .toLowerCase();
          return hay.includes(q);
        })
      : allByType;

    if (countEl) {
      countEl.textContent = `Menampilkan ${filtered.length} produk`;
    }

    if (!filtered.length) {
      grid.innerHTML = `
        <div class="catalog-empty" style="grid-column: 1 / -1;">
          <strong>Produk tidak ditemukan</strong>
          <p>Coba ganti filter atau kata kunci pencarian.</p>
        </div>
      `;
      return;
    }

    grid.innerHTML = filtered
      .map((item) => {
        const isWorksheet = item.type === "worksheet";
        const thumbClass = isWorksheet ? "terra-bg" : "sage-bg";
        const badgeClass = isWorksheet
          ? "product-badge badge-ws"
          : "product-badge";
        const icon = esc(
          item.icon || (isWorksheet ? "fa-pencil" : "fa-book-open"),
        );
        const validUrl = window.PIStorage.isValidCheckoutUrl(item.checkoutUrl);

        const actionBtn = validUrl
          ? `<a href="${esc(item.checkoutUrl)}" target="_blank" rel="noopener noreferrer" class="btn-checkout">
               <span>Beli</span>
               <i class="fa-solid fa-arrow-up-right-from-square"></i>
             </a>`
          : `<button type="button" class="btn-checkout is-disabled" data-missing-link="true">
               <span>Segera</span>
             </button>`;

        return `
          <article class="product-card">
            <div class="product-thumb ${thumbClass}">
              <span class="${badgeClass}">${esc(item.typeLabel || (isWorksheet ? "Worksheet PDF" : "E-Book"))}</span>
              <i class="fa-solid ${icon}"></i>
            </div>
            <div class="product-body">
              <span class="product-meta">${esc(item.ageRange || item.category || "")}</span>
              <h3>${esc(item.title)}</h3>
              <p>${esc(item.desc)}</p>
              <div class="product-foot">
                <strong class="product-price">${esc(item.price || "")}</strong>
                ${actionBtn}
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function bindEvents() {
    document.querySelectorAll(".filter-chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeFilter = btn.dataset.filter || "all";
        document.querySelectorAll(".filter-chip").forEach((el) => {
          el.classList.toggle("is-active", el === btn);
        });
        renderProducts();
      });
    });

    const searchInput = document.getElementById("productSearch");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        searchQuery = e.target.value || "";
        renderProducts();
      });
    }

    const grid = document.getElementById("productGrid");
    if (grid) {
      grid.addEventListener("click", (e) => {
        const missingBtn = e.target.closest("[data-missing-link='true']");
        if (!missingBtn) return;
        e.preventDefault();
        if (window.PIHub && window.PIHub.showToast) {
          window.PIHub.showToast("Link checkout Lynk.id belum dipasang");
        }
      });
    }
  }

  function initEbookPage() {
    if (window.PIHub && window.PIHub.initHub) {
      window.PIHub.initHub({
        activeTab: "ebook",
        shareText: "Katalog E-Book & Worksheet Anak — ParentingInsight",
      });
    }
    renderStoreLink();
    bindEvents();
    renderProducts();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initEbookPage);
  } else {
    initEbookPage();
  }
})();
