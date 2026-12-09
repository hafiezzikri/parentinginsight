(function () {
  const MILESTONE_DATA = [
    {
      maxMonths: 2,
      stage: "0–2 Bulan • Fase Newborn & Adaptasi",
      milestones: [
        "Merenspons suara lembut atau suara orang tua di dekatnya",
        "Mulai mempertahankan kontak mata singkat dan tersenyum sosial",
        "Latihan mengangkat kepala singkat saat tummy time dengan pengawasan",
      ],
      stimulation:
        "Ajak ngobrol sambil menatap wajahnya saat menyusui atau mengganti popok, serta lakukan tummy time singkat beberapa kali sehari.",
    },
    {
      maxMonths: 5,
      stage: "3–5 Bulan • Mulai Aktif Mengenali Sekitar",
      milestones: [
        "Berceloteh (cooing) dan tertawa saat diajak bercanda",
        "Berusaha meraih benda yang digantung atau didekatkan",
        "Mulai berguling dari tengkurap ke telentang atau sebaliknya",
      ],
      stimulation:
        "Gunakan mainan kontras tinggi atau soft book saat tummy time, dan balas setiap celoteh si Kecil agar ia belajar komunikasi dua arah.",
    },
    {
      maxMonths: 8,
      stage: "6–8 Bulan • Fase MPASI & Duduk Mandiri",
      milestones: [
        "Mulai duduk dengan atau tanpa topangan singkat",
        "Memindahkan benda dari satu tangan ke tangan lain",
        "Mengenali nama panggilan dan mulai siap mengenal tekstur MPASI",
      ],
      stimulation:
        "Perkenalkan makanan padat bergizi sesuai kesiapan anak, biarkan ia bereksplorasi menyentuh tekstur aman, dan bacakan buku bergambar.",
    },
    {
      maxMonths: 11,
      stage: "9–11 Bulan • Merangkak & Eksplorasi Aktif",
      milestones: [
        "Merangkak, menggeser tubuh, atau merambat berdiri sambil berpegangan",
        "Mengambil benda kecil dengan ujung jari (pincer grasp)",
        'Menirukan suku kata sederhana seperti "ba", "ma", atau "pa"',
      ],
      stimulation:
        "Sediakan ruang aman untuk merangkak dan merambat, latih finger food lembut, serta main cilukba untuk melatih object permanence.",
    },
    {
      maxMonths: 23,
      stage: "12–23 Bulan • Toddler & Langkah Pertama",
      milestones: [
        "Mulai berjalan mandiri dan menaiki tangga dengan bantuan",
        "Memahami instruksi sederhana 1 langkah dan menunjuk benda yang diinginkan",
        "Mulai mengucapkan kata bermakna dan meniru aktivitas harian Bunda/Ayah",
      ],
      stimulation:
        "Ajak jalan kaki santai, susun balok/ring donat, dan beri pilihan sederhana (misal memilih antara 2 baju atau 2 buah).",
    },
    {
      maxMonths: 999,
      stage: "2+ Tahun • Pra-Sekolah & Imajinasi Berkembang",
      milestones: [
        "Berlari, melompat dengan dua kaki, dan melempar bola lebih terarah",
        "Merangkai kalimat pendek dan menceritakan pengalaman sederhana",
        "Mulai bermain pura-pura (pretend play) dan belajar berbagi giliran",
      ],
      stimulation:
        "Ajak bermain peran (toko-tokoan, masak-masakan), mewarnai/menempel stiker, dan ajukan pertanyaan terbuka saat membaca cerita.",
    },
  ];

  let lastSummaryText = "";

  function formatInputDate(dateObj) {
    const y = dateObj.getFullYear();
    const m = String(dateObj.getMonth() + 1).padStart(2, "0");
    const d = String(dateObj.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  function parseLocalDate(yyyyMmDd) {
    const [y, m, d] = yyyyMmDd.split("-").map(Number);
    return new Date(y, m - 1, d);
  }

  function calculateAndRender(name, dobStr, notify) {
    const birth = parseLocalDate(dobStr);
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

    let years = today.getFullYear() - birth.getFullYear();
    let months = today.getMonth() - birth.getMonth();
    let days = today.getDate() - birth.getDate();

    if (days < 0) {
      months -= 1;
      const prevMonthLastDay = new Date(
        today.getFullYear(),
        today.getMonth(),
        0,
      ).getDate();
      days += prevMonthLastDay;
    }

    if (months < 0) {
      years -= 1;
      months += 12;
    }

    const totalMonths = Math.max(0, years * 12 + months);
    const diffMs = today.getTime() - birth.getTime();
    const totalDays = Math.max(0, Math.floor(diffMs / (1000 * 60 * 60 * 24)));
    const totalWeeks = Math.floor(totalDays / 7);

    const ageParts = [];
    if (years > 0) ageParts.push(`${years} tahun`);
    if (months > 0) ageParts.push(`${months} bulan`);
    if (days > 0 || ageParts.length === 0) ageParts.push(`${days} hari`);

    const childLabel = name ? `${name} • ` : "";
    const group =
      MILESTONE_DATA.find((item) => totalMonths <= item.maxMonths) ||
      MILESTONE_DATA[MILESTONE_DATA.length - 1];

    document.getElementById("stageBadge").textContent = group.stage;
    document.getElementById("ageMainDisplay").textContent =
      `${childLabel}${ageParts.join(" ")}`;
    document.getElementById("ageMetricsDisplay").textContent =
      `± ${totalMonths} bulan • ${totalWeeks} minggu • ${totalDays} hari`;

    const listEl = document.getElementById("milestoneList");
    listEl.innerHTML = group.milestones
      .map(
        (m) =>
          `<li><i class="fa-solid fa-circle-check"></i><span>${window.escapeHtml(m)}</span></li>`,
      )
      .join("");

    document.getElementById("stimulationText").textContent = group.stimulation;
    document.getElementById("milestoneResultBox").classList.remove("hidden");

    lastSummaryText = [
      `Usia ${name || "si Kecil"}: ${ageParts.join(" ")} (${group.stage})`,
      `Stimulasi: ${group.stimulation}`,
      `— ParentingInsight`,
    ].join("\n");

    if (notify) {
      window.showToast("Tahap tumbuh kembang berhasil dihitung & disimpan.");
    }
  }

  function handleCalculateMilestone(event) {
    event.preventDefault();
    const name = document.getElementById("childNameInput").value.trim();
    const dobStr = document.getElementById("childDobInput").value;

    if (!dobStr) {
      window.showToast("Silakan pilih tanggal lahir si Kecil terlebih dahulu.");
      return;
    }

    const dobDate = parseLocalDate(dobStr);
    const today = new Date();
    const todayMidnight = new Date(
      today.getFullYear(),
      today.getMonth(),
      today.getDate(),
    );

    if (dobDate > todayMidnight) {
      window.showToast("Tanggal lahir tidak boleh melebihi hari ini.");
      return;
    }

    if (window.ParentingStorage) {
      window.ParentingStorage.saveChildProfile({ name, dob: dobStr });
    }

    calculateAndRender(name, dobStr, true);
  }

  function copyMilestoneSummary() {
    if (!lastSummaryText) return;
    window.copyToClipboard(
      lastSummaryText,
      "Ringkasan usia & stimulasi disalin!",
    );
  }

  function clearChildData() {
    if (window.ParentingStorage) {
      window.ParentingStorage.saveChildProfile({ name: "", dob: "" });
    }
    document.getElementById("childNameInput").value = "";
    document.getElementById("childDobInput").value = "";
    document.getElementById("milestoneResultBox").classList.add("hidden");
    lastSummaryText = "";
    window.showToast("Data profil anak dihapus.");
  }

  document.addEventListener("DOMContentLoaded", () => {
    window.initGlobalHub({
      pageTitle: "Kalkulator Usia & Milestone — ParentingInsight",
      activeKey: "milestone",
      brandName: "ParentingInsight",
      tagline: "Sahabat Bunda & Ayah",
      subTagline: "Teman bertumbuh si Kecil tanpa drama",
      igHandle: "@parenting.bunda",
      igUrl: "https://instagram.com",
    });

    const todayStr = formatInputDate(new Date());
    const dobInput = document.getElementById("childDobInput");
    dobInput.max = todayStr;

    const saved = window.ParentingStorage
      ? window.ParentingStorage.getChildProfile()
      : { name: "", dob: "" };

    if (saved.name) {
      document.getElementById("childNameInput").value = saved.name;
    }
    if (saved.dob && saved.dob <= todayStr) {
      dobInput.value = saved.dob;
      calculateAndRender(saved.name, saved.dob, false);
    }

    document
      .getElementById("milestoneForm")
      .addEventListener("submit", handleCalculateMilestone);
    document
      .getElementById("copySummaryBtn")
      .addEventListener("click", copyMilestoneSummary);
    document
      .getElementById("clearChildDataBtn")
      .addEventListener("click", clearChildData);
  });
})();
