(function () {
  "use strict";

  const presets = window.PWA_PRESETS || {};
  const globalCfg = window.PWA_CONFIG || { defaultPreset: "detailing", showDemoBar: true };

  function clonePreset(presetKey) {
    const fallbackKey = globalCfg.defaultPreset && presets[globalCfg.defaultPreset]
      ? globalCfg.defaultPreset
      : Object.keys(presets)[0];
    const source = presets[presetKey] || presets[fallbackKey];
    return JSON.parse(JSON.stringify(source));
  }

  function applyQueryOverrides(config) {
    const params = new URLSearchParams(window.location.search);
    const brand = params.get("brand");
    const city = params.get("city");
    const district = params.get("district");
    const phone = params.get("phone");
    const tg = params.get("tg");

    if (brand && brand.trim()) config.brand = brand.trim().slice(0, 60);
    if (city && city.trim()) config.city = city.trim().slice(0, 40);
    if (district && district.trim()) config.district = district.trim().slice(0, 50);
    if (phone && phone.trim()) config.phone = phone.trim().slice(0, 25);
    if (tg && tg.trim()) config.telegram = tg.trim().replace(/^@+/, "").slice(0, 40);
    return config;
  }

  function applyTheme(theme) {
    const root = document.documentElement;
    const map = {
      "--bg": theme.bg,
      "--surface": theme.surface,
      "--surface-alt": theme.surfaceAlt,
      "--border": theme.border,
      "--border-strong": theme.borderStrong,
      "--text": theme.text,
      "--muted": theme.muted,
      "--accent": theme.accent,
      "--accent-hover": theme.accentHover,
      "--accent-ink": theme.accentInk,
      "--accent-soft": theme.accentSoft,
      "--header-bg": theme.headerBg,
      "--shadow": theme.shadow,
      "--danger": theme.danger,
      "--danger-soft": theme.dangerSoft,
      "--success": theme.success
    };
    Object.keys(map).forEach((cssVar) => {
      if (map[cssVar]) root.style.setProperty(cssVar, map[cssVar]);
    });
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta && theme.bg) themeMeta.setAttribute("content", theme.bg);
  }

  function formatRub(amount) {
    const safe = Number.isFinite(amount) && amount > 0 ? Math.round(amount) : 0;
    return safe.toLocaleString("ru-RU") + " ₽";
  }

  function formatHours(hours) {
    const safe = Number.isFinite(hours) && hours > 0 ? hours : 0;
    return (Math.round(safe * 10) / 10) + " ч";
  }

  const urlParams = new URLSearchParams(window.location.search);
  let activeKey = urlParams.get("preset") || globalCfg.defaultPreset || "detailing";
  if (!presets[activeKey]) activeKey = globalCfg.defaultPreset || "detailing";

  const state = {
    config: applyQueryOverrides(clonePreset(activeKey)),
    selectedClassId: null,
    selectedServiceIds: new Set(),
    lastOrderText: ""
  };

  function resetSelectionsFromConfig(config) {
    state.selectedClassId = config.classes[0] ? config.classes[0].id : null;
    state.selectedServiceIds = new Set(
      config.services.filter((s) => Boolean(s.checked)).map((s) => s.id)
    );
  }

  function renderStaticCopy(cfg) {
    document.title = `${cfg.brand} (${cfg.city}) — Расчёт стоимости и запись`;
    document.getElementById("brandName").textContent = cfg.brand;
    document.getElementById("brandLocation").textContent = [cfg.city, cfg.district].filter(Boolean).join(" · ");
    document.getElementById("heroTitle").textContent = cfg.heroTitle;
    document.getElementById("heroSubtitle").textContent = cfg.heroSubtitle;
    document.getElementById("heroCtaBtn").textContent = cfg.ctaLabel;
    document.getElementById("heroDirectTg").textContent = cfg.secondaryCta || "Записаться в Telegram";
    document.getElementById("calcClassTitle").textContent = cfg.calcClassTitle;
    document.getElementById("calcServicesTitle").textContent = cfg.calcServicesTitle;
    document.getElementById("footerBrand").textContent = cfg.brand;
    document.getElementById("footerLocation").textContent = [cfg.city, cfg.district].filter(Boolean).join(", ");
    document.getElementById("footerPhone").textContent = cfg.phone;

    const heroPhoto = document.getElementById("heroPhoto");
    if (heroPhoto && cfg.heroImage) {
      heroPhoto.setAttribute("src", cfg.heroImage);
      heroPhoto.setAttribute("alt", cfg.heroAlt || cfg.brand);
    }

    const highlightsList = document.getElementById("highlightsList");
    highlightsList.replaceChildren();
    cfg.highlights.forEach((item) => {
      const li = document.createElement("li");
      const strong = document.createElement("strong");
      strong.textContent = item.title;
      const span = document.createElement("span");
      span.textContent = item.text;
      li.append(strong, span);
      highlightsList.appendChild(li);
    });

    const stepsList = document.getElementById("stepsList");
    stepsList.replaceChildren();
    cfg.steps.forEach((stepText, idx) => {
      const li = document.createElement("li");
      li.className = "step-card";
      const num = document.createElement("span");
      num.className = "step-num";
      num.textContent = `0${idx + 1}`;
      const p = document.createElement("p");
      p.textContent = stepText;
      li.append(num, p);
      stepsList.appendChild(li);
    });
  }

  function renderClasses() {
    const cfg = state.config;
    const grid = document.getElementById("classGrid");
    grid.replaceChildren();

    cfg.classes.forEach((cls) => {
      const isSelected = cls.id === state.selectedClassId;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "class-btn" + (isSelected ? " is-selected" : "");
      btn.setAttribute("role", "radio");
      btn.setAttribute("aria-checked", isSelected ? "true" : "false");

      const top = document.createElement("div");
      top.className = "class-btn__top";

      const title = document.createElement("strong");
      title.textContent = cls.label;

      const radio = document.createElement("span");
      radio.className = "class-radio";
      radio.setAttribute("aria-hidden", "true");
      top.append(title, radio);

      const note = document.createElement("span");
      note.className = "class-note";
      note.textContent = cls.note;
      btn.append(top, note);

      btn.addEventListener("click", () => {
        state.selectedClassId = cls.id;
        renderClasses();
        renderServices();
        updateSummary();
      });

      grid.appendChild(btn);
    });
  }

  function getActiveMultiplier() {
    const cls = state.config.classes.find((c) => c.id === state.selectedClassId);
    const mult = cls ? Number(cls.multiplier) : 1;
    return Number.isFinite(mult) && mult > 0 ? mult : 1;
  }

  function getActiveClassLabel() {
    const cls = state.config.classes.find((c) => c.id === state.selectedClassId);
    return cls ? cls.label : "—";
  }

  function renderServices() {
    const cfg = state.config;
    const list = document.getElementById("servicesList");
    const mult = getActiveMultiplier();
    list.replaceChildren();

    cfg.services.forEach((srv) => {
      const isChecked = state.selectedServiceIds.has(srv.id);
      const label = document.createElement("label");
      label.className = "service-item" + (isChecked ? " is-checked" : "");

      const left = document.createElement("div");
      left.className = "service-left";

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.className = "ui-check";
      checkbox.checked = isChecked;
      checkbox.addEventListener("change", () => {
        if (checkbox.checked) {
          state.selectedServiceIds.add(srv.id);
        } else {
          state.selectedServiceIds.delete(srv.id);
        }
        renderServices();
        updateSummary();
      });

      const info = document.createElement("div");
      const title = document.createElement("span");
      title.className = "service-title";
      title.textContent = srv.name;
      const desc = document.createElement("span");
      desc.className = "service-desc";
      desc.textContent = srv.desc;
      info.append(title, desc);
      left.append(checkbox, info);

      const priceEl = document.createElement("span");
      priceEl.className = "service-price";
      const computedPrice = Math.round((Number(srv.price) * mult) / 100) * 100;
      priceEl.textContent = formatRub(computedPrice);

      label.append(left, priceEl);
      list.appendChild(label);
    });
  }

  function computeTotals() {
    const mult = getActiveMultiplier();
    let total = 0;
    let hours = 0;
    const chosenServices = [];

    state.config.services.forEach((srv) => {
      if (state.selectedServiceIds.has(srv.id)) {
        const srvPrice = Math.round((Number(srv.price) * mult) / 100) * 100;
        const srvHours = Number(srv.hours) || 0;
        total += Number.isFinite(srvPrice) && srvPrice > 0 ? srvPrice : 0;
        hours += Number.isFinite(srvHours) && srvHours > 0 ? srvHours : 0;
        chosenServices.push({ name: srv.name, price: srvPrice });
      }
    });

    return { total, hours, chosenServices };
  }

  function updateSummary() {
    const { total, hours, chosenServices } = computeTotals();
    const formatted = formatRub(total);
    document.getElementById("totalPrice").textContent = formatted;
    document.getElementById("mobileTotalPrice").textContent = formatted;
    document.getElementById("totalTime").textContent = formatHours(hours);
    document.getElementById("selectedClassLabel").textContent = getActiveClassLabel();
    document.getElementById("calcWarning").hidden = chosenServices.length > 0;
  }

  function setupDemoBar() {
    const demoBar = document.getElementById("demoBar");
    if (!globalCfg.showDemoBar) {
      demoBar.hidden = true;
      return;
    }
    demoBar.hidden = false;
    const buttons = demoBar.querySelectorAll(".demo-pill");
    buttons.forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.preset === activeKey);
      btn.addEventListener("click", () => {
        activeKey = btn.dataset.preset;
        state.config = clonePreset(activeKey);
        resetSelectionsFromConfig(state.config);
        applyTheme(state.config.theme);
        renderStaticCopy(state.config);
        renderClasses();
        renderServices();
        updateSummary();
        document.getElementById("orderResult").hidden = true;
        buttons.forEach((b) => b.classList.toggle("is-active", b.dataset.preset === activeKey));
      });
    });
  }

  function showFieldError(id, msg) {
    const el = document.getElementById(id);
    if (!el) return;
    el.textContent = msg || "";
    el.hidden = !msg;
  }

  function setupForm() {
    const form = document.getElementById("bookingForm");
    const copyBtn = document.getElementById("copyOrderBtn");
    const copyStatus = document.getElementById("copyStatus");

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const nameVal = document.getElementById("clientName").value.trim();
      const phoneVal = document.getElementById("clientPhone").value.trim();
      const commentVal = document.getElementById("clientComment").value.trim();
      const consentChecked = document.getElementById("consent152").checked;
      const { total, hours, chosenServices } = computeTotals();

      let hasError = false;
      if (chosenServices.length === 0) {
        document.getElementById("calcWarning").hidden = false;
        hasError = true;
      }
      if (nameVal.length < 2) {
        showFieldError("nameError", "Укажите имя (минимум 2 символа).");
        hasError = true;
      } else {
        showFieldError("nameError", "");
      }

      const phoneDigits = phoneVal.replace(/\D+/g, "");
      if (phoneDigits.length < 10) {
        showFieldError("phoneError", "Введите корректный номер телефона (минимум 10 цифр).");
        hasError = true;
      } else {
        showFieldError("phoneError", "");
      }

      if (!consentChecked) {
        showFieldError("consentError", "Необходимо согласие на обработку персональных данных (152-ФЗ).");
        hasError = true;
      } else {
        showFieldError("consentError", "");
      }

      if (hasError) return;

      const lines = [
        `Заявка с калькулятора «${state.config.brand}» (${state.config.city})`,
        `Имя: ${nameVal}`,
        `Телефон: ${phoneVal}`,
        `Категория: ${getActiveClassLabel()}`,
        "Выбранные услуги:",
        ...chosenServices.map((s) => `— ${s.name}: ${formatRub(s.price)}`),
        `Ориентир по стоимости: ${formatRub(total)} (≈ ${formatHours(hours)})`
      ];
      if (commentVal) lines.push(`Комментарий: ${commentVal}`);
      lines.push("Согласие на обработку ПДн (152-ФЗ): получено");

      const summaryText = lines.join("\n");
      state.lastOrderText = summaryText;

      document.getElementById("orderPreview").textContent = summaryText;
      const tgUser = (state.config.telegram || "Sintixrs").replace(/^@+/, "");
      const tgLink = `https://t.me/${encodeURIComponent(tgUser)}?text=${encodeURIComponent(summaryText)}`;
      document.getElementById("telegramSendLink").setAttribute("href", tgLink);
      document.getElementById("orderResult").hidden = false;
      copyStatus.hidden = true;
    });

    copyBtn.addEventListener("click", async () => {
      if (!state.lastOrderText) return;
      try {
        await navigator.clipboard.writeText(state.lastOrderText);
        copyStatus.hidden = false;
      } catch (_err) {
        copyStatus.textContent = "Скопируйте текст из блока выше вручную.";
        copyStatus.hidden = false;
      }
    });
  }

  function setupMobileDockObserver() {
    const dock = document.getElementById("mobileDock");
    const booking = document.getElementById("booking");
    if (!dock || !booking || !("IntersectionObserver" in window)) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          dock.classList.toggle("is-hidden", entry.isIntersecting);
        });
      },
      { threshold: 0.25 }
    );
    obs.observe(booking);
  }

  function setupPwaInstall() {
    if ("serviceWorker" in navigator && (window.location.protocol === "http:" || window.location.protocol === "https:")) {
      navigator.serviceWorker.register("./sw.js").catch(() => undefined);
    }

    let deferredPrompt = null;
    const installBtn = document.getElementById("installBtn");
    const iosHint = document.getElementById("iosInstallHint");

    const isIos = /iphone|ipad|ipod/i.test(navigator.userAgent);
    const isStandalone = window.matchMedia("(display-mode: standalone)").matches;
    if (isIos && !isStandalone) {
      iosHint.textContent = "На iPhone: нажмите «Поделиться» в Safari → «На экран Домой».";
    } else {
      iosHint.textContent = "Устанавливается на телефон прямо из браузера — без App Store и Google Play.";
    }

    window.addEventListener("beforeinstallprompt", (e) => {
      e.preventDefault();
      deferredPrompt = e;
      installBtn.hidden = false;
      installBtn.textContent = state.config.installHint || "Установить PWA";
    });

    installBtn.addEventListener("click", async () => {
      if (!deferredPrompt) return;
      deferredPrompt.prompt();
      await deferredPrompt.userChoice;
      deferredPrompt = null;
      installBtn.hidden = true;
    });
  }

  resetSelectionsFromConfig(state.config);
  applyTheme(state.config.theme);
  renderStaticCopy(state.config);
  renderClasses();
  renderServices();
  updateSummary();
  setupDemoBar();
  setupForm();
  setupMobileDockObserver();
  setupPwaInstall();
})();
