(function () {
  "use strict";

  const presets = window.PWA_PRESETS || {};
  const globalCfg = window.PWA_CONFIG || { defaultPreset: "detailing", showDemoBar: true };
  const prefersReducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const CLASS_ICONS = {
    sedan:
      '<svg width="42" height="20" viewBox="0 0 48 22" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 15.5h4l2-5.5c.8-2 2.4-3.5 4.6-3.5h13c2 0 3.7 1 4.9 2.6l3 3.4h6.1c1.8 0 3 1.2 3 3v0H4z"/><path d="M13 15.5h22"/><circle cx="12.5" cy="16.5" r="3" fill="var(--bg)"/><circle cx="35.5" cy="16.5" r="3" fill="var(--bg)"/></svg>',
    crossover:
      '<svg width="42" height="20" viewBox="0 0 48 22" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 15.5h3.5l1.8-6.5c.7-2.2 2.3-4 4.8-4h15.5c2.2 0 3.9 1.2 5 3.1l2.5 3.4h5.4c1.6 0 2.5 1.1 2.5 2.7v1.3H4z"/><path d="M14.5 15.5h19.5"/><circle cx="12.5" cy="16.5" r="3.2" fill="var(--bg)"/><circle cx="35.5" cy="16.5" r="3.2" fill="var(--bg)"/></svg>',
    suv:
      '<svg width="42" height="20" viewBox="0 0 48 22" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 15.5V7c0-1.7 1.3-3 3-3h24.5c2.3 0 4 1.3 5 3.3l1.7 3.7h3.3c1.4 0 2.5 1.1 2.5 2.5v2H4.5z"/><path d="M15.5 15.5h17"/><circle cx="13" cy="16.5" r="3.4" fill="var(--bg)"/><circle cx="35.5" cy="16.5" r="3.4" fill="var(--bg)"/></svg>',
    sofa2:
      '<svg width="36" height="20" viewBox="0 0 36 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 10V6.5A2.5 2.5 0 0 1 8.5 4h19A2.5 2.5 0 0 1 30 6.5V10"/><path d="M3 10.5A2.5 2.5 0 0 1 5.5 8h.5a2 2 0 0 1 2 2v3h20v-3a2 2 0 0 1 2-2h.5a2.5 2.5 0 0 1 2.5 2.5V15a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-4.5z"/><path d="M7 16v2M29 16v2"/></svg>',
    sofa3:
      '<svg width="40" height="20" viewBox="0 0 42 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 10V6.5A2.5 2.5 0 0 1 8.5 4h25A2.5 2.5 0 0 1 36 6.5V10"/><path d="M3 10.5A2.5 2.5 0 0 1 5.5 8h.5a2 2 0 0 1 2 2v3h26v-3a2 2 0 0 1 2-2h.5a2.5 2.5 0 0 1 2.5 2.5V15a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-4.5z"/><path d="M16.5 4v9M25.5 4v9M7 16v2M35 16v2"/></svg>',
    corner:
      '<svg width="40" height="20" viewBox="0 0 42 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 15V6.5A2.5 2.5 0 0 1 6.5 4h22A2.5 2.5 0 0 1 31 6.5V10h6a2 2 0 0 1 2 2v4a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z"/><path d="M4 11h27v5M16 4v12"/></svg>',
    mattress:
      '<svg width="36" height="20" viewBox="0 0 36 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="6" width="30" height="9" rx="2.5"/><path d="M7 6V4.5A1.5 1.5 0 0 1 8.5 3h6A1.5 1.5 0 0 1 16 4.5V6M20 6V4.5A1.5 1.5 0 0 1 21.5 3h6A1.5 1.5 0 0 1 29 4.5V6M3 11.5h30M7 15v2.5M29 15v2.5"/></svg>',
    carpet:
      '<svg width="38" height="20" viewBox="0 0 40 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="4" width="28" height="12" rx="1.5"/><rect x="10" y="7" width="20" height="6" rx="0.8"/><path d="M3 6h3M3 10h3M3 14h3M34 6h3M34 10h3M34 14h3"/></svg>'
  };

  function clonePreset(presetKey) {
    const fallbackKey =
      globalCfg.defaultPreset && presets[globalCfg.defaultPreset]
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

  function applyTheme(config) {
    const theme = config.theme || {};
    const root = document.documentElement;
    root.setAttribute("data-hero-layout", config.heroLayout || "split");
    root.setAttribute("data-preset", config.key || "detailing");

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
      "--photo-outline": theme.photoOutline,
      "--danger": theme.danger,
      "--danger-soft": theme.dangerSoft,
      "--success": theme.success,
      "--success-soft": theme.successSoft,
      "--font-display": theme.fontDisplay,
      "--hero-subtitle": theme.heroSubtitle,
      "--hero-title-shadow": theme.heroTitleShadow,
      "--hero-ghost-bg": theme.heroGhostBg,
      "--hero-scrim": theme.heroScrim,
      "--hero-scrim-mobile": theme.heroScrimMobile,
      "--hero-photo-pos": theme.heroPhotoPos,
      "--hero-photo-pos-mobile": theme.heroPhotoPosMobile
    };
    Object.keys(map).forEach((cssVar) => {
      if (map[cssVar] !== undefined && map[cssVar] !== null && map[cssVar] !== "") {
        root.style.setProperty(cssVar, map[cssVar]);
      }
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
    return Math.round(safe * 10) / 10 + " ч";
  }

  function pluralServices(n) {
    const mod10 = n % 10;
    const mod100 = n % 100;
    if (mod10 === 1 && mod100 !== 11) return `${n} услуга`;
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) return `${n} услуги`;
    return `${n} услуг`;
  }

  function roundHundred(val) {
    return Math.round(val / 100) * 100;
  }

  const urlParams = new URLSearchParams(window.location.search);
  let activeKey = urlParams.get("preset") || globalCfg.defaultPreset || "detailing";
  if (!presets[activeKey]) activeKey = globalCfg.defaultPreset || "detailing";

  const state = {
    config: applyQueryOverrides(clonePreset(activeKey)),
    selectedClassId: null,
    selectedServiceIds: new Set(),
    activePackageId: null,
    lastOrderText: "",
    displayedTotal: 0,
    totalAnimFrame: 0,
    copyTimer: 0,
    pulseTimer: 0
  };

  function getMultiplier(classId) {
    const cls = state.config.classes.find((c) => c.id === classId);
    const mult = cls ? Number(cls.multiplier) : 1;
    return Number.isFinite(mult) && mult > 0 ? mult : 1;
  }

  function getActiveClassLabel() {
    const cls = state.config.classes.find((c) => c.id === state.selectedClassId);
    return cls ? cls.label : "—";
  }

  function getServicePrice(srv, mult) {
    const val = roundHundred(Number(srv.price) * mult);
    return Number.isFinite(val) && val > 0 ? val : 0;
  }

  function sameSet(a, b) {
    if (a.size !== b.length) return false;
    return b.every((id) => a.has(id));
  }

  function findMatchingPackage(serviceIdSet) {
    const pkgs = state.config.packages || [];
    return pkgs.find((pkg) => sameSet(serviceIdSet, pkg.serviceIds)) || null;
  }

  function computePackageTotal(pkg, mult) {
    let subtotal = 0;
    pkg.serviceIds.forEach((id) => {
      const srv = state.config.services.find((s) => s.id === id);
      if (srv) subtotal += getServicePrice(srv, mult);
    });
    const discount = Number(pkg.discountPercent) || 0;
    const total = discount > 0 ? roundHundred(subtotal * (1 - discount / 100)) : subtotal;
    return { subtotal, total, discountPercent: discount };
  }

  function computeTotals() {
    const mult = getMultiplier(state.selectedClassId);
    let subtotal = 0;
    let hours = 0;
    const chosenServices = [];

    state.config.services.forEach((srv) => {
      if (state.selectedServiceIds.has(srv.id)) {
        const price = getServicePrice(srv, mult);
        const srvHours = Number(srv.hours) || 0;
        subtotal += price;
        hours += Number.isFinite(srvHours) && srvHours > 0 ? srvHours : 0;
        chosenServices.push({ id: srv.id, name: srv.name, price });
      }
    });

    const activePackage = findMatchingPackage(state.selectedServiceIds);
    state.activePackageId = activePackage ? activePackage.id : null;
    const discountPercent = activePackage ? Number(activePackage.discountPercent) || 0 : 0;
    const total = discountPercent > 0 ? roundHundred(subtotal * (1 - discountPercent / 100)) : subtotal;
    const discountAmount = Math.max(0, subtotal - total);

    return { subtotal, discountAmount, discountPercent, total, hours, activePackage, chosenServices };
  }

  function resetSelectionsFromConfig(config) {
    state.selectedClassId = config.classes[0] ? config.classes[0].id : null;
    state.selectedServiceIds = new Set(
      config.services.filter((s) => Boolean(s.checked)).map((s) => s.id)
    );
    const match = findMatchingPackage(state.selectedServiceIds);
    state.activePackageId = match ? match.id : null;
  }

  function renderStaticCopy(cfg) {
    document.title = `${cfg.brand} (${cfg.city}) — Расчёт стоимости и запись`;
    document.getElementById("brandName").textContent = cfg.brand;
    document.getElementById("brandLocation").textContent = [cfg.city, cfg.district].filter(Boolean).join(" · ");
    document.getElementById("heroTitle").textContent = cfg.heroTitle;
    document.getElementById("heroSubtitle").textContent = cfg.heroSubtitle;
    document.getElementById("heroCtaBtn").textContent = cfg.ctaLabel;

    const secBtn = document.getElementById("heroSecondaryBtn");
    secBtn.textContent = cfg.secondaryCta || "Записаться в Telegram";
    secBtn.setAttribute("href", cfg.secondaryHref || "#booking");

    document.getElementById("calcTitle").textContent = cfg.calcTitle || "Калькулятор стоимости";
    document.getElementById("calcSubtitle").textContent = cfg.calcSubtitle || "";
    document.getElementById("calcClassTitle").textContent = cfg.calcClassTitle;
    document.getElementById("calcPackagesTitle").textContent = cfg.calcPackagesTitle || "Готовые комплексы";
    document.getElementById("calcServicesTitle").textContent = cfg.calcServicesTitle;
    document.getElementById("stepsTitle").textContent = cfg.stepsTitle || "Как проходит запись";
    document.getElementById("stepsSubtitle").textContent = cfg.stepsSubtitle || "";
    document.getElementById("standardsTitle").textContent = cfg.standardsTitle || "Стандарты работы";
    document.getElementById("faqTitle").textContent = cfg.faqTitle || "Частые вопросы";

    document.getElementById("footerBrand").textContent = cfg.brand;
    document.getElementById("footerLocation").textContent = [cfg.city, cfg.district].filter(Boolean).join(", ");
    const phoneEl = document.getElementById("footerPhone");
    phoneEl.textContent = cfg.phone;
    const phoneDigits = String(cfg.phone || "").replace(/\D+/g, "");
    if (phoneDigits.length >= 10) {
      phoneEl.setAttribute("href", `tel:+${phoneDigits}`);
    }

    const isStage = cfg.heroLayout === "stage";
    const stagePhoto = document.getElementById("heroStagePhoto");
    const splitMedia = document.getElementById("heroSplitMedia");
    const splitPhoto = document.getElementById("heroSplitPhoto");

    if (isStage && cfg.heroImage) {
      stagePhoto.setAttribute("src", cfg.heroImage);
      stagePhoto.setAttribute("alt", cfg.heroAlt || cfg.brand);
      splitMedia.hidden = true;
    } else if (cfg.heroImage) {
      splitPhoto.setAttribute("src", cfg.heroImage);
      splitPhoto.setAttribute("alt", cfg.heroAlt || cfg.brand);
      splitMedia.hidden = false;
    }

    const highlightsList = document.getElementById("highlightsList");
    highlightsList.replaceChildren();
    (cfg.highlights || []).forEach((item) => {
      const li = document.createElement("li");
      const strong = document.createElement("strong");
      strong.textContent = item.title;
      const span = document.createElement("span");
      span.textContent = item.text;
      li.append(strong, span);
      highlightsList.appendChild(li);
    });

    const baSection = document.getElementById("results");
    const navResults = document.getElementById("navResultsLink");
    if (cfg.beforeAfter) {
      baSection.hidden = false;
      if (navResults) navResults.hidden = false;
      document.getElementById("baTitle").textContent = cfg.beforeAfter.title;
      document.getElementById("baSubtitle").textContent = cfg.beforeAfter.subtitle;
      document.getElementById("baBeforeImg").setAttribute("src", cfg.beforeAfter.beforeImage);
      document.getElementById("baBeforeImg").setAttribute("alt", cfg.beforeAfter.beforeAlt || "До");
      document.getElementById("baAfterImg").setAttribute("src", cfg.beforeAfter.afterImage);
      document.getElementById("baAfterImg").setAttribute("alt", cfg.beforeAfter.afterAlt || "После");
      document.getElementById("baBeforeLabel").textContent = cfg.beforeAfter.beforeLabel || "До";
      document.getElementById("baAfterLabel").textContent = cfg.beforeAfter.afterLabel || "После";
      document.getElementById("baCaption").textContent = cfg.beforeAfter.caption || "";
    } else {
      baSection.hidden = true;
      if (navResults) navResults.hidden = true;
    }

    const stepsList = document.getElementById("stepsList");
    stepsList.replaceChildren();
    (cfg.steps || []).forEach((stepText, idx) => {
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

    const standardsList = document.getElementById("standardsList");
    standardsList.replaceChildren();
    (cfg.standards || []).forEach((item) => {
      const li = document.createElement("li");
      const strong = document.createElement("strong");
      strong.textContent = item.title;
      const span = document.createElement("span");
      span.textContent = item.text;
      li.append(strong, span);
      standardsList.appendChild(li);
    });
  }

  function renderClasses() {
    const grid = document.getElementById("classGrid");
    grid.replaceChildren();

    state.config.classes.forEach((cls) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "class-btn";
      btn.dataset.classId = cls.id;
      btn.setAttribute("role", "radio");

      const top = document.createElement("div");
      top.className = "class-btn__top";

      const iconWrap = document.createElement("span");
      iconWrap.className = "class-icon";
      iconWrap.innerHTML = CLASS_ICONS[cls.icon] || "";

      const radio = document.createElement("span");
      radio.className = "class-radio";
      radio.setAttribute("aria-hidden", "true");
      top.append(iconWrap, radio);

      const textWrap = document.createElement("div");
      const title = document.createElement("strong");
      title.textContent = cls.label;
      textWrap.appendChild(title);

      if (cls.examples) {
        const examples = document.createElement("span");
        examples.className = "class-examples";
        examples.textContent = cls.examples;
        textWrap.appendChild(examples);
      }

      btn.append(top, textWrap);
      btn.addEventListener("click", () => {
        if (state.selectedClassId === cls.id) return;
        state.selectedClassId = cls.id;
        syncCalculatorUI();
      });

      grid.appendChild(btn);
    });
  }

  function renderPackages() {
    const block = document.getElementById("packagesBlock");
    const grid = document.getElementById("packagesGrid");
    const pkgs = state.config.packages || [];

    if (!pkgs.length) {
      block.hidden = true;
      grid.replaceChildren();
      return;
    }

    block.hidden = false;
    grid.replaceChildren();

    pkgs.forEach((pkg) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "package-btn";
      btn.dataset.packageId = pkg.id;

      const head = document.createElement("div");
      const top = document.createElement("div");
      top.className = "package-top";

      const title = document.createElement("strong");
      title.textContent = pkg.name;
      top.appendChild(title);

      if (pkg.badge) {
        const badge = document.createElement("span");
        badge.className = "package-badge";
        badge.textContent = pkg.badge;
        top.appendChild(badge);
      }

      const desc = document.createElement("span");
      desc.className = "package-desc";
      desc.textContent = pkg.desc;
      head.append(top, desc);

      const foot = document.createElement("div");
      foot.className = "package-foot";

      const price = document.createElement("span");
      price.className = "package-price";
      price.dataset.packagePrice = pkg.id;

      const disc = document.createElement("span");
      disc.className = "package-discount";
      if (pkg.discountPercent > 0) {
        disc.textContent = `−${pkg.discountPercent}%`;
      }

      foot.append(price, disc);
      btn.append(head, foot);

      btn.addEventListener("click", () => {
        state.selectedServiceIds = new Set(pkg.serviceIds);
        state.activePackageId = pkg.id;
        syncCalculatorUI();
      });

      grid.appendChild(btn);
    });
  }

  function renderServices() {
    const list = document.getElementById("servicesList");
    list.replaceChildren();

    state.config.services.forEach((srv) => {
      const label = document.createElement("label");
      label.className = "service-item";
      label.dataset.serviceId = srv.id;

      const left = document.createElement("div");
      left.className = "service-left";

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.className = "ui-check";
      checkbox.dataset.serviceCheck = srv.id;
      checkbox.addEventListener("change", () => {
        if (checkbox.checked) {
          state.selectedServiceIds.add(srv.id);
        } else {
          state.selectedServiceIds.delete(srv.id);
        }
        syncCalculatorUI();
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

      const right = document.createElement("div");
      right.className = "service-right";
      const priceEl = document.createElement("span");
      priceEl.className = "service-price";
      priceEl.dataset.servicePrice = srv.id;
      const hoursEl = document.createElement("span");
      hoursEl.className = "service-hours";
      hoursEl.textContent = formatHours(srv.hours);
      right.append(priceEl, hoursEl);

      label.append(left, right);
      list.appendChild(label);
    });
  }

  function renderCases() {
    const section = document.getElementById("cases");
    const navLink = document.getElementById("navCasesLink");
    const grid = document.getElementById("casesGrid");
    const cases = state.config.cases || [];

    if (!cases.length) {
      section.hidden = true;
      if (navLink) navLink.hidden = true;
      grid.replaceChildren();
      return;
    }

    section.hidden = false;
    if (navLink) navLink.hidden = false;
    document.getElementById("casesTitle").textContent = state.config.casesTitle || "Примеры работ";
    document.getElementById("casesSubtitle").textContent = state.config.casesSubtitle || "";
    grid.replaceChildren();

    cases.forEach((item) => {
      const article = document.createElement("article");
      article.className = "case-card";

      const media = document.createElement("div");
      media.className = "case-media";
      const img = document.createElement("img");
      img.src = item.image;
      img.alt = item.alt || item.title;
      img.width = 640;
      img.height = 400;
      img.loading = "lazy";
      media.appendChild(img);

      const body = document.createElement("div");
      body.className = "case-body";

      const head = document.createElement("div");
      head.className = "case-head";
      const h3 = document.createElement("h3");
      h3.textContent = item.title;
      const tag = document.createElement("span");
      tag.className = "case-tag";
      tag.textContent = item.tag || "";
      head.append(h3, tag);

      const work = document.createElement("p");
      work.className = "case-work";
      work.textContent = item.work;

      const meta = document.createElement("div");
      meta.className = "case-meta";
      const price = document.createElement("span");
      price.className = "case-price";
      price.textContent = formatRub(item.price);
      const dur = document.createElement("span");
      dur.className = "case-duration";
      dur.textContent = item.duration;
      meta.append(price, dur);

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn btn-ghost btn-sm btn-full";
      btn.textContent = state.config.caseCtaLabel || "Посчитать такой же комплекс";
      btn.addEventListener("click", () => {
        if (item.classId) state.selectedClassId = item.classId;
        state.selectedServiceIds = new Set(item.serviceIds || []);
        syncCalculatorUI();

        const calcEl = document.getElementById("calculator");
        if (calcEl) {
          calcEl.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "start" });
        }

        const card = document.getElementById("booking");
        if (card) {
          card.classList.remove("is-pulsing");
          void card.offsetWidth;
          card.classList.add("is-pulsing");
          clearTimeout(state.pulseTimer);
          state.pulseTimer = setTimeout(() => card.classList.remove("is-pulsing"), 1400);
        }
      });

      body.append(head, work, meta, btn);
      article.append(media, body);
      grid.appendChild(article);
    });
  }

  function renderFaq() {
    const list = document.getElementById("faqList");
    list.replaceChildren();

    (state.config.faq || []).forEach((item, idx) => {
      const wrap = document.createElement("div");
      wrap.className = "faq-item" + (idx === 0 ? " is-open" : "");

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "faq-trigger";
      btn.setAttribute("aria-expanded", idx === 0 ? "true" : "false");
      const panelId = `faq-panel-${idx}`;
      btn.setAttribute("aria-controls", panelId);

      const qSpan = document.createElement("span");
      qSpan.textContent = item.q;

      const iconWrap = document.createElement("span");
      iconWrap.className = "faq-icon";
      iconWrap.setAttribute("aria-hidden", "true");
      iconWrap.innerHTML =
        '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>';

      btn.append(qSpan, iconWrap);

      const panel = document.createElement("div");
      panel.className = "faq-panel";
      panel.id = panelId;

      const inner = document.createElement("div");
      inner.className = "faq-panel-inner";
      const p = document.createElement("p");
      p.textContent = item.a;
      inner.appendChild(p);
      panel.appendChild(inner);

      btn.addEventListener("click", () => {
        const isOpen = wrap.classList.toggle("is-open");
        btn.setAttribute("aria-expanded", isOpen ? "true" : "false");
      });

      wrap.append(btn, panel);
      list.appendChild(wrap);
    });
  }

  function animateTotalPrice(targetValue, immediate) {
    const el = document.getElementById("totalPrice");
    if (!el) return;
    cancelAnimationFrame(state.totalAnimFrame);

    if (immediate || prefersReducedMotion || state.displayedTotal === targetValue) {
      state.displayedTotal = targetValue;
      el.textContent = formatRub(targetValue);
      return;
    }

    const startValue = state.displayedTotal;
    const delta = targetValue - startValue;
    const duration = 220;
    const startTime = performance.now();

    function tick(now) {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = startValue + delta * eased;
      state.displayedTotal = progress < 1 ? current : targetValue;
      el.textContent = formatRub(progress < 1 ? Math.round(current / 100) * 100 : targetValue);
      if (progress < 1) {
        state.totalAnimFrame = requestAnimationFrame(tick);
      }
    }

    state.totalAnimFrame = requestAnimationFrame(tick);
  }

  function syncReceipt(chosenServices) {
    const wrap = document.getElementById("receiptWrap");
    const list = document.getElementById("selectedSummaryList");

    if (!chosenServices.length) {
      wrap.hidden = true;
      list.replaceChildren();
      return;
    }

    wrap.hidden = false;
    list.replaceChildren();

    chosenServices.forEach((item) => {
      const li = document.createElement("li");
      li.className = "receipt-item";

      const name = document.createElement("span");
      name.className = "receipt-name";
      name.textContent = item.name;

      const end = document.createElement("span");
      end.className = "receipt-end";

      const price = document.createElement("span");
      price.className = "receipt-price";
      price.textContent = formatRub(item.price);

      const rm = document.createElement("button");
      rm.type = "button";
      rm.className = "receipt-remove";
      rm.setAttribute("aria-label", `Убрать «${item.name}»`);
      rm.innerHTML =
        '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg>';
      rm.addEventListener("click", () => {
        state.selectedServiceIds.delete(item.id);
        syncCalculatorUI();
      });

      end.append(price, rm);
      li.append(name, end);
      list.appendChild(li);
    });
  }

  function syncCalculatorUI(immediatePrice) {
    const mult = getMultiplier(state.selectedClassId);
    const totals = computeTotals();

    // Classes
    document.querySelectorAll(".class-btn").forEach((btn) => {
      const isSelected = btn.dataset.classId === state.selectedClassId;
      btn.classList.toggle("is-selected", isSelected);
      btn.setAttribute("aria-checked", isSelected ? "true" : "false");
    });

    // Packages
    (state.config.packages || []).forEach((pkg) => {
      const btn = document.querySelector(`.package-btn[data-package-id="${pkg.id}"]`);
      if (btn) {
        const isSelected = state.activePackageId === pkg.id;
        btn.classList.toggle("is-selected", isSelected);
        btn.setAttribute("aria-pressed", isSelected ? "true" : "false");
      }
      const priceEl = document.querySelector(`[data-package-price="${pkg.id}"]`);
      if (priceEl) {
        const pkgCalc = computePackageTotal(pkg, mult);
        priceEl.textContent = formatRub(pkgCalc.total);
      }
    });

    // Services (non-destructive: keeps focus and checkbox transitions intact)
    state.config.services.forEach((srv) => {
      const isChecked = state.selectedServiceIds.has(srv.id);
      const row = document.querySelector(`.service-item[data-service-id="${srv.id}"]`);
      if (row) row.classList.toggle("is-checked", isChecked);
      const check = document.querySelector(`[data-service-check="${srv.id}"]`);
      if (check && check.checked !== isChecked) check.checked = isChecked;
      const priceEl = document.querySelector(`[data-service-price="${srv.id}"]`);
      if (priceEl) priceEl.textContent = formatRub(getServicePrice(srv, mult));
    });

    // Summary
    animateTotalPrice(totals.total, Boolean(immediatePrice));
    document.getElementById("mobileTotalPrice").textContent = formatRub(totals.total);
    document.getElementById("mobileDockCount").textContent = pluralServices(totals.chosenServices.length);
    document.getElementById("totalTime").textContent = formatHours(totals.hours);
    document.getElementById("selectedClassLabel").textContent = getActiveClassLabel();
    document.getElementById("calcWarning").hidden = totals.chosenServices.length > 0;

    const discountBadge = document.getElementById("discountBadge");
    const subtotalRow = document.getElementById("subtotalRow");
    if (totals.activePackage && totals.discountAmount > 0) {
      discountBadge.hidden = false;
      discountBadge.textContent = `Комплекс −${totals.discountPercent}%`;
      subtotalRow.hidden = false;
      document.getElementById("subtotalPrice").textContent = formatRub(totals.subtotal);
      document.getElementById("savingAmount").textContent = `экономия ${formatRub(totals.discountAmount)}`;
    } else {
      discountBadge.hidden = true;
      subtotalRow.hidden = true;
    }

    syncReceipt(totals.chosenServices);
  }

  function resetBeforeAfterSlider() {
    const afterWrap = document.getElementById("baAfterWrap");
    const handle = document.getElementById("baHandle");
    if (!afterWrap || !handle) return;
    afterWrap.style.clipPath = "inset(0 0 0 50%)";
    handle.style.left = "50%";
    handle.setAttribute("aria-valuenow", "50");
  }

  function setupBeforeAfter() {
    const stage = document.getElementById("baStage");
    const afterWrap = document.getElementById("baAfterWrap");
    const handle = document.getElementById("baHandle");
    if (!stage || !afterWrap || !handle) return;

    let pct = 50;
    let dragging = false;

    function applyPct(value) {
      pct = Math.max(0, Math.min(100, value));
      afterWrap.style.clipPath = `inset(0 0 0 ${pct}%)`;
      handle.style.left = `${pct}%`;
      handle.setAttribute("aria-valuenow", String(Math.round(pct)));
    }

    stage._resetSlider = () => applyPct(50);

    function updateFromClientX(clientX) {
      const rect = stage.getBoundingClientRect();
      if (!rect.width) return;
      applyPct(((clientX - rect.left) / rect.width) * 100);
    }

    stage.addEventListener("pointerdown", (e) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      dragging = true;
      stage.dataset.dragging = "true";
      stage.setPointerCapture(e.pointerId);
      updateFromClientX(e.clientX);
    });

    stage.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      updateFromClientX(e.clientX);
    });

    function stopDrag(e) {
      if (!dragging) return;
      dragging = false;
      stage.dataset.dragging = "false";
      if (stage.hasPointerCapture(e.pointerId)) {
        stage.releasePointerCapture(e.pointerId);
      }
    }

    stage.addEventListener("pointerup", stopDrag);
    stage.addEventListener("pointercancel", stopDrag);

    handle.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        applyPct(pct - 5);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        applyPct(pct + 5);
      } else if (e.key === "Home") {
        e.preventDefault();
        applyPct(0);
      } else if (e.key === "End") {
        e.preventDefault();
        applyPct(100);
      }
    });

    applyPct(50);
  }

  function formatRuPhoneMask(raw) {
    let digits = String(raw || "").replace(/\D+/g, "");
    if (!digits) return "";
    if (digits.startsWith("8")) digits = "7" + digits.slice(1);
    if (digits.startsWith("9") && digits.length <= 10) digits = "7" + digits;
    if (!digits.startsWith("7")) digits = "7" + digits;
    digits = digits.slice(0, 11);

    let out = "+7";
    if (digits.length > 1) out += " (" + digits.slice(1, 4);
    if (digits.length >= 4) out += ")";
    if (digits.length > 4) out += " " + digits.slice(4, 7);
    if (digits.length > 7) out += "-" + digits.slice(7, 9);
    if (digits.length > 9) out += "-" + digits.slice(9, 11);
    return out;
  }

  function setupDemoBar() {
    const demoBar = document.getElementById("demoBar");
    if (!globalCfg.showDemoBar || urlParams.get("demo") === "0") {
      demoBar.hidden = true;
      return;
    }
    demoBar.hidden = false;
    const buttons = demoBar.querySelectorAll(".demo-pill");
    buttons.forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.preset === activeKey);
      btn.addEventListener("click", () => {
        if (btn.dataset.preset === activeKey) return;
        activeKey = btn.dataset.preset;
        state.config = clonePreset(activeKey);
        resetSelectionsFromConfig(state.config);
        applyTheme(state.config.theme ? state.config : { theme: {} });
        renderStaticCopy(state.config);
        const baStage = document.getElementById("baStage");
        if (baStage && typeof baStage._resetSlider === "function") {
          baStage._resetSlider();
        } else {
          resetBeforeAfterSlider();
        }
        renderClasses();
        renderPackages();
        renderServices();
        renderCases();
        renderFaq();
        syncCalculatorUI(true);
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
    const phoneInput = document.getElementById("clientPhone");
    const copyBtn = document.getElementById("copyOrderBtn");
    const defaultCopyLabel = copyBtn.textContent;

    phoneInput.addEventListener("input", () => {
      const val = phoneInput.value;
      if (!val.trim()) return;
      phoneInput.value = formatRuPhoneMask(val);
    });

    phoneInput.addEventListener("focus", () => {
      if (!phoneInput.value) phoneInput.value = "+7 (";
    });

    phoneInput.addEventListener("blur", () => {
      if (phoneInput.value === "+7 (" || phoneInput.value === "+7") {
        phoneInput.value = "";
      }
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const nameVal = document.getElementById("clientName").value.trim();
      const phoneVal = phoneInput.value.trim();
      const commentVal = document.getElementById("clientComment").value.trim();
      const consentChecked = document.getElementById("consent152").checked;
      const totals = computeTotals();

      let hasError = false;
      if (totals.chosenServices.length === 0) {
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
      if (phoneDigits.length < 11) {
        showFieldError("phoneError", "Введите полный номер телефона: +7 (999) 123-45-67.");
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
        `Категория: ${getActiveClassLabel()}`
      ];
      if (totals.activePackage) {
        lines.push(`Пакет: ${totals.activePackage.name} (−${totals.discountPercent}%)`);
      }
      lines.push("Выбранные услуги:");
      totals.chosenServices.forEach((s) => lines.push(`— ${s.name}: ${formatRub(s.price)}`));
      if (totals.discountAmount > 0) {
        lines.push(`Скидка комплексом: −${formatRub(totals.discountAmount)}`);
      }
      lines.push(`Ориентир по стоимости: ${formatRub(totals.total)} (≈ ${formatHours(totals.hours)})`);
      if (commentVal) lines.push(`Комментарий: ${commentVal}`);
      lines.push("Согласие на обработку ПДн (152-ФЗ): получено");

      const summaryText = lines.join("\n");
      state.lastOrderText = summaryText;

      document.getElementById("orderPreview").textContent = summaryText;
      const tgUser = (state.config.telegram || "daniilFQC").replace(/^@+/, "");
      const tgLink = `https://t.me/${encodeURIComponent(tgUser)}?text=${encodeURIComponent(summaryText)}`;
      document.getElementById("telegramSendLink").setAttribute("href", tgLink);

      const whatsappLink = document.getElementById("whatsappSendLink");
      if (whatsappLink) {
        let waDigits = String(state.config.phone || "").replace(/\D+/g, "");
        if (waDigits.length >= 10) {
          if (waDigits.startsWith("8") && waDigits.length === 11) {
            waDigits = "7" + waDigits.slice(1);
          } else if (waDigits.startsWith("9") && waDigits.length === 10) {
            waDigits = "7" + waDigits;
          }
          whatsappLink.setAttribute("href", `https://wa.me/${waDigits}?text=${encodeURIComponent(summaryText)}`);
          whatsappLink.hidden = false;
        } else {
          whatsappLink.hidden = true;
        }
      }

      document.getElementById("orderResult").hidden = false;
      copyBtn.textContent = defaultCopyLabel;
    });

    copyBtn.addEventListener("click", async () => {
      if (!state.lastOrderText) return;
      clearTimeout(state.copyTimer);
      try {
        await navigator.clipboard.writeText(state.lastOrderText);
        copyBtn.textContent = "Скопировано";
      } catch (_err) {
        copyBtn.textContent = "Скопируйте текст выше";
      }
      state.copyTimer = setTimeout(() => {
        copyBtn.textContent = defaultCopyLabel;
      }, 2400);
    });
  }

  function setupMobileDockObserver() {
    const dock = document.getElementById("mobileDock");
    const booking = document.getElementById("booking");
    if (!dock || !booking) return;

    let bookingVisible = false;

    function syncDock() {
      const shouldHide = bookingVisible || window.scrollY <= 360;
      dock.classList.toggle("is-hidden", shouldHide);
    }

    if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            bookingVisible = entry.isIntersecting;
          });
          syncDock();
        },
        { threshold: 0.2 }
      );
      obs.observe(booking);
    }

    window.addEventListener("scroll", syncDock, { passive: true });
    syncDock();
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
        if (sheetTitle) sheetTitle.textContent = "Установить как приложение";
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
            if (iosHint) iosHint.textContent = "Приложение установлено на главный экран.";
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
      installBtn.textContent = state.config.installHint || "Установить";
      installBtn.addEventListener("click", handleInstallClick);
    }
    if (heroInstallBtn) {
      heroInstallBtn.hidden = false;
      heroInstallBtn.addEventListener("click", handleInstallClick);
    }
    if (iosHint) {
      iosHint.textContent = isIos
        ? "На iPhone — откроется короткая инструкция (2 шага)."
        : "Работает как приложение на телефоне — без App Store.";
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
      if (iosHint) iosHint.textContent = "Приложение установлено на главный экран.";
    });
  }

  resetSelectionsFromConfig(state.config);
  applyTheme(state.config);
  renderStaticCopy(state.config);
  renderClasses();
  renderPackages();
  renderServices();
  renderCases();
  renderFaq();
  syncCalculatorUI(true);
  setupBeforeAfter();
  setupDemoBar();
  setupForm();
  setupMobileDockObserver();
  setupPwaInstall();
})();
