(function () {
  if (window.__PARENTING_HUB_LOADED__) return;
  window.__PARENTING_HUB_LOADED__ = true;

  const pathname = window.location.pathname.replace(/\\/g, "/");
  const inSubTool = /\/tools\//i.test(pathname);
  const rootPrefix = inSubTool ? "../../" : "./";

  const HUB_TABS = [
    {
      key: "milestone",
      label: "Usia",
      icon: "fa-baby",
      path: "Tools/milestone/milestone.html",
      dot: false,
    },
    {
      key: "mpasi",
      label: "MPASI",
      icon: "fa-utensils",
      path: "Tools/mpasi/mpasi.html",
      dot: false,
    },
    {
      key: "cl",
      label: "Checklist",
      icon: "fa-list-check",
      path: "Tools/cl/cl.html",
      dot: false,
    },
    {
      key: "calm",
      label: "Calm",
      icon: "fa-heart",
      path: "Tools/calm-card/calm-card.html",
      dot: false,
    },
    {
      key: "ebook",
      label: "E-Book",
      icon: "fa-book-open",
      path: "Tools/ebook/ebook.html",
      dot: true,
    },
  ];

  window.getRootPrefix = function () {
    return rootPrefix;
  };

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }
  window.escapeHtml = escapeHtml;

  function renderHeader(cfg) {
    const el = document.getElementById("globalHeader");
    if (!el) return;

    const brandName = cfg.brandName || "ParentingInsight";
    const tagline = cfg.tagline || "Sahabat Bunda & Ayah";
    const subTagline = cfg.subTagline || "Teman bertumbuh si Kecil tanpa drama";
    const igHandle = cfg.igHandle || "@pareinsight";
    const igUrl = cfg.igUrl || "https://www.instagram.com/pareinsight";
    const headingTag = cfg.activeKey === "home" ? "h1" : "h2";
    const showIgBanner = Boolean(cfg.showIgBanner);

    const igBannerHtml = showIgBanner
      ? `
      <div class="ig-strip">
        <div class="ig-strip-left">
          <div class="ig-mini-badge"><i class="fa-brands fa-instagram"></i></div>
          <div>
            <strong>Dari Instagram ${escapeHtml(igHandle)}?</strong>
            <span>Simpan link ini di browser ya, Bun!</span>
          </div>
        </div>
        <a href="${escapeHtml(igUrl)}" target="_blank" rel="noopener noreferrer" class="ig-follow-btn">
          Follow IG
        </a>
      </div>
    `
      : "";

    el.innerHTML = `
      <div class="profile-top">
        <div class="profile-identity">
          <a href="${rootPrefix}index.html" class="brand-link" title="Kembali ke Beranda">
            <div class="profile-avatar">
              <div class="profile-avatar-inner"><i class="fa-solid fa-heart-pulse"></i></div>
            </div>
          </a>
          <div>
            <div class="brand-row">
              <a href="${rootPrefix}index.html" class="brand-link">
                <${headingTag}>${escapeHtml(brandName)}</${headingTag}>
              </a>
              <i class="fa-solid fa-circle-check verified-dot" title="Akun Terverifikasi"></i>
            </div>
            <p class="profile-sub">${escapeHtml(tagline)}</p>
            <p class="profile-tag">${escapeHtml(subTagline)}</p>
          </div>
        </div>
        <button type="button" class="share-icon-btn" onclick="shareCurrentPage()" title="Bagikan tautan" aria-label="Bagikan tautan">
          <i class="fa-solid fa-share-nodes"></i>
        </button>
      </div>
      ${igBannerHtml}
    `;
  }

  function renderTabNav(activeKey) {
    const el = document.getElementById("globalTabNav");
    if (!el) return;

    const tabsHtml = HUB_TABS.map((tab) => {
      const activeClass = tab.key === activeKey ? "active" : "";
      const dotHtml = tab.dot
        ? '<span class="tab-dot" aria-hidden="true"></span>'
        : "";
      return `
        <a href="${rootPrefix}${tab.path}" class="hub-tab ${activeClass}">
          ${dotHtml}
          <i class="fa-solid ${tab.icon}"></i>
          <span>${escapeHtml(tab.label)}</span>
        </a>
      `;
    }).join("");

    el.innerHTML = `<div class="tab-strip">${tabsHtml}</div>`;
  }

  function renderFooter() {
    const el = document.getElementById("globalFooter");
    if (!el) return;

    el.innerHTML = `
      <div>
        <strong>Dibuat dengan <span style="color:var(--terracotta)">&#10084;</span> untuk Bunda &amp; Ayah Hebat</strong>
        <p class="footer-disclaimer">Informasi bersifat edukatif &amp; bukan pengganti konsultasi medis dokter anak.</p>
      </div>
      <a href="${rootPrefix}Tools/kreator/kreator.html" class="footer-creator-link">
        <i class="fa-solid fa-sliders"></i> Mode Kreator
      </a>
    `;
  }

  window.initGlobalHub = function (cfg = {}) {
    if (cfg.pageTitle) document.title = cfg.pageTitle;
    renderHeader(cfg);
    renderTabNav(cfg.activeKey || "");
    renderFooter();
  };

  window.shareCurrentPage = function () {
    const url = window.location.href;
    if (navigator.share) {
      navigator.share({ title: document.title, url }).catch(() => {});
    } else {
      window.copyToClipboard(url, "Link halaman berhasil disalin!");
    }
  };

  let toastTimer;
  window.showToast = function (msg) {
    let toast = document.getElementById("toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "toast";
      toast.className = "toast hidden";
      toast.setAttribute("role", "status");
      toast.setAttribute("aria-live", "polite");
      document.body.appendChild(toast);
    }
    toast.textContent = String(msg ?? "");
    toast.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.add("hidden"), 2400);
  };

  window.copyToClipboard = function (
    text,
    successMsg = "Teks berhasil disalin!",
  ) {
    if (!text) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(() => window.showToast(successMsg))
        .catch(() => fallbackCopy(text, successMsg));
    } else {
      fallbackCopy(text, successMsg);
    }
  };

  function fallbackCopy(text, successMsg) {
    const area = document.createElement("textarea");
    area.value = text;
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    try {
      document.execCommand("copy");
      window.showToast(successMsg);
    } catch (_) {
      window.showToast("Gagal menyalin teks");
    }
    document.body.removeChild(area);
  }
})();
