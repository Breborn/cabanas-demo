/**
 * CABAÑAS • DEMO INTERACTIVA SUR DE CHILE
 * Desarrollado por Breborn.cl
 */

const WHATSAPP_PHONE = '56956823670';

const CABINS = [
  {
    id: 'coigue',
    name: 'Cabaña Coigüe & Tinaja Privada',
    capacity: 'Hasta 4 personas',
    price: 115000,
    badge: 'FAVORITA • TINAJA PRIVADA',
    tags: ['familia', 'tinaja'],
    exteriorImg: 'assets/hero_valdivia_aframe.jpg',
    interiorImg: 'assets/interior_bosca_madera.jpg',
    desc: 'A-Frame en madera nativa frente al río y helechos valdivianos. Incluye tinaja de ciprés techada de uso exclusivo y estufa Bosca con leña seca.',
    specs: ['♨️ Tinaja Techada', '🪵 Bosca + Leña', '📶 Starlink 200M', '🍖 Terraza & Parrilla']
  },
  {
    id: 'arrayan',
    name: 'Domo Alerce Panorámico & Tinaja',
    capacity: '2 a 3 personas',
    price: 105000,
    badge: 'ESCAPADA PAREJAS',
    tags: ['pareja', 'tinaja'],
    exteriorImg: 'assets/domo_alerce_bosque.jpg',
    interiorImg: 'assets/interior_cabana.jpg',
    desc: 'Domo boutique de madera y cristal inmerso entre arrayanes centenarios, cama King con vista al bosque, calefacción y tinaja caliente bajo pérgola.',
    specs: ['💑 Ideal Parejas', '♨️ Tinaja de Ciprés', '🌲 Vista al Bosque', '☕ Cafetera Prensa']
  },
  {
    id: 'ulmo',
    name: 'Casona Ulmo Familiar & Quincho',
    capacity: 'Hasta 6 personas',
    price: 145000,
    badge: 'FAMILIAS • 3 DORMITORIOS',
    tags: ['familia', 'tinaja'],
    exteriorImg: 'assets/cabana_coigue_familiar.jpg',
    interiorImg: 'assets/interior_bosca_madera.jpg',
    desc: 'Amplia casona sureña de 3 dormitorios y 2 baños con quincho techado privado, cocina completa, tinaja familiar y pradera segura para niños y mascotas.',
    specs: ['👨‍👩‍👧‍👦 6 Huéspedes', '🔥 Quincho Techado', '♨️ Tinaja Familiar', '🐾 Pet Friendly']
  },
  {
    id: 'canelo',
    name: 'Refugio Canelo Bosque Nativo',
    capacity: '2 personas',
    price: 85000,
    badge: 'DESCONEXIÓN & WORKATION',
    tags: ['pareja'],
    exteriorImg: 'assets/hero_cabana.jpg',
    interiorImg: 'assets/interior_cabana.jpg',
    desc: 'Acogedor refugio alpino para parejas o teletrabajo en medio del bosque siempreverde, con escritorio frente al ventanal, Bosca y terraza techada.',
    specs: ['💻 Zona Workation', '🪵 Bosca + Leña', '📶 Starlink 200M', '🌿 Sendero al Río']
  }
];

const EXTRAS = [
  {
    id: 'tinaja_extra',
    emoji: '♨️',
    name: 'Sesión Tinaja Nocturna Extra',
    price: 25000,
    desc: 'Encendido adicional a leña con agua de vertiente a 39°C lista a la hora que indiques.'
  },
  {
    id: 'desayuno_sureno',
    emoji: '🥧',
    name: 'Canasta Desayuno Sureño',
    price: 22000,
    desc: 'Pan de masa madre, huevos de campo, queso mantecoso, kuchen de frambuesa y café de grano.'
  },
  {
    id: 'tabla_valdiviana',
    emoji: '🍺',
    name: 'Tabla & Cervezas Valdivianas',
    price: 26000,
    desc: 'Quesos maduros de la zona, frutos secos, charcutería artesanal y 4 cervezas locales.'
  },
  {
    id: 'late_lena',
    emoji: '🪵',
    name: 'Late Check-out 15:00 + Leña Extra',
    price: 18000,
    desc: 'Disfruta tu último día sin apuro hasta las 15:00 hrs más un saco extra de leña seca.'
  }
];

