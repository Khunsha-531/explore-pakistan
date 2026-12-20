/* Explore Pakistan - behaviour */
'use strict';

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

/* ---------- Data ---------- */
const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];

const DESTINATIONS = [
  { id: 'hunza',  name: 'Hunza',  region: 'Gilgit-Baltistan', cats: ['Mountains','Culture'],
    blurb: 'Apricot orchards, the old Baltit and Altit forts, and views of Rakaposhi.',
    months: [4,5,6,7,8,9,10], season: 'April to October', cost: 12000, grad: 'g-hunza',
    links: [{ label: 'Baltit & Altit forts (AKDN)', url: 'https://the.akdn/en/where-we-work/south-asia/pakistan/conservation-and-development-in-gilgit-baltistan-pakistan' }] },
  { id: 'skardu', name: 'Skardu', region: 'Gilgit-Baltistan', cats: ['Mountains'],
    blurb: 'Gateway to K2 with Shangrila Lake, Shigar Fort and the Deosai Plains.',
    months: [5,6,7,8,9], season: 'May to September', cost: 13000, grad: 'g-skardu',
    links: [{ label: 'Deosai National Park guide', url: 'https://tourismdept.gbit.gov.pk/tour/id/3' }] },
  { id: 'swat',   name: 'Swat',   region: 'Khyber Pakhtunkhwa', cats: ['Mountains','Culture'],
    blurb: 'Green valleys, rivers, Malam Jabba and ancient Buddhist sites.',
    months: [4,5,6,7,8,9,10], season: 'April to October', cost: 9000, grad: 'g-swat',
    links: [{ label: 'KP Tourism (official)', url: 'https://kptourism.com/' }] },
  { id: 'lahore', name: 'Lahore', region: 'Punjab', cats: ['History','Culture'],
    blurb: 'Badshahi Mosque, Lahore Fort, the Walled City and its food streets.',
    months: [10,11,12,1,2,3], season: 'October to March', cost: 10000, grad: 'g-lahore',
    links: [{ label: 'Walled City Authority (official)', url: 'https://walledcitylahore.gop.pk/' }, { label: 'UNESCO: Lahore Fort & Shalamar Gardens', url: 'https://whc.unesco.org/en/list/171/' }] },
  { id: 'gwadar', name: 'Gwadar', region: 'Balochistan', cats: ['Coast'],
    blurb: 'The Hammerhead headland, quiet Arabian Sea beaches and fishing harbours.',
    months: [11,12,1,2,3], season: 'November to March', cost: 11000, grad: 'g-gwadar',
    links: [{ label: 'Gwadar Development Authority: places to visit', url: 'https://gda.gov.pk/places-to-visit-in-gwadar/' }] }
];

const GALLERY = [
  { cap: 'Hunza valley in apricot season', grad: 'g-hunza' },
  { cap: 'Skardu and the Indus', grad: 'g-skardu' },
  { cap: 'Swat river valley', grad: 'g-swat' },
  { cap: 'Badshahi Mosque, Lahore', grad: 'g-lahore' },
  { cap: 'Gwadar coastline', grad: 'g-gwadar' },
  { cap: 'Baltit Fort, Hunza', grad: 'g-baltit' },
  { cap: 'Walled City, Lahore', grad: 'g-walled' },
  { cap: 'Deosai Plains', grad: 'g-deosai' }
];

const MONTH_NOTES = [
  'Snow can close northern roads, so Hunza, Skardu and Swat are risky. Lahore and Gwadar are at their best.',
  'Cold in the north and roads may be snowbound. Lahore and Gwadar are comfortable.',
  'The north is still cold. Lahore and Gwadar are pleasant, and blossom starts in the valleys late in the month.',
  'Blossom season begins in Hunza and Swat. Check road conditions for higher passes.',
  'Main season starts in the north and Skardu opens up. Lahore is getting hot.',
  'Peak season in the north: book hotels early. Lahore is very hot.',
  'Peak season. Heavy rain can cause landslides, so check roads daily.',
  'Peak season with monsoon risk: floods and landslides can close roads. Check before each leg.',
  'Good northern weather and fewer crowds. Monsoon risk fades late in the month.',
  'Autumn colours in the north and cooler air in Lahore. Nights get cold up high.',
  'Northern passes start closing. Lahore and Gwadar become comfortable.',
  'Winter in the north, with snow risk. Lahore and Gwadar are good for travel.'
];

