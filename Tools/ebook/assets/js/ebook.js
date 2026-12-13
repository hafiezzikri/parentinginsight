(function () {
  const CATALOG_BOOKS = [
    {
      id: "bk-01",
      category: "parenting",
      categoryLabel: "Parenting",
      tone: "tone-sage",
      title: "Parenting Positif & Komunikasi Hangat",
      author: "Rekomendasi ParentingInsight",
      priceLabel: "IDR 12.000",
      earnLabel: "",
      lynkUrl: "https://lynk.id/hafiezzikrii/zx9nd7k7vv26",
    },
    {
      id: "bk-02",
      category: "mpasi",
      categoryLabel: "Parenting",
      tone: "tone-terracotta",
      title: "PARENTING NOTES ISLAMIC PARENTING @ayahberkisah",
      author: "Rekomendasi ParentingInsight",
      priceLabel: "IDR 29.000",
      earnLabel: "",
      lynkUrl: "https://lynk.id/hafiezzikrii/93Mm8vM",
    },
    {
      id: "bk-03",
      category: "Parenting",
      categoryLabel: "Parenting",
      tone: "tone-warm",
      title: "MParenting With Love: Strategi Parenting yang Efektif",
      author: "Rekomendasi ParentingInsight",
      priceLabel: "IDR 99.000",
      earnLabel: "",
      lynkUrl: "https://lynk.id/hafiezzikrii/EgmXxjR",
    },
    {
      id: "bk-04",
      category: "parenting",
      categoryLabel: "Parenting",
      tone: "tone-slate",
      title: "Parenting Menyenangkans",
      author: "Rekomendasi ParentingInsight",
      priceLabel: "IDR 10.000",
      earnLabel: "",
      lynkUrl: "https://lynk.id/hafiezzikrii/gG70kVX",
    },
    {
      id: "bk-05",
      category: "parenting",
      categoryLabel: "Parenting",
      tone: "tone-slate",
      title: "Positive Parenting",
      author: "Rekomendasi ParentingInsight",
      priceLabel: "IDR 50.000",
      earnLabel: "",
      lynkUrl: "https://lynk.id/hafiezzikrii/qr0BVoW",
    },
  ];

  let activeCat = "all";
  let searchText = "";

  function getFilteredBooks() {
    const q = searchText.trim().toLowerCase();
    return CATALOG_BOOKS.filter((book) => {
      const matchCat = activeCat === "all" || book.category === activeCat;
      if (!matchCat) return false;
      if (!q) return true;
      const bag =
        `${book.title} ${book.author} ${book.categoryLabel}`.toLowerCase();
      return bag.includes(q);
    });
  }

  function renderCatalog() {
    const grid = document.getElementById("ebookCatalogGrid");
    if (!grid) return;

    const items = getFilteredBooks();
    if (items.length === 0) {
      grid.innerHTML = `
        <div class="catalog-empty-state">
          Tidak ada e-book yang cocok dengan pencarian atau filter ini.
        </div>
      `;
      return;
    }

    grid.innerHTML = items
      .map((book) => {
        const hasLink = Boolean(book.lynkUrl && book.lynkUrl.trim() !== "");
        const hrefAttr = hasLink
          ? `href="${window.escapeHtml(book.lynkUrl.trim())}" target="_blank" rel="noopener noreferrer"`
          : `href="#"`;
        const btnClass = hasLink
          ? "btn-catalog-action"
          : "btn-catalog-action is-pending";
        const btnText = hasLink ? "Buka di Lynk.id" : "Link Segera Hadir";

        return `
          <article class="catalog-book-card">
            <div>
              <div class="catalog-cover-frame ${window.escapeHtml(book.tone || "tone-sage")}">
                <span class="catalog-cover-kicker">${window.escapeHtml(book.categoryLabel)}</span>
                <div class="catalog-cover-heading">${window.escapeHtml(book.title)}</div>
                <span class="catalog-cover-sub">E-Book Digital</span>
              </div>

              <div class="catalog-book-info" style="margin-top: 8px;">
                ${
                  book.earnLabel
                    ? `<div class="catalog-earn-text">${window.escapeHtml(book.earnLabel)}</div>`
                    : ""
                }
                <h2 class="catalog-book-title">${window.escapeHtml(book.title)}</h2>
                <div class="catalog-price-text">${window.escapeHtml(book.priceLabel)}</div>
                <div class="catalog-author-text">oleh ${window.escapeHtml(book.author)}</div>
              </div>
            </div>

            <a
              class="${btnClass}"
              data-book-id="${window.escapeHtml(book.id)}"
              ${hrefAttr}
            >
              <span>${window.escapeHtml(btnText)}</span>
              <i class="fa-solid fa-arrow-up-right-from-square"></i>
            </a>
          </article>
        `;
      })
      .join("");

    grid.querySelectorAll(".btn-catalog-action").forEach((link) => {
      link.addEventListener("click", (e) => {
        const id = link.getAttribute("data-book-id");
        const book = CATALOG_BOOKS.find((item) => item.id === id);
        if (!book || !book.lynkUrl || book.lynkUrl.trim() === "") {
          e.preventDefault();
          if (typeof window.showToast === "function") {
            window.showToast("Tautan Lynk.id untuk e-book ini belum dipasang.");
          }
        }
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    if (typeof window.initGlobalHub === "function") {
      window.initGlobalHub({
        pageTitle: "Rekomendasi E-Book Parenting — ParentingInsight",
        activeKey: "ebook",
        brandName: "ParentingInsight",
        tagline: "Sahabat Bunda & Ayah",
        subTagline: "Teman bertumbuh si Kecil tanpa drama",
        igHandle: "@pareinsight",
        igUrl: "https://www.instagram.com/pareinsight",
        showIgBanner: false,
      });
    }

    renderCatalog();

    const searchInput = document.getElementById("ebookSearchInput");
    if (searchInput) {
      searchInput.addEventListener("input", () => {
        searchText = searchInput.value || "";
        renderCatalog();
      });
    }

    const filterToggle = document.getElementById("filterToggleBtn");
    const categoryBar = document.getElementById("ebookCategoryBar");
    if (filterToggle && categoryBar) {
      filterToggle.addEventListener("click", () => {
        const isHidden = categoryBar.classList.toggle("hidden");
        filterToggle.setAttribute("aria-expanded", String(!isHidden));
      });
    }

    document.querySelectorAll("#ebookCategoryBar .chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        activeCat = chip.getAttribute("data-cat") || "all";
        document
          .querySelectorAll("#ebookCategoryBar .chip")
          .forEach((c) => c.classList.toggle("active", c === chip));
        renderCatalog();
      });
    });
  });
})();
