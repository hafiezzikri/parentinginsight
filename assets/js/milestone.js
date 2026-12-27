(function () {
  const STORAGE_KEY = "pi_child_birthdate_v1";

  const STAGES = [
    {
      maxMonths: 3,
      stage: "0–3 Bulan (Neonatal & Awal Bayi)",
      tips: [
        "Perbanyak kontak mata, skin-to-skin, dan suara lembut saat berbicara.",
        "Latih tummy time singkat bertahap saat bayi terjaga dan nyaman.",
        "Respons tangisan dengan cepat untuk membangun rasa aman.",
      ],
    },
    {
      maxMonths: 6,
      stage: "4–6 Bulan (Eksplorasi Awal)",
      tips: [
        "Ajak meraih mainan aman bertekstur dan perkenalkan bunyi sederhana.",
        "Perhatikan kesiapan MPASI (kontrol kepala stabil, tertarik pada makanan).",
        "Bacakan buku kain atau kartu kontras tinggi setiap hari.",
      ],
    },
    {
      maxMonths: 12,
      stage: "7–12 Bulan (Mobilitas & MPASI)",
      tips: [
        "Variasikan tekstur MPASI (bubur kental, finger food aman, sumber zat besi).",
        "Dukung merangkak, duduk mandiri, dan permainan cilukba.",
        "Ulangi kata-kata pendek dan beri nama benda di sekitar.",
      ],
    },
    {
      maxMonths: 24,
      stage: "1–2 Tahun (Toddler Aktif)",
      tips: [
        "Ajak menumpuk balok, mencoret dengan krayon besar, dan bermain peran.",
        "Gunakan kalimat singkat yang jelas serta tawarkan 2 pilihan sederhana.",
        "Bangun rutinitas tidur dan waktu makan yang konsisten.",
      ],
    },
    {
      maxMonths: 999,
      stage: "2+ Tahun (Prasekolah & Emosi)",
      tips: [
        "Bantu menamai emosi (marah, kecewa, senang) sebelum memberi aturan.",
        "Latih motorik halus lewat tracing, menempel, dan mengancingkan baju.",
        "Sediakan waktu baca cerita bersama untuk memperkaya kosakata.",
      ],
    },
  ];

  function calculateAge(dateStr) {
    const birth = new Date(dateStr + "T00:00:00");
    const today = new Date();
    if (Number.isNaN(birth.getTime()) || birth > today) return null;

    let years = today.getFullYear() - birth.getFullYear();
    let months = today.getMonth() - birth.getMonth();
    let days = today.getDate() - birth.getDate();

    if (days < 0) {
      const prevMonthDays = new Date(
        today.getFullYear(),
        today.getMonth(),
        0,
      ).getDate();
      days += prevMonthDays;
      months -= 1;
    }
    if (months < 0) {
      months += 12;
      years -= 1;
    }

    const totalMonths = Math.max(0, years * 12 + months);
    return { years, months, days, totalMonths };
  }

  function getStage(totalMonths) {
    return (
      STAGES.find((s) => totalMonths <= s.maxMonths) ||
      STAGES[STAGES.length - 1]
    );
  }

  function renderResult(dateStr) {
    const box = document.getElementById("milestoneResult");
    if (!box) return;

    const esc = window.PIHub ? window.PIHub.esc : (v) => String(v || "");
    const age = calculateAge(dateStr);

    if (!age) {
      box.innerHTML = `
        <strong>Pilih tanggal lahir yang valid</strong>
        <p class="section-head" style="margin:6px 0 0;text-align:left;">
          Pastikan tanggal tidak melebihi hari ini.
        </p>
      `;
      return;
    }

    const stageInfo = getStage(age.totalMonths);
    const summaryText = `Usia si Kecil: ${age.years} th ${age.months} bln ${age.days} hr (${stageInfo.stage})`;

    box.innerHTML = `
      <div class="result-top">
        <div>
          <span class="age-pill"><i class="fa-solid fa-sparkles"></i> ${esc(stageInfo.stage)}</span>
          <h2 class="result-age">${age.years} Tahun ${age.months} Bulan ${age.days} Hari</h2>
        </div>
      </div>
      <h3 style="margin:0 0 10px;font-family:'Nunito',sans-serif;">Fokus Stimulasi Harian</h3>
      <ul class="milestone-list">
        ${stageInfo.tips.map((tip) => `<li>${esc(tip)}</li>`).join("")}
      </ul>
      <div class="result-actions">
        <button type="button" class="btn btn-primary" id="copyMilestoneBtn">
          <i class="fa-regular fa-copy"></i>
          <span>Salin Ringkasan</span>
        </button>
        <a href="./mpasi.html" class="btn btn-secondary">
          <span>Lihat Ide MPASI</span>
          <i class="fa-solid fa-arrow-right"></i>
        </a>
      </div>
    `;

    const copyBtn = document.getElementById("copyMilestoneBtn");
    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        const text = `${summaryText}\n- ${stageInfo.tips.join("\n- ")}`;
        if (window.PIHub && window.PIHub.copyText) {
          window.PIHub.copyText(text, "Ringkasan milestone disalin");
        }
      });
    }
  }

  function initMilestone() {
    if (window.PIHub && window.PIHub.initHub) {
      window.PIHub.initHub({
        activeTab: "milestone",
        shareText: "Kalkulator Usia & Milestone Anak — ParentingInsight",
      });
    }

    const input = document.getElementById("birthDate");
    const form = document.getElementById("milestoneForm");
    if (!input || !form) return;

    const todayStr = new Date().toISOString().split("T")[0];
    input.max = todayStr;

    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      input.value = saved;
      renderResult(saved);
    } else {
      const defaultDate = new Date();
      defaultDate.setMonth(defaultDate.getMonth() - 8);
      const fallback = defaultDate.toISOString().split("T")[0];
      input.value = fallback;
      renderResult(fallback);
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!input.value) return;
      localStorage.setItem(STORAGE_KEY, input.value);
      renderResult(input.value);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initMilestone);
  } else {
    initMilestone();
  }
})();