const BUDGET_SPLIT = { stay: 40, food: 25, trans: 25 };

const CHECKLIST = [
  { id: 'id', t: 'CNIC (Pakistani citizens) or passport and visa (foreign visitors)' },
  { id: 'reg', t: 'Foreign visitors: register for Khyber Pakhtunkhwa travel on the KP Tourism portal', url: 'https://kptourism.com/' },
  { id: 'gb', t: 'Trekking or climbing in Gilgit-Baltistan: check if you need a permit', url: 'https://www.visitgilgitbaltistan.gov.pk/' },
  { id: 'roads', t: 'Checked road and weather conditions for every leg', url: 'https://www.nha.gov.pk/' },
  { id: 'cash', t: 'Cash for areas where cards are not accepted' },
  { id: 'book', t: 'Hotel bookings saved on your phone and printed' },
  { id: 'nums', t: 'Helpline numbers saved: 130, 1422, 1122' }
];

const BK = {
  booking: { label: 'Booking.com (hotels, free cancellation on many)', url: 'https://www.booking.com/' },
  pia:     { label: 'PIA (flights)', url: 'https://www.piac.com.pk/' },
  airblue: { label: 'Airblue (flights)', url: 'https://www.airblue.com/' },
  airsial: { label: 'AirSial (flights)', url: 'https://www.airsial.com/' },
  sasta:   { label: 'Sastaticket (compare flights and buses)', url: 'https://www.sastaticket.pk/' },
  daewoo:  { label: 'Daewoo Express (buses, check your route)', url: 'https://daewoo.com.pk/Home/bookbusticket' },
  rail:    { label: 'Pakistan Railways (trains)', url: 'https://www.pakrail.gov.pk/' },
  serena:  { label: 'Serena Hotels (official)', url: 'https://www.serenahotels.com/' }
};

const BOOKING = {
  hunza: {
    stay: [{ label: 'Hunza Serena Hotel (official)', url: 'https://www.serenahotels.com/hunza' },
           { label: 'Serena Altit Fort Residence (official)', url: 'https://www.serenahotels.com/experiences/heritage-journeys-serena-altit-fort-residence' }, BK.booking],
    go: [{ label: 'Gilgit-Baltistan Tourism (official, tours and permits)', url: 'https://www.visitgilgitbaltistan.gov.pk/' }, BK.pia, BK.sasta]
  },
  skardu: {
    stay: [{ label: 'Serena Shigar Fort (official)', url: 'https://www.serenahotels.com/shigar-fort' }, BK.booking],
    go: [BK.pia, BK.airblue, BK.airsial, BK.sasta]
  },
  swat: {
    stay: [BK.serena, BK.booking],
    go: [{ label: 'KP Tourism (official)', url: 'https://kptourism.com/' }, BK.daewoo, BK.sasta]
  },
  lahore: {
    stay: [{ label: 'Walled City hotels (official list)', url: 'https://walledcitylahore.gop.pk/hotel/' }, BK.booking],
    go: [{ label: 'Walled City guided tours (official booking)', url: 'https://walledcitylahore.gop.pk/book-tours/' },
         { label: 'Walled City cab services (official list)', url: 'https://walledcitylahore.gop.pk/cab-service/' }, BK.rail, BK.daewoo]
  },
  gwadar: {
    stay: [BK.booking],
    go: [BK.pia, BK.sasta, { label: 'Gwadar Development Authority (official)', url: 'https://gda.gov.pk/places-to-visit-in-gwadar/' }]
  }
};

const QUIZ = [
  { q: 'What setting do you want?', opts: [
    { t: 'High mountains', p: { hunza: 2, skardu: 2 } },
    { t: 'Green valleys and rivers', p: { swat: 3 } },
    { t: 'Old city and monuments', p: { lahore: 3 } },
    { t: 'Sea and beaches', p: { gwadar: 3 } } ] },
  { q: 'What pace do you like?', opts: [
    { t: 'Adventurous and active', p: { skardu: 2, hunza: 1 } },
    { t: 'Slow and relaxed', p: { swat: 1, gwadar: 2 } },
    { t: 'Busy, with lots to see', p: { lahore: 2 } } ] },
  { q: 'When are you travelling?', opts: [
    { t: 'Summer (May to September)', p: { skardu: 2, hunza: 1, swat: 1 } },
    { t: 'Winter (November to February)', p: { lahore: 2, gwadar: 2 } } ] }
];

