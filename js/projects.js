(() => {
  const modalEl = document.getElementById("project-modal");
  const modalTitleEl = document.getElementById("modal-project-title");
  const modalSubtitleEl = document.getElementById("modal-project-subtitle");
  const modalIconEl = document.getElementById("modal-project-icon");
  const modalLinksEl = document.getElementById("modal-project-links");
  const modalCloseBtn = document.getElementById("modal-close-btn");

  const viewFizyoEl = document.getElementById("modal-view-fizyocore");
  const viewWardrobeEl = document.getElementById("modal-view-wardrobe");
  const viewSimpleEl = document.getElementById("modal-view-simple");
  const simpleBodyEl = document.getElementById("simple-modal-body");

  const fcActiveImg = document.getElementById("fc-active-img");
  const fcScreenTitle = document.getElementById("fc-screen-title");
  const fcScreenCaption = document.getElementById("fc-screen-caption");
  const fcScreenCounter = document.getElementById("fc-screen-counter");
  const fcThumbsEl = document.getElementById("fc-thumbs");
  const fcPrevBtn = document.getElementById("fc-prev-screen");
  const fcNextBtn = document.getElementById("fc-next-screen");
  const fcRoleTabs = Array.from(document.querySelectorAll(".fc-role-tab"));
  const fcRolePanel = document.getElementById("fc-role-panel");
  const fizyoShellEl = document.getElementById("fizyocore-shell");

  /* Wardrobe App Modal Elements */
  const wdLabTabs = Array.from(document.querySelectorAll("[data-wd-lab]"));
  const wdModuleTabs = Array.from(document.querySelectorAll("[data-wd-module]"));
  const wdLabSegEl = document.getElementById("wd-lab-segmentation");
  const wdLabRecEl = document.getElementById("wd-lab-recommendation");
  const wdModulePanel = document.getElementById("wd-module-panel");
  const wdCompareStage = document.getElementById("wd-compare-stage");
  const wdCompareRange = document.getElementById("wd-compare-range");
  const wdSplitReadout = document.getElementById("wd-split-readout");
  const wdSeasonPills = Array.from(document.querySelectorAll("[data-wd-season]"));
  const wdOccasionPills = Array.from(document.querySelectorAll("[data-wd-occasion]"));
  const wdOutfitGrid = document.getElementById("wd-outfit-grid");
  const wdHarmonyBar = document.getElementById("wd-harmony-bar");
  const wdOutfitCounter = document.getElementById("wd-outfit-counter");
  const wdGenerateBtn = document.getElementById("wd-generate-btn");

  if (!modalEl) return;

  const getLang = () =>
    window.SiteI18n ? window.SiteI18n.getLang() : "en";

  const FIZYOCORE_SCREENS = [
    {
      src: "assets/projects/fizyocore/screen-01-client-home.jpg",
      short: { en: "Client", tr: "Danışan" },
      title: { en: "Client Dashboard", tr: "Danışan Ana Sayfası" },
      caption: {
        en: "Displays active Pilates/physiotherapy package, remaining sessions, make-up rights, assigned physiotherapist, and upcoming appointment.",
        tr: "Aktif pilates/fizyoterapi paketi, kalan seans sayısı, telafi hakları, sorumlu fizyoterapist ve sıradaki seans bilgilerini tek ekranda sunar.",
      },
    },
    {
      src: "assets/projects/fizyocore/screen-02-calendar.jpg",
      short: { en: "Calendar", tr: "Takvim" },
      title: { en: "Detailed Session Calendar", tr: "Detaylı Seans Takvimi" },
      caption: {
        en: "Monthly color-coded session calendar distinguishing attended, missed, make-up, and scheduled classes with overall completion percentage.",
        tr: "Gidildi, gidilmedi, telafi ve planlandı durumlarını renk kodlarıyla ayıran aylık seans takvimi ve tamamlanma yüzdesi.",
      },
    },
    {
      src: "assets/projects/fizyocore/screen-03-trends.jpg",
      short: { en: "Trends", tr: "Grafikler" },
      title: { en: "Monthly Progress Charts", tr: "Aylık Gelişim Grafiği" },
      caption: {
        en: "Interactive SVG trend curves tracking weight, waist, hip, chest, and arm circumference changes across measurement periods.",
        tr: "Kilo, bel, kalça, göğüs ve kol ölçümlerindeki dönemsel değişimi görselleştiren etkileşimli SVG gelişim grafikleri.",
      },
    },
    {
      src: "assets/projects/fizyocore/screen-04-qr.jpg",
      short: { en: "QR Scan", tr: "QR Okut" },
      title: { en: "Camera QR Check-In", tr: "Kamera ile QR Yoklama" },
      caption: {
        en: "Instant camera-based QR scanner verifying attendance against the physiotherapist's live session QR code and syncing remaining balances.",
        tr: "Fizyoterapist ekranındaki canlı QR kodu kamerayla tarayarak yoklamayı saniyeler içinde onaylayan ve bakiyeyi güncelleyen ekran.",
      },
    },
    {
      src: "assets/projects/fizyocore/screen-05-physio-home.jpg",
      short: { en: "Physio", tr: "Fizyoterapist" },
      title: { en: "Physiotherapist Panel", tr: "Fizyoterapist Paneli" },
      caption: {
        en: "Dedicated staff workspace showing daily sessions, active client & group counts, monthly calendar dots, payouts, and live QR generation.",
        tr: "Günlük seanslar, aktif danışan/grup sayıları, aylık takvim, hakediş takibi ve anlık seans QR kodu üretimini birleştiren eğitmen paneli.",
      },
    },
    {
      src: "assets/projects/fizyocore/screen-06-measurements.jpg",
      short: { en: "Metrics", tr: "Ölçümler" },
      title: { en: "Body Measurement History", tr: "Ölçüm Karşılaştırma Kartları" },
      caption: {
        en: "Full anatomical measurement cards with period-over-period deltas (cm / kg) and physiotherapist clinical progress notes.",
        tr: "Göğüs, bel, kalça, kilo ve ekstremite ölçümlerini önceki ayla fark değerleri ve fizyoterapist klinik notlarıyla birlikte listeler.",
      },
    },
    {
      src: "assets/projects/fizyocore/screen-07-discover.jpg",
      short: { en: "Discover", tr: "Keşfet" },
      title: { en: "Guest Discover & Services", tr: "Keşfet ve Hizmetlerimiz" },
      caption: {
        en: "Public storefront showcasing clinic services, free initial assessments, popular session packages, and quick studio contact.",
        tr: "Ücretsiz ön görüşme, klinik fizyoterapi hizmetleri ve popüler seans paketlerini ziyaretçilere tanıtan vitrin ekranı.",
      },
    },
  ];

  const FIZYOCORE_ROLES = {
    client: {
      screenIndex: 0,
      en: {
        title: "Client Experience (Danışan Paneli)",
        items: [
          "Live overview of active packages, remaining sessions, completed counts, and make-up rights.",
          "One-tap camera QR scanner to check into studio sessions in seconds.",
          "Interactive monthly body measurement trend charts & full attendance calendar.",
          "Personal profile, health history survey, and Apple Sign-In / email authentication.",
        ],
      },
      tr: {
        title: "Danışan Paneli",
        items: [
          "Aktif paketler, kalan seanslar, tamamlanan ders sayısı ve telafi haklarının anlık görünümü.",
          "Tek dokunuşla kamera QR tarayıcısı üzerinden stüdyo seanslarına saniyeler içinde giriş.",
          "Etkileşimli aylık vücut ölçümü trend grafikleri ve renk kodlu seans takvimi.",
          "Kişisel profil, sağlık anketi geçmişi ve Apple ile Giriş / e-posta kimlik doğrulaması.",
        ],
      },
    },
    physio: {
      screenIndex: 4,
      en: {
        title: "Physiotherapist Workspace (Fizyoterapist Paneli)",
        items: [
          "Daily and monthly session schedule with active client & group class rosters.",
          "Dynamic per-session QR code generator & manual attendance verification modal.",
          "Client health history review, circumference measurement logging, and progress notes.",
          "Personal monthly payout dashboard tracking individual & group session earnings.",
        ],
      },
      tr: {
        title: "Fizyoterapist Paneli",
        items: [
          "Günlük ve aylık seans programı, aktif danışan listesi ve grup dersi oluşturma.",
          "Seansa özel dinamik QR kod üretimi ve anlık yoklama onay ekranı.",
          "Danışan sağlık geçmişi inceleme, çevre ölçümü girişi ve klinik gelişim notları.",
          "Bireysel ve grup seanslarına göre aylık hakediş takip ekranı.",
        ],
      },
    },
    admin: {
      screenIndex: 5,
      en: {
        title: "Clinic Administration (Yönetici Paneli)",
        items: [
          "Full clinic oversight: client & physiotherapist onboarding, package catalog & assignments.",
          "Automated physiotherapist payout calculation with formatted PDF report viewer & export.",
          "Pending absence approvals, group class merging, and financial analytics.",
          "System-wide activity & audit logs for transparent studio operations.",
        ],
      },
      tr: {
        title: "Yönetici Paneli",
        items: [
          "Uçtan uca klinik yönetimi: danışan ve fizyoterapist ekleme, paket tanımlama ve atama.",
          "Otomatik fizyoterapist hakediş hesaplama, uygulama içi PDF önizleme ve dışa aktarım.",
          "Bekleyen devamsızlık onayları, grup birleştirme ve klinik finans takibi.",
          "Şeffaf operasyon yönetimi için sistem genelinde işlem ve aktivite logları.",
        ],
      },
    },
    guest: {
      screenIndex: 6,
      en: {
        title: "Guest & Discover Mode (Keşfet)",
        items: [
          "Public browse experience for prospective clients before registering.",
          "Interactive services slider (Reformer Pilates, Clinical Physiotherapy, Free Assessment).",
          "Popular session packages overview and direct studio contact screen.",
        ],
      },
      tr: {
        title: "Ziyaretçi ve Keşfet Deneyimi",
        items: [
          "Kayıt olmadan önce stüdyoyu tanımak isteyen ziyaretçiler için açık keşfet akışı.",
          "Etkileşimli hizmetler vitrini (Ücretsiz Ön Görüşme, Reformer Pilates, Klinik Fizyoterapi).",
          "Popüler seans paketleri ve stüdyoya doğrudan ulaşım sağlayan iletişim ekranı.",
        ],
      },
    },
  };

  const PROJECTS_META = {
    fizyocore: {
      type: "fizyocore",
      title: "FizyoCore",
      icon: "assets/projects/fizyocore/icon.webp",
      subtitle: {
        en: "Clinic & Session Management Mobile App · v1.1.0",
        tr: "Klinik ve Seans Yönetimi Mobil Uygulaması · v1.1.0",
      },
      links: [
        {
          label: { en: "App Store", tr: "App Store" },
          url: "https://apps.apple.com/tr/app/fizyocore/id6833187890",
          primary: true,
        },
        {
          label: { en: "GitHub", tr: "GitHub" },
          url: "https://github.com/kutayoren1/FizyoCore-App",
          primary: false,
        },
      ],
    },
    soccermatch: {
      type: "simple",
      title: "SoccerMatch Scheduler",
      icon: null,
      subtitle: {
        en: "Cloud-Based Web Application · HTML, CSS, JavaScript, AWS",
        tr: "Bulut Tabanlı Web Uygulaması · HTML, CSS, JavaScript, AWS",
      },
      links: [],
      notice: {
        en: "Detailed screenshots and full technical breakdown will be added here soon.",
        tr: "Detaylı ekran görüntüleri ve kapsamlı teknik inceleme yakında buraya eklenecek.",
      },
      summary: {
        en: "Cloud-deployed web application designed for organizing football matches with clean authentication flows, an interactive match scheduler, and a live ranking dashboard.",
        tr: "Futbol maçlarını organize etmek için temiz giriş/kayıt akışları, etkileşimli maç zamanlayıcı ve sıralama paneliyle geliştirilmiş bulut tabanlı web uygulaması.",
      },
      bullets: {
        en: [
          "Developed the frontend with HTML, CSS and JavaScript, focusing on a clean, user-friendly interface.",
          "Designed and implemented Login, Registration and Dashboard pages including a scheduler and ranking system.",
          "Contributed to AWS cloud configuration, setting up and integrating Amazon EC2 and Amazon RDS.",
          "Collaborated on system architecture, database structure, backend integration and end-to-end testing.",
        ],
        tr: [
          "HTML, CSS ve JavaScript ile sade ve kullanıcı dostu bir arayüze odaklanarak frontend geliştirmesini gerçekleştirdim.",
          "Zamanlayıcı ve sıralama sistemi içeren Giriş, Kayıt ve Kontrol Paneli (Dashboard) sayfalarını tasarlayıp geliştirdim.",
          "Amazon EC2 ve Amazon RDS servislerinin kurulumu ve entegrasyonu dahil AWS bulut yapılandırmasına katkı sağladım.",
          "Sistem mimarisi, veritabanı yapısı, backend entegrasyonu ve sistem test süreçlerinde ekip içinde görev aldım.",
        ],
      },
      stack: ["HTML5", "CSS3", "JavaScript", "Amazon EC2", "Amazon RDS", "Cloud Architecture"],
    },
    wardrobe: {
      type: "wardrobe",
      title: "Wardrobe App",
      icon: "assets/projects/wardrobe/icon.svg",
      subtitle: {
        en: "AI-Powered Digital Wardrobe & Outfit Recommendation · METU",
        tr: "Yapay Zekâ Tabanlı Dijital Gardırop ve Kombin Öneri Uygulaması · ODTÜ",
      },
      links: [
        {
          label: { en: "Promo Video", tr: "Tanıtım Videosu" },
          url: "https://www.youtube.com/watch?v=GF8p3vRmEyg",
          primary: true,
          icon: "play",
        },
      ],
    },
  };

  /* =========================================================
     Wardrobe App — Contribution Details & Live Itten Rule Engine
     ========================================================= */
  const WARDROBE_MODULES = {
    segmentation: {
      en: {
        title: "Clothing Image Segmentation Pipeline (My Focus #1)",
        items: [
          "Built the deep-learning foreground extraction pipeline using PyTorch IS-Net (ISNetDIS) running at 1024×1024 inference resolution with bilinear mask upsampling back to native photo dimensions.",
          "Implemented min-max mask normalization, optional Gaussian edge smoothing, and binary thresholding (>= 128) to cleanly strip room backgrounds and hangers.",
          "Generated transparent RGBA garment cutouts for the digital wardrobe UI alongside white-background foreground images feeding EfficientNet-B0 (10 garment classes) and K-Means color detection.",
          "Deployed the segmentation & analysis service on FastAPI (POST /analyze) using async threadpool inference (run_in_threadpool) for responsive mobile uploads.",
        ],
      },
      tr: {
        title: "Görüntü Segmentasyonu Pipeline'ı (Sorumluluk Alanım #1)",
        items: [
          "PyTorch tabanlı IS-Net (ISNetDIS) mimarisiyle 1024×1024 çözünürlükte çıkarım yapan ve tahmin edilen maskeyi bilineer interpolasyonla orijinal boyuta ölçekleyen kıyafet ayrıştırma pipeline'ını geliştirdim.",
          "Karmaşık arka planları ve askıları temiz şekilde ayırmak için min-max maske normalizasyonu, opsiyonel Gaussian kenar yumuşatma ve ikili eşikleme (>= 128) adımlarını uyguladım.",
          "Mobil gardırop arayüzü için şeffaf RGBA kıyafet çıktısı üretirken; beyaz arka planlı ön plan görselini EfficientNet-B0 (10 sınıf) sınıflandırma ve K-Means renk analizi aşamalarına aktardım.",
          "Segmentasyon ve analiz servisini mobil istekleri bloklamamak adına FastAPI (POST /analyze) üzerinde asenkron threadpool (run_in_threadpool) ile yayına aldım.",
        ],
      },
    },
    recommendation: {
      en: {
        title: "Rule-Based Outfit Recommendation Engine (My Focus #2)",
        items: [
          "Engineered a deterministic outfit recommendation engine grounded in Johannes Itten's 'The Art of Color' compatibility matrix across 20 base colors (with black, white, and gray pairing broadly).",
          "Implemented perceptual color normalization converting detected garment colors from sRGB into CIE Lab color space and matching each shade to its closest base color via CIEDE2000 (delta_e_cie2000).",
          "Built context filtering across 4 seasons (summer, spring, autumn, winter) and 7 occasions (casual, formal, party, date, sport, sleepover, beach) to assemble 1-piece (Dress), 2-piece (Top + Bottom), or 3-piece (Top + Bottom + Outerwear) outfits.",
          "Enforced pairwise color compatibility across every garment in a set, tracked previous_outfits to avoid duplicate suggestions, and deployed the engine as a Flask microservice (POST /recommend-outfit).",
        ],
      },
      tr: {
        title: "Kural Tabanlı Kombin Öneri Motoru (Sorumluluk Alanım #2)",
        items: [
          "Johannes Itten'ın 'The Art of Color' eserindeki renk uyumu ilkelerine dayalı, 20 temel renk (ve nötr siyah, beyaz, gri tonlar) arasında deterministik uyum matrisiyle çalışan öneri motorunu tasarladım.",
          "Algılanan detaylı kıyafet renklerini sRGB'den CIE Lab renk uzayına dönüştürüp CIEDE2000 (delta_e_cie2000) algısal renk mesafesiyle en yakın temel renge eşleyen normalizasyon katmanını yazdım.",
          "4 mevsim (yaz, ilkbahar, sonbahar, kış) ve 7 ortam (günlük, resmi, parti, buluşma, spor, ev, plaj) filtresiyle 1 parçalı (Elbise), 2 parçalı (Üst + Alt) veya 3 parçalı (Üst + Alt + Dış Giyim) kombinler ürettim.",
          "Kombindeki her parça çiftinin Itten renk uyumu kurallarını sağlamasını doğruladım; previous_outfits takibiyle tekrarlı önerileri önleyip motoru Flask mikroservisi (POST /recommend-outfit) olarak sundum.",
        ],
      },
    },
  };

  /* Exact Johannes Itten Color Compatibility Matrix from outfit_recommendation_v2.py */
  const ITTEN_COMPAT = {
    red: ["blue", "cyan", "green", "orange", "pink"],
    green: ["blue", "cyan", "magenta", "red", "yellow"],
    blue: ["cyan", "green", "magenta", "red", "yellow", "orange"],
    yellow: ["blue", "cyan", "green", "magenta", "orange"],
    cyan: ["blue", "green", "magenta", "red", "yellow"],
    magenta: ["blue", "cyan", "green", "pink", "yellow"],
    black: ["beige", "blue", "brown", "cyan", "gold", "gray", "green", "magenta", "maroon", "navy", "olive", "orange", "pink", "purple", "red", "silver", "teal", "white", "yellow"],
    white: ["beige", "black", "blue", "brown", "cyan", "gold", "gray", "green", "magenta", "maroon", "navy", "olive", "orange", "pink", "purple", "red", "silver", "teal", "yellow"],
    gray: ["beige", "black", "blue", "brown", "cyan", "gold", "green", "magenta", "maroon", "navy", "olive", "orange", "pink", "purple", "red", "silver", "teal", "white", "yellow"],
    orange: ["blue", "cyan", "magenta", "red", "yellow"],
    brown: ["blue", "cyan", "green", "orange", "pink"],
    purple: ["blue", "cyan", "green", "pink", "yellow"],
    pink: ["blue", "cyan", "green", "magenta", "orange"],
    navy: ["blue", "cyan", "green", "red", "yellow"],
    olive: ["blue", "cyan", "green", "magenta", "orange"],
    teal: ["blue", "green", "magenta", "red", "yellow"],
    maroon: ["blue", "cyan", "green", "orange", "pink"],
    beige: ["blue", "cyan", "green", "magenta", "orange"],
    gold: ["blue", "cyan", "magenta", "orange", "yellow"],
    silver: ["blue", "cyan", "green", "orange", "pink"],
  };

  function areIttenCompatible(c1, c2) {
    return (
      (ITTEN_COMPAT[c1] && ITTEN_COMPAT[c1].includes(c2)) ||
      (ITTEN_COMPAT[c2] && ITTEN_COMPAT[c2].includes(c1))
    );
  }

  /* Sample Virtual Wardrobe Dataset for Interactive Live Demo */
  const DEMO_WARDROBE = [
    // Tops
    { id: "t1", role: "top", shape: "shirt", name: { en: "Sage Shirt", tr: "Adaçayı Gömlek" }, detected: "sage", base: "green", hex: "#7c947b", seasons: ["summer", "spring", "autumn"], styles: ["casual", "date"] },
    { id: "t2", role: "top", shape: "tshirt", name: { en: "Ivory Tee", tr: "Krem Tişört" }, detected: "ivory", base: "white", hex: "#ecebe4", seasons: ["summer", "spring", "autumn", "winter"], styles: ["casual", "sport", "date"] },
    { id: "t3", role: "top", shape: "shirt", name: { en: "Oxford Shirt", tr: "Oxford Gömlek" }, detected: "steelblue", base: "blue", hex: "#4a76a8", seasons: ["spring", "autumn", "winter", "summer"], styles: ["formal", "date", "casual"] },
    { id: "t4", role: "top", shape: "hoodie", name: { en: "Charcoal Hoodie", tr: "Antrasit Hoodie" }, detected: "dimgray", base: "gray", hex: "#5a606c", seasons: ["autumn", "winter", "spring"], styles: ["casual", "sport"] },
    { id: "t5", role: "top", shape: "shirt", name: { en: "Crisp White Shirt", tr: "Beyaz Gömlek" }, detected: "snow", base: "white", hex: "#f1f3f5", seasons: ["summer", "spring", "autumn", "winter"], styles: ["formal", "date"] },
    { id: "t6", role: "top", shape: "tshirt", name: { en: "Jet Black Polo", tr: "Siyah Polo" }, detected: "onyx", base: "black", hex: "#262a34", seasons: ["summer", "spring", "autumn"], styles: ["casual", "date", "formal"] },
    { id: "t7", role: "top", shape: "tshirt", name: { en: "Cobalt Dry-Fit", tr: "Kobalt Tişört" }, detected: "royalblue", base: "blue", hex: "#3c6ee8", seasons: ["summer", "spring", "autumn", "winter"], styles: ["sport"] },
    { id: "t8", role: "top", shape: "hoodie", name: { en: "Burgundy Knit", tr: "Bordo Triko" }, detected: "darkred", base: "maroon", hex: "#7d2638", seasons: ["autumn", "winter"], styles: ["formal", "date", "casual"] },
    { id: "t9", role: "top", shape: "tshirt", name: { en: "Olive Crewneck", tr: "Zeytin Tişört" }, detected: "olivedrab", base: "olive", hex: "#6b7a40", seasons: ["summer", "spring", "autumn"], styles: ["casual", "sport"] },

    // Bottoms
    { id: "b1", role: "bottom", shape: "pants", name: { en: "Sand Chinos", tr: "Bej Chino" }, detected: "wheat", base: "beige", hex: "#d6c7a9", seasons: ["summer", "spring", "autumn"], styles: ["casual", "date", "formal"] },
    { id: "b2", role: "bottom", shape: "pants", name: { en: "Midnight Trousers", tr: "Lacivert Pantolon" }, detected: "midnightblue", base: "navy", hex: "#24345c", seasons: ["spring", "autumn", "winter", "summer"], styles: ["formal", "date", "casual"] },
    { id: "b3", role: "bottom", shape: "shorts", name: { en: "Onyx Shorts", tr: "Siyah Şort" }, detected: "black", base: "black", hex: "#20242d", seasons: ["summer", "spring"], styles: ["casual", "sport"] },
    { id: "b4", role: "bottom", shape: "pants", name: { en: "Slate Joggers", tr: "Gri Eşofman" }, detected: "slategray", base: "gray", hex: "#6d7684", seasons: ["autumn", "winter", "spring", "summer"], styles: ["sport", "casual"] },
    { id: "b5", role: "bottom", shape: "pants", name: { en: "Jet Tailored Pants", tr: "Siyah Kumaş" }, detected: "charcoal", base: "black", hex: "#1f232c", seasons: ["autumn", "winter", "spring", "summer"], styles: ["formal", "date"] },
    { id: "b6", role: "bottom", shape: "shorts", name: { en: "Khaki Shorts", tr: "Bej Şort" }, detected: "tan", base: "beige", hex: "#c8b392", seasons: ["summer"], styles: ["casual", "date"] },
    { id: "b7", role: "bottom", shape: "pants", name: { en: "Forest Joggers", tr: "Yeşil Eşofman" }, detected: "seagreen", base: "green", hex: "#3d705c", seasons: ["autumn", "winter", "spring"], styles: ["sport"] },

    // Outerwear
    { id: "o1", role: "outer", shape: "jacket", name: { en: "Black Leather Jacket", tr: "Siyah Deri Ceket" }, detected: "jet", base: "black", hex: "#1c2029", seasons: ["autumn", "winter", "spring"], styles: ["casual", "date"] },
    { id: "o2", role: "outer", shape: "jacket", name: { en: "Camel Overcoat", tr: "Bej Palto" }, detected: "cornsilk", base: "beige", hex: "#cbb48d", seasons: ["autumn", "winter"], styles: ["formal", "date"] },
    { id: "o3", role: "outer", shape: "jacket", name: { en: "Navy Blazer", tr: "Lacivert Blazer" }, detected: "navy", base: "navy", hex: "#223154", seasons: ["spring", "autumn", "winter"], styles: ["formal", "date"] },
    { id: "o4", role: "outer", shape: "jacket", name: { en: "Storm Windbreaker", tr: "Gri Rüzgarlık" }, detected: "silver", base: "gray", hex: "#768091", seasons: ["autumn", "winter", "spring"], styles: ["sport", "casual"] },
  ];

  const GARMENT_SVG = {
    shirt: (fill) => `<svg viewBox="0 0 64 64" fill="none"><path d="M22 10L10 18L15 31L21 28V54H43V28L49 31L54 18L42 10L36 16H28L22 10Z" fill="${fill}" stroke="rgba(243,244,246,0.45)" stroke-width="2" stroke-linejoin="round"/><path d="M28 16L32 23L36 16" stroke="rgba(15,17,23,0.45)" stroke-width="1.8" stroke-linecap="round"/><line x1="32" y1="23" x2="32" y2="53" stroke="rgba(15,17,23,0.35)" stroke-width="1.6"/></svg>`,
    tshirt: (fill) => `<svg viewBox="0 0 64 64" fill="none"><path d="M23 11L10 19L16 30L21 27V53H43V27L48 30L54 19L41 11C39 15 36 17 32 17C28 17 25 15 23 11Z" fill="${fill}" stroke="rgba(243,244,246,0.45)" stroke-width="2" stroke-linejoin="round"/></svg>`,
    hoodie: (fill) => `<svg viewBox="0 0 64 64" fill="none"><path d="M22 12C22 8 26 6 32 6C38 6 42 8 42 12L54 20L49 33L43 30V54H21V30L15 33L10 20L22 12Z" fill="${fill}" stroke="rgba(243,244,246,0.45)" stroke-width="2" stroke-linejoin="round"/><rect x="24" y="38" width="16" height="9" rx="3" stroke="rgba(15,17,23,0.38)" stroke-width="1.6"/></svg>`,
    pants: (fill) => `<svg viewBox="0 0 64 64" fill="none"><path d="M19 10H45L48 54H36L32 30L28 54H16L19 10Z" fill="${fill}" stroke="rgba(243,244,246,0.45)" stroke-width="2" stroke-linejoin="round"/><line x1="19" y1="16" x2="45" y2="16" stroke="rgba(15,17,23,0.35)" stroke-width="1.6"/></svg>`,
    shorts: (fill) => `<svg viewBox="0 0 64 64" fill="none"><path d="M18 14H46L50 44H36L32 31L28 44H14L18 14Z" fill="${fill}" stroke="rgba(243,244,246,0.45)" stroke-width="2" stroke-linejoin="round"/><line x1="18" y1="20" x2="46" y2="20" stroke="rgba(15,17,23,0.35)" stroke-width="1.6"/></svg>`,
    jacket: (fill) => `<svg viewBox="0 0 64 64" fill="none"><path d="M22 10L9 19L13 42L20 40V54H44V40L51 42L55 19L42 10L36 17H28L22 10Z" fill="${fill}" stroke="rgba(243,244,246,0.48)" stroke-width="2" stroke-linejoin="round"/><line x1="32" y1="17" x2="32" y2="54" stroke="rgba(243,244,246,0.35)" stroke-width="1.8"/></svg>`,
  };

  let activeProjectKey = null;
  let activeScreenIndex = 0;
  let activeRoleKey = "client";
  let lastTriggerEl = null;

  /* Wardrobe Interactive State */
  let activeWardrobeModule = "segmentation";
  let wdSplitPct = 50;
  let wdSeason = "summer";
  let wdOccasion = "casual";
  let wdComboPool = [];
  let wdComboCursor = 0;

  /* Cursor Spotlight on Flagship FizyoCore Card */
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (fizyoShellEl && !prefersReducedMotion) {
    fizyoShellEl.addEventListener("pointermove", (e) => {
      const rect = fizyoShellEl.getBoundingClientRect();
      fizyoShellEl.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
      fizyoShellEl.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
      fizyoShellEl.style.setProperty("--spot-opacity", "0.38");
    });

    fizyoShellEl.addEventListener("pointerleave", () => {
      fizyoShellEl.style.setProperty("--spot-opacity", "0");
    });
  }

  /* Render FizyoCore iPhone Simulator Screen */
  function renderFizyoThumbs() {
    if (!fcThumbsEl) return;
    const lang = getLang();
    fcThumbsEl.innerHTML = "";

    FIZYOCORE_SCREENS.forEach((screen, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "fc-thumb-btn";
      btn.setAttribute("role", "tab");
      btn.classList.toggle("is-active", idx === activeScreenIndex);
      btn.setAttribute("aria-selected", String(idx === activeScreenIndex));
      btn.textContent = screen.short[lang] || screen.short.en;
      btn.addEventListener("click", () => setFizyoScreen(idx));
      fcThumbsEl.appendChild(btn);
    });
  }

  function setFizyoScreen(index) {
    const total = FIZYOCORE_SCREENS.length;
    activeScreenIndex = ((index % total) + total) % total;
    const screen = FIZYOCORE_SCREENS[activeScreenIndex];
    const lang = getLang();

    if (fcActiveImg) {
      if (fcActiveImg.getAttribute("src") !== screen.src) {
        fcActiveImg.classList.add("is-switching");
        fcActiveImg.src = screen.src;
        fcActiveImg.alt = screen.title[lang] || screen.title.en;
        setTimeout(() => fcActiveImg.classList.remove("is-switching"), 120);
      } else {
        fcActiveImg.alt = screen.title[lang] || screen.title.en;
      }
    }

    if (fcScreenTitle) {
      fcScreenTitle.textContent = screen.title[lang] || screen.title.en;
    }
    if (fcScreenCaption) {
      fcScreenCaption.textContent = screen.caption[lang] || screen.caption.en;
    }
    if (fcScreenCounter) {
      fcScreenCounter.textContent = `0${activeScreenIndex + 1} / 0${total}`;
    }

    renderFizyoThumbs();
  }

  /* Render FizyoCore Interactive Role Panel */
  function renderFizyoRole(roleKey, { syncScreen = false } = {}) {
    activeRoleKey = FIZYOCORE_ROLES[roleKey] ? roleKey : "client";
    const roleData = FIZYOCORE_ROLES[activeRoleKey];
    const lang = getLang();
    const copy = roleData[lang] || roleData.en;

    fcRoleTabs.forEach((tab) => {
      const isSelected = tab.getAttribute("data-fc-role") === activeRoleKey;
      tab.classList.toggle("is-active", isSelected);
      tab.setAttribute("aria-selected", String(isSelected));
    });

    if (fcRolePanel) {
      fcRolePanel.innerHTML = "";
      const title = document.createElement("h4");
      title.className = "fc-role-panel__title";
      title.textContent = copy.title;

      const ul = document.createElement("ul");
      ul.className = "fc-role-panel__list";
      copy.items.forEach((text) => {
        const li = document.createElement("li");
        li.textContent = text;
        ul.appendChild(li);
      });

      fcRolePanel.append(title, ul);
    }

    if (syncScreen && typeof roleData.screenIndex === "number") {
      setFizyoScreen(roleData.screenIndex);
    }
  }

  /* =========================================================
     Wardrobe App Interactive Controllers
     ========================================================= */
  function setWardrobeSplit(value) {
    const clamped = Math.max(0, Math.min(100, Math.round(Number(value) || 0)));
    wdSplitPct = clamped;
    if (wdCompareStage) {
      wdCompareStage.style.setProperty("--split", `${clamped}%`);
    }
    if (wdCompareRange && Number(wdCompareRange.value) !== clamped) {
      wdCompareRange.value = String(clamped);
    }
    if (wdSplitReadout) {
      wdSplitReadout.textContent = `${clamped}%`;
    }
  }

  function renderWardrobeModulePanel() {
    const modData = WARDROBE_MODULES[activeWardrobeModule];
    if (!modData || !wdModulePanel) return;
    const lang = getLang();
    const copy = modData[lang] || modData.en;

    wdModulePanel.innerHTML = "";
    const title = document.createElement("h4");
    title.className = "fc-role-panel__title";
    title.textContent = copy.title;

    const ul = document.createElement("ul");
    ul.className = "fc-role-panel__list";
    copy.items.forEach((text) => {
      const li = document.createElement("li");
      li.textContent = text;
      ul.appendChild(li);
    });

    wdModulePanel.append(title, ul);
  }

  function setWardrobeModule(modKey) {
    activeWardrobeModule = WARDROBE_MODULES[modKey] ? modKey : "segmentation";

    wdLabTabs.forEach((tab) => {
      const isSelected = tab.getAttribute("data-wd-lab") === activeWardrobeModule;
      tab.classList.toggle("is-active", isSelected);
      tab.setAttribute("aria-selected", String(isSelected));
    });

    wdModuleTabs.forEach((tab) => {
      const isSelected = tab.getAttribute("data-wd-module") === activeWardrobeModule;
      tab.classList.toggle("is-active", isSelected);
      tab.setAttribute("aria-selected", String(isSelected));
    });

    if (wdLabSegEl) wdLabSegEl.hidden = activeWardrobeModule !== "segmentation";
    if (wdLabRecEl) wdLabRecEl.hidden = activeWardrobeModule !== "recommendation";

    renderWardrobeModulePanel();

    if (activeWardrobeModule === "recommendation") {
      if (!wdComboPool.length) {
        rebuildWardrobePool();
      }
      renderWardrobeOutfit();
    }
  }

  function computeCompatibleOutfits(season, occasion) {
    const filtered = DEMO_WARDROBE.filter(
      (item) => item.seasons.includes(season) && item.styles.includes(occasion)
    );
    const tops = filtered.filter((i) => i.role === "top");
    const bottoms = filtered.filter((i) => i.role === "bottom");
    const outers = filtered.filter((i) => i.role === "outer");

    const combos = [];
    tops.forEach((top) => {
      bottoms.forEach((bottom) => {
        if (areIttenCompatible(top.base, bottom.base)) {
          combos.push([top, bottom]);
          outers.forEach((outer) => {
            if (
              areIttenCompatible(outer.base, top.base) &&
              areIttenCompatible(outer.base, bottom.base)
            ) {
              combos.push([top, bottom, outer]);
            }
          });
        }
      });
    });

    // Fisher-Yates shuffle, preferring layered 3-piece sets first in cooler seasons
    for (let i = combos.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [combos[i], combos[j]] = [combos[j], combos[i]];
    }
    if (season === "winter" || season === "autumn") {
      combos.sort((a, b) => b.length - a.length);
    }

    return combos;
  }

  function rebuildWardrobePool() {
    wdComboPool = computeCompatibleOutfits(wdSeason, wdOccasion);
    wdComboCursor = 0;

    wdSeasonPills.forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-wd-season") === wdSeason);
    });
    wdOccasionPills.forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-wd-occasion") === wdOccasion);
    });
  }

  function renderWardrobeOutfit() {
    if (!wdOutfitGrid || !wdHarmonyBar) return;
    const lang = getLang();
    const total = wdComboPool.length;

    if (!total) {
      wdOutfitGrid.innerHTML = "";
      wdHarmonyBar.textContent =
        lang === "tr"
          ? "Bu bağlam için uyumlu kombin bulunamadı."
          : "No compatible outfit found for this context.";
      if (wdOutfitCounter) wdOutfitCounter.textContent = "00 / 00";
      return;
    }

    const idx = ((wdComboCursor % total) + total) % total;
    const outfit = wdComboPool[idx];

    if (wdOutfitCounter) {
      const curStr = String(idx + 1).padStart(2, "0");
      const totStr = String(total).padStart(2, "0");
      wdOutfitCounter.textContent = `${curStr} / ${totStr}`;
    }

    const roleLabels = {
      top: { en: "Top", tr: "Üst" },
      bottom: { en: "Bottom", tr: "Alt" },
      outer: { en: "Outerwear", tr: "Dış Giyim" },
    };

    wdOutfitGrid.style.setProperty("--cols", String(outfit.length));
    wdOutfitGrid.innerHTML = "";

    outfit.forEach((item) => {
      const tile = document.createElement("div");
      tile.className = "wd-garment-tile";

      const roleEl = document.createElement("span");
      roleEl.className = "wd-garment-tile__role";
      roleEl.textContent = roleLabels[item.role][lang] || roleLabels[item.role].en;

      const iconEl = document.createElement("div");
      iconEl.className = "wd-garment-tile__icon";
      iconEl.setAttribute("aria-hidden", "true");
      iconEl.innerHTML = (GARMENT_SVG[item.shape] || GARMENT_SVG.tshirt)(item.hex);

      const nameEl = document.createElement("strong");
      nameEl.className = "wd-garment-tile__name";
      nameEl.textContent = item.name[lang] || item.name.en;

      const colorEl = document.createElement("span");
      colorEl.className = "wd-garment-tile__color";
      const dot = document.createElement("span");
      dot.className = "wd-swatch-dot";
      dot.style.setProperty("--swatch", item.hex);
      const mapText = document.createElement("span");
      mapText.textContent =
        item.detected === item.base ? item.base : `${item.detected}→${item.base}`;
      colorEl.append(dot, mapText);

      tile.append(roleEl, iconEl, nameEl, colorEl);
      wdOutfitGrid.appendChild(tile);
    });

    // Build Pairwise Itten Harmony Verification Line
    const pairs = [];
    for (let i = 0; i < outfit.length; i += 1) {
      for (let j = i + 1; j < outfit.length; j += 1) {
        pairs.push(`${outfit[i].base} ↔ ${outfit[j].base}`);
      }
    }

    wdHarmonyBar.innerHTML = "";
    const statusLine = document.createElement("span");
    statusLine.className = "wd-harmony-bar__status";
    statusLine.textContent =
      lang === "tr"
        ? `✓ Itten Uyum Doğrulandı · ${outfit.length} Parça (CIEDE2000)`
        : `✓ Itten Harmony Verified · ${outfit.length}-Piece (CIEDE2000)`;

    const pairsLine = document.createElement("span");
    pairsLine.textContent = pairs.join("  ·  ");

    wdHarmonyBar.append(statusLine, pairsLine);
  }

  /* Render Header & Body for Active Project */
  function renderActiveProject() {
    if (!activeProjectKey || !PROJECTS_META[activeProjectKey]) return;
    const meta = PROJECTS_META[activeProjectKey];
    const lang = getLang();

    if (modalTitleEl) modalTitleEl.textContent = meta.title;
    if (modalSubtitleEl) {
      modalSubtitleEl.textContent = meta.subtitle[lang] || meta.subtitle.en;
    }

    if (modalIconEl) {
      if (meta.icon) {
        modalIconEl.src = meta.icon;
        modalIconEl.alt = `${meta.title} icon`;
        modalIconEl.hidden = false;
      } else {
        modalIconEl.hidden = true;
      }
    }

    if (modalLinksEl) {
      modalLinksEl.innerHTML = "";
      (meta.links || []).forEach((link) => {
        const a = document.createElement("a");
        a.href = link.url;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.className = link.primary
          ? "modal-link-btn modal-link-btn--primary"
          : "modal-link-btn";

        if (link.icon === "play") {
          const iconWrap = document.createElement("span");
          iconWrap.setAttribute("aria-hidden", "true");
          iconWrap.style.display = "inline-flex";
          iconWrap.innerHTML =
            '<svg viewBox="0 0 20 20" fill="currentColor"><polygon points="6,4 16,10 6,16"></polygon></svg>';
          a.appendChild(iconWrap);
        }

        const span = document.createElement("span");
        span.textContent = link.label[lang] || link.label.en;
        const arrow = document.createElement("span");
        arrow.setAttribute("aria-hidden", "true");
        arrow.textContent = "↗";
        a.append(span, arrow);
        modalLinksEl.appendChild(a);
      });
    }

    if (viewFizyoEl) viewFizyoEl.hidden = meta.type !== "fizyocore";
    if (viewWardrobeEl) viewWardrobeEl.hidden = meta.type !== "wardrobe";
    if (viewSimpleEl) viewSimpleEl.hidden = meta.type !== "simple";

    if (meta.type === "fizyocore") {
      setFizyoScreen(activeScreenIndex);
      renderFizyoRole(activeRoleKey, { syncScreen: false });
    } else if (meta.type === "wardrobe") {
      setWardrobeSplit(wdSplitPct);
      setWardrobeModule(activeWardrobeModule);
    } else {
      renderSimpleModal(meta, lang);
    }
  }

  function renderSimpleModal(meta, lang) {
    if (!simpleBodyEl) return;
    simpleBodyEl.innerHTML = "";

    const notice = document.createElement("div");
    notice.className = "simple-modal-notice";
    const dot = document.createElement("span");
    dot.className = "simple-modal-notice__dot";
    dot.setAttribute("aria-hidden", "true");
    const noticeText = document.createElement("span");
    noticeText.textContent = meta.notice[lang] || meta.notice.en;
    notice.append(dot, noticeText);

    const summary = document.createElement("p");
    summary.className = "fc-lead";
    summary.textContent = meta.summary[lang] || meta.summary.en;

    const ul = document.createElement("ul");
    ul.className = "exp-list";
    (meta.bullets[lang] || meta.bullets.en).forEach((b) => {
      const li = document.createElement("li");
      li.textContent = b;
      ul.appendChild(li);
    });

    const stackWrap = document.createElement("div");
    stackWrap.className = "fc-stack-pills";
    meta.stack.forEach((tech) => {
      const tag = document.createElement("span");
      tag.className = "project-tag";
      tag.textContent = tech;
      stackWrap.appendChild(tag);
    });

    simpleBodyEl.append(notice, summary, ul, stackWrap);
  }

  function openProjectModal(projectKey, triggerEl) {
    if (!PROJECTS_META[projectKey]) return;
    activeProjectKey = projectKey;
    lastTriggerEl = triggerEl || document.activeElement;

    if (projectKey === "fizyocore") {
      activeScreenIndex = 0;
      activeRoleKey = "client";
    } else if (projectKey === "wardrobe") {
      activeWardrobeModule = "segmentation";
      wdSplitPct = 50;
      wdSeason = "summer";
      wdOccasion = "casual";
      rebuildWardrobePool();
    }

    renderActiveProject();
    modalEl.hidden = false;
    document.body.style.overflow = "hidden";
    [viewFizyoEl, viewWardrobeEl, viewSimpleEl].forEach((v) => {
      if (v) v.scrollTop = 0;
    });
    modalEl.querySelectorAll(".fc-details-pane").forEach((p) => {
      p.scrollTop = 0;
    });
    modalCloseBtn?.focus();
  }

  function closeProjectModal() {
    if (modalEl.hidden) return;
    modalEl.hidden = true;
    activeProjectKey = null;
    document.body.style.overflow = "";
    if (lastTriggerEl instanceof HTMLElement) {
      lastTriggerEl.focus();
    }
  }

  /* Bind Card Triggers & Modal Controls */
  document.querySelectorAll("[data-open-project]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-open-project");
      if (key) openProjectModal(key, btn);
    });
  });

  document.querySelectorAll("[data-modal-close]").forEach((el) => {
    el.addEventListener("click", closeProjectModal);
  });

  if (fcPrevBtn) {
    fcPrevBtn.addEventListener("click", () =>
      setFizyoScreen(activeScreenIndex - 1)
    );
  }

  if (fcNextBtn) {
    fcNextBtn.addEventListener("click", () =>
      setFizyoScreen(activeScreenIndex + 1)
    );
  }

  fcRoleTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const role = tab.getAttribute("data-fc-role");
      if (role) renderFizyoRole(role, { syncScreen: true });
    });
  });

  /* Wardrobe Modal Interactive Bindings */
  wdLabTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const mod = tab.getAttribute("data-wd-lab");
      if (mod) setWardrobeModule(mod);
    });
  });

  wdModuleTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const mod = tab.getAttribute("data-wd-module");
      if (mod) setWardrobeModule(mod);
    });
  });

  if (wdCompareRange) {
    wdCompareRange.addEventListener("input", () => {
      setWardrobeSplit(wdCompareRange.value);
    });
  }

  wdSeasonPills.forEach((btn) => {
    btn.addEventListener("click", () => {
      const nextSeason = btn.getAttribute("data-wd-season");
      if (!nextSeason || nextSeason === wdSeason) return;
      wdSeason = nextSeason;
      rebuildWardrobePool();
      renderWardrobeOutfit();
    });
  });

  wdOccasionPills.forEach((btn) => {
    btn.addEventListener("click", () => {
      const nextOccasion = btn.getAttribute("data-wd-occasion");
      if (!nextOccasion || nextOccasion === wdOccasion) return;
      wdOccasion = nextOccasion;
      rebuildWardrobePool();
      renderWardrobeOutfit();
    });
  });

  if (wdGenerateBtn) {
    wdGenerateBtn.addEventListener("click", () => {
      if (!wdComboPool.length) {
        rebuildWardrobePool();
      } else {
        wdComboCursor += 1;
      }
      renderWardrobeOutfit();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (modalEl.hidden) return;
    if (e.key === "Escape") {
      e.preventDefault();
      closeProjectModal();
      return;
    }
    if (activeProjectKey === "fizyocore") {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        setFizyoScreen(activeScreenIndex - 1);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        setFizyoScreen(activeScreenIndex + 1);
      }
    } else if (
      activeProjectKey === "wardrobe" &&
      activeWardrobeModule === "segmentation" &&
      document.activeElement !== wdCompareRange
    ) {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        setWardrobeSplit(wdSplitPct - 5);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        setWardrobeSplit(wdSplitPct + 5);
      }
    }
  });

  /* Live Language Sync when Modal is Open */
  window.SiteI18n?.onChange(() => {
    if (!modalEl.hidden && activeProjectKey) {
      renderActiveProject();
    }
  });

  /* Public API so Hero Chatbot can launch Project Case Studies directly */
  window.SiteProjects = {
    open: (projectKey) => openProjectModal(projectKey),
  };
})();