const state = {
  selectedCabinId: 'coigue',
  selectedExtras: new Set(), // Sin extras preseleccionados para cotización limpia
  activeFilter: 'all',
  interiorToggle: {},
  heroIndex: 0
};

function fmtCLP(num) {
  return '$' + Math.round(num).toLocaleString('es-CL');
}

function showToast(msg) {
  const el = document.getElementById('toastNotice');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
}

function initDates() {
  const now = new Date();
  const inDate = new Date(now);
  inDate.setDate(now.getDate() + 7);
  const outDate = new Date(inDate);
  outDate.setDate(inDate.getDate() + 2);

  const isoIn = inDate.toISOString().slice(0, 10);
  const isoOut = outDate.toISOString().slice(0, 10);

  ['qCheckin', 'fCheckin'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = isoIn;
  });
  ['qCheckout', 'fCheckout'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = isoOut;
  });
}

function initHeroSlider() {
  const slides = Array.from(document.querySelectorAll('#heroSlides .lead-bg-slide'));
  const dotsWrap = document.getElementById('heroDots');
  if (!slides.length || !dotsWrap) return;

  dotsWrap.innerHTML = slides
    .map((_, i) => `<button type="button" class="slider-dot ${i === 0 ? 'active' : ''}" data-slide="${i}" aria-label="Ir a foto ${i + 1}"></button>`)
    .join('');

  const goTo = idx => {
    state.heroIndex = (idx + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle('active', i === state.heroIndex));
    dotsWrap.querySelectorAll('.slider-dot').forEach((d, i) => d.classList.toggle('active', i === state.heroIndex));
  };

  let timer = setInterval(() => goTo(state.heroIndex + 1), 5200);
  const resetTimer = () => {
    clearInterval(timer);
    timer = setInterval(() => goTo(state.heroIndex + 1), 5200);
  };

  document.getElementById('heroPrevBtn')?.addEventListener('click', () => { goTo(state.heroIndex - 1); resetTimer(); });
  document.getElementById('heroNextBtn')?.addEventListener('click', () => { goTo(state.heroIndex + 1); resetTimer(); });
  dotsWrap.addEventListener('click', e => {
    const btn = e.target.closest('.slider-dot');
    if (btn) {
      goTo(Number(btn.dataset.slide));
      resetTimer();
    }
  });
}

function populateCabinSelects() {
  const opts = CABINS.map(c => `<option value="${c.id}">${c.name} (${fmtCLP(c.price)}/noche)</option>`).join('');
  ['qCabin', 'fCabin'].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.innerHTML = opts;
      el.value = state.selectedCabinId;
    }
  });
}