/* ---------- Storage helpers (safe if storage is blocked) ---------- */
const store = {
  get(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
  },
  set(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* ignore */ }
  }
};

/* ---------- Navigation ---------- */
function initNav() {
  const menu = $('#menu');
  const btn = $('#menuBtn');

  btn.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
  });

  $$('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const target = $(link.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
      menu.classList.remove('open');
      btn.setAttribute('aria-expanded', false);
    });
  });

  window.addEventListener('scroll', () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    $('#progress').style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + '%';
  }, { passive: true });
}

/* ---------- Theme ---------- */
function initTheme() {
  const root = document.documentElement;
  const btn = $('#themeBtn');
  const apply = theme => {
    root.dataset.theme = theme;
    btn.textContent = theme === 'dark' ? 'Light mode' : 'Dark mode';
  };
  apply(store.get('ep-theme', 'light'));
  btn.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    apply(next);
    store.set('ep-theme', next);
  });
}

/* ---------- Destinations, filter and wishlist ---------- */
let wishlist = store.get('ep-wishlist', []);
let activeFilter = 'all';

function renderCards() {
  const list = DESTINATIONS.filter(d => activeFilter === 'all' || d.cats.includes(activeFilter));
  $('#cards').innerHTML = list.map(d => `
    <article class="card">
      <div class="card-img ${d.grad}" role="img" aria-label="${d.name}"><span class="badge">${d.cats[0]}</span></div>
      <div class="card-body">
        <h3>${d.name}</h3>
        <p class="region">${d.region}</p>
        <p>${d.blurb}</p>
        <p class="meta"><strong>Best time:</strong> ${d.season}</p>
        <div class="card-foot">
          <ul class="links" aria-label="Official links for ${d.name}">
            ${d.links.map(l => `<li><a href="${l.url}" target="_blank" rel="noopener noreferrer">${l.label}<span class="sr-only"> (opens in a new tab)</span></a></li>`).join('')}
          </ul>
          <button class="save" data-id="${d.id}" aria-pressed="${wishlist.includes(d.id)}">
            ${wishlist.includes(d.id) ? 'Saved' : 'Save'}
          </button>
        </div>
      </div>
    </article>`).join('');
}

function renderWishlist() {
  const names = DESTINATIONS.filter(d => wishlist.includes(d.id)).map(d => d.name);
  $('#wishlist').textContent = names.length ? names.join(', ') : 'Nothing saved yet. Press Save on a destination.';
}

function initDestinations() {
  renderCards();
  renderWishlist();

  $('#filters').addEventListener('click', e => {
    const chip = e.target.closest('.chip');
    if (!chip) return;
    activeFilter = chip.dataset.filter;
    $$('.chip').forEach(c => c.classList.toggle('active', c === chip));
    renderCards();
  });

  $('#cards').addEventListener('click', e => {
    const btn = e.target.closest('.save');
    if (!btn) return;
    const id = btn.dataset.id;
    wishlist = wishlist.includes(id) ? wishlist.filter(x => x !== id) : [...wishlist, id];
    store.set('ep-wishlist', wishlist);
    renderCards();
    renderWishlist();
  });
}

/* ---------- Plan tools ---------- */
function initMonthPicker() {
  const select = $('#month');
  select.innerHTML = MONTHS.map((m, i) => `<option value="${i + 1}">${m}</option>`).join('');
  select.value = new Date().getMonth() + 1;

  const update = () => {
    const m = Number(select.value);
    const good = DESTINATIONS.filter(d => d.months.includes(m)).map(d => d.name);
    $('#monthResult').textContent = good.length
      ? `Good in ${MONTHS[m - 1]}: ${good.join(', ')}.`
      : `No top picks for ${MONTHS[m - 1]}. Try another month.`;
    $('#monthNote').textContent = MONTH_NOTES[m - 1];
  };
  select.addEventListener('change', update);
  update();
}

let lastBudget = null;

