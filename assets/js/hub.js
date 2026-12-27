(function () {
  const TABS = [
    { id: "milestone", label: "Usia", path: "pages/milestone.html" },
    { id: "mpasi", label: "MPASI", path: "pages/mpasi.html" },
    { id: "checklist", label: "Checklist", path: "pages/checklist.html" },
    { id: "calm", label: "Calm", path: "pages/calm.html" },
    { id: "ebook", label: "E-Book & WS", path: "pages/ebook.html" },
  ];

  function getPrefix() {
    const pathname = window.location.pathname.replace(/\\/g, "/");
    return pathname.includes("/pages/") ? "../" : "./";
  }

  function esc(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(message) {
    if (!message) return;
    let toast = document.getElementById("piGlobalToast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "piGlobalToast";
      toast.className = "pi-toast";
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add("is-visible");

    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 2400);
  }

  async function copyText(text, successMsg = "Tersalin ke clipboard") {
    const value = String(text ?? "");
    if (!value) return false;

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(value);
      } else {
        const ta = document.createElement("textarea");
        ta.value = value;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.focus();
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      showToast(successMsg);
      return true;
    } catch (_) {
      showToast("Gagal menyalin teks");
      return false;
    }
  }

  async function sharePage(title, text) {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: title || document.title,
          text: text || "ParentingInsight — Tools & Katalog Edukasi Anak",
          url,
        });
        return true;
      } catch (err) {
        if (err && err.name === "AbortError") return false;
      }
    }
    return copyText(url, "Link halaman disalin");
  }

  function renderHeader(prefix, options) {
    const el = document.getElementById("globalHeader");
    if (!el) return;

    const brand =
      (window.PIStorage &&
        window.PIStorage.getBrand &&
        window.PIStorage.getBrand()) ||
      {};
    const name = brand.name || "ParentingInsight";
    const handle = brand.handle || "@pareinsight";
    const igUrl = brand.instagramUrl || "https://www.instagram.com/pareinsight";
    const showIgBanner = options.showIgBanner !== false;

    el.innerHTML = `
      <div class="hub-topbar">
        <a href="${prefix}index.html" class="hub-brand">
          <span class="hub-brand-mark"><i class="fa-solid fa-heart-pulse"></i></span>
          <span>${esc(name)}</span>
        </a>
        <div class="hub-topbar-actions">
          <a href="${prefix}index.html" class="hub-btn-ghost">Beranda</a>
          <button type="button" class="hub-btn-ghost" id="hubShareBtn">
            <i class="fa-solid fa-share-nodes"></i>
            <span>Bagikan</span>
          </button>
        </div>
      </div>
      ${
        showIgBanner
          ? `<a href="${esc(igUrl)}" target="_blank" rel="noopener noreferrer" class="hub-ig-strip">
               <span>Tips harian &amp; update katalog di <strong>${esc(handle)}</strong></span>
               <i class="fa-solid fa-arrow-up-right-from-square"></i>
             </a>`
          : ""
      }
    `;

    const shareBtn = document.getElementById("hubShareBtn");
    if (shareBtn) {
      shareBtn.addEventListener("click", () => {
        sharePage(document.title, options.shareText || "");
      });
    }
  }

  function renderTabs(prefix, activeTab) {
    const el = document.getElementById("globalTabNav");
    if (!el) return;

    el.innerHTML = TABS.map((tab) => {
      const isActive = tab.id === activeTab ? "is-active" : "";
      const dot = tab.id === "ebook" ? '<span class="tab-dot"></span>' : "";
      return `
        <a href="${prefix}${tab.path}" class="hub-tab ${isActive}">
          <span>${esc(tab.label)}</span>${dot}
        </a>
      `;
    }).join("");
  }

  function renderFooter() {
    const el = document.getElementById("globalFooter");
    if (!el) return;

    el.innerHTML = `
      <div class="hub-footer-inner">
        <strong>Dibuat dengan <span class="hub-heart">&#10084;</span> untuk Bunda &amp; Ayah Hebat</strong>
        <p>Informasi bersifat edukatif &amp; bukan pengganti konsultasi medis dokter anak.</p>
      </div>
    `;
  }

  function initHub(options = {}) {
    const prefix = getPrefix();
    renderHeader(prefix, options);
    renderTabs(prefix, options.activeTab || "");
    renderFooter();
  }

  function initMobileMenu() {
    const menuBtn = document.getElementById("mobileMenuBtn");
    const mobileNav = document.getElementById("mobileNav");
    if (!menuBtn || !mobileNav) return;

    menuBtn.addEventListener("click", () => {
      mobileNav.classList.toggle("hidden");
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileNav.classList.add("hidden");
      });
    });
  }

  function onReady() {
    initMobileMenu();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", onReady);
  } else {
    onReady();
  }

  window.PIHub = {
    initHub,
    initMobileMenu,
    esc,
    showToast,
    copyText,
    sharePage,
    getPrefix,
  };
})();