function renderCabins() {
  const grid = document.getElementById('cabinsGrid');
  if (!grid) return;

  const list = state.activeFilter === 'all'
    ? CABINS
    : CABINS.filter(c => c.tags.includes(state.activeFilter));

  grid.innerHTML = list.map(c => {
    const isSel = c.id === state.selectedCabinId;
    const showInt = Boolean(state.interiorToggle[c.id]);
    const imgSrc = showInt ? c.interiorImg : c.exteriorImg;
    return `
      <article class="cabin-card ${isSel ? 'selected-cabin' : ''}">
        <div class="cabin-img-wrap">
          <img src="${imgSrc}" alt="${c.name}" loading="lazy">
          <span class="cabin-badge-top">${c.badge}</span>
          <button type="button" class="cabin-toggle-view" data-toggle-img="${c.id}">
            ${showInt ? '🏡 Ver Exterior' : '🛏️ Ver Interior'}
          </button>
        </div>
        <div class="cabin-body">
          <div class="cabin-title-row">
            <div>
              <h3 class="cabin-title">${c.name}</h3>
              <small style="color: var(--text-soft); font-weight: 700;">👥 ${c.capacity}</small>
            </div>
            <div class="cabin-price-box">
              <span class="cabin-price">${fmtCLP(c.price)}</span>
              <span class="cabin-price-unit">por noche</span>
            </div>
          </div>
          <p class="cabin-desc">${c.desc}</p>
          <div class="cabin-specs">
            ${c.specs.map(s => `<span class="spec-pill">${s}</span>`).join('')}
          </div>
          <div class="cabin-footer">
            <button type="button" class="btn-select-cabin ${isSel ? 'is-selected' : ''}" data-select-cabin="${c.id}">
              ${isSel ? '✓ Cabaña Seleccionada en tu Estadía' : 'Seleccionar esta Cabaña'}
            </button>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

function renderExtras() {
  const grid = document.getElementById('extrasGrid');
  if (!grid) return;

  grid.innerHTML = EXTRAS.map(ex => {
    const active = state.selectedExtras.has(ex.id);
    return `
      <article class="extra-card ${active ? 'active' : ''}">
        <div class="extra-top">
          <span class="extra-emoji">${ex.emoji}</span>
          <span class="extra-price">+${fmtCLP(ex.price)}</span>
        </div>
        <h4>${ex.name}</h4>
        <p>${ex.desc}</p>
        <button type="button" class="btn-toggle-extra" data-extra="${ex.id}">
          ${active ? '✓ Agregado a tu Estadía' : '＋ Sumar a mi Estadía'}
        </button>
      </article>
    `;
  }).join('');
}

function getNightsAndValidate() {
  const inEl = document.getElementById('fCheckin');
  const outEl = document.getElementById('fCheckout');
  const warn = document.getElementById('dateWarningMsg');
  if (!inEl || !outEl || !inEl.value || !outEl.value) return 2;

  const d1 = new Date(inEl.value + 'T00:00:00');
  let d2 = new Date(outEl.value + 'T00:00:00');
  if (d2 <= d1) {
    d2 = new Date(d1);
    d2.setDate(d1.getDate() + 1);
    const fixedIso = d2.toISOString().slice(0, 10);
    outEl.value = fixedIso;
    const qOut = document.getElementById('qCheckout');
    if (qOut) qOut.value = fixedIso;
    if (warn) warn.hidden = false;
  } else if (warn) {
    warn.hidden = true;
  }
  return Math.max(1, Math.round((d2 - d1) / 86400000));
}

function buildQuoteMessage() {
  const cabin = CABINS.find(c => c.id === state.selectedCabinId) || CABINS[0];
  const nights = getNightsAndValidate();
  const lodging = cabin.price * nights;
  const chosenExtras = EXTRAS.filter(e => state.selectedExtras.has(e.id));
  const extrasTotal = chosenExtras.reduce((acc, e) => acc + e.price, 0);
  const total = lodging + extrasTotal;

  const name = document.getElementById('fName')?.value.trim() || 'Visitante Web';
  const guests = document.getElementById('fGuests')?.value || '4';
  const checkin = document.getElementById('fCheckin')?.value || '';
  const checkout = document.getElementById('fCheckout')?.value || '';
  const notes = document.getElementById('fNotes')?.value.trim() || '';

  const lines = [
    '¡Hola! 🌲 Quisiera consultar disponibilidad directa desde su página web:',
    '',
    `🏡 *Alojamiento:* ${cabin.name}`,
    `📅 *Check-in:* ${checkin} | *Check-out:* ${checkout} (${nights} ${nights === 1 ? 'noche' : 'noches'})`,
    `👥 *Huéspedes:* ${guests} personas`,
    `👤 *Nombre:* ${name}`
  ];

  if (chosenExtras.length > 0) {
    lines.push(`✨ *Extras solicitados:* ${chosenExtras.map(e => `${e.name} (${fmtCLP(e.price)})`).join(', ')}`);
  }
  lines.push(`💰 *Total Directo Estimado:* ${fmtCLP(total)} (0% comisión)`);
  if (notes) {
    lines.push(`📝 *Notas:* ${notes}`);
  }
  return { text: lines.join('\n'), cabin, nights, lodging, chosenExtras, extrasTotal, total };
}

function updateSummaryUI() {
  const q = buildQuoteMessage();
  const savings = Math.round(q.lodging * 0.155);
  const countItems = 1 + q.chosenExtras.length;

  document.getElementById('sumCabinName').textContent = q.cabin.name;
  document.getElementById('sumNights').textContent = `${q.nights} ${q.nights === 1 ? 'noche' : 'noches'}`;
  document.getElementById('sumLodging').textContent = fmtCLP(q.lodging);
  document.getElementById('sumExtrasCount').textContent = String(q.chosenExtras.length);
  document.getElementById('sumExtrasCost').textContent = fmtCLP(q.extrasTotal);
  document.getElementById('sumSavings').textContent = fmtCLP(savings);
  document.getElementById('sumTotal').textContent = fmtCLP(q.total);

  document.getElementById('drawerCount').textContent = String(countItems);
  document.getElementById('headerTotalText').textContent = fmtCLP(q.total);
  document.getElementById('drawerTotal').textContent = fmtCLP(q.total);

  document.getElementById('mobileStayCabin').textContent = q.cabin.name;
  document.getElementById('mobileStayMeta').textContent = `${q.nights} ${q.nights === 1 ? 'noche' : 'noches'} • ${q.chosenExtras.length} extras`;
  document.getElementById('mobileStayTotal').textContent = fmtCLP(q.total);

  const waBtn = document.getElementById('sendWaBtn');
  if (waBtn) {
    waBtn.href = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(q.text)}`;
  }

  const drawerBody = document.getElementById('drawerBody');
  if (drawerBody) {
    drawerBody.innerHTML = `
      <div class="drawer-item">
        <div>
          <strong>🏡 ${q.cabin.name}</strong>
          <small>${q.nights} ${q.nights === 1 ? 'noche' : 'noches'} × ${fmtCLP(q.cabin.price)}</small>
        </div>
        <strong>${fmtCLP(q.lodging)}</strong>
      </div>
      ${q.chosenExtras.map(e => `
        <div class="drawer-item">
          <div>
            <strong>${e.emoji} ${e.name}</strong>
            <small>Experiencia opcional</small>
          </div>
          <strong>${fmtCLP(e.price)}</strong>
        </div>
      `).join('')}
      <div class="summary-savings" style="margin-top: 1rem;">
        ✨ Ahorro reserva directa vs Airbnb/Booking: <strong>${fmtCLP(savings)}</strong>
      </div>
    `;
  }
}

function bindEvents() {
  // Filter tabs
  document.getElementById('cabinFilters')?.addEventListener('click', e => {
    const btn = e.target.closest('.tab-btn');
    if (!btn) return;
    state.activeFilter = btn.dataset.filter;
    document.querySelectorAll('#cabinFilters .tab-btn').forEach(b => b.classList.toggle('active', b === btn));
    renderCabins();
  });

  // Cabin select & interior photo toggle
  document.getElementById('cabinsGrid')?.addEventListener('click', e => {
    const toggleBtn = e.target.closest('[data-toggle-img]');
    if (toggleBtn) {
      const id = toggleBtn.dataset.toggleImg;
      state.interiorToggle[id] = !state.interiorToggle[id];
      renderCabins();
      return;
    }
    const selBtn = e.target.closest('[data-select-cabin]');
    if (selBtn) {
      state.selectedCabinId = selBtn.dataset.selectCabin;
      document.getElementById('qCabin').value = state.selectedCabinId;
      document.getElementById('fCabin').value = state.selectedCabinId;
      renderCabins();
      updateSummaryUI();
      const c = CABINS.find(x => x.id === state.selectedCabinId);
      showToast(`🏡 Seleccionaste: ${c.name}`);
    }
  });

  // Extras toggle
  document.getElementById('extrasGrid')?.addEventListener('click', e => {
    const btn = e.target.closest('[data-extra]');
    if (!btn) return;
    const id = btn.dataset.extra;
    if (state.selectedExtras.has(id)) {
      state.selectedExtras.delete(id);
      showToast('Extra quitado de tu estadía');
    } else {
      state.selectedExtras.add(id);
      showToast('✨ Experiencia sumada a tu estadía');
    }
    renderExtras();
    updateSummaryUI();
  });

  // Quick search form sync
  document.getElementById('quickSearchForm')?.addEventListener('submit', e => {
    e.preventDefault();
    document.getElementById('fCheckin').value = document.getElementById('qCheckin').value;
    document.getElementById('fCheckout').value = document.getElementById('qCheckout').value;
    document.getElementById('fGuests').value = document.getElementById('qGuests').value;
    state.selectedCabinId = document.getElementById('qCabin').value;
    document.getElementById('fCabin').value = state.selectedCabinId;
    renderCabins();
    updateSummaryUI();
    document.getElementById('cotizador')?.scrollIntoView({ behavior: 'smooth' });
  });

  // Form inputs live update
  ['fCheckin', 'fCheckout', 'fGuests', 'fName', 'fNotes'].forEach(id => {
    document.getElementById(id)?.addEventListener('input', () => {
      if (id === 'fCheckin') document.getElementById('qCheckin').value = document.getElementById('fCheckin').value;
      if (id === 'fCheckout') document.getElementById('qCheckout').value = document.getElementById('fCheckout').value;
      updateSummaryUI();
    });
  });

  document.getElementById('fCabin')?.addEventListener('change', e => {
    state.selectedCabinId = e.target.value;
    document.getElementById('qCabin').value = state.selectedCabinId;
    renderCabins();
    updateSummaryUI();
  });

  // Copy button
  document.getElementById('copyMsgBtn')?.addEventListener('click', () => {
    const q = buildQuoteMessage();
    navigator.clipboard.writeText(q.text).then(() => {
      const btn = document.getElementById('copyMsgBtn');
      const old = btn.textContent;
      btn.textContent = '✓ ¡Resumen copiado al portapapeles!';
      setTimeout(() => { btn.textContent = old; }, 2200);
    });
  });

  // Drawer open/close
  const openDrawer = () => {
    document.getElementById('drawer')?.classList.add('open');
    document.getElementById('drawerBackdrop')?.classList.add('open');
  };
  const closeDrawer = () => {
    document.getElementById('drawer')?.classList.remove('open');
    document.getElementById('drawerBackdrop')?.classList.remove('open');
  };
  document.getElementById('openDrawerBtn')?.addEventListener('click', openDrawer);
  document.getElementById('mobileStayBtn')?.addEventListener('click', openDrawer);
  document.getElementById('closeDrawerBtn')?.addEventListener('click', closeDrawer);
  document.getElementById('drawerBackdrop')?.addEventListener('click', closeDrawer);
  document.getElementById('drawerGoQuote')?.addEventListener('click', closeDrawer);

  // Mobile menu
  document.getElementById('mobileToggle')?.addEventListener('click', () => {
    document.getElementById('mobileMenu')?.classList.toggle('open');
  });
  document.querySelectorAll('#mobileMenu a').forEach(a => {
    a.addEventListener('click', () => document.getElementById('mobileMenu')?.classList.remove('open'));
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initDates();
  initHeroSlider();
  populateCabinSelects();
  renderCabins();
  renderExtras();
  updateSummaryUI();
  bindEvents();
});
