(() => {
  const heroGridEl = document.getElementById("hero-grid");
  const shellEl = document.getElementById("chatbot-shell");
  const viewportEl = document.getElementById("chat-viewport");
  const messagesEl = document.getElementById("chat-messages");
  const formEl = document.getElementById("chat-form");
  const inputEl = document.getElementById("chat-input");
  const sendBtnEl = document.getElementById("chat-send-btn");
  const resetBtnEl = document.getElementById("chat-reset-btn");
  const expandBtnEl = document.getElementById("chat-expand-btn");
  const promptChips = Array.from(document.querySelectorAll(".prompt-chip"));

  if (!messagesEl || !formEl || !inputEl) return;

  const API_ENDPOINT = "/api/chat";
  const API_TIMEOUT_MS = 12000;
  const MAX_HISTORY_TURNS = 8;

  const history = [];
  let isBusy = false;
  let hasUserSpoken = false;

  const getSiteLang = () =>
    window.SiteI18n ? window.SiteI18n.getLang() : "en";

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  /* =========================================================
     Cursor Spotlight on Chatbot Shell
     ========================================================= */
  if (shellEl && !prefersReducedMotion) {
    shellEl.addEventListener("pointermove", (e) => {
      const rect = shellEl.getBoundingClientRect();
      shellEl.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
      shellEl.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
      shellEl.style.setProperty("--spot-opacity", "0.42");
    });

    shellEl.addEventListener("pointerleave", () => {
      shellEl.style.setProperty("--spot-opacity", "0");
    });
  }

  /* =========================================================
     Formatting & Helpers
     ========================================================= */
  function formatTime() {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");
    return `${hh}:${mm}`;
  }

  function scrollToBottom() {
    if (!viewportEl) return;
    viewportEl.scrollTo({
      top: viewportEl.scrollHeight,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  }

  /* Safe lightweight bold renderer (**text** -> <strong>) without innerHTML injection */
  function appendFormattedText(container, rawText) {
    const text = String(rawText || "");
    const parts = text.split(/(\*\*[^*]+\*\*)/g);
    parts.forEach((part) => {
      if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
        const strong = document.createElement("strong");
        strong.textContent = part.slice(2, -2);
        container.appendChild(strong);
      } else if (part) {
        container.appendChild(document.createTextNode(part));
      }
    });
  }

  /* =========================================================
     Interactive Page Actions triggered from Chat Bubbles
     ========================================================= */
  const ACTION_META = {
    contact: {
      primary: true,
      label: { en: "Go to Contact Form →", tr: "İletişim Formuna Git →" },
      run: ({ prefill } = {}) => {
        const contactSection = document.getElementById("contact");
        const msgInput = document.getElementById("contact-message");
        const nameInput = document.getElementById("contact-name");
        const formShell = document.getElementById("contact-form-shell");
        const successPanel = document.getElementById("contact-success");
        const contactForm = document.getElementById("contact-form");

        if (successPanel && !successPanel.hidden && contactForm) {
          successPanel.hidden = true;
          contactForm.hidden = false;
        }

        if (contactSection) {
          contactSection.scrollIntoView({
            behavior: prefersReducedMotion ? "auto" : "smooth",
            block: "start",
          });
        }

        if (prefill && msgInput && !msgInput.value.trim()) {
          msgInput.value = prefill;
          msgInput.dispatchEvent(new Event("input", { bubbles: true }));
        }

        if (formShell) {
          formShell.classList.add("is-highlighted");
          setTimeout(() => formShell.classList.remove("is-highlighted"), 1800);
        }

        setTimeout(() => {
          (nameInput || msgInput)?.focus({ preventScroll: true });
        }, 520);
      },
    },
    open_fizyocore: {
      primary: false,
      label: { en: "Inspect FizyoCore ↗", tr: "FizyoCore'u İncele ↗" },
      run: () => window.SiteProjects?.open("fizyocore"),
    },
    open_wardrobe: {
      primary: false,
      label: { en: "Inspect Wardrobe App ↗", tr: "Wardrobe App'i İncele ↗" },
      run: () => window.SiteProjects?.open("wardrobe"),
    },
    open_soccermatch: {
      primary: false,
      label: { en: "Inspect SoccerMatch ↗", tr: "SoccerMatch'i İncele ↗" },
      run: () => window.SiteProjects?.open("soccermatch"),
    },
    scroll_about: {
      primary: false,
      label: { en: "View About & Experience ↓", tr: "Hakkımda Bölümüne Git ↓" },
      run: () => {
        document.getElementById("about")?.scrollIntoView({
          behavior: prefersReducedMotion ? "auto" : "smooth",
          block: "start",
        });
      },
    },
    scroll_projects: {
      primary: false,
      label: { en: "Explore Projects ↓", tr: "Projeleri Gör ↓" },
      run: () => {
        document.getElementById("projects")?.scrollIntoView({
          behavior: prefersReducedMotion ? "auto" : "smooth",
          block: "start",
        });
      },
    },
  };

  /* =========================================================
     Render Messages & Typing State
     ========================================================= */
  function appendMessage({ role, text, actions = [], prefillContact = "", lang }) {
    const activeLang = lang || getSiteLang();
    const row = document.createElement("div");
    row.className = `chat-msg chat-msg--${role}`;

    if (role === "bot") {
      const avatar = document.createElement("img");
      avatar.src = "assets/kutai-dog.webp";
      avatar.alt = "";
      avatar.width = 32;
      avatar.height = 32;
      avatar.className = "chat-msg__avatar";
      avatar.setAttribute("aria-hidden", "true");
      row.appendChild(avatar);
    }

    const stack = document.createElement("div");
    stack.className = "chat-msg__stack";

    const bubble = document.createElement("div");
    bubble.className = "chat-bubble";
    if (role === "bot") {
      appendFormattedText(bubble, text);
    } else {
      bubble.textContent = text;
    }
    stack.appendChild(bubble);

    const validActions = (actions || []).filter((key) => ACTION_META[key]);
    if (role === "bot" && validActions.length) {
      const actionsWrap = document.createElement("div");
      actionsWrap.className = "chat-actions";

      validActions.forEach((actionKey) => {
        const cfg = ACTION_META[actionKey];
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = cfg.primary
          ? "chat-action-btn chat-action-btn--primary"
          : "chat-action-btn";
        btn.textContent = cfg.label[activeLang] || cfg.label.en;
        btn.addEventListener("click", () => {
          cfg.run({ prefill: actionKey === "contact" ? prefillContact : "" });
        });
        actionsWrap.appendChild(btn);
      });

      stack.appendChild(actionsWrap);
    }

    const timeEl = document.createElement("span");
    timeEl.className = "chat-msg__time";
    timeEl.textContent = formatTime();
    stack.appendChild(timeEl);

    row.appendChild(stack);
    messagesEl.appendChild(row);
    scrollToBottom();
    return row;
  }

  function appendTypingIndicator() {
    const row = document.createElement("div");
    row.className = "chat-msg chat-msg--bot";
    row.id = "chat-typing-row";

    const avatar = document.createElement("img");
    avatar.src = "assets/kutai-dog.webp";
    avatar.alt = "";
    avatar.width = 32;
    avatar.height = 32;
    avatar.className = "chat-msg__avatar";
    avatar.setAttribute("aria-hidden", "true");

    const typing = document.createElement("div");
    typing.className = "chat-typing";
    typing.setAttribute(
      "aria-label",
      getSiteLang() === "tr" ? "Asistan yazıyor" : "Assistant is typing"
    );

    for (let i = 0; i < 3; i += 1) {
      const dot = document.createElement("span");
      dot.className = "chat-typing__dot";
      typing.appendChild(dot);
    }

    row.append(avatar, typing);
    messagesEl.appendChild(row);
    scrollToBottom();
    return row;
  }

  function renderWelcome() {
    const lang = getSiteLang();
    messagesEl.innerHTML = "";
    const greeting =
      lang === "tr"
        ? "Merhaba! Ben **KutAI**, Alper Kutay Ören'in portföy asistanıyım.\n\nDeneyimleri, projeleri veya kullandığı teknolojiler hakkında istediğini sorabilir; aklında bir **proje fikri** varsa paylaşabilirsin."
        : "Hi! I'm **KutAI**, Alper Kutay Ören's portfolio assistant.\n\nAsk me anything about his experience, projects, or tech stack — or share a **project idea** you'd like to collaborate on.";

    appendMessage({ role: "bot", text: greeting, lang });
  }

  /* =========================================================
     Client-Side Hybrid Intent & Knowledge Engine (Fallback + Offline)
     ========================================================= */
  function normalizeText(str) {
    return String(str || "")
      .toLowerCase()
      .replace(/ı/g, "i")
      .replace(/İ/g, "i")
      .replace(/ğ/g, "g")
      .replace(/ü/g, "u")
      .replace(/ş/g, "s")
      .replace(/ö/g, "o")
      .replace(/ç/g, "c")
      .replace(/[^a-z0-9\s\-+#.@]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function detectPromptLang(rawText, fallbackLang) {
    if (/[ğüşöçıİĞÜŞÖÇ]/.test(rawText)) return "tr";
    const norm = normalizeText(rawText);
    const trSignals = [
      "merhaba", "selam", "nasilsin", "naber", "kimdir", "kimsin", "hakkinda",
      "projeler", "proje", "fikrim", "fikir", "iletisim", "nerede", "okudun",
      "okul", "deneyim", "tecrube", "hangi", "teknoloji", "bahset", "anlat",
      "calis", "tesekkur", "sag ol", "eyvallah", "gorusuruz", "istiyorum",
      "yapabilir", "kurucu", "egitim", "sertifika", "odtu", "uygulama", "kombin"
    ];
    const enSignals = [
      "hello", "hi", "hey", "how are you", "who is", "who are", "about",
      "projects", "project", "idea", "contact", "email", "phone", "where",
      "education", "degree", "experience", "work", "stack", "skills", "tell me",
      "build", "collaborate", "hire", "freelance", "thanks", "thank you", "bye"
    ];

    let trScore = 0;
    let enScore = 0;
    trSignals.forEach((w) => {
      if (norm.includes(w)) trScore += 1;
    });
    enSignals.forEach((w) => {
      if (norm.includes(w)) enScore += 1;
    });

    if (trScore > enScore) return "tr";
    if (enScore > trScore) return "en";
    return fallbackLang;
  }

  function hasAny(norm, keywords) {
    return keywords.some((kw) => {
      if (kw.includes(" ")) return norm.includes(kw);
      return new RegExp(`(^|\\s)${kw.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`, "i").test(norm);
    });
  }

  function generateLocalReply(rawMessage) {
    const lang = detectPromptLang(rawMessage, getSiteLang());
    const norm = normalizeText(rawMessage);

    const isGreeting = hasAny(norm, [
      "merhaba", "selam", "slm", "mrb", "hey", "hi", "hello",
      "gunaydin", "iyi gunler", "iyi aksamlar", "good morning", "good evening"
    ]);
    const isWellbeing = hasAny(norm, [
      "nasilsin", "naber", "ne haber", "nasil gidiyor", "iyi misin",
      "keyifler", "how are you", "whats up", "how is it going", "hows it going"
    ]);

    // 1. Project Idea / Collaboration / Hiring -> Warm redirect + prefill Contact Form
    const isProjectIdea = hasAny(norm, [
      "fikrim var", "proje fikri", "proje fikrim", "bir fikrim", "uygulama yaptir",
      "uygulama gelistir", "web sitesi yaptir", "site yaptir", "birlikte calis",
      "is birligi", "isbirligi", "beraber yap", "birlikte yap", "proje gelistir",
      "freelance", "teklif", "is teklifi", "calismak istiyor", "danismanlik",
      "project idea", "have an idea", "build an app", "build a website",
      "work together", "collaborate", "hire", "freelance", "partnership", "startup idea"
    ]);

    if (isProjectIdea) {
      const prefill =
        rawMessage.trim().length > 18
          ? rawMessage.trim()
          : lang === "tr"
            ? "Merhaba Kutay, aklımdaki proje fikri üzerine konuşmak istiyorum."
            : "Hi Kutay, I'd love to discuss a project idea with you.";

      return {
        lang,
        reply:
          lang === "tr"
            ? "Harika bir fikir gibi duruyor! Kutay yeni projeler, ürün geliştirme ve iş birlikleri üzerine konuşmaktan her zaman keyif alır.\n\nDetayları doğrudan paylaşabilmen için seni **İletişim** bölümüne yönlendirebilirim — aşağıdaki butona basarsan mesajını form kutusuna hazır hale getireyim."
            : "That sounds exciting! Kutay is always happy to discuss new projects, product ideas, and collaborations.\n\nLet's get you connected directly — click the button below to jump to the **Contact** form, and I'll even pre-fill your note to save you a step.",
        actions: ["contact"],
        prefillContact: prefill,
      };
    }

    // 2. Specific Projects (FizyoCore, Wardrobe App, SoccerMatch)
    if (hasAny(norm, ["fizyocore", "fizyo", "pilates", "fizyoterapi", "qr yoklama", "klinik", "hakedis", "app store"])) {
      return {
        lang,
        reply:
          lang === "tr"
            ? "**FizyoCore**, fizyoterapi ve klinik pilates stüdyoları için geliştirilmiş ve **iOS App Store**'da yayında olan uçtan uca bir mobil yönetim uygulamasıdır.\n\n**Öne çıkanlar:** 4 rol tabanlı panel (Danışan, Fizyoterapist, Yönetici, Keşfet), kamera ile anlık QR yoklama, vücut ölçümü gelişim grafikleri ve otomatik PDF hakediş raporlaması."
            : "**FizyoCore** is a production cross-platform mobile app live on the **iOS App Store** built for physiotherapy and clinical Pilates studios.\n\n**Highlights:** 4 role-based panels (Client, Physiotherapist, Admin, Discover), camera QR attendance check-in, body measurement trend charts, and automated PDF payout reports.",
        actions: ["open_fizyocore"],
      };
    }

    if (hasAny(norm, ["wardrobe", "gardirop", "kombin", "segmentation", "segmentasyon", "is-net", "isnet", "itten", "ciede2000", "kiyafet"])) {
      return {
        lang,
        reply:
          lang === "tr"
            ? "**Wardrobe App**, ODTÜ Bilgisayar Mühendisliği'nde 4 kişilik ekip projesi olarak geliştirilen yapay zekâ destekli bir dijital gardırop uygulamasıdır.\n\nKutay bu projede özellikle **Segmentation** (PyTorch IS-Net ile şeffaf RGBA kıyafet ayrıştırma & FastAPI servisi) ve **Rule-Based Outfit Recommendation** (Johannes Itten renk uyumu matrisi, CIEDE2000 CIE Lab eşleme & Flask servisi) modüllerini geliştirdi."
            : "**Wardrobe App** is an AI-powered digital wardrobe assistant built in a 4-person Computer Engineering team at METU.\n\nKutay specifically engineered the **Segmentation** pipeline (PyTorch IS-Net RGBA clothing cutout on FastAPI) and the **Rule-Based Outfit Recommendation** engine (Johannes Itten's 20-color harmony matrix + CIEDE2000 CIE Lab matching on Flask).",
        actions: ["open_wardrobe"],
      };
    }

    /* Temporarily commented out until SoccerMatch Scheduler details are added
    if (hasAny(norm, ["soccermatch", "scheduler", "ec2", "rds", "zamanlayici"])) {
      return {
        lang,
        reply:
          lang === "tr"
            ? "**SoccerMatch Scheduler**, futbol maçlarını organize etmek için geliştirilen bulut tabanlı bir web uygulamasıdır.\n\nGiriş/kayıt akışları, etkileşimli maç zamanlayıcı, sıralama paneli ve **Amazon EC2 & Amazon RDS** bulut entegrasyonu içerir."
            : "**SoccerMatch Scheduler** is a cloud-backed web application for organizing football matches.\n\nIt features authentication flows, an interactive match scheduler, a player ranking dashboard, and **Amazon EC2 & Amazon RDS** cloud infrastructure.",
        actions: ["open_soccermatch"],
      };
    }
    */

    // 3. Projects Overview
    if (hasAny(norm, ["projeler", "proje", "projects", "portfolio", "portfoy", "neler yapti", "uygulamalar", "apps"])) {
      return {
        lang,
        reply:
          lang === "tr"
            ? "Kutay'ın öne çıkan projeleri:\n\n• **FizyoCore** — Klinik & seans yönetimi mobil uygulaması (React Native, Expo, App Store)\n• **Wardrobe App** — IS-Net segmentasyon & kural tabanlı kombin öneri motoru (PyTorch, FastAPI, Flask)\n\nAşağıdan doğrudan detaylı inceleme penceresini açabilirsin."
            : "Here are Kutay's featured engineering builds:\n\n• **FizyoCore** — Clinic & session management mobile app (React Native, Expo, App Store)\n• **Wardrobe App** — IS-Net segmentation & rule-based outfit recommendation engine (PyTorch, FastAPI, Flask)\n\nYou can jump straight into either case study below.",
        actions: ["open_fizyocore", "open_wardrobe", "scroll_projects"],
      };
    }

    // 4. 10-11 Co-Founder
    if (hasAny(norm, ["10-11", "10 11", "on onbir", "kurucu", "cofounder", "co-founder", "halisaha", "rtsp", "tesis"])) {
      return {
        lang,
        reply:
          lang === "tr"
            ? "Kutay, **10-11** platformunun **Kurucu Ortağı (Co-Founder)**.\n\nFutbol sahası rezervasyonu, otomatik RTSP maç videosu yayını ve topluluk özelliklerini birleştiren platformu uçtan uca geliştirerek **9+ aktif tesise**, **400+ kullanıcıya** ve günlük **100+ maç kaydına** ölçekledi (iOS & Android'de yayında)."
            : "Kutay is the **Co-Founder** of **10-11** — a commercial football venue booking, automated RTSP match video streaming, and community platform.\n\nHe architected and scaled it across React Native, React, Node.js, PostgreSQL, and Cloudflare R2 to **9+ active venues**, **400+ active users**, and **100+ daily match streams** on iOS & Android.",
        actions: ["scroll_about"],
      };
    }

    // 5. Work Experience / Career / Softtech / Turkcell
    if (hasAny(norm, ["deneyim", "tecrube", "experience", "kariyer", "career", "softtech", "turkcell", "global bilgi", "rpa", "staj", "calisti", "cv", "ozgecmis", "resume"])) {
      return {
        lang,
        reply:
          lang === "tr"
            ? "Kutay'ın kronolojik iş deneyimi:\n\n• **10-11** (03/2026 – Günümüz) — **Kurucu Ortak**: Full-stack mobil/web & RTSP video yayın platformu\n• **Softtech** (09/2024 – 12/2025) — **Yarı Zamanlı Yazılım Mühendisi**: C#, ASP.NET Core/MVC ve MS SQL Server ile kurumsal mikro ödeme uygulamaları\n• **Softtech** (08/2024 – 09/2024) — **Yazılım Mühendisliği Stajyeri**\n• **Turkcell Global Bilgi** (07/2023 – 08/2023) — **Bilgi Güvenliği Stajyeri** (RPA otomasyon)"
            : "Here is Kutay's chronological career path:\n\n• **10-11** (03/2026 – Present) — **Co-Founder**: End-to-end mobile, web & RTSP streaming platform\n• **Softtech** (09/2024 – 12/2025) — **Part-Time Software Engineer**: Full-stack C#, ASP.NET Core/MVC & MS SQL Server\n• **Softtech** (08/2024 – 09/2024) — **Software Engineering Intern**\n• **Turkcell Global Bilgi** (07/2023 – 08/2023) — **Information Security Intern** (RPA automation)",
        actions: ["scroll_about"],
      };
    }

    // 6. Education & Certifications
    if (hasAny(norm, ["egitim", "okul", "universite", "odtu", "metu", "besiktas", "lise", "mezun", "sertifika", "coderspace", "gelecegi yazanlar", "education", "degree", "certificate"])) {
      return {
        lang,
        reply:
          lang === "tr"
            ? "**Eğitim:**\n• **Orta Doğu Teknik Üniversitesi (ODTÜ)** — Bilgisayar Mühendisliği (2020 – 2025)\n• **Beşiktaş Anadolu Lisesi** (2016 – 2020)\n\n**Sertifikalar:** Coderspace Yazılım ve Teknoloji Okulu ile Turkcell Geleceği Yazanlar **ASP.NET Core MVC 101 & 201**."
            : "**Education:**\n• **Middle East Technical University (METU)** — Computer Engineering (2020 – 2025)\n• **Beşiktaş Anatolian High School** (2016 – 2020)\n\n**Certifications:** Coderspace Software & Technology School and Turkcell Geleceği Yazanlar **ASP.NET Core MVC 101 & 201**.",
        actions: ["scroll_about"],
      };
    }

    // 7. Tech Stack & Skills
    if (hasAny(norm, ["teknoloji", "stack", "skills", "yetenek", "yetkinlik", "dil", "diller", "react", "typescript", "python", "node", "dotnet", "asp.net", "c#", "sql", "postgresql", "pytorch", "opencv", "bulut", "cloud"])) {
      return {
        lang,
        reply:
          lang === "tr"
            ? "Kutay full-stack mobil, web, backend ve yapay zekâ tarafında geniş bir teknoloji yığınıyla çalışıyor:\n\n• **Diller:** TypeScript, JavaScript, C#, Python, C/C++, Java, SQL\n• **Mobil & Web:** React Native, Expo, React, Vite, HTML5/CSS3\n• **Backend & VT:** Node.js, ASP.NET Core/MVC, RESTful API, PostgreSQL, MS SQL Server\n• **Bulut & YZ:** AWS (EC2, RDS), Cloudflare R2, RTSP Streaming, PyTorch, OpenCV"
            : "Kutay works across the full mobile, web, backend, and AI engineering stack:\n\n• **Languages:** TypeScript, JavaScript, C#, Python, C/C++, Java, SQL\n• **Mobile & Web:** React Native, Expo, React, Vite, HTML5/CSS3\n• **Backend & DB:** Node.js, ASP.NET Core/MVC, RESTful APIs, PostgreSQL, MS SQL Server\n• **Cloud & AI:** AWS (EC2, RDS), Cloudflare R2, RTSP Streaming, PyTorch, OpenCV",
        actions: ["scroll_about"],
      };
    }

    // 8. Contact Info
    if (hasAny(norm, ["iletisim", "mail", "eposta", "e-posta", "email", "telefon", "numara", "linkedin", "github", "ulas", "contact", "reach", "phone"])) {
      return {
        lang,
        reply:
          lang === "tr"
            ? "Kutay'a aşağıdaki kanallardan doğrudan ulaşabilirsin:\n\n• **E-posta:** alperkutay.oren@gmail.com\n• **LinkedIn:** linkedin.com/in/kutayoren\n• **GitHub:** github.com/kutayoren1\n\nDilersen doğrudan aşağıdaki iletişim formundan da mesaj bırakabilirsin."
            : "You can reach Kutay directly via:\n\n• **Email:** alperkutay.oren@gmail.com\n• **LinkedIn:** linkedin.com/in/kutayoren\n• **GitHub:** github.com/kutayoren1\n\nOr jump right down to the contact form below to send a message straight to his inbox.",
        actions: ["contact"],
      };
    }

    // 9. Who is Kutay / About
    if (hasAny(norm, ["kimdir", "kimsin", "kutay kim", "kendinden bahset", "hakkinda", "tanit", "who is", "who are you", "about kutay", "tell me about"])) {
      return {
        lang,
        reply:
          lang === "tr"
            ? "**Alper Kutay Ören**, ODTÜ KKK Bilgisayar Mühendisliği mezunu bir Yazılım Geliştirici.\n\nReact Native, React, TypeScript, Node.js ve ASP.NET Core başta olmak üzere üretim seviyesi mobil ve web platformları tasarlayıp App Store, Google Play ve bulut altyapılarında yayına alıyor."
            : "**Alper Kutay Ören** is a Software Developer and Computer Engineering graduate from METU NCC.\n\nHe builds and ships production mobile & web platforms across React Native, React, TypeScript, Node.js, and ASP.NET Core — from architecture to the Apple App Store, Google Play, and cloud.",
        actions: ["scroll_about", "scroll_projects"],
      };
    }

    // 10. Combined Greeting + How are you (e.g. "Merhaba nasılsın?")
    if (isGreeting && isWellbeing) {
      return {
        lang,
        reply:
          lang === "tr"
            ? "Merhaba! Çok iyiyim, teşekkürler — umarım senin günün de harika geçiyordur.\n\nKutay'ın projeleri, deneyimleri ya da aklındaki bir fikir hakkında konuşmak ister misin?"
            : "Hey there! I'm doing great, thanks for asking — hope your day is going well too.\n\nWould you like to explore Kutay's projects, background, or chat about a project idea?",
        actions: [],
      };
    }

    // 11. Wellbeing only
    if (isWellbeing) {
      return {
        lang,
        reply:
          lang === "tr"
            ? "Harikayım, teşekkür ederim! Senin için buradayım — Kutay'ın çalışmaları hakkında merak ettiklerini sorabilir veya bir proje fikrinden bahsedebilirsin."
            : "Doing great, thank you! I'm ready to help — feel free to ask about Kutay's engineering work or share a project idea.",
        actions: [],
      };
    }

    // 12. Greeting only
    if (isGreeting) {
      return {
        lang,
        reply:
          lang === "tr"
            ? "Merhaba, hoş geldin! Kutay'ın deneyimleri, **FizyoCore** veya **Wardrobe App** projeleri hakkında bilgi verebilir ya da yeni bir proje fikrin varsa seni doğrudan iletişime yönlendirebilirim. Nasıl yardımcı olayım?"
            : "Hello and welcome! I can walk you through Kutay's experience, **FizyoCore**, **Wardrobe App**, or help connect you with him for a new project idea. What would you like to know?",
        actions: [],
      };
    }

    // 13. Thanks / Goodbye
    if (hasAny(norm, ["tesekkur", "sag ol", "sagol", "eyvallah", "thanks", "thank you", "gorusuruz", "hoscakal", "bye", "goodbye"])) {
      return {
        lang,
        reply:
          lang === "tr"
            ? "Rica ederim, ne demek! Başka bir sorun olursa veya Kutay'la iletişime geçmek istersen buradayım."
            : "You're very welcome! Feel free to ask anytime or reach out to Kutay directly whenever you're ready.",
        actions: ["contact"],
      };
    }

    // 14. Smart Graceful Fallback
    return {
      lang,
      reply:
        lang === "tr"
          ? "Bunu tam olarak portföy verilerimden çıkaramadım, ama Kutay'ın **iş deneyimleri**, **projeleri (FizyoCore, Wardrobe App)** veya **teknoloji yığını** hakkında her şeyi sorabilirsin.\n\nÖzel bir sorun veya proje fikrin varsa doğrudan Kutay'a mesaj bırakabilirsin:"
          : "I'm not fully sure how to answer that from Kutay's portfolio notes, though I can tell you all about his **experience**, **projects (FizyoCore, Wardrobe App)**, or **tech stack**.\n\nIf you have a specific question or project in mind, feel free to message Kutay directly:",
      actions: ["contact", "scroll_projects"],
      prefillContact: rawMessage.trim().length > 10 ? rawMessage.trim() : "",
    };
  }

  /* =========================================================
     Hybrid Reply Router: Vercel Gemini API -> Seamless Local Fallback
     ========================================================= */
  async function getBotReply(userText) {
    const canCallApi =
      window.location.protocol === "http:" ||
      window.location.protocol === "https:";

    if (canCallApi) {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), API_TIMEOUT_MS);

      try {
        const res = await fetch(API_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            message: userText,
            lang: getSiteLang(),
            history: history.slice(-MAX_HISTORY_TURNS),
          }),
          signal: controller.signal,
        });

        clearTimeout(timer);

        if (res.ok) {
          const data = await res.json();
          if (data && typeof data.reply === "string" && data.reply.trim()) {
            return {
              reply: data.reply.trim(),
              actions: Array.isArray(data.actions) ? data.actions : [],
              prefillContact:
                typeof data.prefillContact === "string"
                  ? data.prefillContact
                  : "",
              lang: detectPromptLang(data.reply, getSiteLang()),
            };
          }
        }
      } catch {
        clearTimeout(timer);
        // Gracefully fall through to local intent engine
      }
    }

    // Natural brief thinking cadence for local fallback mode
    await new Promise((r) => setTimeout(r, prefersReducedMotion ? 60 : 380));
    return generateLocalReply(userText);
  }

  /* =========================================================
     Send Flow
     ========================================================= */
  function syncSendState() {
    if (!sendBtnEl) return;
    sendBtnEl.disabled = isBusy || !inputEl.value.trim();
  }

  async function sendMessage(rawText) {
    const text = String(rawText || "").trim();
    if (!text || isBusy) return;

    isBusy = true;
    hasUserSpoken = true;
    inputEl.value = "";
    syncSendState();

    appendMessage({ role: "user", text });
    history.push({ role: "user", text });

    const typingRow = appendTypingIndicator();

    try {
      const result = await getBotReply(text);
      typingRow.remove();

      appendMessage({
        role: "bot",
        text: result.reply,
        actions: result.actions,
        prefillContact: result.prefillContact,
        lang: result.lang,
      });

      history.push({ role: "model", text: result.reply });
      if (history.length > MAX_HISTORY_TURNS * 2) {
        history.splice(0, history.length - MAX_HISTORY_TURNS * 2);
      }
    } catch {
      typingRow.remove();
      const fallback = generateLocalReply(text);
      appendMessage({
        role: "bot",
        text: fallback.reply,
        actions: fallback.actions,
        prefillContact: fallback.prefillContact,
        lang: fallback.lang,
      });
    } finally {
      isBusy = false;
      syncSendState();
      inputEl.focus();
    }
  }

  /* =========================================================
     Event Bindings
     ========================================================= */
  formEl.addEventListener("submit", (e) => {
    e.preventDefault();
    sendMessage(inputEl.value);
  });

  inputEl.addEventListener("input", syncSendState);

  promptChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const text = chip.textContent?.trim();
      if (text) sendMessage(text);
    });
  });

  if (resetBtnEl) {
    resetBtnEl.addEventListener("click", () => {
      if (isBusy) return;
      history.length = 0;
      hasUserSpoken = false;
      renderWelcome();
      inputEl.focus();
    });
  }

  if (expandBtnEl && heroGridEl) {
    expandBtnEl.addEventListener("click", () => {
      const expanded = heroGridEl.classList.toggle("is-expanded");
      expandBtnEl.setAttribute("aria-pressed", String(expanded));
      scrollToBottom();
      inputEl.focus();
    });
  }

  /* Live Language Sync */
  window.SiteI18n?.onChange(() => {
    if (!hasUserSpoken) {
      renderWelcome();
    }
  });

  /* Boot */
  renderWelcome();
  syncSendState();
})();
