(() => {
  const WA_LINK = 'https://wa.me/message/JJCP5BHVUT5KP1';

  const LABELS = [
    {
      id: 'champagne',
      wine: 'champagne',
      moodText: 'Золотая Шампань · Cristal',
      tags: ['bubbles'],
      date: '12 декабря · 19:00',
      title: 'Шампань',
      price: '14 500 ₽',
      status: 'Главный вечер',
      quote: 'CHAMPAGNE. Повод не нужен.',
      desc: 'Легендарный Cristal от Louis Roederer, Charles Heidsieck, дом Regny & Pidansat, розовое кюве Geoffroy и Chanoine Frères — а в финале редкая Ratafia de Champagne.',
      specs: [
        ['Хедлайнер', 'Cristal Louis Roederer'],
        ['Финал', 'Ratafia de Champagne'],
        ['Зал', 'ул. Партизанская, 70']
      ],
      img: 'assets/glasses-gold.jpg',
      askSeats: true
    },
    {
      id: 'riesling',
      wine: 'riesling',
      moodText: 'Соломенный Рислинг',
      tags: ['deep'],
      date: '5 декабря · 19:00',
      title: 'Рислинги',
      price: '5 900 ₽',
      status: 'Открыта запись',
      quote: 'Рислинг умеет быть разным. Иногда даже слишком.',
      desc: 'От сухого и минерального до чувственного сладкого: Германия, Чили, неожиданные стили и ледяное вино в финале.',
      specs: [
        ['География', 'Германия · Чили'],
        ['Финал', 'Ледяное вино (Icewine)'],
        ['Зал', 'ул. Партизанская, 70']
      ],
      img: 'assets/tasting-table.jpg',
      askSeats: true
    },
    {
      id: 'burgundy',
      wine: 'burgundy',
      moodText: 'Рубиновая Бургундия',
      tags: ['deep'],
      date: '19 декабря · 19:00',
      title: 'Бургундия',
      price: '8 500 ₽',
      status: 'Камерный вечер',
      quote: 'Шикарно. Дорого. По-бургундски.',
      desc: 'Шардоне и Пино Нуар, великие аппелласьоны и характер терруара. Вечер для тех, кто хочет прочувствовать классику.',
      specs: [
        ['Сорта', 'Шардоне · Пино Нуар'],
        ['Настроение', 'Камерная классика'],
        ['Зал', 'ул. Партизанская, 70']
      ],
      img: 'assets/sketch-notebook.jpg',
      askSeats: true
    },
    {
      id: 'sparkling',
      wine: 'sparkling',
      moodText: 'Игристое Брют',
      tags: ['bubbles'],
      date: '18 декабря · 19:00',
      title: 'Гайд по игристым',
      price: '4 500 ₽',
      status: 'Открыта запись',
      quote: 'Не только Prosecco: мир игристого.',
      desc: 'Prosecco, Cap Classique, Cava, Crémant de Loire и игристое методом ancestral из итальянского Ламбруско.',
      specs: [
        ['В бокалах', 'Cava · Crémant · Ancestral'],
        ['Формат', 'Гид к праздникам'],
        ['Зал', 'ул. Партизанская, 70']
      ],
      img: 'assets/autumn-picnic.jpg',
      askSeats: true
    },
    {
      id: 'oysters',
      wine: 'oysters',
      moodText: 'Устрицы и лёд',
      tags: ['company', 'bubbles'],
      date: 'Сезон устриц',
      title: 'Oysters, please',
      price: 'По запросу',
      status: 'Сейчас самый сезон',
      quote: 'Маленькое гастрономическое удовольствие.',
      desc: 'В W&W by Simple целая коллекция: нежная Маака, деликатная Розовая Джоли, сливочная Касабланка, Люмьер, Ромаринка, Тасмания, Моана, Жилардо, а для любителей поярче — Маори, Фин де Клер и Кейп. Oyster Evening в зале или устрицы с собой в контейнере со льдом.',
      specs: [
        ['Форматы', 'Oyster Evening · Вино + устрицы'],
        ['С собой', 'Контейнер со льдом'],
        ['Где', 'W&W by Simple']
      ],
      img: 'assets/oysters-ice.jpg',
      askSeats: true
    },
    {
      id: 'corporate',
      wine: 'corporate',
      moodText: 'Вечерний бархат · Корпоратив',
      tags: ['company'],
      date: 'Декабрь · по договорённости',
      title: 'Без «как обычно»',
      price: 'По запросу',
      status: 'Новогодние корпоративы',
      quote: 'Новый год — не повод для формальностей.',
      desc: 'А повод собраться, отпраздновать и вспомнить, какие вы классные. Корпоративные и выездные дегустации, индивидуальные программы и заказы на новогодние подарки — напишите, и Мария расскажет о форматах.',
      specs: [
        ['Формат', 'Корпоративная / выездная дегустация'],
        ['Программа', 'Индивидуальная'],
        ['Ещё', 'Новогодние подарки для команды']
      ],
      img: 'assets/corporate-splash.jpg',
      askSeats: false
    }
  ];

  const FORMATS = {
    corp: {
      prompt: 'хотим провести новогодний корпоратив',
      img: 'assets/tasting-table.jpg',
      tag: 'W&W by Simple или ваша площадка'
    },
    private: {
      prompt: 'планируем выездную дегустацию',
      img: 'assets/autumn-picnic.jpg',
      tag: 'Дома · На природе · На вашей площадке'
    },
    oyster: {
      prompt: 'хотим устроить устричный вечер или совместное событие',
      img: 'assets/oysters-ice.jpg',
      tag: 'Oyster Evening · Совместные события'
    },
    tours: {
      prompt: 'интересует винный тур или корпоративные подарки к Новому году',
      img: 'assets/sketch-notebook.jpg',
      tag: 'Крым · Подарки к Новому году'
    }
  };

  // ---------- 5-Act Scroll Cinema Engine ----------
  const acts = document.querySelectorAll('[data-act]');
  const railLinks = document.querySelectorAll('[data-rail]');
  let currentAct = 'act1';
  let currentWine = 'champagne';

  function applyScene(act) {
    currentAct = act;
    document.body.dataset.scene = act;
    if (act === 'act2') {
      document.body.dataset.wine = currentWine;
    } else {
      delete document.body.dataset.wine;
    }
    railLinks.forEach(a => a.classList.toggle('is-now', a.dataset.rail === act));
  }

  const actObserver = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        applyScene(en.target.dataset.act);
      }
    });
  }, { threshold: 0.35 });
  acts.forEach(a => actObserver.observe(a));

  // ---------- Render 3D Flip Wine Labels ----------
  const deck = document.getElementById('label-deck');
  const moodPillText = document.getElementById('mood-pill-text');
  const deckCounter = document.getElementById('deck-counter');
  const moodBtns = document.querySelectorAll('[data-mood-filter]');
  let visibleList = LABELS;
  let mobileObserver = null;

  function setWineMood(wine, labelText) {
    currentWine = wine;
    if (currentAct === 'act2') {
      document.body.dataset.wine = wine;
    }
    moodPillText.textContent = labelText;
  }

  function renderDeck(filter) {
    visibleList = filter === 'all' ? LABELS : LABELS.filter(it => it.tags.includes(filter));
    deck.innerHTML = visibleList.map((it, i) => `
      <article class="flip-card" data-id="${it.id}" data-wine="${it.wine}" data-mood="${it.moodText}" data-index="${i + 1}" data-cursor="Этикетка">
        <div class="flip-card__inner">
          <!-- FRONT: Bottle Label -->
          <div class="flip-face flip-face--front">
            <div class="label-border">
              <div class="label-top">
                <span>№ 0${i + 1} · ${it.status}</span>
                <span>${it.date}</span>
              </div>
              <div class="label-img"><img src="${it.img}" alt="${it.title}" loading="lazy"></div>
              <div class="label-title-row">
                <h3 class="label-title">${it.title}</h3>
                <span class="label-price">${it.price}</span>
              </div>
              <p class="label-quote">${it.quote}</p>
              <div class="label-foot">
                <button type="button" class="flip-trigger" data-flip>Контрэтикетка ↻</button>
                <button type="button" class="book-trigger" data-book="${it.id}">${it.askSeats ? 'Занять место →' : 'Обсудить дату →'}</button>
              </div>
            </div>
          </div>

          <!-- BACK: Counter-label (Tasting notes) -->
          <div class="flip-face flip-face--back">
            <div class="label-border">
              <div class="label-top">
                <span>Контрэтикетка · ${it.title}</span>
                <span>${it.price}</span>
              </div>
              <p class="back-notes">${it.desc}</p>
              <ul class="back-specs">
                ${it.specs.map(s => `<li><span>${s[0]}</span><strong>${s[1]}</strong></li>`).join('')}
              </ul>
              <div class="label-foot">
                <button type="button" class="flip-trigger" data-flip>↺ Этикетка</button>
                <button type="button" class="book-trigger" data-book="${it.id}">${it.askSeats ? 'Забронировать →' : 'Обсудить дату →'}</button>
              </div>
            </div>
          </div>
        </div>
      </article>
    `).join('');

    if (visibleList[0]) {
      setWineMood(visibleList[0].wine, visibleList[0].moodText);
      deckCounter.textContent = `01 / 0${visibleList.length}`;
    }
    bindDeckEvents();
  }

  function bindDeckEvents() {
    const cards = deck.querySelectorAll('.flip-card');
    cards.forEach(card => {
      card.addEventListener('mouseenter', () => {
        if (window.innerWidth >= 900) {
          setWineMood(card.dataset.wine, card.dataset.mood);
        }
      });
    });

    if (mobileObserver) mobileObserver.disconnect();
    mobileObserver = new IntersectionObserver(entries => {
      if (window.innerWidth >= 900) return;
      entries.forEach(en => {
        if (en.isIntersecting) {
          setWineMood(en.target.dataset.wine, en.target.dataset.mood);
          deckCounter.textContent = `0${en.target.dataset.index} / 0${visibleList.length}`;
        }
      });
    }, { root: deck, threshold: 0.65 });
    cards.forEach(c => mobileObserver.observe(c));
    bindCursorTargets();
  }

  deck.addEventListener('click', e => {
    const flipBtn = e.target.closest('[data-flip]');
    if (flipBtn) {
      e.stopPropagation();
      const card = flipBtn.closest('.flip-card');
      card.classList.toggle('is-flipped');
      setWineMood(card.dataset.wine, card.dataset.mood);
      return;
    }
    const bookBtn = e.target.closest('[data-book]');
    if (bookBtn) {
      e.stopPropagation();
      openSheet(bookBtn.dataset.book);
      return;
    }
    const card = e.target.closest('.flip-card');
    if (card) {
      card.classList.toggle('is-flipped');
      setWineMood(card.dataset.wine, card.dataset.mood);
    }
  });

  moodBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      moodBtns.forEach(b => b.classList.toggle('is-active', b === btn));
      btn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      renderDeck(btn.dataset.moodFilter);
    });
  });

  document.getElementById('deck-prev').addEventListener('click', () => {
    deck.scrollBy({ left: -deck.clientWidth * 0.85, behavior: 'smooth' });
  });
  document.getElementById('deck-next').addEventListener('click', () => {
    deck.scrollBy({ left: deck.clientWidth * 0.85, behavior: 'smooth' });
  });

  // ---------- December Calendar Strip ----------
  const EVENT_DAYS = { 5: 'riesling', 12: 'champagne', 18: 'sparkling', 19: 'burgundy' };
  const WEEKDAYS = ['вс', 'пн', 'вт', 'ср', 'чт', 'пт', 'сб'];
  const calStrip = document.getElementById('cal-strip');
  const todayLocal = new Date();
  const isDec2026 = todayLocal.getFullYear() === 2026 && todayLocal.getMonth() === 11;

  calStrip.innerHTML = Array.from({ length: 31 }, (_, i) => {
    const d = i + 1;
    const wd = new Date(2026, 11, d).getDay();
    const ev = EVENT_DAYS[d];
    const cls = ['cal__day'];
    if (wd === 0 || wd === 6) cls.push('is-weekend');
    if (ev) cls.push('has-event');
    if (isDec2026 && todayLocal.getDate() === d) cls.push('is-today');
    const attrs = ev ? `role="button" tabindex="0" data-cal-event="${ev}" aria-label="${d} декабря — ${LABELS.find(l => l.id === ev).title}"` : 'aria-hidden="true"';
    return `<div class="${cls.join(' ')}" ${attrs}><small>${WEEKDAYS[wd]}</small>${d}</div>`;
  }).join('');

  function focusEventCard(id) {
    const activeFilterBtn = document.querySelector('[data-mood-filter].is-active');
    if (!deck.querySelector(`[data-id="${id}"]`)) {
      moodBtns.forEach(b => b.classList.toggle('is-active', b.dataset.moodFilter === 'all'));
      renderDeck('all');
    } else if (!activeFilterBtn) {
      renderDeck('all');
    }
    const card = deck.querySelector(`[data-id="${id}"]`);
    if (!card) return;

    calStrip.querySelectorAll('.cal__day').forEach(el => el.classList.toggle('is-active', el.dataset.calEvent === id));
    deck.querySelectorAll('.flip-card').forEach(c => {
      c.classList.toggle('is-spotlight', c === card);
      c.classList.remove('is-flipped');
    });
    setWineMood(card.dataset.wine, card.dataset.mood);

    if (window.innerWidth < 900) {
      const targetLeft = Math.max(0, card.offsetLeft - (deck.clientWidth - card.clientWidth) / 2);
      deck.scrollTo({ left: targetLeft, behavior: 'smooth' });
    } else {
      const rect = card.getBoundingClientRect();
      const inView = rect.top >= 76 && rect.bottom <= window.innerHeight - 20;
      if (!inView) {
        card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }
  }

  calStrip.addEventListener('click', e => {
    const day = e.target.closest('[data-cal-event]');
    if (day) focusEventCard(day.dataset.calEvent);
  });
  calStrip.addEventListener('keydown', e => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const day = e.target.closest('[data-cal-event]');
    if (day) { e.preventDefault(); focusEventCard(day.dataset.calEvent); }
  });

  document.querySelectorAll('[data-jump-event]').forEach(btn => {
    btn.addEventListener('click', () => openSheet(btn.dataset.jumpEvent));
  });

  // ---------- Act IV Interactive Formats + Brief ----------
  const formatItems = document.querySelectorAll('.format-item');
  const guestsBtns = document.querySelectorAll('#guests-row .pill');
  const briefImg = document.getElementById('brief-img');
  const briefTag = document.getElementById('brief-tag');
  const briefDraft = document.getElementById('brief-draft');
  const briefWa = document.getElementById('brief-wa');
  const briefCopy = document.getElementById('brief-copy');

  let activeFmt = 'corp';
  let activeGuests = '8–15 человек';

  function updateBrief() {
    const fmt = FORMATS[activeFmt];
    briefImg.src = fmt.img;
    briefTag.textContent = fmt.tag;
    const msg = `Мария, привет! ${fmt.prompt[0].toUpperCase()}${fmt.prompt.slice(1)}, ориентировочно ${activeGuests}. Подскажите свободные даты и варианты?`;
    briefDraft.textContent = msg;
    briefWa.href = WA_LINK;
  }

  formatItems.forEach(item => {
    item.addEventListener('click', () => {
      activeFmt = item.dataset.fmt;
      formatItems.forEach(el => el.classList.toggle('is-active', el === item));
      updateBrief();
    });
  });

  guestsBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      activeGuests = btn.dataset.guests;
      guestsBtns.forEach(el => el.classList.toggle('is-active', el === btn));
      updateBrief();
    });
  });

  briefWa.addEventListener('click', () => copyText(briefDraft.textContent, 'Запрос скопирован — вставьте его в WhatsApp'));
  briefCopy.addEventListener('click', () => copyText(briefDraft.textContent, 'Запрос скопирован для Direct / Telegram'));

  // ---------- Booking Drawer / Bottom Sheet ----------
  const sheetBg = document.getElementById('sheet-bg');
  const sheetClose = document.getElementById('sheet-close');
  const sheetImg = document.getElementById('sheet-img');
  const sheetStatus = document.getElementById('sheet-status');
  const sheetMeta = document.getElementById('sheet-meta');
  const sheetTitle = document.getElementById('sheet-title');
  const sheetQuote = document.getElementById('sheet-quote');
  const sheetDesc = document.getElementById('sheet-desc');
  const sheetLoc = document.getElementById('sheet-loc');
  const sheetPrice = document.getElementById('sheet-price');
  const sheetSeatsWrap = document.getElementById('sheet-seats-wrap');
  const sheetSeatsBtns = document.querySelectorAll('#sheet-seats .pill');
  const sheetWa = document.getElementById('sheet-wa');
  const sheetCopy = document.getElementById('sheet-copy');

  let activeEvent = null;
  let activeSeats = '1';

  function getSheetMsg() {
    if (!activeEvent) return '';
    if (!activeEvent.askSeats) {
      return `Мария, привет! Хочу обсудить корпоратив «${activeEvent.title}» в декабре. Какие даты свободны?`;
    }
    const seats = activeSeats === '4+' ? 'компанию от 4 человек' : (activeSeats === '1' ? '1 место' : `${activeSeats} места`);
    if (activeEvent.id === 'oysters') {
      return `Мария, привет! Хочу на устричный вечер «${activeEvent.title}» (${seats}). Когда ближайший в W&W by Simple?`;
    }
    return `Мария, привет! Хочу забронировать ${seats} на вечер «${activeEvent.title}» (${activeEvent.date}).`;
  }

  function openSheet(id) {
    const ev = LABELS.find(x => x.id === id);
    if (!ev) return;
    activeEvent = ev;
    activeSeats = '1';
    sheetImg.src = ev.img;
    sheetImg.alt = ev.title;
    sheetStatus.textContent = ev.status;
    sheetMeta.textContent = ev.date;
    sheetTitle.textContent = ev.title;
    sheetQuote.textContent = ev.quote;
    sheetDesc.textContent = ev.desc;
    sheetLoc.textContent = ev.id === 'corporate' ? 'W&W by Simple или ваша площадка' : 'W&W by Simple · ул. Партизанская, 70';
    sheetPrice.textContent = ev.price;
    sheetSeatsWrap.style.display = ev.askSeats ? 'block' : 'none';
    sheetSeatsBtns.forEach(b => b.classList.toggle('is-active', b.dataset.seats === '1'));
    document.getElementById('sheet-ics').style.display = ['riesling', 'champagne', 'sparkling', 'burgundy'].includes(ev.id) ? '' : 'none';
    sheetWa.textContent = ev.askSeats ? 'Занять место в WhatsApp ↗' : 'Обсудить в WhatsApp ↗';

    sheetBg.hidden = false;
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => sheetBg.classList.add('is-open'));
  }

  function closeSheet() {
    sheetBg.classList.remove('is-open');
    document.body.style.overflow = '';
    setTimeout(() => { if (!sheetBg.classList.contains('is-open')) sheetBg.hidden = true; }, 300);
  }

  sheetSeatsBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      activeSeats = btn.dataset.seats;
      sheetSeatsBtns.forEach(b => b.classList.toggle('is-active', b === btn));
    });
  });

  sheetWa.addEventListener('click', () => copyText(getSheetMsg(), 'Текст брони скопирован — вставьте в WhatsApp'));
  sheetCopy.addEventListener('click', () => copyText(getSheetMsg(), 'Сообщение скопировано для Direct'));

  // ---------- Add to Calendar (.ics) ----------
  const sheetIcs = document.getElementById('sheet-ics');
  const DAY_BY_ID = Object.fromEntries(Object.entries(EVENT_DAYS).map(([d, id]) => [id, Number(d)]));

  function buildIcs(ev, day) {
    // 19:00 Барнаул (UTC+7) = 12:00 UTC
    const dd = String(day).padStart(2, '0');
    const stamp = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
    const esc = s => s.replace(/[,;]/g, m => '\\' + m).replace(/\n/g, '\\n');
    return [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//VINOKMA//Afisha//RU',
      'BEGIN:VEVENT',
      `UID:vinokma-${ev.id}-202612${dd}@vinokma`,
      `DTSTAMP:${stamp}`,
      `DTSTART:202612${dd}T120000Z`,
      'DURATION:PT3H',
      `SUMMARY:${esc('Дегустация «' + ev.title + '» · VINOKMA')}`,
      `DESCRIPTION:${esc(ev.quote + ' ' + ev.price + '. Бронь: ' + WA_LINK)}`,
      `LOCATION:${esc('Wine & Whiskey by Simple, ул. Партизанская, 70, Барнаул')}`,
      'BEGIN:VALARM',
      'TRIGGER:-PT3H',
      'ACTION:DISPLAY',
      `DESCRIPTION:${esc('Сегодня в 19:00 — ' + ev.title)}`,
      'END:VALARM',
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');
  }

  sheetIcs.addEventListener('click', () => {
    if (!activeEvent) return;
    const day = DAY_BY_ID[activeEvent.id];
    if (!day) return;
    const blob = new Blob([buildIcs(activeEvent, day)], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `vinokma-${activeEvent.id}-${day}-dec.ics`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
    showToast(`«${activeEvent.title}» · ${day} декабря — в календаре`);
  });
  sheetClose.addEventListener('click', closeSheet);
  sheetBg.addEventListener('click', e => { if (e.target === sheetBg) closeSheet(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !sheetBg.hidden) closeSheet(); });

  // ---------- Custom Wine-Ring Cursor ----------
  const cursor = document.getElementById('wine-cursor');
  window.addEventListener('mousemove', e => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
  });

  function bindCursorTargets() {
    document.querySelectorAll('[data-cursor]').forEach(el => {
      el.onmouseenter = () => {
        cursor.textContent = el.dataset.cursor;
        cursor.classList.add('is-active');
      };
      el.onmouseleave = () => {
        cursor.textContent = '';
        cursor.classList.remove('is-active');
      };
    });
  }

  // ---------- Toast ----------
  const toast = document.getElementById('toast');
  let toastTimer = null;
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2600);
  }
  function copyText(text, msg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast(msg)).catch(() => showToast(msg));
    } else {
      showToast(msg);
    }
  }

  // ---------- Sticky Portal Hero & ScrollTrigger Scenes ----------
  function initMonumentMotion() {
    const media = document.getElementById('portal-media');
    const cover = document.getElementById('portal-cover');
    const reveal = document.getElementById('portal-reveal');
    const fade = document.getElementById('portal-fade');
    const dock = document.querySelector('.mobile-dock');
    if (!media || !cover || !reveal) return;

    if (!window.gsap || !window.ScrollTrigger || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      media.style.clipPath = 'inset(0% 0% 0% 0% round 0px)';
      if (fade) fade.style.opacity = '0';
      cover.style.opacity = '0';
      reveal.style.opacity = '1';
      reveal.style.transform = 'none';
      reveal.classList.add('is-interactive');
      if (dock) dock.classList.add('is-shown');
      return;
    }

    const gsap = window.gsap;
    gsap.registerPlugin(window.ScrollTrigger);
    window.ScrollTrigger.config({ ignoreMobileResize: true });
    const isDesktop = window.innerWidth >= 900;
    const closedClip = isDesktop
      ? 'inset(25% 28% 4% 28% round 0px)'
      : 'inset(25% 4% 11% 4% round 0px)';

    // Entrance: curtain-like frame opens + wordmark settles
    gsap.from('.portal-word', {
      y: 22,
      opacity: 0,
      duration: 1.0,
      delay: 0.1,
      ease: 'expo.out'
    });
    gsap.fromTo(media,
      { clipPath: isDesktop ? 'inset(34% 38% 18% 38% round 0px)' : 'inset(32% 14% 20% 14% round 0px)' },
      { clipPath: closedClip, duration: 1.15, delay: 0.08, ease: 'expo.out' }
    );

    // Scroll scene: arch expands to full screen, cover fades out, editorial copy appears
    const scrollTl = gsap.timeline({
      scrollTrigger: {
        trigger: '#act-1',
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
        onUpdate: self => {
          reveal.classList.toggle('is-interactive', self.progress > 0.38);
          if (dock) dock.classList.toggle('is-shown', self.progress > 0.55);
        }
      }
    });

    scrollTl
      .fromTo(media,
        { clipPath: closedClip },
        { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none', duration: 0.45 },
        0
      )
      .to('.portal-media__fade', { opacity: 0, ease: 'none', duration: 0.4 }, 0)
      .to('.portal-media__scrim', { opacity: 1, ease: 'none', duration: 0.42 }, 0.08)
      .to('.portal-word', { scale: 1.12, opacity: 0, ease: 'none', duration: 0.28 }, 0)
      .to('.portal-cover__top, .portal-cover__bottom', { opacity: 0, ease: 'none', duration: 0.25 }, 0)
      .to(reveal, { opacity: 1, y: 0, ease: 'power2.out', duration: 0.35 }, 0.3);

    gsap.fromTo('.footer__word',
      { yPercent: 28, opacity: 0.4 },
      {
        yPercent: 10,
        opacity: 0.94,
        ease: 'none',
        scrollTrigger: {
          trigger: '.footer--monument',
          start: 'top bottom',
          end: 'bottom bottom',
          scrub: true
        }
      }
    );
  }

  // Init
  renderDeck('all');
  updateBrief();
  bindCursorTargets();
  initMonumentMotion();
})();
