(function () {
  "use strict";

  const MY_TELEGRAM_USERNAME = "daniilFQC";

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

  function setupContactForm() {
    const form = document.getElementById("portfolioForm");
    if (!form) return;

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
  }

  function setupPwaInstall() {
    if ("serviceWorker" in navigator && (window.location.protocol === "http:" || window.location.protocol === "https:")) {
      navigator.serviceWorker.register("./sw.js").catch(() => undefined);
    }

    let deferredPrompt = null;
    const installBtn = document.getElementById("installBtn");
    const heroInstallBtn = document.getElementById("heroInstallBtn");
    const iosHint = document.getElementById("iosInstallHint");
    const sheet = document.getElementById("installSheet");
    const sheetClose = document.getElementById("installSheetClose");
    const sheetDone = document.getElementById("installSheetDoneBtn");
    const sheetTitle = document.getElementById("installSheetTitle");
    const sheetDesc = document.getElementById("installSheetDesc");
    const sheetSteps = document.getElementById("installSheetSteps");

    const ua = navigator.userAgent || "";
    const isIos = /iphone|ipad|ipod/i.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    const isStandalone = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;

    function buildStepItem(num, nodes) {
      const li = document.createElement("li");
      const badge = document.createElement("span");
      badge.className = "install-step-num";
      badge.textContent = String(num);
      const body = document.createElement("span");
      nodes.forEach((node) => body.append(node));
      li.append(badge, body);
      return li;
    }

    function inlineChip(label, svgMarkup) {
      const span = document.createElement("span");
      span.className = "install-step-inline";
      if (svgMarkup) {
        const iconWrap = document.createElement("span");
        iconWrap.innerHTML = svgMarkup;
        while (iconWrap.firstChild) span.appendChild(iconWrap.firstChild);
      }
      span.append(document.createTextNode(label));
      return span;
    }

    function openInstallSheet() {
      if (!sheet || !sheetSteps) return;
      sheetSteps.replaceChildren();
      if (isIos) {
        if (sheetTitle) sheetTitle.textContent = "Добавить на экран iPhone";
        if (sheetDesc) sheetDesc.textContent = "В Safari это занимает 5 секунд — иконка появится рядом с приложениями.";
        const shareSvg = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V3"/><path d="m7 8 5-5 5 5"/><path d="M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/></svg>';
        const addSvg = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M12 8v8M8 12h8"/></svg>';
        sheetSteps.append(
          buildStepItem(1, [document.createTextNode("Нажмите "), inlineChip("Поделиться", shareSvg), document.createTextNode(" на панели Safari.")]),
          buildStepItem(2, [document.createTextNode("Выберите "), inlineChip("На экран «Домой»", addSvg), document.createTextNode(" и подтвердите «Добавить».")])
        );
      } else {
        if (sheetTitle) sheetTitle.textContent = "Установить сайт как приложение";
        if (sheetDesc) sheetDesc.textContent = "Если браузер не показал окно автоматически, добавьте через меню.";
        const menuSvg = '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></svg>';
        sheetSteps.append(
          buildStepItem(1, [document.createTextNode("Откройте меню браузера "), inlineChip("Меню", menuSvg), document.createTextNode(" в правом верхнем углу.")]),
          buildStepItem(2, [document.createTextNode("Нажмите «Установить приложение» или «Добавить на главный экран».")])
        );
      }
      sheet.hidden = false;
      document.body.style.overflow = "hidden";
      if (sheetClose) sheetClose.focus();
    }

    function closeInstallSheet() {
      if (!sheet || sheet.hidden) return;
      sheet.hidden = true;
      document.body.style.overflow = "";
    }

    async function handleInstallClick() {
      if (deferredPrompt) {
        deferredPrompt.prompt();
        try {
          const choice = await deferredPrompt.userChoice;
          if (choice && choice.outcome === "accepted") {
            if (installBtn) installBtn.hidden = true;
            if (heroInstallBtn) heroInstallBtn.hidden = true;
            if (iosHint) iosHint.textContent = "Сайт установлен на главный экран.";
          }
        } catch (_err) {
          // ignore cancelled prompt
        }
        deferredPrompt = null;
        return;
      }
      openInstallSheet();
    }

    if (isStandalone) {
      if (installBtn) installBtn.hidden = true;
      if (heroInstallBtn) heroInstallBtn.hidden = true;
      if (iosHint) iosHint.textContent = "Открыто в режиме приложения.";
      return;
    }

    if (installBtn) {
      installBtn.hidden = false;
      installBtn.addEventListener("click", handleInstallClick);
    }
    if (heroInstallBtn) {
      heroInstallBtn.hidden = false;
      heroInstallBtn.addEventListener("click", handleInstallClick);
    }
    if (iosHint) {
      iosHint.textContent = isIos
        ? "На iPhone — откроется короткая инструкция (2 шага)."
        : "Без App Store и Google Play — откроется с главного экрана.";
    }

    if (sheetClose) sheetClose.addEventListener("click", closeInstallSheet);
    if (sheetDone) sheetDone.addEventListener("click", closeInstallSheet);
    if (sheet) {
      sheet.addEventListener("click", (e) => {
        if (e.target === sheet) closeInstallSheet();
      });
    }
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeInstallSheet();
    });

    window.addEventListener("beforeinstallprompt", (e) => {
      e.preventDefault();
      deferredPrompt = e;
      if (installBtn) {
        installBtn.hidden = false;
        installBtn.textContent = "Установить";
      }
      if (iosHint) {
        iosHint.textContent = "Установка в 1 клик — без App Store и Google Play.";
      }
    });

    window.addEventListener("appinstalled", () => {
      deferredPrompt = null;
      closeInstallSheet();
      if (installBtn) installBtn.hidden = true;
      if (heroInstallBtn) heroInstallBtn.hidden = true;
      if (iosHint) iosHint.textContent = "Сайт установлен на главный экран.";
    });
  }

  setupContactForm();
  setupPwaInstall();
})();
