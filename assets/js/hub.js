(function () {
  const inPages = /\/pages\//i.test(
    window.location.pathname.replace(/\\/g, "/"),
  );
  const prefix = inPages ? "../" : "./";

  const TABS = [
    {
      key: "milestone",
      label: "Usia",
      icon: "fa-baby",
      path: "pages/milestone.html",
    },
    {
      key: "mpasi",
      label: "MPASI",
      icon: "fa-utensils",
      path: "pages/mpasi.html",
    },
    {
      key: "checklist",
      label: "Checklist",
      icon: "fa-list-check",
      path: "pages/checklist.html",
    },
    { key: "calm", label: "Calm", icon: "fa-heart", path: "pages/calm.html" },
    {
      key: "ebook",
      label: "E-Book",
      icon: "fa-book-open",
      path: "pages/ebook.html",
      dot: true,
    },
  ];

  function esc(v) {
    return String(v ?? "").replace(
      /[&<>"']/g,
      (m) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[m],
    );
  }
  window.esc = esc;

  window.initHub = function (cfg = {}) {
    if (cfg.pageTitle) document.title = cfg.pageTitle;

    const header = document.getElementById("globalHeader");
    if (header) {
      const tag = cfg.activeKey === "home" ? "h1" : "h2";
      header.innerHTML = `
        <div class="profile-top">
          <div class="profile-identity">
            <a href="${prefix}index.html" class="profile-avatar"><i class="fa-solid fa-heart-pulse"></i></a>
            <div>
              <div class="brand-row">
                <a href="${prefix}index.html"><${tag}>ParentingInsight</${tag}></a>
                <i class="fa-solid fa-circle-check verified-dot"></i>
              </div>
              <p class="profile-sub">Sahabat Bunda &amp; Ayah</p>
              <p class="profile-tag">Teman bertumbuh si Kecil tanpa drama</p>
            </div>
          </div>
          <button type="button" class="share-icon-btn" onclick="sharePage()" aria-label="Bagikan">
            <i class="fa-solid fa-share-nodes"></i>
          </button>
        </div>
        ${
          cfg.showIgBanner
            ? `
          <div class="ig-strip">
            <div class="ig-strip-left">
              <div class="ig-mini-badge"><i class="fa-brands fa-instagram"></i></div>
              <div><strong>Dari Instagram @pareinsight?</strong><span>Simpan link ini di browser ya, Bun!</span></div>
            </div>
            <a href="https://www.instagram.com/pareinsight" target="_blank" rel="noopener noreferrer" class="ig-follow-btn">Follow IG</a>
          </div>`
            : ""
        }
      `;
    }

    const nav = document.getElementById("globalTabNav");
    if (nav) {
      nav.innerHTML = `<div class="tab-strip">${TABS.map(
        (t) => `
        <a href="${prefix}${t.path}" class="hub-tab ${t.key === cfg.activeKey ? "active" : ""}">
          ${t.dot ? '<span class="tab-dot"></span>' : ""}
          <i class="fa-solid ${t.icon}"></i>
          <span>${esc(t.label)}</span>
        </a>`,
      ).join("")}</div>`;
    }

    const footer = document.getElementById("globalFooter");
    if (footer) {
      footer.innerHTML = `
        <div>
          <strong>Dibuat dengan <span style="color:var(--terracotta)">&#10084;</span> untuk Bunda &amp; Ayah Hebat</strong>
          <p class="footer-disclaimer">Informasi bersifat edukatif &amp; bukan pengganti konsultasi medis dokter anak.</p>
        </div>
        <a href="${prefix}pages/creator.html" class="footer-creator-link"><i class="fa-solid fa-sliders"></i> Mode Kreator</a>
      `;
    }
  };

  window.sharePage = function () {
    if (navigator.share)
      navigator
        .share({ title: document.title, url: location.href })
        .catch(() => {});
    else window.copyText(location.href, "Link halaman disalin!");
  };

  let timer;
  window.showToast = function (msg) {
    let el = document.getElementById("toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "toast";
      el.className = "toast hidden";
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(timer);
    timer = setTimeout(() => el.classList.add("hidden"), 2200);
  };

  window.copyText = function (text, okMsg = "Tersalin!") {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).then(() => window.showToast(okMsg));
    }
  };
})();
