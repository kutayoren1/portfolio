/**
 * Vercel Serverless Function — /api/contact
 * Sends contact form submissions directly to Kutay's inbox via Resend REST API.
 * Zero npm dependencies: uses Node 18+ built-in fetch().
 *
 * Required Vercel Environment Variable:
 *   RESEND_API_KEY     -> Free API key from https://resend.com/api-keys
 * Optional:
 *   CONTACT_TO_EMAIL   -> Recipient email (defaults to "alperkutay.oren@gmail.com")
 *   RESEND_FROM        -> Verified sender (defaults to "Kutay Portfolio <onboarding@resend.dev>")
 */

const DEFAULT_TO_EMAIL = "alperkutay.oren@gmail.com";
const DEFAULT_FROM = "Kutay Portfolio <onboarding@resend.dev>";

/* Soft per-instance rate limiter (5 messages / 15 minutes per IP) */
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;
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

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function buildEmailHtml({ name, email, phone, message }) {
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safePhone = escapeHtml(phone || "—");
  const safeMsg = escapeHtml(message).replace(/\r?\n/g, "<br>");

  return `
<!DOCTYPE html>
<html lang="tr">
<body style="margin:0;padding:24px;background-color:#0F1117;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#F3F4F6;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:580px;margin:0 auto;background-color:#181B24;border:1px solid #2A2F3D;border-radius:14px;overflow:hidden;">
    <tr>
      <td style="padding:20px 24px;border-bottom:1px solid #2A2F3D;background-color:#131620;">
        <span style="font-family:ui-monospace,Consolas,monospace;font-size:16px;font-weight:700;color:#76D7A4;">&lt;</span><span style="font-family:ui-monospace,Consolas,monospace;font-size:16px;font-weight:700;color:#F3F4F6;">kutay </span><span style="font-family:ui-monospace,Consolas,monospace;font-size:16px;font-weight:700;color:#76D7A4;">/&gt;</span>
        <div style="margin-top:6px;font-size:13px;color:#9CA3AF;">Portföy İletişim Formundan Yeni Mesaj</div>
      </td>
    </tr>
    <tr>
      <td style="padding:24px;">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;margin-bottom:20px;">
          <tr>
            <td style="padding:8px 0;width:110px;font-size:12px;color:#9CA3AF;text-transform:uppercase;letter-spacing:0.06em;">Ad Soyad</td>
            <td style="padding:8px 0;font-size:15px;font-weight:600;color:#F3F4F6;">${safeName}</td>
          </tr>
          <tr>
            <td style="padding:8px 0;font-size:12px;color:#9CA3AF;text-transform:uppercase;letter-spacing:0.06em;">E-posta</td>
            <td style="padding:8px 0;font-size:15px;"><a href="mailto:${safeEmail}" style="color:#818CF8;text-decoration:none;">${safeEmail}</a></td>
          </tr>
          <tr>
            <td style="padding:8px 0;font-size:12px;color:#9CA3AF;text-transform:uppercase;letter-spacing:0.06em;">Telefon</td>
            <td style="padding:8px 0;font-size:15px;color:#F3F4F6;">${safePhone}</td>
          </tr>
        </table>
        <div style="padding:16px 18px;background-color:#0F1117;border:1px solid #2A2F3D;border-radius:10px;">
          <div style="font-size:11px;color:#76D7A4;text-transform:uppercase;letter-spacing:0.08em;margin-bottom:8px;font-family:ui-monospace,Consolas,monospace;">Mesaj / Açıklama</div>
          <div style="font-size:14px;line-height:1.65;color:#E5E7EB;">${safeMsg}</div>
        </div>
      </td>
    </tr>
  </table>
</body>
</html>`.trim();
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

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return res.status(503).json({ error: "Email service not configured" });
  }

  const clientIp =
    String(req.headers["x-forwarded-for"] || "")
      .split(",")[0]
      .trim() ||
    req.socket?.remoteAddress ||
    "unknown";

  if (!checkRateLimit(clientIp)) {
    return res.status(429).json({ error: "Too many requests" });
  }

  let body = req.body;
  if (typeof body === "string") {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ error: "Invalid JSON payload" });
    }
  }

  // Honeypot trap — pretend success for bots without sending email
  if (body && typeof body._honey === "string" && body._honey.trim()) {
    return res.status(200).json({ ok: true });
  }

  const name = typeof body?.name === "string" ? body.name.trim() : "";
  const email = typeof body?.email === "string" ? body.email.trim() : "";
  const phone = typeof body?.phone === "string" ? body.phone.trim() : "";
  const message = typeof body?.message === "string" ? body.message.trim() : "";

  if (!name || name.length > 120) {
    return res.status(400).json({ error: "Invalid name" });
  }
  if (!email || email.length > 180 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: "Invalid email" });
  }
  if (!message || message.length > 1500) {
    return res.status(400).json({ error: "Invalid message" });
  }

  const toEmail = process.env.CONTACT_TO_EMAIL || DEFAULT_TO_EMAIL;
  const fromEmail = process.env.RESEND_FROM || DEFAULT_FROM;

  const plainText = [
    `Ad Soyad / Name: ${name}`,
    `E-posta / Email: ${email}`,
    `Telefon / Phone: ${phone || "-"}`,
    "",
    "Mesaj / Message:",
    message,
  ].join("\n");

  try {
    const resendRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: `Yeni Mesaj (Portföy) — ${name}`,
        text: plainText,
        html: buildEmailHtml({ name, email, phone, message }),
      }),
    });

    if (!resendRes.ok) {
      return res.status(502).json({ error: "Email delivery failed" });
    }

    const result = await resendRes.json().catch(() => ({}));
    return res.status(200).json({ ok: true, id: result.id || null });
  } catch {
    return res.status(502).json({ error: "Email delivery request failed" });
  }
};
