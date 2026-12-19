(() => {
  const STORAGE_KEY = "site-lang";
  const SUPPORTED_LANGS = ["tr", "en"];
  const DEFAULT_LANG = "en";

  const translations = {
    en: {
      "nav.projects": "Projects",
      "nav.about": "About",
      "nav.contact": "Contact",
      "hero.desc":
        "A personal engineering portfolio & workspace. Scroll down to explore, or ask my assistant anything about my experience, projects, or an idea you want to build.",
      "hero.tryLabel": "Ask something:",
      "hero.scroll": "Scroll",
      "chat.btnReset": "Reset",
      "chat.placeholder": "Ask about Kutay, projects, or share a project idea...",
      "chat.hintEnter": "Press Enter to send",
      "chat.q1": "Who is Kutay?",
      "chat.q2": "Tell me about FizyoCore",
      "chat.q3": "What is your tech stack?",
      "chat.q4": "I have a project idea",

      // About Section
      "about.heading": "Hi, I'm Kutay.",
      "about.role": "Computer Engineer",
      "about.summary":
        "Computer Engineering graduate (METU) and Software Developer with extensive hands-on experience across the full-stack web and mobile ecosystem, including React Native, React, TypeScript, Node.js, and ASP.NET Core. Proven track record of architecting and deploying production-level platforms to the Apple App Store, Google Play and cloud infrastructure.",
      "about.statVenues": "Active Venues",
      "about.statUsers": "Active Users",
      "about.statStreams": "Daily Match Streams",
      "about.statStores": "Production Releases",
      "about.skillsTitle": "TECHNICAL STACK",
      "skills.lang": "Languages",
      "skills.frontend": "Mobile & Web",
      "skills.backend": "Backend & DB",
      "skills.cloud": "Cloud & AI",

      // Work Experience
      "exp.heading": "Work Experience",
      "exp.hint": "CLICK A MILESTONE FOR DETAILS",
      "exp.prev": "Previous",
      "exp.next": "Next",
      "exp.1011.role": "Co-Founder",
      "exp.1011.dept":
        "Football venue booking, match video streaming & community platform",
      "exp.1011.date": "03/2026 – Present",
      "exp.1011.b1":
        "Co-founded the company and led end-to-end architecture and software development of a commercial football venue booking, match video streaming and community platform.",
      "exp.1011.b2":
        "Developed production-ready cross-platform mobile apps with React Native, Expo SDK 54 and TypeScript, published on the Apple App Store and Google Play.",
      "exp.1011.b3":
        "Built responsive web applications with React, Vite and CSS3, delivering rich UI/UX designs.",
      "exp.1011.b4":
        "Designed a scalable Node.js and Express RESTful API backend integrated with PostgreSQL (Prisma ORM, Neon Serverless DB) and Cloudflare R2 cloud object storage.",
      "exp.1011.b5":
        "Scaled the platform to 9 active venues and 400+ users, processing and publishing 100+ match recordings daily via automated RTSP ingestion and clip generation pipelines.",

      "exp.softtech.dept": "Corporate Applications – Micro Payment Channels",
      "exp.softtech.r1.role": "Part-Time Software Engineer",
      "exp.softtech.r1.b1":
        "Worked as a full-stack developer, building both frontend and backend features of corporate web applications with C#, ASP.NET Core and ASP.NET MVC.",
      "exp.softtech.r1.b2":
        "Managed table relations and wrote optimized queries on Microsoft SQL Server databases.",
      "exp.softtech.r1.b3":
        "Tested and optimized live web applications for stability and performance using Git and Visual Studio.",
      "exp.softtech.r2.role": "Software Engineering Intern",
      "exp.softtech.r2.b1":
        "Developed frontend features for live corporate websites using HTML, CSS, JavaScript and jQuery.",
      "exp.softtech.r2.b2":
        "Performed bug fixing on existing production websites to improve stability and user experience.",

      "exp.gb.role": "Information Security Intern",
      "exp.gb.dept": "Information Security Department",
      "exp.gb.b1":
        "Built RPA (Robotic Process Automation) software robots to streamline operational workflows.",
      "exp.gb.b2":
        "Researched enterprise information security principles and practices.",
      "exp.gb.tagSec": "Information Security",
      "exp.gb.tagAuto": "Process Automation",

      // Education
      "edu.heading": "Education",
      "edu.metu.school": "Middle East Technical University",
      "edu.metu.degree": "Computer Engineering · Northern Cyprus Campus, TRNC",
      "edu.metu.desc":
        "Developed and tested software applications in Python, C/C++ and Java through algorithm-focused coursework and team projects.",
      "edu.bal.school": "Beşiktaş Anatolian High School",
      "edu.bal.degree": "High School Diploma · İstanbul, Turkey",

      // Certifications
      "cert.heading": "Certifications",
      "cert.view": "View Certificate",
      "cert.cs.title": "Coderspace Software & Technology School",
      "cert.cs.sub":
        "Comprehensive engineering curriculum across architecture, cloud, AI, and security.",
      "cert.cs.m1": "Backend & Frontend Development Processes",
      "cert.cs.m2": "Data Structures & Algorithms",
      "cert.cs.m3": "Microservices Architectures",
      "cert.cs.m4": "DevOps Culture & Cloud Infrastructures",
      "cert.cs.m5": "Generative AI (LLMs) & Data Science",
      "cert.cs.m6": "Cybersecurity Fundamentals",
      "cert.gy.sub":
        "Enterprise web development track with C# and the .NET ecosystem.",
      "cert.gy.c1":
        "Introduction to ASP.NET Core MVC, project structure fundamentals, and Model-View-Controller architecture",
      "cert.gy.c2":
        "Entity Framework Core fundamentals, connecting databases with EF Core and core CRUD operations",

      // Projects Section & Modal
      "proj.eyebrow": "Projects",
      "proj.heading": "Selected work & engineering builds.",
      "proj.hint": "CLICK ANY PROJECT TO INSPECT",
      "proj.explore": "Explore Details",
      "proj.preview": "Overview",
      "proj.fc.subtitle": "Clinic & Session Management Mobile App",
      "proj.fc.cardDesc":
        "Cross-platform mobile ecosystem for physiotherapy and clinical Pilates studios featuring 4 role-based panels, camera QR attendance check-in, body measurement trend charts, and automated PDF payout reporting.",
      "proj.sm.cat": "Cloud Web Application",
      "proj.sm.cardDesc":
        "Cloud-backed web platform with authentication, interactive match scheduling, and player ranking dashboard deployed on Amazon EC2 and RDS.",
      "proj.wd.cat": "AI Mobile Application",
      "proj.wd.cardDesc":
        "AI-powered digital wardrobe assistant featuring IS-Net clothing segmentation and a Johannes Itten rule-based outfit recommendation engine.",

      "modal.fc.overviewLabel": "OVERVIEW",
      "modal.fc.overview":
        "FizyoCore is an end-to-end cross-platform mobile platform designed and developed for physiotherapy and clinical Pilates studios. It connects studio administrators, physiotherapists, clients, and prospective visitors inside one unified React Native & PostgreSQL application.",
      "modal.fc.statRoles": "Role-Based Panels",
      "modal.fc.statQr": "Camera Attendance",
      "modal.fc.statPdf": "Payout Reports",
      "modal.fc.statPlatform": "Cross-Platform",
      "modal.fc.rolesLabel": "ROLE ARCHITECTURE",
      "modal.fc.roleClient": "Client",
      "modal.fc.rolePhysio": "Physiotherapist",
      "modal.fc.roleAdmin": "Admin",
      "modal.fc.roleGuest": "Discover",
      "modal.fc.featuresLabel": "KEY CAPABILITIES",
      "modal.fc.f1Title": "Instant QR Code Attendance",
      "modal.fc.f1Desc":
        "Built with Expo Camera and SVG QR generation. Clients scan their physiotherapist's screen to check in within seconds while package balances, remaining sessions, and make-up rights update automatically.",
      "modal.fc.f2Title": "Body Measurements & Trend Charts",
      "modal.fc.f2Desc":
        "Tracks monthly weight and circumference metrics with interactive SVG trend charts, period-over-period deltas, and clinical progress notes.",
      "modal.fc.f3Title": "Payout Engine & PDF Exports",
      "modal.fc.f3Desc":
        "Calculates physiotherapist session payouts automatically across individual and group classes, exporting formatted reports via Expo Print & Sharing.",
      "modal.fc.f4Title": "Calendar, Groups & Auth",
      "modal.fc.f4Desc":
        "Color-coded session calendars (attended, missed, make-up, scheduled), group class management, in-app notifications, and native Sign in with Apple.",

      // Wardrobe App Modal
      "modal.wd.tabSeg": "Segmentation",
      "modal.wd.tabRec": "Rule-Based Engine",
      "modal.wd.origLabel": "Original",
      "modal.wd.chipCat": "Class",
      "modal.wd.chipCatVal": "Shirt",
      "modal.wd.chipColorVal": "Sage Green",
      "modal.wd.segHint":
        "Drag the divider to compare the raw closet photo against the real IS-Net RGBA cutout.",
      "modal.wd.engineTitle": "Itten Harmony Simulator",
      "modal.wd.seasonLabel": "Season",
      "modal.wd.sSummer": "Summer",
      "modal.wd.sSpring": "Spring",
      "modal.wd.sAutumn": "Autumn",
      "modal.wd.sWinter": "Winter",
      "modal.wd.occasionLabel": "Occasion",
      "modal.wd.oCasual": "Casual",
      "modal.wd.oFormal": "Formal",
      "modal.wd.oDate": "Date",
      "modal.wd.oSport": "Sport",
      "modal.wd.generateBtn": "Generate Compatible Outfit",
      "modal.wd.overviewLabel": "PROJECT OVERVIEW",
      "modal.wd.overview":
        "Developed as a Computer Engineering capstone project at METU in a 4-person team, Wardrobe App is an AI-powered digital closet assistant. Users photograph their clothing items to automatically strip backgrounds, classify garment types and colors, browse wardrobe analytics, and receive personalized daily outfit combinations tailored to weather, season, and occasion.",
      "modal.wd.statSeg": "PyTorch Segmentation",
      "modal.wd.statLab": "CIE Lab Color Match",
      "modal.wd.statColorsVal": "20 Colors",
      "modal.wd.statColors": "Itten Harmony Matrix",
      "modal.wd.statContext": "Season × Occasion",
      "modal.wd.contribLabel": "MY ROLE & CONTRIBUTIONS",
      "modal.wd.contribSub": "Modules I designed & built",
      "modal.wd.modSeg": "Segmentation",
      "modal.wd.modRec": "Rule-Based Recommendation",
      "modal.wd.pipelineLabel": "END-TO-END SYSTEM ARCHITECTURE",
      "modal.wd.p1Title": "01 · Upload & Background Removal",
      "modal.wd.p1Desc":
        "Users capture or upload garment photos from mobile; the FastAPI service runs IS-Net inference to return a clean transparent RGBA garment cutout.",
      "modal.wd.p2Title": "02 · Classification & Color Extraction",
      "modal.wd.p2Desc":
        "The foreground cutout feeds EfficientNet-B0 (10 garment categories) and 3-cluster K-Means color detection so users can confirm tags, season, and style.",
      "modal.wd.p3Title": "03 · Color-Theory Outfit Engine",
      "modal.wd.p3Desc":
        "The Flask recommendation service maps colors in CIE Lab space via CIEDE2000 and checks pairwise Johannes Itten rules to generate fresh non-repeating outfits.",
      "modal.wd.p4Title": "04 · Digital Closet & Analytics",
      "modal.wd.p4Desc":
        "Backed by AWS storage and Google authentication, users browse categorized wardrobes, save outfits, and inspect usage & color distribution analytics.",

      // Contact Section
      "contact.eyebrow": "Contact",
      "contact.title": "Let's build something together.",
      "contact.lead":
        "Reach out directly through any channel below, or drop a note in the form and it will land straight in my inbox.",
      "contact.labelMail": "Mail",
      "contact.labelPhone": "Phone",
      "contact.formTitle": "Let's talk about new projects and ideas.",
      "contact.fieldName": "Full Name",
      "contact.fieldEmail": "Email Address",
      "contact.fieldPhone": "Phone Number",
      "contact.fieldMessage": "Message",
      "contact.phName": "Your full name",
      "contact.phEmail": "you@example.com",
      "contact.phPhone": "+90 5xx xxx xx xx",
      "contact.phMessage": "Tell me briefly about your project or idea...",
      "contact.submit": "Send Message",
      "contact.successTitle": "Message sent!",
      "contact.successText":
        "Thanks for reaching out. I've received your note and will get back to you soon.",
      "contact.sendAnother": "Send another message",
    },
    tr: {
      "nav.projects": "Projeler",
      "nav.about": "Hakkımda",
      "nav.contact": "İletişim",
      "hero.desc":
        "Kişisel yazılım portföyüm ve dijital çalışma alanım. Keşfetmek için aşağı kaydırabilir veya sağdaki asistana deneyimlerim, projelerim ya da aklındaki bir fikir hakkında istediğini sorabilirsin.",
      "hero.tryLabel": "Bir şey sor:",
      "hero.scroll": "Kaydır",
      "chat.btnReset": "Sıfırla",
      "chat.placeholder": "Kutay, projeleri veya aklındaki bir fikir hakkında yaz...",
      "chat.hintEnter": "Göndermek için Enter'a bas",
      "chat.q1": "Kutay kimdir?",
      "chat.q2": "FizyoCore'dan bahset",
      "chat.q3": "Hangi teknolojileri kullanıyor?",
      "chat.q4": "Bir proje fikrim var",

      // Hakkımda
      "about.heading": "Merhaba, ben Kutay.",
      "about.role": "Bilgisayar Mühendisi",
      "about.summary":
        "ODTÜ Bilgisayar Mühendisliği mezunu; React Native, React, TypeScript, Node.js ve ASP.NET Core başta olmak üzere full-stack web ve mobil ekosisteminde kapsamlı uygulamalı deneyime sahip Yazılım Geliştirici. Üretim seviyesindeki platformların mimarisini tasarlama ve bu platformları Apple App Store, Google Play ve bulut altyapılarında yayına alma konusunda tecrübe sahibi.",
      "about.statVenues": "Aktif Tesis",
      "about.statUsers": "Aktif Kullanıcı",
      "about.statStreams": "Günlük Maç Kaydı",
      "about.statStores": "Yayındaki Uygulama",
      "about.skillsTitle": "TEKNİK YETKİNLİKLER",
      "skills.lang": "Diller",
      "skills.frontend": "Mobil & Web",
      "skills.backend": "Backend & VT",
      "skills.cloud": "Bulut & YZ",

      // İş Deneyimi
      "exp.heading": "İş Deneyimi",
      "exp.hint": "DETAY İÇİN DENEYİME TIKLA",
      "exp.prev": "Önceki",
      "exp.next": "Sonraki",
      "exp.1011.role": "Kurucu Ortak",
      "exp.1011.dept":
        "Futbol sahası rezervasyonu, maç videosu yayını ve topluluk platformu",
      "exp.1011.date": "03/2026 – Günümüz",
      "exp.1011.b1":
        "Ticari bir futbol sahası rezervasyonu, maç videosu yayını ve topluluk platformunun kurucu ortağı olarak uçtan uca mimari ve yazılım geliştirme süreçlerini yönettim.",
      "exp.1011.b2":
        "React Native, Expo SDK 54 ve TypeScript ile üretime hazır, çapraz platform mobil uygulamalar geliştirerek Apple App Store ve Google Play'de yayına aldım.",
      "exp.1011.b3":
        "React, Vite ve CSS3 ile zengin UI/UX tasarımlarına sahip, duyarlı (responsive) web uygulamaları geliştirdim.",
      "exp.1011.b4":
        "PostgreSQL (Prisma ORM, Neon Serverless DB) ve Cloudflare R2 bulut nesne depolama ile entegre, ölçeklenebilir bir Node.js ve Express RESTful API backend'i tasarladım.",
      "exp.1011.b5":
        "Otomatik RTSP yayın alımı ve klip oluşturma iş akışlarıyla günlük 100'ü aşkın maç kaydını işleyip yayınlayarak platformu 9 aktif tesise ve 400'ü aşkın kullanıcıya ölçeklendirdim.",

      "exp.softtech.dept": "Kurumsal Uygulamalar – Mikro Ödeme Kanalları",
      "exp.softtech.r1.role": "Yarı Zamanlı Yazılım Mühendisi",
      "exp.softtech.r1.b1":
        "Full-stack geliştirici olarak C#, ASP.NET Core ve ASP.NET MVC ile kurumsal web uygulamalarının hem frontend hem de backend özelliklerini geliştirdim.",
      "exp.softtech.r1.b2":
        "Microsoft SQL Server veritabanlarında tablo ilişkilerini yönettim ve sorgular yazdım.",
      "exp.softtech.r1.b3":
        "Git ve Visual Studio kullanarak kurumsal web uygulamalarının kararlılığını ve performansını test edip optimize ettim.",
      "exp.softtech.r2.role": "Yazılım Mühendisliği Stajyeri",
      "exp.softtech.r2.b1":
        "HTML, CSS, JavaScript ve jQuery kullanarak yayındaki kurumsal web siteleri için frontend geliştirmeleri yaptım.",
      "exp.softtech.r2.b2":
        "Yayındaki web sitelerinde kararlılığı ve kullanıcı deneyimini iyileştirmeye yönelik hata giderme (bug fixing) çalışmaları yürüttüm.",

      "exp.gb.role": "Bilgi Güvenliği Stajyeri",
      "exp.gb.dept": "Bilgi Güvenliği Departmanı",
      "exp.gb.b1":
        "RPA (Robotik Süreç Otomasyonu) yazılım robotları geliştirdim.",
      "exp.gb.b2":
        "Kurumsal bilgi güvenliği prensipleri ve uygulamaları üzerine araştırmalar yaptım.",
      "exp.gb.tagSec": "Bilgi Güvenliği",
      "exp.gb.tagAuto": "Süreç Otomasyonu",

      // Eğitim
      "edu.heading": "Eğitim",
      "edu.metu.school": "Orta Doğu Teknik Üniversitesi",
      "edu.metu.degree": "Bilgisayar Mühendisliği · Kuzey Kıbrıs Kampüsü, KKTC",
      "edu.metu.desc":
        "Algoritma odaklı dersler ve ekip projeleri kapsamında Python, C/C++ ve Java ile yazılım uygulamaları geliştirip test ettim.",
      "edu.bal.school": "Beşiktaş Anadolu Lisesi",
      "edu.bal.degree": "Lise Diploması · İstanbul, Türkiye",

      // Sertifikalar
      "cert.heading": "Sertifikalar",
      "cert.view": "Sertifikayı Görüntüle",
      "cert.cs.title": "Coderspace Yazılım ve Teknoloji Okulu",
      "cert.cs.sub":
        "Mimari, bulut, yapay zekâ ve güvenlik ekseninde kapsamlı yazılım mühendisliği programı.",
      "cert.cs.m1": "Backend ve Frontend Geliştirme Süreçleri",
      "cert.cs.m2": "Veri Yapıları ve Algoritmalar",
      "cert.cs.m3": "Mikroservis Mimarileri",
      "cert.cs.m4": "DevOps Kültürü ve Bulut Altyapıları",
      "cert.cs.m5": "Üretken Yapay Zekâ (LLM'ler) ve Veri Bilimi",
      "cert.cs.m6": "Siber Güvenlik Temelleri",
      "cert.gy.sub":
        "C# ve .NET ekosistemi ile kurumsal web geliştirme eğitim programı.",
      "cert.gy.c1":
        "Asp.Net Core MVC'e giriş, proje yapısı hakkında bilgiler, Model-View-Controller yapıları",
      "cert.gy.c2":
        "Entity Framework Core hakkında temel bilgiler, EF Core ile Veritabanı bağlanıp temel CRUD operasyonları",

      // Projeler Bölümü & Popup
      "proj.eyebrow": "Projeler",
      "proj.heading": "Seçilmiş projeler ve yazılım çalışmaları.",
      "proj.hint": "DETAYLI İNCELEME İÇİN PROJEYE TIKLA",
      "proj.explore": "Detayları İncele",
      "proj.preview": "Önizleme",
      "proj.fc.subtitle": "Klinik ve Seans Yönetimi Mobil Uygulaması",
      "proj.fc.cardDesc":
        "Fizyoterapi ve klinik pilates stüdyoları için geliştirilen; 4 rol tabanlı panel, kamera ile QR yoklama, vücut ölçümü gelişim grafikleri ve PDF hakediş raporlama sunan çapraz platform mobil uygulama.",
      "proj.sm.cat": "Bulut Tabanlı Web Uygulaması",
      "proj.sm.cardDesc":
        "Giriş, kayıt, zamanlayıcı ve sıralama sistemi içeren kontrol paneline sahip; Amazon EC2 ve RDS bulut altyapısıyla entegre web uygulaması.",
      "proj.wd.cat": "Yapay Zekâ Tabanlı Mobil Uygulama",
      "proj.wd.cardDesc":
        "IS-Net tabanlı kıyafet segmentasyonu ve Johannes Itten renk uyumu kurallarına dayalı kombin öneri motoruna sahip yapay zekâ destekli dijital gardırop uygulaması.",

      "modal.fc.overviewLabel": "GENEL BAKIŞ",
      "modal.fc.overview":
        "FizyoCore, fizyoterapi ve klinik pilates stüdyoları için uçtan uca tasarlanıp geliştirilmiş çapraz platform bir mobil yönetim uygulamasıdır. Yöneticileri, fizyoterapistleri, danışanları ve stüdyoyu keşfeden ziyaretçileri tek bir React Native ve PostgreSQL altyapısında buluşturur.",
      "modal.fc.statRoles": "Rol Tabanlı Panel",
      "modal.fc.statQr": "Kamera Yoklama",
      "modal.fc.statPdf": "Hakediş Raporu",
      "modal.fc.statPlatform": "Çapraz Platform",
      "modal.fc.rolesLabel": "ROL MİMARİSİ",
      "modal.fc.roleClient": "Danışan",
      "modal.fc.rolePhysio": "Fizyoterapist",
      "modal.fc.roleAdmin": "Yönetici",
      "modal.fc.roleGuest": "Keşfet",
      "modal.fc.featuresLabel": "ÖNE ÇIKAN ÖZELLİKLER",
      "modal.fc.f1Title": "Anlık QR Kodlu Yoklama",
      "modal.fc.f1Desc":
        "Expo Camera ve dinamik SVG QR üretimiyle geliştirildi. Danışanlar fizyoterapist ekranındaki QR kodu saniyeler içinde okutarak giriş yapar; paket bakiyesi, kalan seans ve telafi hakları otomatik güncellenir.",
      "modal.fc.f2Title": "Vücut Ölçümleri ve Gelişim Grafikleri",
      "modal.fc.f2Desc":
        "Aylık kilo ve çevre ölçümlerini etkileşimli SVG trend grafikleri, dönemsel fark karşılaştırmaları ve fizyoterapist değerlendirme notlarıyla takip eder.",
      "modal.fc.f3Title": "Hakediş Hesaplama ve PDF Çıktısı",
      "modal.fc.f3Desc":
        "Bireysel ve grup seanslarına göre fizyoterapist hakedişlerini otomatik hesaplar; Expo Print & Sharing üzerinden paylaşılabilir PDF raporları oluşturur.",
      "modal.fc.f4Title": "Seans Takvimi, Gruplar ve Güvenli Giriş",
      "modal.fc.f4Desc":
        "Gidildi, gidilmedi, telafi ve planlandı durumlarını renk kodlarıyla gösteren seans takvimleri, grup yönetimi, uygulama içi bildirimler ve Apple ile Giriş desteği sunar.",

      // Wardrobe App Popup
      "modal.wd.tabSeg": "Segmentasyon",
      "modal.wd.tabRec": "Kombin Motoru",
      "modal.wd.origLabel": "Orijinal",
      "modal.wd.chipCat": "Sınıf",
      "modal.wd.chipCatVal": "Gömlek",
      "modal.wd.chipColorVal": "Adaçayı Yeşili",
      "modal.wd.segHint":
        "Ham dolap fotoğrafını gerçek IS-Net RGBA çıktısıyla karşılaştırmak için çizgiyi sürükle.",
      "modal.wd.engineTitle": "Itten Renk Uyumu Simülatörü",
      "modal.wd.seasonLabel": "Mevsim",
      "modal.wd.sSummer": "Yaz",
      "modal.wd.sSpring": "İlkbahar",
      "modal.wd.sAutumn": "Sonbahar",
      "modal.wd.sWinter": "Kış",
      "modal.wd.occasionLabel": "Ortam",
      "modal.wd.oCasual": "Günlük",
      "modal.wd.oFormal": "Resmi",
      "modal.wd.oDate": "Buluşma",
      "modal.wd.oSport": "Spor",
      "modal.wd.generateBtn": "Uyumlu Kombin Öner",
      "modal.wd.overviewLabel": "PROJE HAKKINDA",
      "modal.wd.overview":
        "ODTÜ Bilgisayar Mühendisliği bünyesinde 4 kişilik ekip projesi olarak geliştirilen Wardrobe App, yapay zekâ destekli bir dijital gardırop asistanıdır. Kullanıcılar kıyafetlerinin fotoğrafını yükleyerek arka planı otomatik temizlenmiş parçalarını kategorize edebilir, gardırop istatistiklerini inceleyebilir ve hava durumu, mevsim ile ortama uygun günlük kombin önerileri alabilir.",
      "modal.wd.statSeg": "PyTorch Segmentasyon",
      "modal.wd.statLab": "CIE Lab Renk Eşleme",
      "modal.wd.statColorsVal": "20 Renk",
      "modal.wd.statColors": "Itten Uyum Matrisi",
      "modal.wd.statContext": "Mevsim × Ortam",
      "modal.wd.contribLabel": "BENİM ROLÜM & KATKILARIM",
      "modal.wd.contribSub": "Projede geliştirdiğim iki ana modül",
      "modal.wd.modSeg": "Segmentation",
      "modal.wd.modRec": "Rule-Based Recommendation",
      "modal.wd.pipelineLabel": "UÇTAN UCA SİSTEM MİMARİSİ",
      "modal.wd.p1Title": "01 · Fotoğraf Yükleme ve Arka Plan Kaldırma",
      "modal.wd.p1Desc":
        "Mobilden çekilen veya yüklenen kıyafet görselleri FastAPI servisine gider; IS-Net modeli kıyafeti arka plandan ayırıp şeffaf RGBA çıktı üretir.",
      "modal.wd.p2Title": "02 · Sınıflandırma ve Baskın Renk Tespiti",
      "modal.wd.p2Desc":
        "Ayrıştırılan ön plan EfficientNet-B0 (10 kıyafet kategorisi) ve 3 kümeli K-Means renk analizine aktarılır; kullanıcı etiket, mevsim ve stil bilgisini onaylar.",
      "modal.wd.p3Title": "03 · Renk Teorisiyle Kombin Motoru",
      "modal.wd.p3Desc":
        "Flask öneri servisi renkleri CIE Lab uzayında CIEDE2000 ile eşleştirir ve ikili Johannes Itten renk uyumu kurallarıyla tekrarsız kombinler oluşturur.",
      "modal.wd.p4Title": "04 · Dijital Gardırop ve Analitik",
      "modal.wd.p4Desc":
        "AWS depolama ve Google kimlik doğrulama altyapısı üzerinde kullanıcılar dolabını filtreler, kombinlerini kaydeder ve kullanım/renk analizlerini görüntüler.",

      // İletişim
      "contact.eyebrow": "İletişim",
      "contact.title": "Birlikte yeni şeyler üretelim.",
      "contact.lead":
        "Aşağıdaki kanallardan doğrudan ulaşabilir veya sağdaki formu doldurarak doğrudan mail kutuma mesaj bırakabilirsin.",
      "contact.labelMail": "E-posta",
      "contact.labelPhone": "Telefon",
      "contact.formTitle": "Yeni proje ve fikirler üzerine konuşalım.",
      "contact.fieldName": "Ad Soyad",
      "contact.fieldEmail": "Mail Adresi",
      "contact.fieldPhone": "Telefon",
      "contact.fieldMessage": "Açıklama",
      "contact.phName": "Adınız ve soyadınız",
      "contact.phEmail": "ornek@mail.com",
      "contact.phPhone": "+90 5xx xxx xx xx",
      "contact.phMessage": "Projenizden veya fikrinizden kısaca bahsedin...",
      "contact.submit": "Mesajı Gönder",
      "contact.successTitle": "Mesajın ulaştı!",
      "contact.successText":
        "İletişime geçtiğin için teşekkürler. Mesajını aldım, en kısa sürede dönüş yapacağım.",
      "contact.sendAnother": "Yeni mesaj gönder",
    },
  };

  let currentLang = DEFAULT_LANG;
  const listeners = new Set();

  function getSavedLang() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && SUPPORTED_LANGS.includes(saved)) {
        return saved;
      }
    } catch {
      // Ignore storage access restrictions
    }
    return DEFAULT_LANG;
  }

  function saveLang(lang) {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage write errors
    }
  }

  function applyLanguage(lang, { persist = false } = {}) {
    currentLang = SUPPORTED_LANGS.includes(lang) ? lang : DEFAULT_LANG;
    if (persist) {
      saveLang(currentLang);
    }

    const dict = translations[currentLang];
    document.documentElement.lang = currentLang;
    document.title =
      currentLang === "tr"
        ? "Alper Kutay Ören — Yazılım Mühendisi"
        : "Alper Kutay Ören — Software Engineer";

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        "content",
        currentLang === "tr"
          ? "Alper Kutay Ören — ODTÜ KKK Bilgisayar Mühendisliği mezunu Yazılım Geliştirici. İş deneyimleri, FizyoCore, Wardrobe App, KutAI asistanı ve iletişim."
          : "Alper Kutay Ören — METU Computer Engineering graduate & full-stack Software Developer building production web, mobile, and AI platforms."
      );
    }

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key && dict[key]) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (key && dict[key]) {
        el.setAttribute("placeholder", dict[key]);
      }
    });

    const heroTitle = document.getElementById("hero-title");
    if (heroTitle) {
      heroTitle.innerHTML = "";
      if (currentLang === "tr") {
        const brand = document.createElement("span");
        brand.className = "hero__title-green";
        brand.textContent = "KutAI";
        const suffix = document.createElement("span");
        suffix.className = "hero__title-white";
        suffix.textContent = "'a sor";
        heroTitle.append(brand, suffix);
      } else {
        const ask = document.createElement("span");
        ask.className = "hero__title-white";
        ask.textContent = "Ask ";
        const brand = document.createElement("span");
        brand.className = "hero__title-green";
        brand.textContent = "KutAI";
        heroTitle.append(ask, brand);
      }
    }

    const langToggle = document.getElementById("lang-toggle");
    if (langToggle) {
      if (currentLang === "tr") {
        langToggle.textContent = "EN";
        langToggle.setAttribute("aria-label", "Dili İngilizceye çevir");
      } else {
        langToggle.textContent = "TR";
        langToggle.setAttribute("aria-label", "Switch language to Turkish");
      }
    }

    listeners.forEach((cb) => {
      try {
        cb(currentLang);
      } catch {
        // Keep other listeners resilient
      }
    });
  }

  window.SiteI18n = {
    getLang: () => currentLang,
    setLang: (lang) => applyLanguage(lang, { persist: true }),
    toggleLang: () =>
      applyLanguage(currentLang === "en" ? "tr" : "en", { persist: true }),
    onChange: (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
  };

  function initLanguageToggle() {
    applyLanguage(getSavedLang());

    const langToggle = document.getElementById("lang-toggle");
    if (!langToggle) return;

    langToggle.addEventListener("click", () => {
      window.SiteI18n.toggleLang();
    });
  }

  /* Active Navbar Highlight on Scroll */
  function initNavScrollSpy() {
    const navLinks = Array.from(document.querySelectorAll(".topbar__link"));
    const observedIds = ["hero", "about", "projects", "contact"];
    const sections = observedIds
      .map((id) => document.getElementById(id))
      .filter((el) => el && el.offsetHeight > 0);

    if (!navLinks.length || !sections.length) return;

    const setActive = (id) => {
      navLinks.forEach((link) => {
        const href = link.getAttribute("href");
        link.classList.toggle("is-active", href === `#${id}`);
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );

    sections.forEach((sec) => observer.observe(sec));
  }

  /* Mobile Hamburger Menu (auto-closes on section click, Esc, outside click, resize) */
  function initMobileMenu() {
    const toggleBtn = document.getElementById("nav-toggle");
    const mobileMenu = document.getElementById("mobile-menu");
    const topbarEl = document.querySelector(".topbar");
    if (!toggleBtn || !mobileMenu) return;

    const closeMenu = () => {
      mobileMenu.hidden = true;
      toggleBtn.setAttribute("aria-expanded", "false");
    };

    const openMenu = () => {
      mobileMenu.hidden = false;
      toggleBtn.setAttribute("aria-expanded", "true");
    };

    toggleBtn.addEventListener("click", () => {
      if (mobileMenu.hidden) {
        openMenu();
      } else {
        closeMenu();
      }
    });

    mobileMenu.querySelectorAll("a[href^='#']").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.querySelector(".topbar__brand")?.addEventListener("click", closeMenu);

    document.addEventListener("click", (e) => {
      if (!mobileMenu.hidden && topbarEl && !topbarEl.contains(e.target)) {
        closeMenu();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !mobileMenu.hidden) {
        closeMenu();
        toggleBtn.focus();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 640 && !mobileMenu.hidden) {
        closeMenu();
      }
    });
  }

  initLanguageToggle();
  initMobileMenu();
  initNavScrollSpy();
})();
