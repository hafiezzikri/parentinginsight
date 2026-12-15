(function () {
  const CALM_CARDS = [
    {
      id: "CC-01",
      mood: "tantrum",
      moodLabel: "Lagi Tantrum",
      affirmation:
        "Anak tidak sedang 'melawan' saya—ia sedang kewalahan oleh emosi yang belum bisa ia kelola sendiri.",
      resetStep:
        "Tarik napas 4 detik, buang pelan 6 detik, dan turunkan bahu yang menegang sebelum merespons.",
      childScript:
        "Bunda/Ayah ada di sini. Kamu lagi kesal banget ya, nggak apa-apa, kita tenangkan dulu pelan-pelan.",
    },
    {
      id: "CC-02",
      mood: "tantrum",
      moodLabel: "Lagi Tantrum",
      affirmation:
        "Tetap tenang di tengah badai emosi anak adalah jangkar terkuat yang bisa kita berikan hari ini.",
      resetStep:
        "Pastikan jarak aman agar anak tidak terluka, lalu diamkan 15 detik tanpa memberi ceramah panjang.",
      childScript:
        "Boleh marah atau sedih, tapi memukul dan melempar nggak boleh. Tangan ini buat saling jaga ya.",
    },
    {
      id: "CC-03",
      mood: "burnout",
      moodLabel: "Lagi Kewalahan",
      affirmation:
        "Merasa lelah dan ingin rehat sejenak bukan berarti menjadi orang tua yang kurang sayang.",
      resetStep:
        "Letakkan HP sejenak, minum segelas air putih, dan rasakan telapak kaki menapak di lantai.",
      childScript:
        "Bunda/Ayah istirahat sebentar ya, duduk di dekatmu sambil tarik napas pelan.",
    },
    {
      id: "CC-04",
      mood: "burnout",
      moodLabel: "Lagi Kewalahan",
      affirmation:
        "Hari yang 'cukup baik' dan penuh kehangatan jauh lebih berarti daripada kesempurnaan yang melelahkan.",
      resetStep:
        "Pilih 1 hal paling penting saja untuk beres hari ini; sisanya boleh ditunda ke waktu yang lebih luang.",
      childScript:
        "Hari ini kita main pelan-pelan aja ya, yang penting kita bareng-bareng dan aman.",
    },
    {
      id: "CC-05",
      mood: "gtm",
      moodLabel: "Drama Makan / GTM",
      affirmation:
        "Nafsu makan anak naik-turun itu wajar; tugas kita menyiapkan makanan bergizi, bukan memaksa tiap suapan.",
      resetStep:
        "Lepaskan ekspektasi porsi habis; beri jeda tenang tanpa drama kejar-kejaran atau ancaman.",
      childScript:
        "Menunya sudah siap nih. Kalau perutnya belum mau banyak, nggak apa-apa, kita coba lagi di jam makan berikutnya.",
    },
    {
      id: "CC-06",
      mood: "gtm",
      moodLabel: "Drama Makan / GTM",
      affirmation:
        "Makan bersama dalam suasana hangat membangun hubungan sehat anak dengan makanan.",
      resetStep:
        "Singkirkan distraksi layar jika memungkinkan, lalu fokus pada obrolan ringan yang menyenangkan.",
      childScript:
        "Yuk duduk bareng dulu, kita cium aroma makanannya dan rasakan teksturnya pelan-pelan.",
    },
    {
      id: "CC-07",
      mood: "bedtime",
      moodLabel: "Drama Tidur",
      affirmation:
        "Menjelang tidur anak sering butuh ekstra kedekatan karena seharian penuh menyerap hal baru.",
      resetStep:
        "Redupkan lampu, turunkan volume suara, dan perlambat gerakan tubuh agar sinyal istirahat muncul.",
      childScript:
        "Waktunya badan istirahat ya sayang. Mata merem pelan, Bunda/Ayah nemenin di sampingmu.",
    },
    {
      id: "CC-08",
      mood: "bedtime",
      moodLabel: "Drama Tidur",
      affirmation:
        "Konsistensi kecil setiap malam jauh lebih membantu daripada terburu-buru mengejar jam tidur.",
      resetStep:
        "Ambil satu napas panjang tiap kali anak bangun atau berguling lagi, tanpa menyalakan lampu terang.",
      childScript:
        "Sudah malam, waktunya bobo lagi. Peluk dulu sebentar, lalu kita pejamkan mata ya.",
    },
  ];

  let activeMood = "all";
  let filteredCards = [];
  let currentCard = null;

  function safeEscapeHtml(value) {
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

  function safeCopyText(text, successMessage) {
    if (typeof window.copyToClipboard === "function") {
      window.copyToClipboard(text, successMessage);
      return;
    }
    if (
      navigator.clipboard &&
      typeof navigator.clipboard.writeText === "function"
    ) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
  }

  function getFilteredCards() {
    if (activeMood === "all") return CALM_CARDS.slice();
    return CALM_CARDS.filter((card) => card.mood === activeMood);
  }

  function formatForStory(card) {
    return [
      `🌿 Parenting Calm Card (${card.moodLabel})`,
      `"${card.affirmation}"`,
      `• Jeda 30 detik: ${card.resetStep}`,
      `• Kalimat lembut: "${card.childScript}"`,
      `@pareinsight`,
    ].join("\n\n");
  }

  function formatForNote(card) {
    return [
      `Calm Card [${card.id}] — ${card.moodLabel}`,
      `Affirmation: ${card.affirmation}`,
      `Jeda 30 Detik: ${card.resetStep}`,
      `Kalimat ke Anak: ${card.childScript}`,
      `— ParentingInsight (@pareinsight)`,
    ].join("\n");
  }

  function renderMiniList() {
    const listEl = document.getElementById("calmCardList");
    if (!listEl) return;

    listEl.innerHTML = filteredCards
      .map((card) => {
        const selectedClass =
          currentCard && currentCard.id === card.id ? " is-selected" : "";
        return `
          <button
            type="button"
            class="calm-mini-card${selectedClass}"
            data-id="${safeEscapeHtml(card.id)}"
          >
            <span class="calm-mini-tag">${safeEscapeHtml(card.moodLabel)}</span>
            <div class="calm-mini-quote">${safeEscapeHtml(card.affirmation)}</div>
          </button>
        `;
      })
      .join("");

    listEl.querySelectorAll(".calm-mini-card").forEach((btn) => {
      btn.addEventListener("click", () => {
        const pickedId = btn.getAttribute("data-id");
        const found = filteredCards.find((item) => item.id === pickedId);
        if (found) {
          selectCard(found);
        }
      });
    });
  }

  function selectCard(card) {
    currentCard = card;

    const badgeEl = document.getElementById("calmMoodBadge");
    const codeEl = document.getElementById("calmCardCode");
    const affEl = document.getElementById("calmAffirmation");
    const resetEl = document.getElementById("calmResetStep");
    const scriptEl = document.getElementById("calmChildScript");
    const counterEl = document.getElementById("calmCardCounter");

    if (badgeEl) badgeEl.textContent = card.moodLabel;
    if (codeEl) codeEl.textContent = `Kartu ${card.id}`;
    if (affEl) affEl.textContent = `“${card.affirmation}”`;
    if (resetEl) resetEl.textContent = card.resetStep;
    if (scriptEl) scriptEl.textContent = `“${card.childScript}”`;

    if (counterEl) {
      const idx = filteredCards.findIndex((item) => item.id === card.id);
      counterEl.textContent = `Kartu ${idx + 1} dari ${filteredCards.length}`;
    }

    renderMiniList();
  }

  function pickNextCard() {
    filteredCards = getFilteredCards();
    if (filteredCards.length === 0) return;

    if (filteredCards.length === 1) {
      selectCard(filteredCards[0]);
      return;
    }

    const candidates = currentCard
      ? filteredCards.filter((item) => item.id !== currentCard.id)
      : filteredCards;

    const next = candidates[Math.floor(Math.random() * candidates.length)];
    selectCard(next);
  }

  function setupMoodChips() {
    document.querySelectorAll("#calmMoodChipGroup .chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        activeMood = chip.getAttribute("data-mood") || "all";
        document
          .querySelectorAll("#calmMoodChipGroup .chip")
          .forEach((c) => c.classList.toggle("active", c === chip));

        filteredCards = getFilteredCards();
        if (filteredCards.length > 0) {
          selectCard(filteredCards[0]);
        }
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    if (typeof window.initGlobalHub === "function") {
      window.initGlobalHub({
        pageTitle: "Parenting Calm Card — ParentingInsight",
        activeKey: "calm",
        brandName: "ParentingInsight",
        tagline: "Sahabat Bunda & Ayah",
        subTagline: "Teman bertumbuh si Kecil tanpa drama",
        igHandle: "@pareinsight",
        igUrl: "https://www.instagram.com/pareinsight",
        showIgBanner: false,
      });
    }

    setupMoodChips();
    filteredCards = getFilteredCards();
    if (filteredCards.length > 0) {
      selectCard(filteredCards[0]);
    }

    const nextBtn = document.getElementById("nextCalmCardBtn");
    if (nextBtn) {
      nextBtn.addEventListener("click", pickNextCard);
    }

    const copyStoryBtn = document.getElementById("copyCalmStoryBtn");
    if (copyStoryBtn) {
      copyStoryBtn.addEventListener("click", () => {
        if (!currentCard) return;
        safeCopyText(formatForStory(currentCard), "Teks Story IG disalin!");
      });
    }

    const copyNoteBtn = document.getElementById("copyCalmNoteBtn");
    if (copyNoteBtn) {
      copyNoteBtn.addEventListener("click", () => {
        if (!currentCard) return;
        safeCopyText(formatForNote(currentCard), "Catatan Calm Card disalin!");
      });
    }
  });
})();
