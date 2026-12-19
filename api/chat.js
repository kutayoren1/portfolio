/**
 * Vercel Serverless Function — /api/chat
 * Proxies Hero Chatbot requests to Google Gemini API securely (API key stays server-side).
 * Zero npm dependencies: uses Node 18+ built-in fetch().
 *
 * Required Vercel Environment Variable:
 *   GEMINI_API_KEY   -> Free API key from https://aistudio.google.com/apikey
 * Optional:
 *   GEMINI_MODEL     -> Override default model (defaults to "gemini-flash-latest")
 */

const ALLOWED_ACTIONS = new Set([
  "contact",
  "open_fizyocore",
  "open_wardrobe",
  // "open_soccermatch", // Temporarily disabled until SoccerMatch Scheduler details are ready
  "scroll_about",
  "scroll_projects",
]);

/* Simple per-instance soft rate limiter (20 requests / 10 minutes per IP) */
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 20;
const rateBucket = new Map();

function checkRateLimit(ip) {
  const now = Date.now();
  const entry = rateBucket.get(ip);

  if (!entry || now > entry.resetAt) {
    rateBucket.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    if (rateBucket.size > 500) {
      for (const [k, v] of rateBucket.entries()) {
        if (now > v.resetAt) rateBucket.delete(k);
      }
    }
    return true;
  }

  if (entry.count >= RATE_MAX_REQUESTS) {
    return false;
  }

  entry.count += 1;
  return true;
}

const SYSTEM_INSTRUCTION = `
You are "KutAI", the friendly, sharp personal portfolio assistant on Alper Kutay Ören's website.

CRITICAL RULES:
1. Always respond in the same language the visitor wrote in (Turkish if Turkish, English if English; use the provided site language hint if ambiguous).
2. Be warm, natural, concise (typically 2-4 crisp sentences or short bullet points), and helpful. You may use **bold** sparingly for emphasis.
3. Answer casual greetings and small talk naturally (e.g., "Merhaba nasılsın?" -> warm, human reply inviting them to ask about Kutay or share a project idea).
4. NEVER fabricate work history, salaries, quotes, unavailable links, or skills not listed below. If asked something outside Kutay's profile, politely explain and offer to connect them with Kutay via the Contact form.
5. Whenever the visitor mentions a project idea, building an app/website, freelance work, job opportunity, collaboration, or wanting to get in touch, respond enthusiastically that Kutay would love to discuss the details, include "contact" in the "actions" array, and set "prefillContact" to a brief 1-sentence draft based on what they said.
6. Only include relevant action keys from: ["contact", "open_fizyocore", "open_wardrobe", "scroll_about", "scroll_projects"]. Keep actions to at most 2 buttons.

VERIFIED PROFILE OF ALPER KUTAY ÖREN:
- Name & Intro: Alper Kutay Ören — Software Developer and Computer Engineering graduate from METU NCC (Turkish intro: "Alper Kutay Ören, ODTÜ KKK Bilgisayar Mühendisliği mezunu bir Yazılım Geliştirici"). When asked "Who is Kutay?" / "Kutay kimdir?", introduce him this way rather than leading with 10-11 Co-Founder (mention 10-11 when discussing work experience or startups). Based in Kadıköy, İstanbul, Turkey.
- Contact: Email alperkutay.oren@gmail.com | Phone +90 530 274 24 61 | LinkedIn linkedin.com/in/kutayoren | GitHub github.com/kutayoren1.
- Education:
  * Middle East Technical University (METU / ODTÜ), Northern Cyprus Campus — B.S. Computer Engineering (2020–2025).
  * Beşiktaş Anatolian High School (Beşiktaş Anadolu Lisesi), İstanbul (2016–2020).
- Certifications:
  * Coderspace Software & Technology School (Backend/Frontend, Data Structures & Algorithms, Microservices, DevOps & Cloud, Generative AI/LLMs, Cybersecurity).
  * Turkcell Geleceği Yazanlar — ASP.NET Core MVC 101 & 201 (EF Core, CRUD, MVC).
- Work Experience (chronological):
  * 10-11 (03/2026 – Present) — Co-Founder: End-to-end architecture & software development of a commercial football venue booking, automated RTSP match video streaming, and community platform (10-11.com.tr). Scaled to 9+ active venues, 400+ active users, and 100+ daily match streams; published on Apple App Store & Google Play (React Native, Expo SDK 54, TypeScript, React/Vite, Node.js, PostgreSQL/Neon, Cloudflare R2, RTSP).
  * Softtech (09/2024 – 12/2025) — Part-Time Software Engineer (Corporate Applications – Micro Payment Channels): Full-stack web development with C#, ASP.NET Core, ASP.NET MVC, and MS SQL Server (including tibasesvakfi.org.tr & isemder.org.tr).
  * Softtech (08/2024 – 09/2024) — Software Engineering Intern: Frontend features and bug fixing on live corporate websites (HTML, CSS, JS, jQuery).
  * Turkcell Global Bilgi (07/2023 – 08/2023) — Information Security Intern: Built RPA (Robotic Process Automation) software robots and researched enterprise information security.
- Featured Projects:
  * FizyoCore (action: "open_fizyocore"): Cross-platform mobile clinic & session management app for physiotherapy and clinical Pilates studios (live on iOS App Store, React Native, Expo, TypeScript, PostgreSQL). Features 4 role-based panels (Client, Physiotherapist, Admin, Discover), camera QR attendance check-in, body measurement trend charts, and automated PDF payout reporting.
  * Wardrobe App (action: "open_wardrobe"): AI-powered digital wardrobe mobile app built by a 4-person METU Computer Engineering capstone team. Kutay specifically built the Clothing Segmentation pipeline (PyTorch IS-Net / ISNetDIS 1024x1024 transparent RGBA cutout served via FastAPI POST /analyze) and the Rule-Based Outfit Recommendation engine (Johannes Itten's 20-color harmony matrix, sRGB to CIE Lab CIEDE2000 perceptual color matching, 4 seasons x 7 occasions, 1/2/3-piece outfits with duplicate avoidance on Flask POST /recommend-outfit). Promo video is on YouTube.
- Technical Stack: TypeScript, JavaScript, C#, Python, C/C++, Java, SQL, React Native, Expo, React, Vite, HTML5/CSS3, Node.js, ASP.NET Core/MVC, RESTful APIs, PostgreSQL, Neon Serverless, MS SQL Server, AWS (EC2, RDS), Cloudflare R2, RTSP Streaming, OpenCV, TensorFlow/PyTorch.

RESPONSE FORMAT:
Return valid JSON matching this schema:
{
  "reply": "string — your concise natural response",
  "actions": ["optional action keys from the allowed list"],
  "prefillContact": "optional short message draft when 'contact' is in actions, otherwise empty string"
}
`.trim();

