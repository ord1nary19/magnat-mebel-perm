(() => {
  'use strict';

  const STORAGE_KEY = 'magnat_mebel_perm_v1';
  const VK_DM_URL = 'https://vk.com/im?sel=-115696266';
  const ADMIN_PIN = '1590';

  const DEFAULT_CONFIG = {
    phoneMain: '+7 (951) 932-11-78',
    phoneAlt: '+7 (982) 243-81-63',
    promoTitle: 'Кровать 160×200 + матрас',
    promoPrice: '34 990 ₽',
    items: [
      { id: 'neo33', cat: 'sofas', catLabel: 'Прямой диван', badge: 'В наличии', title: 'Диван «Нео-33»', desc: 'Компактный прямой диван для гостиной или студии. Выбор ткани и цвета под заказ.', price: '19 200 ₽' },
      { id: 'kapriz', cat: 'sofas', catLabel: 'Тахта', badge: 'Хит эконом', title: 'Тахта «Каприз» / «Амели»', desc: 'Удобное спальное место с бельевым ящиком. Отлично подходит для детской или спальни.', price: '23 900 ₽' },
      { id: 'best', cat: 'sofas', catLabel: 'Прямой диван', badge: 'Популярный', title: 'Диван «Бест»', desc: 'Надёжный механизм раскладки на каждый день и износостойкая обивка.', price: '28 800 ₽' },
      { id: 'manhattan', cat: 'sofas', catLabel: 'Угловой диван', badge: 'Выбор семей', title: 'Угловой диван «Манхеттен-2»', desc: 'Просторный угловой диван с широким спальным местом и возможностью выбрать сторону угла.', price: '35 400 ₽' },
      { id: 'polaris', cat: 'sofas', catLabel: 'Диван', badge: 'Под заказ', title: 'Диван «Полярис»', desc: 'Современный силуэт, глубокая посадка и десятки вариантов велюра и шенилла.', price: 'от 38 360 ₽' },
      { id: 'dallas', cat: 'sofas', catLabel: 'Премиум', badge: 'Премиум-класс', title: 'Диван «Даллас»', desc: 'Статусный диван повышенного комфорта с усиленным каркасом и премиальными тканями.', price: '68 000 ₽' },
      { id: 'jardin', cat: 'beds', catLabel: 'Акция · Комплект', badge: 'Хит продаж', title: 'Кровать «Жардин Соул» + матрас', desc: 'Кровать 160×200 с подъёмным механизмом и ортопедический матрас «Классик Гранд».', price: '34 990 ₽' },
      { id: 'kupe', cat: 'storage', catLabel: 'Шкаф-купе', badge: 'Разные размеры', title: 'Шкаф-купе 3-дверный (Прайм / Экспресс)', desc: 'Вместительная система хранения: выбор ширины, наполнения, зеркал и оттенка корпуса.', price: '37 000 ₽' },
      { id: 'kanyon', cat: 'storage', catLabel: 'Корпусная мебель', badge: 'Модульная', title: 'Модульная система «Каньон 900»', desc: 'Аккуратные модули для гостиной и прихожей — собираются точно под вашу стену.', price: 'от 8 316 ₽' },
      { id: 'chair', cat: 'chairs', catLabel: 'Стул · Акция', badge: 'Массив дерева', title: 'Стул из массива в шенилле', desc: 'Натуральный массив дерева и мягкая обивка из шенилла — идеально для кухни и столовой.', price: '9 990 ₽' }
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
      if (!el.classList.contains('btn--lg') || el.textContent.includes('+7')) {
        el.textContent = el.textContent.startsWith('Позвонить') ? `Позвонить ${config.phoneMain}` : config.phoneMain;
      }
    });
    document.getElementById('heroPromoTitle').textContent = config.promoTitle;
    document.getElementById('heroPromoPrice').textContent = config.promoPrice;
    document.getElementById('promoBlockPrice').textContent = config.promoPrice;
  }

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
    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileMenu.setAttribute('hidden', '');
        burgerBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------------- SCROLL REVEAL ---------------- */
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );
  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

  /* ---------------- 01 · CATALOG ---------------- */
  let activeCat = 'all';
  const catalogGrid = document.getElementById('catalogGrid');

  function sendToInquiry(itemText) {
    const input = document.getElementById('inqItem');
    input.value = itemText;
    document.getElementById('inquiry').scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => input.focus(), 450);
  }

  function renderCatalog() {
    const list = activeCat === 'all' ? config.items : config.items.filter((i) => i.cat === activeCat);
    catalogGrid.innerHTML = list
      .map(
        (item) => `
          <article class="item-card">
            <div class="item-card__top">
              <span class="item-cat">${item.catLabel}</span>
              <span class="item-badge">${item.badge}</span>
            </div>
            <h3>${item.title}</h3>
            <p>${item.desc}</p>
            <div class="item-card__foot">
              <span class="item-price">${item.price}</span>
              <button type="button" class="item-ask-btn" data-ask="${item.title} (${item.price})">Уточнить наличие</button>
            </div>
          </article>
        `
      )
      .join('');

    catalogGrid.querySelectorAll('.item-ask-btn').forEach((btn) => {
      btn.addEventListener('click', () => sendToInquiry(btn.getAttribute('data-ask')));
    });
  }

  document.querySelectorAll('#catTabs .cat-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('#catTabs .cat-tab').forEach((t) => {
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

  /* ---------------- 03 · FABRIC SWATCHES + INSTALLMENT ---------------- */
  const SWATCHES = {
    cashmere: {
      pill: 'Тёплый кашемир · Велюр',
      color: '#D8CCB8',
      title: 'Антивандальный велюр «Кашемир»',
      desc: 'Мягкий на ощупь, легко чистится влажной салфеткой, подходит для семей с детьми и питомцами.'
    },
    latte: {
      pill: 'Кофе Латте · Шенилл',
      color: '#B89B7D',
      title: 'Фактурный шенилл «Латте»',
      desc: 'Тёплый универсальный оттенок, скрывает мелкие следы эксплуатации и гармонирует с деревом.'
    },
    graphite: {
      pill: 'Графит · Рогожка / Велюр',
      color: '#3F444B',
      title: 'Благородный графит',
      desc: 'Практичный современный оттенок для гостиных и студий — держит форму и не маркий.'
    },
    sage: {
      pill: 'Шалфей · Мягкий велюр',
      color: '#6B7F71',
      title: 'Природный шалфей',
      desc: 'Спокойный дизайнерский акцент, который отлично смотрится со светлыми стенами и дубом.'
    },
    terracotta: {
      pill: 'Терракота · Велюр премиум',
      color: '#A66A4B',
      title: 'Тёплая терракота',
      desc: 'Добавляет интерьеру уюта и характера — хит для акцентных диванов и кресел.'
    },
    oak: {
      pill: 'Дуб Крафт · Корпус / Фасад',
      color: '#C2A378',
      title: 'Натуральный декор «Дуб Крафт»',
      desc: 'Популярный оттенок для шкафов-купе, прихожих, стенок и модульной корпусной мебели.'
    }
  };

  let activeSwatch = 'cashmere';
  const swatchTex = document.getElementById('swatchTexture');

  document.querySelectorAll('#swatchList .swatch-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeSwatch = btn.getAttribute('data-sw');
      const s = SWATCHES[activeSwatch];
      document.querySelectorAll('#swatchList .swatch-btn').forEach((b) => b.classList.toggle('is-active', b === btn));
      swatchTex.style.backgroundColor = s.color;
      document.getElementById('swatchActiveName').textContent = s.pill;
      document.getElementById('swatchTitle').textContent = s.title;
      document.getElementById('swatchDesc').textContent = s.desc;
    });
  });

  const amountSlider = document.getElementById('installmentAmount');
  const bdayCheck = document.getElementById('birthdayCheck');
  let selectedMonths = 6;

  function updateInstallment() {
    const raw = Number(amountSlider.value);
    const finalTotal = bdayCheck.checked ? Math.round(raw * 0.97) : raw;
    const perMonth = Math.round(finalTotal / selectedMonths);

    document.getElementById('amountDisplay').textContent = `${raw.toLocaleString('ru-RU')} ₽`;
    document.getElementById('totalAfterDiscount').textContent = `${finalTotal.toLocaleString('ru-RU')} ₽`;
    document.getElementById('monthlyResult').textContent = `${perMonth.toLocaleString('ru-RU')} ₽ / мес`;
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

  document.querySelectorAll('#termTabs .term-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#termTabs .term-btn').forEach((b) => b.classList.toggle('is-active', b === btn));
      selectedMonths = Number(btn.getAttribute('data-months'));
      updateInstallment();
    });
  });

  bdayCheck.addEventListener('change', updateInstallment);

  document.getElementById('sendCalcToInquiry').addEventListener('click', () => {
    const sum = document.getElementById('totalAfterDiscount').textContent;
    const monthly = document.getElementById('monthlyResult').textContent;
    const sw = SWATCHES[activeSwatch].pill;
    document.getElementById('inqItem').value = `Подбор мебели в рассрочку на ${selectedMonths} мес (${sum}, ~${monthly})`;
    document.getElementById('inqDetail').value = `Понравился оттенок: ${sw}${bdayCheck.checked ? ' + скидка именинникам −3%' : ''}`;
    document.getElementById('inquiry').scrollIntoView({ behavior: 'smooth' });
  });

  /* ---------------- 05 · INQUIRY FORM -> VK ---------------- */
  document.getElementById('inquiryForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const item = document.getElementById('inqItem').value.trim() || 'Консультация по мебели';
    const detail = document.getElementById('inqDetail').value.trim();
    const phone = document.getElementById('inqPhone').value.trim();

    const text = [
      'Здравствуйте! Пишу с сайта мебельного салона «Магнат»:',
      `• Интересует: ${item}`,
      detail ? `• Пожелания: ${detail}` : null,
      phone ? `• Телефон для связи: ${phone}` : null
    ]
      .filter(Boolean)
      .join('\n');

    await copyText(text);
    showToast('Сообщение скопировано — открываем диалог ВКонтакте, просто нажмите «Вставить»!');
    window.open(VK_DM_URL, '_blank', 'noopener,noreferrer');
  });

  /* ---------------- MOBILE ADMIN PANEL (PIN 1590) ---------------- */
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

  function closeAdmin() {
    adminModal.hidden = true;
  }

  function fillAdminEditor() {
    document.getElementById('admPhoneMain').value = config.phoneMain;
    document.getElementById('admPromoTitle').value = config.promoTitle;
    document.getElementById('admPromoPrice').value = config.promoPrice;
    const list = document.getElementById('adminPricesList');
    list.innerHTML = config.items
      .map(
        (it, idx) => `
          <div class="admin-price-row">
            <span>${it.title}</span>
            <input type="text" data-pidx="${idx}" value="${it.price}" />
          </div>
        `
      )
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
    showToast('Изменения сохранены — цены и акция обновлены!');
  });

  document.getElementById('adminResetBtn').addEventListener('click', () => {
    localStorage.removeItem(STORAGE_KEY);
    config = loadConfig();
    applyConfigTexts();
    renderCatalog();
    fillAdminEditor();
    showToast('Цены и акция сброшены к исходным.');
  });

  /* ---------------- INIT ---------------- */
  applyConfigTexts();
  renderCatalog();
  updateInstallment();
})();
