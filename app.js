(() => {
  'use strict';

  const STORAGE_KEY = 'magnat_mebel_perm_v3';
  const VK_DM_URL = 'https://vk.com/im?sel=-115696266';
  const ADMIN_PIN = '1590';

  const DEFAULT_CONFIG = {
    phoneMain: '+7 (951) 932-11-78',
    phoneAlt: '+7 (982) 243-81-63',
    promoTitle: 'Кровать «Жардин Соул» 160×200 + матрас',
    promoPrice: '34 990 ₽',
    items: [
      { id: 'neo33', cat: 'sofas', catLabel: 'Прямой диван', tier: 'Эконом · В наличии', title: 'Диван «Нео-33»', desc: 'Компактный прямой диван для гостиной или студии. Выбор ткани и цвета под заказ.', price: '19 200 ₽' },
      { id: 'kapriz', cat: 'sofas', catLabel: 'Тахта', tier: 'Эконом · Хит', title: 'Тахта «Каприз» / «Амели»', desc: 'Удобное спальное место с бельевым ящиком — для детской, студии или спальни.', price: '23 900 ₽' },
      { id: 'best', cat: 'sofas', catLabel: 'Прямой диван', tier: 'Комфорт', title: 'Диван «Бест»', desc: 'Надёжный механизм раскладки на каждый день и износостойкая обивка.', price: '28 800 ₽' },
      { id: 'manhattan', cat: 'sofas', catLabel: 'Угловой диван', tier: 'Выбор семей', title: 'Угловой диван «Манхеттен-2»', desc: 'Просторный угловой диван с широким спальным местом и выбором стороны угла.', price: '35 400 ₽' },
      { id: 'polaris', cat: 'sofas', catLabel: 'Диван', tier: 'Комфорт+', title: 'Диван «Полярис»', desc: 'Современный силуэт, глубокая посадка и десятки вариантов велюра и шенилла.', price: 'от 38 360 ₽' },
      { id: 'dallas', cat: 'sofas', catLabel: 'Премиум-диван', tier: 'Премиум', title: 'Диван «Даллас»', desc: 'Статусный диван повышенного комфорта с усиленным каркасом и премиальными тканями.', price: '68 000 ₽' },
      { id: 'jardin', cat: 'beds', catLabel: 'Акция · Комплект', tier: 'Хит продаж', title: 'Кровать «Жардин Соул» + матрас', desc: 'Кровать 160×200 с подъёмным механизмом + ортопедический матрас «Классик Гранд».', price: '34 990 ₽' },
      { id: 'kupe', cat: 'storage', catLabel: 'Шкаф-купе', tier: 'Разные размеры', title: 'Шкаф-купе 3-дверный (Прайм / Экспресс)', desc: 'Выбор ширины, наполнения, зеркал и оттенка корпуса под вашу комнату.', price: '37 000 ₽' },
      { id: 'kanyon', cat: 'storage', catLabel: 'Корпусная мебель', tier: 'Модульная', title: 'Модульная система «Каньон 900»', desc: 'Аккуратные модули для гостиной и прихожей — собираются точно под вашу стену.', price: 'от 8 316 ₽' },
      { id: 'chair', cat: 'chairs', catLabel: 'Стул · Акция', tier: 'Массив дерева', title: 'Стул из массива в шенилле', desc: 'Натуральный массив дерева и мягкая обивка из шенилла для кухни и столовой.', price: '9 990 ₽' }
    ]
  };

  function loadConfig() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
      if (saved && Array.isArray(saved.items)) return saved;
    } catch {}
    return JSON.parse(JSON.stringify(DEFAULT_CONFIG));
  }

  let config = loadConfig();

  function showToast(msg) {
    const toast = document.getElementById('toast');
    toast.textContent = msg;
    toast.hidden = false;
    window.clearTimeout(showToast._t);
    showToast._t = window.setTimeout(() => { toast.hidden = true; }, 3500);
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      ta.remove();
      return ok;
    }
  }

  function applyConfigTexts() {
    const cleanMain = config.phoneMain.replace(/[^\d+]/g, '');
    document.querySelectorAll('.js-phone-main').forEach((el) => {
      if (el.tagName === 'A') el.setAttribute('href', `tel:${cleanMain}`);
      if (el.textContent.includes('+7')) {
        el.textContent = el.textContent.startsWith('Позвонить') ? `Позвонить ${config.phoneMain}` : config.phoneMain;
      }
    });
    document.getElementById('heroPromoTitle').textContent = config.promoTitle;
    document.getElementById('heroPromoPrice').textContent = config.promoPrice;
    document.getElementById('promoBlockPrice').textContent = config.promoPrice;
  }

  /* ---------------- SCROLL PROGRESS & HEADER GLASS ---------------- */
  const headerEl = document.getElementById('siteHeader');
  const scrollBar = document.getElementById('scrollProgress');
  function onScroll() {
    headerEl.classList.toggle('is-scrolled', window.scrollY > 36);
    const h = document.documentElement;
    const max = h.scrollHeight - h.clientHeight;
    const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
    scrollBar.style.width = `${Math.min(100, Math.max(0, pct)).toFixed(2)}%`;
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------------- MOBILE MENU ---------------- */
  const burgerBtn = document.getElementById('burgerBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  if (burgerBtn && mobileMenu) {
    burgerBtn.addEventListener('click', () => {
      const isHidden = mobileMenu.hasAttribute('hidden');
      if (isHidden) {
        mobileMenu.removeAttribute('hidden');
        burgerBtn.setAttribute('aria-expanded', 'true');
      } else {
        mobileMenu.setAttribute('hidden', '');
        burgerBtn.setAttribute('aria-expanded', 'false');
      }
    });
    mobileMenu.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        mobileMenu.setAttribute('hidden', '');
        burgerBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------------- REAL-TIME PERM SHOWROOM HOURS (UTC+5) ---------------- */
  function updatePermHours() {
    const now = new Date();
    const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
    const perm = new Date(utcMs + 5 * 3600000);
    const mins = perm.getHours() * 60 + perm.getMinutes();

    const open1 = mins >= 600 && mins < 1170; // 10:00 - 19:30
    const open2 = mins >= 600 && mins < 1260; // 10:00 - 21:00

    document.getElementById('statusSalon1').textContent = open1 ? '● Открыт сейчас · до 19:30' : '○ Откроется в 10:00 (Пн–Вс)';
    document.getElementById('statusSalon2').textContent = open2 ? '● Открыт сейчас · до 21:00' : '○ Откроется в 10:00 (Пн–Вс)';

    const topBadge = document.getElementById('permLiveStatus');
    if (open1 && open2) {
      topBadge.textContent = 'ПЕРМЬ · ОБА САЛОНА ОТКРЫТЫ СЕЙЧАС';
    } else if (open2) {
      topBadge.textContent = 'ПЕРМЬ · ТЦ «ПАРК АВЕНЮ» ОТКРЫТ ДО 21:00';
    } else {
      topBadge.textContent = 'ПЕРМЬ · 2 САЛОНА ОТКРЫТЫ ЕЖЕДНЕВНО С 10:00';
    }
  }
  updatePermHours();

  /* ---------------- CINEMATIC HERO 3-SCENE SWITCHER ---------------- */
  const HERO_SCENES = [
    {
      tag: '01 / ГОСТИНАЯ · ЭКОНОМ — ПРЕМИУМ',
      title: 'Мебель, которая делает <span>ваш дом</span> местом силы',
      lead: 'Диваны, кровати с подъёмным механизмом, ортопедические матрасы и шкафы-купе в Перми. Подбираем ткань, размер и комплектацию вживую в двух салонах.'
    },
    {
      tag: '02 / АКЦИЯ МЕСЯЦА · ГОТОВАЯ СПАЛЬНЯ',
      title: 'Кровать + матрас <span>160×200</span> за 34 990 ₽',
      lead: 'Модель «Жардин Соул» с подъёмным механизмом и вместительным бельевым ящиком в комплекте с ортопедическим матрасом «Классик Гранд».'
    },
    {
      tag: '03 / ХРАНЕНИЕ И КОРПУСНАЯ МЕБЕЛЬ',
      title: 'Шкафы-купе и модули <span>точно в ваш</span> размер',
      lead: 'Системы Прайм, Экспресс и Эста, модульные стенки «Каньон», прихожие и детские — короткие сроки поставки и рассрочка.'
    }
  ];

  let activeSlide = 0;
  let slideTimer = null;

  function setHeroSlide(idx) {
    activeSlide = idx % HERO_SCENES.length;
    document.querySelectorAll('.hero-slide').forEach((el, i) => el.classList.toggle('is-active', i === activeSlide));
    document.querySelectorAll('.scene-card').forEach((btn, i) => {
      btn.classList.remove('is-active');
      void btn.offsetWidth; // restart progress bar animation cleanly
      if (i === activeSlide) btn.classList.add('is-active');
    });
    const sc = HERO_SCENES[activeSlide];
    document.getElementById('heroSceneTag').textContent = sc.tag;
    document.getElementById('heroTitle').innerHTML = sc.title;
    document.getElementById('heroLead').textContent = sc.lead;
  }

  function startHeroAuto() {
    window.clearInterval(slideTimer);
    slideTimer = window.setInterval(() => setHeroSlide(activeSlide + 1), 6500);
  }

  document.querySelectorAll('.scene-card').forEach((btn) => {
    btn.addEventListener('click', () => {
      setHeroSlide(Number(btn.getAttribute('data-pick-slide')));
      startHeroAuto();
    });
  });
  startHeroAuto();

  /* ---------------- SCROLL REVEAL ---------------- */
  const revealObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible');
          revealObs.unobserve(e.target);
        }
      });
    },
    { threshold: 0.08 }
  );
  document.querySelectorAll('.reveal').forEach((el) => revealObs.observe(el));

  /* ---------------- 01 · INTERACTIVE HOTSPOT SHOWROOM ---------------- */
  const ROOMS = {
    living: {
      img: 'hero-sofa.jpg',
      pins: [
        {
          x: 42, y: 66,
          badge: 'ГОСТИНАЯ · МОДЕЛЬ НА ФОТО',
          title: 'Диван «Полярис» / «Манхеттен»',
          price: 'от 35 400 ₽',
          desc: 'Мягкая глубокая посадка, удобный механизм трансформации на каждый день и выбор стороны угла.',
          specs: ['500+ образцов велюра, шенилла и рогожки', 'Индивидуальный подбор габаритов', 'Доступен в рассрочку и со скидкой −3% именинникам']
        },
        {
          x: 68, y: 58,
          badge: 'ОБИВКА · АНТИКОГОТЬ',
          title: 'Ткани повышенной износостойкости',
          price: 'Включено в подбор',
          desc: 'В обоих салонах Перми можно пощупать живые каталоги антивандального велюра и шенилла.',
          specs: ['Легко чистится влажной салфеткой', 'Устойчивость к затяжкам от животных', 'Более 80 актуальных интерьерных оттенков']
        },
        {
          x: 24, y: 74,
          badge: 'БЫСТРЫЙ БЮДЖЕТ · ЭКОНОМ',
          title: 'Прямые диваны «Нео-33» и «Бест»',
          price: 'от 19 200 ₽',
          desc: 'Практичные модели для гостиной, аренды или студии — многие позиции есть в наличии на складе.',
          specs: ['Короткие сроки доставки по Перми', 'Гарантия качества салона «Магнат»', 'Вместительный короб для белья']
        }
      ]
    },
    bedroom: {
      img: 'bedroom-bed.jpg',
      pins: [
        {
          x: 48, y: 62,
          badge: 'АКЦИЯ МЕСЯЦА · КОМПЛЕКТ',
          title: 'Кровать «Жардин Соул» + матрас',
          price: '34 990 ₽',
          desc: 'Мягкая кровать 160×200 с подъёмным механизмом и ортопедический матрас «Классик Гранд» по специальной цене.',
          specs: ['Размер спального места 160×200 см', 'Вместительный бельевой ящик под основанием', 'Выбор оттенка мягкого изголовья']
        },
        {
          x: 34, y: 52,
          badge: 'ЗДОРОВЫЙ СОН',
          title: 'Ортопедические матрасы',
          price: 'Подбор по жёсткости',
          desc: 'Подберём анатомический матрас под ваш вес и привычки сна — от базовых до премиум-серий.',
          specs: ['Независимые пружинные блоки', 'Дышащие стёганые чехлы', 'Любые стандартные и нестандартные размеры']
        }
      ]
    },
    hall: {
      img: 'wardrobe-living.jpg',
      pins: [
        {
          x: 50, y: 48,
          badge: 'СИСТЕМЫ ХРАНЕНИЯ',
          title: 'Шкаф-купе 3-дверный (Прайм / Экспресс)',
          price: '37 000 ₽',
          desc: 'Современный шкаф-купе с плавным ходом дверей, продуманными полками, штангой и выбором фасадов.',
          specs: ['Разные варианты ширины и глубины', 'Зеркальные, матовые и древесные фасады', 'Короткие сроки поставки в Перми']
        },
        {
          x: 24, y: 66,
          badge: 'КОРПУСНАЯ МЕБЕЛЬ',
          title: 'Модульная система «Каньон»',
          price: 'от 8 316 ₽',
          desc: 'Соберите прихожую, гостиную или детскую из аккуратных модулей нужной ширины без переплаты.',
          specs: ['Свободная компоновка модулей', 'Оттенки Дуб Крафт, Кашемир, Белый, Графит', 'Можно дополнять секциями позже']
        }
      ]
    }
  };

  let currentRoomKey = 'living';
  let currentPinIdx = 0;

  function selectHotspot(idx) {
    currentPinIdx = idx;
    const pin = ROOMS[currentRoomKey].pins[idx];
    document.querySelectorAll('.hotspot-pin').forEach((p, i) => p.classList.toggle('is-active', i === idx));
    document.getElementById('insBadge').textContent = pin.badge;
    document.getElementById('insTitle').textContent = pin.title;
    document.getElementById('insPrice').textContent = pin.price;
    document.getElementById('insDesc').textContent = pin.desc;
    document.getElementById('insSpecs').innerHTML = pin.specs.map((s) => `<li>${s}</li>`).join('');
  }

  function renderRoom(roomKey) {
    currentRoomKey = roomKey;
    const room = ROOMS[roomKey];
    const imgEl = document.getElementById('hotspotImage');
    imgEl.style.opacity = '0.35';
    setTimeout(() => {
      imgEl.src = room.img;
      imgEl.style.opacity = '1';
    }, 150);

    const layer = document.getElementById('hotspotLayer');
    layer.innerHTML = room.pins
      .map((p, i) => `<button type="button" class="hotspot-pin ${i === 0 ? 'is-active' : ''}" style="left:${p.x}%;top:${p.y}%" data-pin="${i}" aria-label="${p.title}">+</button>`)
      .join('');

    layer.querySelectorAll('.hotspot-pin').forEach((btn) => {
      btn.addEventListener('click', () => selectHotspot(Number(btn.getAttribute('data-pin'))));
    });
    selectHotspot(0);
  }

  document.querySelectorAll('#roomTabs .room-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#roomTabs .room-tab').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      renderRoom(btn.getAttribute('data-room'));
    });
  });

  document.getElementById('insAskBtn').addEventListener('click', () => {
    const pin = ROOMS[currentRoomKey].pins[currentPinIdx];
    sendToInquiry(`${pin.title} (${pin.price})`);
  });

  /* ---------------- 02 · CATALOG WITH PER-CARD COLOR SELECTOR ---------------- */
  const CARD_COLORS = [
    { name: 'Кашемир', hex: '#D8CCB8' },
    { name: 'Графит', hex: '#3A4048' },
    { name: 'Изумруд', hex: '#2A5444' },
    { name: 'Дуб / Латте', hex: '#B59574' }
  ];

  let activeCat = 'all';
  const catalogGrid = document.getElementById('catalogGrid');

  function sendToInquiry(itemText, detailText = '') {
    const inp = document.getElementById('inqItem');
    inp.value = itemText;
    if (detailText) document.getElementById('inqDetail').value = detailText;
    document.getElementById('inquiry').scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => inp.focus(), 420);
  }

  function renderCatalog() {
    const list = activeCat === 'all' ? config.items : config.items.filter((i) => i.cat === activeCat);
    catalogGrid.innerHTML = list
      .map(
        (item, idx) => `
          <article class="item-card" style="animation-delay:${idx * 45}ms" data-selected-color="Кашемир">
            <div class="item-card__head">
              <span class="item-cat">${item.catLabel}</span>
              <span class="item-tier">${item.tier}</span>
            </div>
            <h3>${item.title}</h3>
            <p>${item.desc}</p>
            <div class="item-colors">
              <span>Оттенок:</span>
              ${CARD_COLORS.map((c, ci) => `<button type="button" class="color-dot ${ci === 0 ? 'is-active' : ''}" style="background:${c.hex}" title="${c.name}" data-cname="${c.name}" aria-label="Оттенок ${c.name}"></button>`).join('')}
            </div>
            <div class="item-card__foot">
              <span class="item-price">${item.price}</span>
              <button type="button" class="item-ask" data-title="${item.title}" data-price="${item.price}">Уточнить наличие</button>
            </div>
          </article>
        `
      )
      .join('');

    catalogGrid.querySelectorAll('.item-card').forEach((card) => {
      card.querySelectorAll('.color-dot').forEach((dot) => {
        dot.addEventListener('click', () => {
          card.querySelectorAll('.color-dot').forEach((d) => d.classList.remove('is-active'));
          dot.classList.add('is-active');
          card.setAttribute('data-selected-color', dot.getAttribute('data-cname'));
        });
      });

      card.querySelector('.item-ask').addEventListener('click', (e) => {
        const b = e.currentTarget;
        const color = card.getAttribute('data-selected-color') || 'Кашемир';
        sendToInquiry(`${b.getAttribute('data-title')} (${b.getAttribute('data-price')})`, `Желаемый оттенок: ${color}`);
      });
    });
  }

  document.querySelectorAll('#catTabs .cat-pill').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('#catTabs .cat-pill').forEach((t) => {
        t.classList.remove('is-active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('is-active');
      tab.setAttribute('aria-selected', 'true');
      activeCat = tab.getAttribute('data-cat');
      renderCatalog();
    });
  });

  document.querySelectorAll('.js-ask-item').forEach((btn) => {
    btn.addEventListener('click', () => sendToInquiry(btn.getAttribute('data-item')));
  });

  /* ---------------- 03 · 3D TILT FABRIC STUDIO + ANIMATED INSTALLMENT ---------------- */
  const SWATCHES = {
    cashmere: { code: 'COLLECTION · VELOUR 01', color: '#D8CCB8', dark: false, title: 'Антивандальный велюр «Кашемир»', desc: 'Мягкий на ощупь, легко чистится влажной салфеткой, идеален для семей с детьми и питомцами.' },
    latte: { code: 'COLLECTION · CHENILLE 02', color: '#B59574', dark: false, title: 'Фактурный шенилл «Латте»', desc: 'Тёплый универсальный оттенок, скрывает мелкие следы эксплуатации и гармонирует с деревом.' },
    graphite: { code: 'COLLECTION · GRAPHITE 03', color: '#3A4048', dark: true, title: 'Благородный графит', desc: 'Практичный современный оттенок для гостиных и студий — держит форму и не маркий.' },
    emerald: { code: 'COLLECTION · EMERALD 04', color: '#2A5444', dark: true, title: 'Глубокий изумруд', desc: 'Эффектный дизайнерский акцент, который дорого смотрится со светлыми стенами и латунью.' },
    terracotta: { code: 'COLLECTION · TERRA 05', color: '#A56143', dark: true, title: 'Тёплая терракота', desc: 'Добавляет интерьеру тепла и характера — хит для акцентных диванов и кресел.' },
    oak: { code: 'COLLECTION · DECOR OAK 06', color: '#C1A074', dark: false, title: 'Натуральный декор «Дуб Крафт»', desc: 'Популярный оттенок корпуса и фасадов для шкафов-купе, прихожих и модульных стенок.' }
  };

  let activeSwatch = 'cashmere';
  const fabricCard = document.getElementById('fabricCard3d');
  const fabricGlare = document.getElementById('fabricGlare');

  fabricCard.addEventListener('pointermove', (e) => {
    const r = fabricCard.getBoundingClientRect();
    const rx = ((e.clientY - r.top) / r.height - 0.5) * -12;
    const ry = ((e.clientX - r.left) / r.width - 0.5) * 14;
    fabricCard.style.transform = `perspective(700px) rotateX(${rx.toFixed(1)}deg) rotateY(${ry.toFixed(1)}deg)`;
    fabricGlare.style.background = `radial-gradient(circle at ${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%, rgba(255,255,255,0.34), transparent 58%)`;
  });

  fabricCard.addEventListener('pointerleave', () => {
    fabricCard.style.transform = '';
  });

  document.querySelectorAll('#swatchList .sw-chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeSwatch = btn.getAttribute('data-sw');
      const s = SWATCHES[activeSwatch];
      document.querySelectorAll('#swatchList .sw-chip').forEach((b) => b.classList.toggle('is-active', b === btn));
      fabricCard.style.backgroundColor = s.color;
      fabricCard.classList.toggle('is-dark-swatch', s.dark);
      document.getElementById('swatchCode').textContent = s.code;
      document.getElementById('swatchTitle').textContent = s.title;
      document.getElementById('swatchDesc').textContent = s.desc;
    });
  });

  const amountSlider = document.getElementById('installmentAmount');
  const bdayCheck = document.getElementById('birthdayCheck');
  let selectedMonths = 6;
  let shownMonthly = 6167;
  let rollRaf = null;

  function rollMonthlyTo(target) {
    const el = document.getElementById('monthlyResult');
    const start = shownMonthly;
    const diff = target - start;
    const t0 = performance.now();
    window.cancelAnimationFrame(rollRaf);
    function step(now) {
      const p = Math.min(1, (now - t0) / 280);
      const ease = 1 - Math.pow(1 - p, 3);
      shownMonthly = p === 1 ? target : Math.round(start + diff * ease);
      el.textContent = `${shownMonthly.toLocaleString('ru-RU')} ₽ / мес`;
      if (p < 1) rollRaf = window.requestAnimationFrame(step);
    }
    rollRaf = window.requestAnimationFrame(step);
  }

  function updateInstallment() {
    const raw = Number(amountSlider.value);
    const finalTotal = bdayCheck.checked ? Math.round(raw * 0.97) : raw;
    const perMonth = Math.round(finalTotal / selectedMonths);

    document.getElementById('amountDisplay').textContent = `${raw.toLocaleString('ru-RU')} ₽`;
    document.getElementById('totalAfterDiscount').textContent = `${finalTotal.toLocaleString('ru-RU')} ₽`;
    rollMonthlyTo(perMonth);
  }

  amountSlider.addEventListener('input', () => {
    document.querySelectorAll('#amountPresets button').forEach((b) => b.classList.remove('is-active'));
    updateInstallment();
  });

  document.querySelectorAll('#amountPresets button').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#amountPresets button').forEach((b) => b.classList.toggle('is-active', b === btn));
      amountSlider.value = btn.getAttribute('data-amt');
      updateInstallment();
    });
  });

  document.querySelectorAll('#termTabs .inst-term').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#termTabs .inst-term').forEach((b) => b.classList.toggle('is-active', b === btn));
      selectedMonths = Number(btn.getAttribute('data-months'));
      updateInstallment();
    });
  });

  bdayCheck.addEventListener('change', updateInstallment);

  document.getElementById('sendCalcToInquiry').addEventListener('click', () => {
    const sum = document.getElementById('totalAfterDiscount').textContent;
    const m = document.getElementById('monthlyResult').textContent;
    const sw = SWATCHES[activeSwatch].title;
    sendToInquiry(
      `Подбор мебели в рассрочку на ${selectedMonths} мес (${sum}, ~${m})`,
      `Выбранный оттенок: ${sw}${bdayCheck.checked ? ' + скидка именинникам −3%' : ''}`
    );
  });

  /* ---------------- 05 · INQUIRY FORM ---------------- */
  document.getElementById('inquiryForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const item = document.getElementById('inqItem').value.trim() || 'Консультация по мебели';
    const detail = document.getElementById('inqDetail').value.trim();
    const phone = document.getElementById('inqPhone').value.trim();

    const text = [
      'Здравствуйте! Пишу с сайта мебельного салона «Магнат»:',
      `• Интересует: ${item}`,
      detail ? `• Пожелания: ${detail}` : null,
      phone ? `• Телефон: ${phone}` : null
    ]
      .filter(Boolean)
      .join('\n');

    await copyText(text);
    showToast('Сообщение скопировано — открываем диалог ВКонтакте, нажмите «Вставить»!');
    window.open(VK_DM_URL, '_blank', 'noopener,noreferrer');
  });

  /* ---------------- MOBILE ADMIN (PIN 1590) ---------------- */
  const adminModal = document.getElementById('adminModal');
  const adminPinView = document.getElementById('adminPinView');
  const adminEditorView = document.getElementById('adminEditorView');
  const adminPinInput = document.getElementById('adminPinInput');

  function openAdmin() {
    adminPinInput.value = '';
    adminPinView.hidden = false;
    adminEditorView.hidden = true;
    adminModal.hidden = false;
    setTimeout(() => adminPinInput.focus(), 80);
  }

  function closeAdmin() { adminModal.hidden = true; }

  function fillAdminEditor() {
    document.getElementById('admPhoneMain').value = config.phoneMain;
    document.getElementById('admPromoTitle').value = config.promoTitle;
    document.getElementById('admPromoPrice').value = config.promoPrice;
    document.getElementById('adminPricesList').innerHTML = config.items
      .map((it, idx) => `<div class="admin-price-row"><span>${it.title}</span><input type="text" data-pidx="${idx}" value="${it.price}" /></div>`)
      .join('');
  }

  document.getElementById('openAdminBtn').addEventListener('click', openAdmin);
  document.getElementById('closeAdminBtn').addEventListener('click', closeAdmin);
  document.getElementById('adminBackdrop').addEventListener('click', closeAdmin);

  document.getElementById('adminUnlockBtn').addEventListener('click', () => {
    if (adminPinInput.value.trim() === ADMIN_PIN) {
      adminPinView.hidden = true;
      adminEditorView.hidden = false;
      fillAdminEditor();
    } else {
      showToast('Неверный ПИН-код (для демо введите 1590)');
    }
  });

  document.getElementById('adminSaveBtn').addEventListener('click', () => {
    config.phoneMain = document.getElementById('admPhoneMain').value.trim() || DEFAULT_CONFIG.phoneMain;
    config.promoTitle = document.getElementById('admPromoTitle').value.trim() || DEFAULT_CONFIG.promoTitle;
    config.promoPrice = document.getElementById('admPromoPrice').value.trim() || DEFAULT_CONFIG.promoPrice;
    document.querySelectorAll('#adminPricesList input').forEach((inp) => {
      const i = Number(inp.getAttribute('data-pidx'));
      if (config.items[i]) config.items[i].price = inp.value.trim() || config.items[i].price;
    });
    localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    applyConfigTexts();
    renderCatalog();
    closeAdmin();
    showToast('Цены и акция обновлены на сайте!');
  });

  document.getElementById('adminResetBtn').addEventListener('click', () => {
    localStorage.removeItem(STORAGE_KEY);
    config = loadConfig();
    applyConfigTexts();
    renderCatalog();
    fillAdminEditor();
    showToast('Настройки сброшены.');
  });

  /* ---------------- INIT ---------------- */
  applyConfigTexts();
  renderRoom('living');
  renderCatalog();
  updateInstallment();
})();
