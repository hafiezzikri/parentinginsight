(function () {
  const CATEGORIES = [
    { key: "all", label: "Semua" },
    { key: "kesehatan-kehamilan", label: "Kesehatan Kehamilan" },
    { key: "perlengkapan-ibu-hamil", label: "Perlengkapan Ibu Hamil" },
    { key: "perlengkapan-menyusui", label: "Perlengkapan Menyusui" },
    { key: "perlengkapan-botol-susu", label: "Perlengkapan Botol Susu" },
    { key: "perawatan-kesehatan-bayi", label: "Perawatan & Kesehatan Bayi" },
    { key: "peralatan-makan-mpasi", label: "Peralatan Makan & MPASI" },
    { key: "perlengkapan-traveling", label: "Perlengkapan Traveling" },
    { key: "vitamin-booster-asi", label: "Vitamin Booster ASI" },
    { key: "vitamin-otak-anak", label: "Vitamin Otak & Tumbuh Kembang" },
  ];

  // Ganti priceNumeric, priceLabel, soldLabel, rating, store, image, dan affiliateUrl sesuai produkmu
  const PRODUCTS = [
    {
      id: "PB-01",
      name: "Suplemen Asam Folat & Multivitamin Kehamilan Harian",
      category: "kesehatan-kehamilan",
      highlightTag: "Pilihan Bunda",
      discountLabel: "-20%",
      priceNumeric: 65000,
      priceLabel: "Rp65.000",
      soldLabel: "2.4RB terjual",
      rating: "4.9",
      perkText: "Gratis ongkir",
      promoBadge: "Favorit Bumil",
      store: "Apotek & Toko Mitra",
      image: "assets/img/produk/kesehatan-kehamilan-01.jpg",
      affiliateUrl: "https://example.com/aff-kesehatan-kehamilan-01",
    },
    {
      id: "PB-02",
      name: "Bantal Hamil Maternity Pillow Nyaman Penyangga Perut",
      category: "perlengkapan-ibu-hamil",
      highlightTag: "Nyaman Tidur",
      discountLabel: "-35%",
      priceNumeric: 95000,
      priceLabel: "Rp95.000",
      soldLabel: "1.8RB terjual",
      rating: "4.8",
      perkText: "Gratis ongkir",
      promoBadge: "Sarung Lepas",
      store: "Bunda Home Store",
      image: "assets/img/produk/perlengkapan-ibu-hamil-01.jpg",
      affiliateUrl: "https://example.com/aff-ibu-hamil-01",
    },
    {
      id: "PB-03",
      name: "Bra Menyusui Seamless Tanpa Kawat Bukaan Satu Tangan",
      category: "perlengkapan-menyusui",
      highlightTag: "Best Seller",
      discountLabel: "-30%",
      priceNumeric: 38000,
      priceLabel: "Rp38.000",
      soldLabel: "5.3RB terjual",
      rating: "4.9",
      perkText: "Gratis ongkir",
      promoBadge: "Beli 2 Hemat",
      store: "Busui Essentials",
      image: "assets/img/produk/perlengkapan-menyusui-01.jpg",
      affiliateUrl: "https://example.com/aff-menyusui-01",
    },
    {
      id: "PB-04",
      name: "Botol Susu Bayi Anti-Colic BPA Free + Dot Lembut",
      category: "perlengkapan-botol-susu",
      highlightTag: "Anti-Colic",
      discountLabel: "-25%",
      priceNumeric: 55000,
      priceLabel: "Rp55.000",
      soldLabel: "4.1RB terjual",
      rating: "4.9",
      perkText: "Gratis ongkir",
      promoBadge: "Food Grade",
      store: "Baby Feeding Hub",
      image: "assets/img/produk/perlengkapan-botol-susu-01.jpg",
      affiliateUrl: "https://example.com/aff-botol-susu-01",
    },
    {
      id: "PB-05",
      name: "Sabun Mandi Bayi Lembut & Krim Ruam Popok Harian",
      category: "perawatan-kesehatan-bayi",
      highlightTag: "Kulit Sensitif",
      discountLabel: "-18%",
      priceNumeric: 32000,
      priceLabel: "Rp32.000",
      soldLabel: "6.8RB terjual",
      rating: "4.9",
      perkText: "Gratis ongkir",
      promoBadge: "Teruji Lembut",
      store: "Little Care Official",
      image: "assets/img/produk/perawatan-bayi-01.jpg",
      affiliateUrl: "https://example.com/aff-perawatan-bayi-01",
    },
    {
      id: "PB-06",
      name: "Set Peralatan Makan MPASI Silikon + Bib Anti-Tumpah",
      category: "peralatan-makan-mpasi",
      highlightTag: "Siap MPASI",
      discountLabel: "-40%",
      priceNumeric: 45000,
      priceLabel: "Rp45.000",
      soldLabel: "3.9RB terjual",
      rating: "4.8",
      perkText: "Gratis ongkir",
      promoBadge: "1 Set Lengkap",
      store: "MPASI Kitchen",
      image: "assets/img/produk/peralatan-mpasi-01.jpg",
      affiliateUrl: "https://example.com/aff-mpasi-01",
    },
    {
      id: "PB-07",
      name: "Diaper Bag Ransel Multifungsi + Perlak Lipat Praktis",
      category: "perlengkapan-traveling",
      highlightTag: "Praktis Jalan",
      discountLabel: "-32%",
      priceNumeric: 110000,
      priceLabel: "Rp110.000",
      soldLabel: "2.7RB terjual",
      rating: "4.8",
      perkText: "Gratis ongkir",
      promoBadge: "Water Resistant",
      store: "Kidz Travel Gear",
      image: "assets/img/produk/perlengkapan-traveling-01.jpg",
      affiliateUrl: "https://example.com/aff-traveling-01",
    },
    {
      id: "PB-08",
      name: "Suplemen Booster ASI Herbal Pendamping Menyusui",
      category: "vitamin-booster-asi",
      highlightTag: "Busui Favorit",
      discountLabel: "-22%",
      priceNumeric: 50000,
      priceLabel: "Rp50.000",
      soldLabel: "7.4RB terjual",
      rating: "4.9",
      perkText: "Gratis ongkir",
      promoBadge: "Stok Aman",
      store: "Lactation Care",
      image: "assets/img/produk/vitamin-booster-asi-01.jpg",
      affiliateUrl: "https://example.com/aff-booster-asi-01",
    },
    {
      id: "PB-09",
      name: "Vitamin Omega-3 & DHA Tumbuh Kembang Otak Anak",
      category: "vitamin-otak-anak",
      highlightTag: "Tumbuh Kembang",
      discountLabel: "-15%",
      priceNumeric: 75000,
      priceLabel: "Rp75.000",
      soldLabel: "3.1RB terjual",
      rating: "4.9",
      perkText: "Gratis ongkir",
      promoBadge: "Rasa Enak",
      store: "Smart Kidz Nutrition",
      image: "assets/img/produk/vitamin-otak-anak-01.jpg",
      affiliateUrl: "https://example.com/aff-vitamin-otak-01",
    },
  ];

  const categoryMap = new Map(CATEGORIES.map((c) => [c.key, c.label]));
  let activeCategory = "all";
  let activeSort = "recommended";
  let priceAsc = true;
  let searchQuery = "";

  function escapeHtml(value) {
    if (typeof window.escapeHtml === "function") {
      return window.escapeHtml(value);
    }
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function sanitizeUrl(url) {
    const trimmed = String(url || "").trim();
    if (/^https?:\/\//i.test(trimmed)) return trimmed;
    return "#";
  }

  function getProcessedProducts() {
    const q = searchQuery.trim().toLowerCase();

    const filtered = PRODUCTS.filter((item) => {
      const matchCat =
        activeCategory === "all" || item.category === activeCategory;
      if (!matchCat) return false;
      if (!q) return true;

      const catLabel = (categoryMap.get(item.category) || "").toLowerCase();
      const haystack =
        `${item.name} ${item.store} ${catLabel} ${item.highlightTag || ""}`.toLowerCase();
      return haystack.includes(q);
    });

    const sorted = filtered.slice();
    if (activeSort === "price-asc") {
      sorted.sort((a, b) => (a.priceNumeric || 0) - (b.priceNumeric || 0));
    } else if (activeSort === "price-desc") {
      sorted.sort((a, b) => (b.priceNumeric || 0) - (a.priceNumeric || 0));
    }

    return sorted;
  }

  function updateSortUi() {
    const priceBtn = document.getElementById("pbSortPriceBtn");
    const priceIcon = document.getElementById("pbPriceSortIcon");

    document.querySelectorAll(".pb-sort-pill").forEach((btn) => {
      const sortKey = btn.getAttribute("data-sort");
      const isPrice = sortKey === "price-asc" || sortKey === "price-desc";
      const isActive = isPrice
        ? activeSort === "price-asc" || activeSort === "price-desc"
        : activeSort === sortKey;
      btn.classList.toggle("is-active", isActive);
    });

    if (priceBtn) {
      priceBtn.setAttribute("data-sort", priceAsc ? "price-asc" : "price-desc");
    }
    if (priceIcon) {
      priceIcon.className =
        activeSort === "price-asc"
          ? "fa-solid fa-arrow-up-short-wide"
          : activeSort === "price-desc"
            ? "fa-solid fa-arrow-down-wide-short"
            : "fa-solid fa-sort";
    }
  }

  function renderCategoryChips() {
    const groupEl = document.getElementById("pbCategoryChipGroup");
    if (!groupEl) return;

    groupEl.innerHTML = CATEGORIES.map((cat) => {
      const activeClass = cat.key === activeCategory ? " active" : "";
      return `
        <button
          type="button"
          class="chip${activeClass}"
          data-category="${escapeHtml(cat.key)}"
        >
          ${escapeHtml(cat.label)}
        </button>
      `;
    }).join("");

    groupEl.querySelectorAll(".chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.getAttribute("data-category") || "all";
        renderCategoryChips();
        renderProducts();
      });
    });
  }

  function attachImageFallbacks() {
    const listEl = document.getElementById("pbProductList");
    if (!listEl) return;

    listEl.querySelectorAll("img[data-fallback-label]").forEach((img) => {
      img.addEventListener(
        "error",
        () => {
          const label = img.getAttribute("data-fallback-label") || "Produk";
          const placeholder = document.createElement("div");
          placeholder.className = "pb-img-placeholder";
          placeholder.innerHTML = `
            <i class="fa-solid fa-bag-shopping" aria-hidden="true"></i>
            <span>${escapeHtml(label)}</span>
          `;
          img.replaceWith(placeholder);
        },
        { once: true },
      );
    });
  }

  function renderProducts() {
    const listEl = document.getElementById("pbProductList");
    const countEl = document.getElementById("pbResultCount");
    if (!listEl) return;

    const items = getProcessedProducts();

    if (countEl) {
      const catLabel = categoryMap.get(activeCategory) || "Semua";
      countEl.textContent =
        activeCategory === "all" && !searchQuery.trim()
          ? `${items.length} produk di showcase`
          : `${items.length} produk • ${catLabel}`;
    }

    if (items.length === 0) {
      listEl.innerHTML = `
        <div class="pb-empty-state">
          <strong>Produk belum ditemukan</strong>
          <p>Coba kata kunci lain atau pilih kategori "Semua".</p>
          <button type="button" id="pbEmptyResetBtn" class="btn-terracotta">
            Tampilkan Semua Produk
          </button>
        </div>
      `;
      const emptyResetBtn = document.getElementById("pbEmptyResetBtn");
      if (emptyResetBtn) {
        emptyResetBtn.addEventListener("click", resetFilters);
      }
      return;
    }

    listEl.innerHTML = items
      .map((item) => {
        const catLabel = categoryMap.get(item.category) || "Pilihan Bunda";
        const safeUrl = sanitizeUrl(item.affiliateUrl);
        const safeImg = escapeHtml(item.image || "");
        const discountHtml = item.discountLabel
          ? `<span class="pb-discount-tag">${escapeHtml(item.discountLabel)}</span>`
          : "";
        const highlightHtml = item.highlightTag
          ? `<span class="pb-tag-pill pb-tag-terracotta">${escapeHtml(item.highlightTag)}</span>`
          : "";
        const perkHtml = item.perkText
          ? `<span class="pb-perk-badge">${escapeHtml(item.perkText)}</span>`
          : "";
        const promoHtml = item.promoBadge
          ? `<span class="pb-perk-badge pb-perk-accent">${escapeHtml(item.promoBadge)}</span>`
          : "";

        return `
          <article class="pb-row-card">
            <div class="pb-thumb-wrap">
              <img
                src="${safeImg}"
                alt="${escapeHtml(item.name)}"
                loading="lazy"
                data-fallback-label="${escapeHtml(catLabel)}"
              />
              ${discountHtml}
            </div>

            <div class="pb-row-body">
              <div>
                <div class="pb-top-meta">
                  ${highlightHtml}
                  <span class="pb-tag-pill pb-tag-sage">${escapeHtml(catLabel)}</span>
                </div>
                <h2 class="pb-row-title">${escapeHtml(item.name)}</h2>
              </div>

              <div class="pb-price-line">
                <span class="pb-price-main">${escapeHtml(item.priceLabel || "")}</span>
                ${
                  item.soldLabel
                    ? `<span class="pb-sold-text">${escapeHtml(item.soldLabel)}</span>`
                    : ""
                }
              </div>

              <div class="pb-perks-line">
                ${
                  item.rating
                    ? `<span class="pb-rating"><i class="fa-solid fa-star" aria-hidden="true"></i> ${escapeHtml(item.rating)}</span>`
                    : ""
                }
                ${perkHtml}
                ${promoHtml}
              </div>

              <div class="pb-bottom-row">
                <div class="pb-store-info">
                  <i class="fa-solid fa-store" aria-hidden="true"></i>
                  <span class="pb-store-name">${escapeHtml(item.store || "Toko Mitra")}</span>
                </div>
                <a
                  href="${safeUrl}"
                  class="pb-buy-btn"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i class="fa-solid fa-bag-shopping" aria-hidden="true"></i>
                  <span>Beli</span>
                </a>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    attachImageFallbacks();
  }

  function resetFilters() {
    activeCategory = "all";
    activeSort = "recommended";
    priceAsc = true;
    searchQuery = "";

    const inputEl = document.getElementById("pbSearchInput");
    const clearBtn = document.getElementById("pbClearSearchBtn");
    if (inputEl) inputEl.value = "";
    if (clearBtn) clearBtn.classList.add("hidden");

    updateSortUi();
    renderCategoryChips();
    renderProducts();
  }

  document.addEventListener("DOMContentLoaded", () => {
    if (typeof window.initGlobalHub === "function") {
      window.initGlobalHub({
        pageTitle: "Pilihan Bunda — ParentingInsight",
        activeKey: "pilihan-bunda",
        brandName: "ParentingInsight",
        tagline: "Sahabat Bunda & Ayah",
        subTagline: "Teman bertumbuh si Kecil tanpa drama",
        igHandle: "@pareinsight",
        igUrl: "https://www.instagram.com/pareinsight",
        showIgBanner: false,
      });
    }

    updateSortUi();
    renderCategoryChips();
    renderProducts();

    document.querySelectorAll(".pb-sort-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        const sortKey = btn.getAttribute("data-sort");
        if (sortKey === "price-asc" || sortKey === "price-desc") {
          if (activeSort === "price-asc") {
            activeSort = "price-desc";
            priceAsc = false;
          } else if (activeSort === "price-desc") {
            activeSort = "price-asc";
            priceAsc = true;
          } else {
            activeSort = priceAsc ? "price-asc" : "price-desc";
          }
        } else if (sortKey) {
          activeSort = sortKey;
        }
        updateSortUi();
        renderProducts();
      });
    });

    const searchInput = document.getElementById("pbSearchInput");
    const clearBtn = document.getElementById("pbClearSearchBtn");
    const resetBtn = document.getElementById("pbResetFilterBtn");

    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        searchQuery = e.target.value || "";
        if (clearBtn) {
          clearBtn.classList.toggle("hidden", !searchQuery.trim());
        }
        renderProducts();
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        searchQuery = "";
        if (searchInput) {
          searchInput.value = "";
          searchInput.focus();
        }
        clearBtn.classList.add("hidden");
        renderProducts();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", resetFilters);
    }
  });
})();
