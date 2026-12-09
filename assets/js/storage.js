(function () {
  const KEYS = {
    CHILD_PROFILE: "pi_child_profile_v1",
    CHECKLISTS: "pi_checklists_v1",
    AFFILIATE: "pi_affiliate_v1",
    DIGITAL: "pi_digital_v1",
    ROADMAP: "pi_roadmap_v1",
  };

  const MPASI_RECIPES = [
    {
      title: "Bubur Hati Ayam Santan Gurih",
      age: "6-8",
      goal: "zat-besi",
      goalLabel: "Tinggi Zat Besi",
      desc: "Nasi tim saring + hati ayam + daun bayam + santan secukupnya untuk asupan zat besi harian.",
    },
    {
      title: "Puree Alpukat Pisang Keju",
      age: "6-8",
      goal: "bb-booster",
      goalLabel: "BB Booster",
      desc: "Alpukat matang + pisang + keju bayi untuk tambahan energi padat gizi.",
    },
    {
      title: "Nasi Tim Daging Sapi Cincang & Tahu",
      age: "9-11",
      goal: "zat-besi",
      goalLabel: "Tinggi Zat Besi",
      desc: "Nasi tim tekstur naik kelas dengan daging sapi cincang, tahu, dan kaldu alami.",
    },
    {
      title: "Perkedel Kentang Telur Puyuh",
      age: "9-11",
      goal: "anti-gtm",
      goalLabel: "Anti GTM",
      desc: "Kentang tumbuk + telur puyuh + daun bawang berbentuk finger food lembut.",
    },
    {
      title: "Nasi Gurih Salmon & Brokoli",
      age: "12+",
      goal: "bb-booster",
      goalLabel: "BB Booster",
      desc: "Nasi hangat dengan potongan ikan salmon, minyak wijen, dan brokoli kukus.",
    },
    {
      title: "Bola Nasi Ayam Keju Panggang",
      age: "12+",
      goal: "anti-gtm",
      goalLabel: "Anti GTM",
      desc: "Nasi kepal isi ayam suwir dan keju yang dipanggang agar mudah digenggam anak.",
    },
  ];

  const DEFAULT_CHECKLISTS = {
    diaper: [
      { text: "Popok sekali pakai / clodi (4–5 pcs)", done: false },
      { text: "Tisu basah & tisu kering", done: false },
      { text: "Perlak lipat / changing pad", done: false },
      { text: "2 stel baju ganti + kaos kaki", done: false },
      { text: "Kantong / wetbag baju kotor", done: false },
      { text: "Botol susu, termos air hangat & wadah MPASI", done: false },
      { text: "Minyak telon, krim ruam & hand sanitizer", done: false },
    ],
    imunisasi: [
      { text: "Usia 0 Bulan: Hepatitis B-0", done: false },
      { text: "Usia 1 Bulan: BCG & Polio 1", done: false },
      {
        text: "Usia 2 Bulan: DPT-HB-Hib 1, Polio 2, PCV 1, Rotavirus 1",
        done: false,
      },
      { text: "Usia 3 Bulan: DPT-HB-Hib 2, Polio 3, Rotavirus 2", done: false },
      { text: "Usia 9 Bulan: Campak-Rubella (MR) 1", done: false },
      { text: "Usia 12 Bulan: PCV 3 & Varisela", done: false },
    ],
  };

  const CALM_CARDS = [
    {
      quote:
        "“Anak tidak butuh orang tua yang sempurna; mereka butuh orang tua yang hadir dan mau belajar mendampingi.”",
      tip: "Tarik napas 4 detik, tahan 4 detik, buang napas perlahan 6 detik sebanyak 3 kali sebelum merespons.",
    },
    {
      quote:
        "“Rumah yang sedikit berantakan hari ini sering kali menjadi tanda anak sedang aktif bereksplorasi.”",
      tip: "Pilih 1 tugas terpenting saja dan beri jeda duduk tenang sebentar.",
    },
    {
      quote:
        "“Fase GTM dan jam tidur yang berubah akan berlalu. Bunda/Ayah sudah melakukan yang terbaik hari ini.”",
      tip: "Turunkan bahu yang tegang dan beri apresiasi singkat pada diri sendiri.",
    },
  ];

  const DEFAULT_AFFILIATE = [
    {
      id: "aff-1",
      code: "#01",
      category: "MPASI",
      name: "Slow Cooker Mini 0.7L Keramik",
      review:
        "Praktis masak bubur atau kaldu malam hari, pagi tinggal sajikan.",
      shopee: "https://shopee.co.id",
      tiktok: "https://www.tiktok.com",
    },
    {
      id: "aff-2",
      code: "#02",
      category: "Mainan Edukasi",
      name: "Wooden Montessori Busy Board",
      review: "Melatih motorik halus anak tanpa ketergantungan layar.",
      shopee: "https://shopee.co.id",
      tiktok: "https://www.tiktok.com",
    },
  ];

  const DEFAULT_DIGITAL = [
    {
      id: "dig-01",
      title: "Tracker Jadwal Tidur & Imunisasi Bayi",
      format: "PDF Printable • 6 Halaman",
      isFree: true,
      origPrice: "Rp 25.000",
      price: "GRATIS",
      desc: "Catatan harian jam tidur, makan/menyusu, dan jadwal imunisasi dasar.",
      highlights: [
        "Log Tidur & Makan",
        "Jadwal Imunisasi Dasar",
        "Format A4 Siap Cetak",
      ],
      link: "https://drive.google.com",
    },
    {
      id: "dig-02",
      title: "E-Book 30 Hari Resep MPASI Anti-GTM",
      format: "PDF E-Book • 52 Halaman",
      isFree: false,
      origPrice: "Rp 79.000",
      price: "Rp 39.000",
      desc: "Panduan menu harian 6–12+ bulan tinggi zat besi & BB booster.",
      highlights: [
        "30 Resep Harian",
        "Panduan Tekstur Bertahap",
        "Daftar Belanja Mingguan",
      ],
      link: "https://lynk.id",
    },
  ];

  const DEFAULT_ROADMAP = [
    {
      phase: "Fase 1: Fokus Tools Gratis & Bio IG",
      tasks: [
        {
          text: "Arahkan viewers IG ke Kalkulator Usia & Menu MPASI gratis",
          done: false,
        },
        {
          text: "Sematkan link web di Bio IG dengan ajakan yang jelas",
          done: false,
        },
      ],
    },
    {
      phase: "Fase 2: Katalog Racun IG & E-Book",
      tasks: [
        {
          text: "Cantumkan kode produk (misal #01) di konten rekomendasi",
          done: false,
        },
        {
          text: "Bagikan cuplikan manfaat E-Book/Printable secara berkala",
          done: false,
        },
      ],
    },
  ];

  function readJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : clone(fallback);
    } catch (_) {
      return clone(fallback);
    }
  }

  function writeJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (_) {}
  }

  function clone(val) {
    return JSON.parse(JSON.stringify(val));
  }

  window.ParentingStorage = {
    keys: KEYS,
    getChildProfile() {
      return readJson(KEYS.CHILD_PROFILE, { name: "", dob: "" });
    },
    saveChildProfile(profile) {
      writeJson(KEYS.CHILD_PROFILE, profile);
    },
    getMpasiRecipes() {
      return clone(MPASI_RECIPES);
    },
    getChecklists() {
      return readJson(KEYS.CHECKLISTS, DEFAULT_CHECKLISTS);
    },
    saveChecklists(data) {
      writeJson(KEYS.CHECKLISTS, data);
    },
    getCalmCards() {
      return clone(CALM_CARDS);
    },
    getAffiliate() {
      return readJson(KEYS.AFFILIATE, DEFAULT_AFFILIATE);
    },
    saveAffiliate(list) {
      writeJson(KEYS.AFFILIATE, list);
    },
    resetAffiliate() {
      const fresh = clone(DEFAULT_AFFILIATE);
      writeJson(KEYS.AFFILIATE, fresh);
      return fresh;
    },
    getDigital() {
      return readJson(KEYS.DIGITAL, DEFAULT_DIGITAL);
    },
    saveDigital(list) {
      writeJson(KEYS.DIGITAL, list);
    },
    resetDigital() {
      const fresh = clone(DEFAULT_DIGITAL);
      writeJson(KEYS.DIGITAL, fresh);
      return fresh;
    },
    getRoadmap() {
      return readJson(KEYS.ROADMAP, DEFAULT_ROADMAP);
    },
    saveRoadmap(data) {
      writeJson(KEYS.ROADMAP, data);
    },
  };
})();