function initBudget() {
  $('#bDest').innerHTML = DESTINATIONS.map(d => `<option value="${d.id}">${d.name}</option>`).join('');
  const out = { sStay: 'oStay', sFood: 'oFood', sTrans: 'oTrans' };
  const rupees = n => 'PKR ' + n.toLocaleString('en-PK');

  const update = () => {
    const dest = DESTINATIONS.find(d => d.id === $('#bDest').value);
    const days = Math.max(1, Number($('#bDays').value) || 1);
    const people = Math.max(1, Number($('#bPeople').value) || 1);
    const total = Math.round(dest.cost * days * people * Number($('#bStyle').value));
    for (const id in out) $('#' + out[id]).textContent = $('#' + id).value;
    const stay = Number($('#sStay').value), food = Number($('#sFood').value), trans = Number($('#sTrans').value);
    const act = 100 - stay - food - trans;
    $('#budgetResult').textContent =
      `About ${rupees(total)} for ${people} traveller(s), ${days} day(s). This is a rough estimate.`;
    const list = $('#budgetSplit');
    if (act < 0) {
      list.innerHTML = '<li class="warn">Your shares add up to more than 100%. Lower one slider.</li>';
      lastBudget = null;
      return;
    }
    const parts = [['Stay', stay], ['Food', food], ['Transport', trans], ['Activities and tickets', act]];
    list.innerHTML = parts.map(([n, p]) => `<li>${n}: ${rupees(Math.round(total * p / 100))} (${p}%)</li>`).join('');
    lastBudget = { dest: dest.name, days, people, total, parts: parts.map(([n, p]) => [n, Math.round(total * p / 100), p]) };
  };
  $('#budgetForm').addEventListener('input', update);
  $('#budgetForm').addEventListener('submit', e => e.preventDefault());
  update();
}

/* ---------- Booking ---------- */
function initBooking() {
  const sel = $('#bookDest');
  sel.innerHTML = DESTINATIONS.map(d => `<option value="${d.id}">${d.name}</option>`).join('');
  const li = l => `<li><a href="${l.url}" target="_blank" rel="noopener noreferrer">${l.label}<span class="sr-only"> (opens in a new tab)</span></a></li>`;
  const update = () => {
    const b = BOOKING[sel.value];
    $('#bookStay').innerHTML = b.stay.map(li).join('');
    $('#bookGo').innerHTML = b.go.map(li).join('');
  };
  sel.addEventListener('change', update);
  update();
}

/* ---------- Documents checklist ---------- */
let checked = store.get('ep-checklist', {});

function initChecklist() {
  $('#checklist').innerHTML = CHECKLIST.map(c => `
    <label class="check"><input type="checkbox" data-id="${c.id}" ${checked[c.id] ? 'checked' : ''}>
    <span>${c.t}${c.url ? ` <a href="${c.url}" target="_blank" rel="noopener noreferrer">Official site<span class="sr-only"> (opens in a new tab)</span></a>` : ''}</span></label>`).join('');
  $('#checklist').addEventListener('change', e => {
    const box = e.target.closest('input[type="checkbox"]');
    if (!box) return;
    checked[box.dataset.id] = box.checked;
    store.set('ep-checklist', checked);
  });
}

/* ---------- Print or save trip plan ---------- */
function initPrint() {
  $('#printBtn').addEventListener('click', () => {
    const saved = DESTINATIONS.filter(d => wishlist.includes(d.id));
    const rows = saved.length
      ? saved.map(d => `<h3>${d.name} (${d.region})</h3><p>Best time: ${d.season}</p><ul>${d.links.map(l => `<li>${l.label}: <a href="${l.url}">${l.url}</a></li>`).join('')}</ul>`).join('')
      : '<p>No destinations saved yet.</p>';
    const b = lastBudget
      ? `<p>${lastBudget.dest}, ${lastBudget.days} day(s), ${lastBudget.people} traveller(s): about PKR ${lastBudget.total.toLocaleString('en-PK')} (rough estimate).</p><ul>${lastBudget.parts.map(([n, v, p]) => `<li>${n}: PKR ${v.toLocaleString('en-PK')} (${p}%)</li>`).join('')}</ul>`
      : '<p>No budget calculated.</p>';
    const list = CHECKLIST.map(c => `<li>${checked[c.id] ? '[x]' : '[ ]'} ${c.t}</li>`).join('');
    $('#printArea').innerHTML = `
      <h1>My Pakistan trip plan</h1><p>Printed ${new Date().toLocaleDateString('en-GB')}. From Explore Pakistan.</p>
      <h2>Saved destinations</h2>${rows}
      <h2>Budget estimate</h2>${b}
      <h2>Documents checklist</h2><ul style="list-style:none;padding:0">${list}</ul>
      <h2>Help numbers</h2><ul><li>130 Motorway and highway helpline</li><li>1422 Tourist helpline (Gilgit-Baltistan and Khyber Pakhtunkhwa)</li><li>1122 Rescue</li></ul>
      <p>Check roads: nha.gov.pk. Check weather: pmd.gov.pk. Confirm rules on the official tourism sites before you travel.</p>`;
    window.print();
  });
}

