window.PWA_CONFIG = {
  defaultPreset: "detailing",
  showDemoBar: true
};

window.PWA_PRESETS = {
  detailing: {
    key: "detailing",
    nicheLabel: "Автодетейлинг",
    brand: "Apex Detailing",
    city: "Москва",
    district: "Хамовники",
    phone: "+7 (900) 000-00-00",
    telegram: "daniilFQC",
    heroImage: "./assets/hero-detailing.svg",
    heroAlt: "Спортивное купе с керамическим покрытием в тёмной студии детейлинга",
    heroTitle: "Расчёт полировки, керамики и химчистки за 30 секунд",
    heroSubtitle:
      "Выберите класс автомобиля и нужные работы — сразу увидите ориентир цены и времени в боксе, без звонков и навязывания лишнего.",
    ctaLabel: "Рассчитать стоимость",
    secondaryCta: "Записаться в Telegram",
    installHint: "Добавить на экран",
    theme: {
      bg: "#090a0d",
      surface: "#12141a",
      surfaceAlt: "#191d25",
      border: "rgba(255, 255, 255, 0.09)",
      borderStrong: "rgba(255, 255, 255, 0.16)",
      text: "#f4f5f7",
      muted: "#9ca3b0",
      accent: "#e07b39",
      accentHover: "#ee8c4c",
      accentInk: "#090a0d",
      accentSoft: "rgba(224, 123, 57, 0.13)",
      headerBg: "rgba(9, 10, 13, 0.84)",
      shadow: "0 24px 60px -24px rgba(0, 0, 0, 0.65)",
      danger: "#f87171",
      dangerSoft: "rgba(248, 113, 113, 0.12)",
      success: "#34d399"
    },
    highlights: [
      { title: "Фиксируем цену до заезда", text: "Итоговую смету утверждаем после 5-минутного осмотра при вас." },
      { title: "Фотоотчёт в Telegram", text: "Отправляем фото и статус каждого этапа работ прямо в мессенджер." },
      { title: "Закрытый тёплый бокс", text: "Работаем по записи, используем сертифицированные составы с гарантией." }
    ],
    calcClassTitle: "Выберите класс автомобиля",
    classes: [
      { id: "sedan", label: "Седан / хэтчбек", multiplier: 1.0, note: "×1.0 · базовый" },
      { id: "crossover", label: "Кроссовер / универсал", multiplier: 1.15, note: "×1.15 · к объёму" },
      { id: "suv", label: "Внедорожник / минивэн", multiplier: 1.3, note: "×1.30 · к объёму" }
    ],
    calcServicesTitle: "Отметьте нужные услуги",
    services: [
      { id: "interior", name: "Комплексная химчистка салона", desc: "Потолок, сиденья, пластик, озонация", price: 11000, hours: 6, checked: true },
      { id: "polish", name: "Восстановительная полировка кузова", desc: "Убираем до 85% царапин и паутинки", price: 15000, hours: 8, checked: true },
      { id: "ceramic", name: "Керамическая защита (2 слоя)", desc: "Гидрофобный эффект и глубокий блеск", price: 18000, hours: 5, checked: false },
      { id: "ppf", name: "Оклейка зон риска полиуретаном", desc: "Бампер, фары, капот, стойки, под ручками", price: 24000, hours: 6, checked: false },
      { id: "glass", name: "Антидождь и полировка фар", desc: "Улучшает видимость в дождь и ночью", price: 4500, hours: 2, checked: false }
    ],
    steps: [
      "Отмечаете класс авто и нужные работы, отправляете расчёт в Telegram.",
      "Мастер-приёмщик подтверждает свободное окно и точное время заезда.",
      "Принимаете готовый автомобиль по чек-листу при студийном свете."
    ]
  },

  cleaning: {
    key: "cleaning",
    nicheLabel: "Химчистка мебели",
    brand: "Чистый Диван",
    city: "Казань",
    district: "Выезд во все районы",
    phone: "+7 (900) 000-00-00",
    telegram: "daniilFQC",
    heroImage: "./assets/hero-cleaning.svg",
    heroAlt: "Чистый светлый льняной диван в скандинавской гостиной после химчистки",
    heroTitle: "Точный расчёт чистки дивана, матраса и ковра на дому",
    heroSubtitle:
      "Узнайте стоимость выезда мастера до звонка. Безопасная химия без резкого запаха, полное высыхание за 3–5 часов.",
    ctaLabel: "Посчитать чистку",
    secondaryCta: "Вызвать мастера",
    installHint: "Установить на экран",
    theme: {
      bg: "#f6f5f0",
      surface: "#ffffff",
      surfaceAlt: "#eceae1",
      border: "rgba(20, 27, 23, 0.10)",
      borderStrong: "rgba(20, 27, 23, 0.20)",
      text: "#141b17",
      muted: "#536159",
      accent: "#0e6b63",
      accentHover: "#0a5750",
      accentInk: "#ffffff",
      accentSoft: "rgba(14, 107, 99, 0.09)",
      headerBg: "rgba(246, 245, 240, 0.88)",
      shadow: "0 20px 50px -24px rgba(20, 27, 23, 0.16)",
      danger: "#c81e1e",
      dangerSoft: "rgba(200, 30, 30, 0.08)",
      success: "#0f766e"
    },
    highlights: [
      { title: "Выезд бесплатный по городу", text: "Привозим профессиональный экстрактор и проверенные средства с собой." },
      { title: "Безопасно для детей и животных", text: "Тщательно вымываем состав чистой водой на финальном этапе." },
      { title: "Оплата после результата", text: "Принимаете чистую мебель при дневном свете, выдаём чек." }
    ],
    calcClassTitle: "Выберите тип мебели или изделия",
    classes: [
      { id: "sofa2", label: "Диван 2-местный", multiplier: 1.0, note: "×1.0 · до 160 см" },
      { id: "sofa3", label: "Диван 3-местный", multiplier: 1.25, note: "×1.25 · с оттоманкой" },
      { id: "corner", label: "Угловой / П-образный", multiplier: 1.55, note: "×1.55 · большая площадь" },
      { id: "mattress", label: "Матрас двуспальный", multiplier: 1.2, note: "×1.20 · с 2 сторон" }
    ],
    calcServicesTitle: "Базовая чистка и дополнительные опции",
    services: [
      { id: "base_clean", name: "Глубокая экстракторная химчистка", desc: "Удаление пыли, засаленности и общих загрязнений", price: 2800, hours: 1.5, checked: true },
      { id: "stains", name: "Выведение сложных пятен", desc: "Точечная обработка кофе, вина, маркера и следов еды", price: 700, hours: 0.5, checked: false },
      { id: "odor", name: "Нейтрализация запахов животных", desc: "Энзимный состав с полным расщеплением запаха", price: 900, hours: 0.5, checked: false },
      { id: "drying", name: "Ускоренная сушка феном", desc: "Мебель готова к использованию сразу после ухода мастера", price: 800, hours: 0.5, checked: false }
    ],
    steps: [
      "Выбираете тип дивана или матраса и дополнительные опции.",
      "Указываете удобный день и время — расчёт уходит напрямую мастеру.",
      "Через 1,5–2 часа мебель чистая, свежая и без запаха."
    ]
  }
};