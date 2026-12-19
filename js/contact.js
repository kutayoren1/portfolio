(() => {
  const TARGET_EMAIL = "alperkutay.oren@gmail.com";
  const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${TARGET_EMAIL}`;

  const formEl = document.getElementById("contact-form");
  const submitBtn = document.getElementById("contact-submit-btn");
  const submitLabel = submitBtn?.querySelector(".submit-btn__label");
  const feedbackEl = document.getElementById("contact-feedback");
  const successEl = document.getElementById("contact-success");
  const resetBtn = document.getElementById("contact-reset-btn");
  const formShellEl = document.getElementById("contact-form-shell");
  const messageInput = document.getElementById("contact-message");
  const charCountEl = document.getElementById("contact-char-count");

  const getLang = () =>
    window.SiteI18n ? window.SiteI18n.getLang() : "en";

  const msgs = {
    en: {
      sending: "Sending...",
      submit: "Send Message",
      errName: "Please enter your full name.",
      errEmailReq: "Please enter your email address.",
      errEmailInvalid: "Please enter a valid email address.",
      errMsg: "Please write a short description of your project or idea.",
      localNote:
        "Direct email delivery activates once the site is served over HTTPS. For local preview, you can send this message right now via your mail app:",
      sendErr:
        "Could not send directly right now. You can send the pre-filled email via your mail app:",
      openMailApp: "Open in Mail App ↗",
      mailSubjectPrefix: "New Message from Website",
    },
    tr: {
      sending: "Gönderiliyor...",
      submit: "Mesajı Gönder",
      errName: "Lütfen adınızı ve soyadınızı girin.",
      errEmailReq: "Lütfen e-posta adresinizi girin.",
      errEmailInvalid: "Lütfen geçerli bir e-posta adresi girin.",
      errMsg: "Lütfen projeniz veya fikriniz hakkında kısa bir açıklama yazın.",
      localNote:
        "Doğrudan form gönderimi site HTTPS üzerinden yayınlandığında aktif olur. Yerel önizlemede mesajını tek tıkla e-posta uygulamandan gönderebilirsin:",
      sendErr:
        "Şu an doğrudan gönderim yapılamadı. Mesajını hazır doldurulmuş olarak e-posta uygulamandan gönderebilirsin:",
      openMailApp: "E-posta Uygulamasında Aç ↗",
      mailSubjectPrefix: "Web Sitesinden Yeni Mesaj",
    },
  };

  const t = () => msgs[getLang()] || msgs.en;

  /* Cursor Spotlight on Form Border (matches Hero Terminal) */
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (formShellEl && !prefersReducedMotion) {
    formShellEl.addEventListener("pointermove", (e) => {
      const rect = formShellEl.getBoundingClientRect();
      formShellEl.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
      formShellEl.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
      formShellEl.style.setProperty("--spot-opacity", "0.38");
    });

    formShellEl.addEventListener("pointerleave", () => {
      formShellEl.style.setProperty("--spot-opacity", "0");
    });
  }

  /* Live Character Counter */
  function updateCharCount() {
    if (!messageInput || !charCountEl) return;
    charCountEl.textContent = `${messageInput.value.length} / ${messageInput.maxLength || 1000}`;
  }

  if (messageInput) {
    messageInput.addEventListener("input", updateCharCount);
    updateCharCount();
  }

  /* Validation & Submission */
  function setFieldError(name, message) {
    const input = formEl?.elements.namedItem(name);
    const errEl = formEl?.querySelector(`[data-error-for="${name}"]`);
    if (input instanceof HTMLElement) {
      input.classList.toggle("is-invalid", Boolean(message));
    }
    if (errEl) {
      errEl.textContent = message || "";
    }
  }

  function clearFeedback() {
    if (!feedbackEl) return;
    feedbackEl.hidden = true;
    feedbackEl.innerHTML = "";
  }

  function showFallbackFeedback(noteText, payload) {
    if (!feedbackEl) return;
    feedbackEl.innerHTML = "";

    const p = document.createElement("p");
    p.textContent = noteText;

    const subject = encodeURIComponent(
      `${t().mailSubjectPrefix} — ${payload.name}`
    );
    const bodyLines = [
      `Ad Soyad / Name: ${payload.name}`,
      `Mail: ${payload.email}`,
      payload.phone ? `Telefon / Phone: ${payload.phone}` : null,
      "",
      payload.message,
    ].filter((line) => line !== null);

    const mailtoLink = document.createElement("a");
    mailtoLink.href = `mailto:${TARGET_EMAIL}?subject=${subject}&body=${encodeURIComponent(bodyLines.join("\n"))}`;
    mailtoLink.className = "cert-btn cert-btn--sm form-feedback__fallback";
    mailtoLink.textContent = t().openMailApp;

    feedbackEl.append(p, mailtoLink);
    feedbackEl.hidden = false;
  }

  function validateForm() {
    if (!formEl) return null;
    const name = formEl.elements.namedItem("name").value.trim();
    const email = formEl.elements.namedItem("email").value.trim();
    const phone = formEl.elements.namedItem("phone").value.trim();
    const message = formEl.elements.namedItem("message").value.trim();
    const honey = formEl.elements.namedItem("_honey")?.value || "";

    let valid = true;
    const dict = t();

    if (!name) {
      setFieldError("name", dict.errName);
      valid = false;
    } else {
      setFieldError("name", "");
    }

    if (!email) {
      setFieldError("email", dict.errEmailReq);
      valid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFieldError("email", dict.errEmailInvalid);
      valid = false;
    } else {
      setFieldError("email", "");
    }

    if (!message) {
      setFieldError("message", dict.errMsg);
      valid = false;
    } else {
      setFieldError("message", "");
    }

    return valid ? { name, email, phone, message, honey } : null;
  }

  if (formEl) {
    ["name", "email", "phone", "message"].forEach((field) => {
      const el = formEl.elements.namedItem(field);
      if (el instanceof HTMLElement) {
        el.addEventListener("input", () => {
          setFieldError(field, "");
          clearFeedback();
        });
      }
    });

    formEl.addEventListener("submit", async (e) => {
      e.preventDefault();
      clearFeedback();

      const payload = validateForm();
      if (!payload) return;

      if (payload.honey) {
        formEl.hidden = true;
        if (successEl) successEl.hidden = false;
        return;
      }

      if (window.location.protocol === "file:") {
        showFallbackFeedback(t().localNote, payload);
        return;
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.classList.add("is-loading");
      }
      if (submitLabel) {
        submitLabel.textContent = t().sending;
      }

      try {
        const res = await fetch(FORMSUBMIT_ENDPOINT, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            _subject: `${t().mailSubjectPrefix} — ${payload.name}`,
            _template: "table",
            _replyto: payload.email,
            "Ad Soyad / Name": payload.name,
            "E-posta / Email": payload.email,
            "Telefon / Phone": payload.phone || "-",
            "Açıklama / Message": payload.message,
          }),
        });

        const data = await res.json().catch(() => ({}));
        if (!res.ok || data.success === "false") {
          throw new Error("Delivery failed");
        }

        formEl.reset();
        updateCharCount();
        formEl.hidden = true;
        if (successEl) successEl.hidden = false;
      } catch {
        showFallbackFeedback(t().sendErr, payload);
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.classList.remove("is-loading");
        }
        if (submitLabel) {
          submitLabel.textContent = t().submit;
        }
      }
    });
  }

  if (resetBtn && formEl && successEl) {
    resetBtn.addEventListener("click", () => {
      successEl.hidden = true;
      formEl.hidden = false;
      clearFeedback();
      formEl.elements.namedItem("name")?.focus();
    });
  }
})();