/* ---------- Offline support ---------- */
function initOffline() {
  const status = $('#netStatus');
  const show = () => { status.textContent = navigator.onLine ? '' : 'You are offline. Saved pages still work.'; };
  window.addEventListener('online', show);
  window.addEventListener('offline', show);
  show();
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('sw.js').catch(() => { /* offline mode is optional */ });
  }
}

function initQuiz() {
  $('#quizBody').innerHTML = QUIZ.map((item, i) => `
    <fieldset>
      <legend>${item.q}</legend>
      ${item.opts.map((o, j) => `
        <label class="opt"><input type="radio" name="q${i}" value="${j}"> ${o.t}</label>`).join('')}
    </fieldset>`).join('');

  $('#quizForm').addEventListener('submit', e => {
    e.preventDefault();
    const scores = {};
    let answered = 0;
    QUIZ.forEach((item, i) => {
      const picked = $(`input[name="q${i}"]:checked`);
      if (!picked) return;
      answered++;
      const points = item.opts[Number(picked.value)].p;
      for (const id in points) scores[id] = (scores[id] || 0) + points[id];
    });
    const out = $('#quizResult');
    if (answered < QUIZ.length) { out.textContent = 'Please answer all questions.'; return; }
    const bestId = Object.keys(scores).sort((a, b) => scores[b] - scores[a])[0];
    const best = DESTINATIONS.find(d => d.id === bestId);
    out.textContent = `Your match: ${best.name}. ${best.blurb}`;
  });
}

/* ---------- Gallery and lightbox ---------- */
let lbIndex = 0;

function showLightbox(i) {
  lbIndex = (i + GALLERY.length) % GALLERY.length;
  $('#lbImg').className = 'lb-img ' + GALLERY[lbIndex].grad;
  $('#lbCap').textContent = GALLERY[lbIndex].cap;
}

function initGallery() {
  $('#galleryGrid').innerHTML = GALLERY.map((g, i) =>
    `<button class="tile ${g.grad}" data-i="${i}"><span>${g.cap}</span></button>`).join('');

  const box = $('#lightbox');
  const close = () => { box.hidden = true; };

  $('#galleryGrid').addEventListener('click', e => {
    const tile = e.target.closest('.tile');
    if (!tile) return;
    showLightbox(Number(tile.dataset.i));
    box.hidden = false;
    $('#lbClose').focus();
  });
  $('#lbPrev').addEventListener('click', () => showLightbox(lbIndex - 1));
  $('#lbNext').addEventListener('click', () => showLightbox(lbIndex + 1));
  $('#lbClose').addEventListener('click', close);
  box.addEventListener('click', e => { if (e.target === box) close(); });
  document.addEventListener('keydown', e => {
    if (box.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') showLightbox(lbIndex - 1);
    if (e.key === 'ArrowRight') showLightbox(lbIndex + 1);
  });
}

/* ---------- Contact form ---------- */
function initContact() {
  $('#contactForm').addEventListener('submit', e => {
    e.preventDefault();
    const name = $('#cName').value.trim();
    const email = $('#cEmail').value.trim();
    const msg = $('#cMsg').value.trim();

    const errors = {
      eName: name ? '' : 'Enter your name.',
      eEmail: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? '' : 'Enter a valid email address.',
      eMsg: msg.length >= 10 ? '' : 'Write at least 10 characters.'
    };
    for (const id in errors) $('#' + id).textContent = errors[id];

    const ok = Object.values(errors).every(v => v === '');
    $('#formStatus').textContent = ok ? `Thanks, ${name}. Your message is ready to send.` : '';
    if (ok) e.target.reset();
  });
}

/* ---------- Start ---------- */
document.addEventListener('DOMContentLoaded', () => {
  initNav();
  initTheme();
  initDestinations();
  initMonthPicker();
  initBudget();
  initBooking();
  initChecklist();
  initPrint();
  initQuiz();
  initGallery();
  initContact();
  initOffline();
});