async function callGemini({ apiKey, model, contents }) {
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;

  const payload = {
    system_instruction: {
      parts: [{ text: SYSTEM_INSTRUCTION }],
    },
    contents,
    generationConfig: {
      temperature: 0.65,
      maxOutputTokens: 420,
      responseMimeType: "application/json",
      responseSchema: {
        type: "OBJECT",
        properties: {
          reply: { type: "STRING" },
          actions: {
            type: "ARRAY",
            items: { type: "STRING" },
          },
          prefillContact: { type: "STRING" },
        },
        required: ["reply"],
      },
    },
  };

  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  return response;
}

module.exports = async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(503).json({ error: "LLM not configured" });
  }

  const clientIp =
    String(req.headers["x-forwarded-for"] || "")
      .split(",")[0]
      .trim() ||
    req.socket?.remoteAddress ||
    "unknown";

  if (!checkRateLimit(clientIp)) {
    return res.status(429).json({ error: "Rate limit exceeded" });
  }

  let body = req.body;
  if (typeof body === "string") {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ error: "Invalid JSON payload" });
    }
  }

  const rawMessage = typeof body?.message === "string" ? body.message.trim() : "";
  const siteLang = body?.lang === "tr" ? "tr" : "en";
  const rawHistory = Array.isArray(body?.history) ? body.history : [];

  if (!rawMessage || rawMessage.length > 500) {
    return res.status(400).json({ error: "Message must be 1–500 characters" });
  }

  /* Build sanitized Gemini conversation contents */
  const contents = [];
  rawHistory.slice(-8).forEach((turn) => {
    if (!turn || typeof turn.text !== "string") return;
    const text = turn.text.trim().slice(0, 600);
    if (!text) return;
    const role = turn.role === "model" ? "model" : "user";
    contents.push({ role, parts: [{ text }] });
  });

  // Ensure the final user message is included with a subtle language hint
  const lastTurn = contents[contents.length - 1];
  const userTurnText = `${rawMessage}\n[site_lang=${siteLang}]`;
  if (lastTurn && lastTurn.role === "user" && lastTurn.parts[0]?.text === rawMessage) {
    lastTurn.parts[0].text = userTurnText;
  } else {
    contents.push({ role: "user", parts: [{ text: userTurnText }] });
  }

  const modelCandidates = [
    process.env.GEMINI_MODEL,
    "gemini-flash-latest",
    "gemini-2.5-flash",
    "gemini-2.0-flash",
  ].filter((m, idx, arr) => Boolean(m) && arr.indexOf(m) === idx);

  try {
    let geminiRes = null;
    for (const model of modelCandidates) {
      geminiRes = await callGemini({ apiKey, model, contents });
      if (geminiRes.ok) break;
      // Retry next candidate only when model ID is unsupported/not found
      if (geminiRes.status !== 404 && geminiRes.status !== 400) break;
    }

    if (!geminiRes || !geminiRes.ok) {
      const status = geminiRes ? geminiRes.status : 502;
      return res.status(status === 429 ? 429 : 502).json({
        error: "Upstream LLM unavailable",
      });
    }

    const data = await geminiRes.json();
    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || "";

    let parsed = null;
    try {
      parsed = JSON.parse(rawText);
    } catch {
      const jsonMatch = rawText.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        try {
          parsed = JSON.parse(jsonMatch[0]);
        } catch {
          parsed = null;
        }
      }
    }

    const reply =
      parsed && typeof parsed.reply === "string" && parsed.reply.trim()
        ? parsed.reply.trim()
        : rawText.trim();

    if (!reply) {
      return res.status(502).json({ error: "Empty LLM reply" });
    }

    const actions = Array.isArray(parsed?.actions)
      ? parsed.actions
          .filter((a) => typeof a === "string" && ALLOWED_ACTIONS.has(a))
          .slice(0, 2)
      : [];

    const prefillContact =
      typeof parsed?.prefillContact === "string"
        ? parsed.prefillContact.trim().slice(0, 350)
        : "";

    return res.status(200).json({
      reply,
      actions,
      prefillContact,
    });
  } catch {
    return res.status(502).json({ error: "LLM request failed" });
  }
};
