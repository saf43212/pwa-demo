(function () {
  "use strict";

  const MY_TELEGRAM_USERNAME = "daniilFQC";

  const form = document.getElementById("portfolioForm");
  if (!form) return;

  function setError(id, text) {
    const el = document.getElementById(id);
    if (!el) return;
    if (text) {
      el.textContent = text;
      el.hidden = false;
    } else {
      el.textContent = "";
      el.hidden = true;
    }
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("leadName").value.trim();
    const contact = document.getElementById("leadContact").value.trim();
    const task = document.getElementById("leadTask").value.trim();
    const consent = document.getElementById("leadConsent").checked;

    let hasError = false;
    if (name.length < 2) {
      setError("leadNameError", "Укажите ваше имя (минимум 2 символа).");
      hasError = true;
    } else {
      setError("leadNameError", "");
    }

    if (contact.length < 4) {
      setError("leadContactError", "Укажите Telegram (@ник) или телефон.");
      hasError = true;
    } else {
      setError("leadContactError", "");
    }

    if (!consent) {
      setError("leadConsentError", "Поставьте галочку согласия на обработку персональных данных (152-ФЗ).");
      hasError = true;
    } else {
      setError("leadConsentError", "");
    }

    if (hasError) return;

    const lines = [
      "Новая заявка с сайта-портфолио:",
      `Имя: ${name}`,
      `Контакт: ${contact}`,
      task ? `Задача: ${task}` : "Задача: нужна консультация по PWA/боту",
      "Согласие 152-ФЗ: подтверждено"
    ];

    const tgUrl = `https://t.me/${encodeURIComponent(MY_TELEGRAM_USERNAME)}?text=${encodeURIComponent(lines.join("\n"))}`;
    document.getElementById("formTgLink").setAttribute("href", tgUrl);
    document.getElementById("formSuccess").hidden = false;
  });
})();
