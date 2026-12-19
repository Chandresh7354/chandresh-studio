const WHATSAPP = '917354095910';
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const waUrl = text => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;

$$('[data-wa]').forEach(a => { a.href = waUrl("Hi Chandresh, I'd like to talk about a project."); });
$('#year').textContent = new Date().getFullYear();

const nav = $('.nav');
const onScroll = () => nav.classList.toggle('stuck', scrollY > 8);
addEventListener('scroll', onScroll, { passive: true });
onScroll();

const range = $('#range');
const setCut = v => {
  $('#compare').style.setProperty('--p', `${v}%`);
  $('.dim').style.setProperty('--p', `${v}%`);
  $('#dimBp').style.visibility = v < 20 ? 'hidden' : '';
  $('#dimLive').style.visibility = v > 80 ? 'hidden' : '';
};
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
let sweep;
const sweepTo = (to, ms, wait) => {
  cancelAnimationFrame(sweep);
  if (calm) { range.value = to; setCut(to); return; }
  range.value = 100;
  setCut(100);
  const start = performance.now() + wait;
  const frame = now => {
    const t = Math.min(Math.max((now - start) / ms, 0), 1);
    const v = 100 + (to - 100) * (1 - (1 - t) ** 4);
    range.value = v;
    setCut(v);
    if (t < 1) sweep = requestAnimationFrame(frame);
  };
  sweep = requestAnimationFrame(frame);
};
range.addEventListener('input', () => { cancelAnimationFrame(sweep); setCut(+range.value); });

const KINDS = {
  food: { label: 'restaurant', name: 'Asha Kitchen', line: 'Fresh from the tandoor, every evening from six.', cta: 'Book a table', nav: ['Menu', 'Visit'], title: 'Tonight', rows: [['Paneer tikka', '₹240'], ['Dal makhani', '₹210'], ['Butter naan', '₹45'], ['Masala chai', '₹40']], foot: ['Open till 11 pm', 'Order on WhatsApp', 'Get directions'] },
  clinic: { label: 'clinic', name: 'Sunrise Clinic', line: 'Book a visit in under a minute and skip the waiting room.', cta: 'Book a visit', nav: ['Doctors', 'Timings'], title: 'Pick a time today', slots: ['10:00', '10:30', '11:00', '11:30', '12:00', '4:30', '5:00', '5:30', '6:00'], foot: ['Open Monday to Saturday', 'Call reception', 'Get directions'] },
  salon: { label: 'salon', name: 'Rosewood Salon', line: 'Hair, skin and bridal, with a chair kept ready for you.', cta: 'Book a chair', nav: ['Services', 'Bridal'], title: 'Popular', rows: [['Haircut and wash', '₹450'], ['Keratin', '₹3,200'], ['Facial', '₹900'], ['Bridal trial', '₹2,500']], foot: ['Open every day', 'Message us', 'Get directions'] },
  shop: { label: 'shop', name: 'Meera Store', line: 'New arrivals every week, delivered to your door.', cta: 'Shop now', nav: ['New in', 'Offers'], title: 'Your cart', rows: [['Cotton kurta', '₹899'], ['Block print dupatta', '₹549'], ['Delivery', 'Free'], ['Total', '₹1,448']], pay: 'Pay with UPI', foot: ['Easy returns', 'Track an order', 'Chat with us'] },
  class: { label: 'coaching centre', name: 'Aarav Classes', line: 'Small batches and a teacher who knows your name.', cta: 'Book a free demo', nav: ['Courses', 'Results'], title: 'Next batches', rows: [['Class 10 maths', '5 pm'], ['Class 12 physics', '6 pm'], ['Spoken English', '7 pm'], ['JEE foundation', 'Sunday']], foot: ['Admissions open', 'Call the office', 'Get directions'] },
  repair: { label: 'repair shop', name: 'Quickfix Repairs', line: 'Phones and laptops fixed, with updates at every step.', cta: 'Book a repair', nav: ['Services', 'Prices'], title: 'Track your repair', steps: ['Received', 'Checked', 'Being repaired', 'Ready for pickup'], foot: ['Open till 9 pm', 'Pickup available', 'Get directions'] },
};
const make = (tag, cls, ...kids) => {
  const el = document.createElement(tag);
  if (cls) el.className = cls;
  kids.flat().forEach(k => {
    if (typeof k === 'string') { const s = document.createElement('span'); s.textContent = k; k = s; }
    el.append(k);
  });
  return el;
};
const biz = $('#biz');
const kinds = $$('[name="kind"]');
const kind = () => $('[name="kind"]:checked').value;
const bizName = () => biz.value.trim() || KINDS[kind()].name;
const fit = name => {
  const longest = Math.max(...name.split(/\s+/).map(w => w.length));
  return Math.max(3, Math.min(8.6, 42 / longest, 92 / name.length + 1));
};
const fillSite = el => {
  const k = KINDS[kind()];
  const name = bizName();
  el.dataset.k = kind();
  el.style.setProperty('--fit', fit(name));
  const body = k.slots ? make('div', 'm-slots', k.slots.map((t, i) => make('i', i === 4 ? 'on' : '', t)))
    : k.steps ? make('div', '', k.steps.map((t, i) => make('p', `m-step${i < 3 ? ' on' : ''}`, t)))
    : make('div', '', k.rows.map(([a, b]) => make('p', 'm-row', a, make('i', '', b))));
  const panel = make('div', 'm-panel', make('b', '', k.title), body);
  if (k.pay) panel.append(make('p', 'm-btn', k.pay));
  el.replaceChildren(
    make('div', 'm-nav', make('b', '', name), k.nav.map(t => make('i', '', t)), make('p', 'm-btn', k.cta)),
    make('div', 'm-main', make('div', '', make('p', 'm-name', name), make('p', 'm-line', k.line), make('p', 'm-btn', k.cta)), panel),
    make('div', 'm-foot', k.foot),
  );
};
const REST = 8;
const syncName = () => {
  const name = bizName();
  $$('.site').forEach(el => {
    el.style.setProperty('--fit', fit(name));
    $$('.m-nav b span, .m-name span', el).forEach(s => { s.textContent = name; });
  });
  biz.placeholder = KINDS[kind()].name;
  const typed = biz.value.trim();
  $('#want').href = waUrl(typed
    ? `Hi Chandresh, I tried the preview on your site for ${typed} (${KINDS[kind()].label}). I'd like a website like this.`
    : `Hi Chandresh, I saw the ${KINDS[kind()].label} preview on your site. I'd like a website like this.`);
  $('#fCompany').value = typed;
  $('#dName').textContent = typed || 'Your business';
};
const showSite = (ms = 1100, wait = 800) => {
  $$('.site').forEach(fillSite);
  syncName();
  sweepTo(REST, ms, wait);
};

let tour;
const stopTour = () => clearTimeout(tour);
const nextStop = i => {
  tour = setTimeout(() => {
    if (document.hidden || $('.stage').getBoundingClientRect().bottom < 0) return nextStop(i);
    kinds[i % kinds.length].checked = true;
    showSite();
    if (i < kinds.length) nextStop(i + 1);
  }, i === 1 ? 5500 : 4200);
};
showSite(1300, 1300);
if (!calm) nextStop(1);
['pointerdown', 'focusin', 'keydown'].forEach(ev => $('.hero').addEventListener(ev, stopTour));
kinds.forEach(r => r.addEventListener('change', () => showSite()));
biz.addEventListener('input', syncName);
$('#tryForm').addEventListener('submit', e => { e.preventDefault(); biz.blur(); });

const reveal = new IntersectionObserver(entries => entries.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add('in');
  reveal.unobserve(e.target);
}), { threshold: .2 });
$$('.card, h2, .services > div, .sign').forEach(el => reveal.observe(el));

const clip = $('.shot video');
const playBtn = $('.play');
let wanted = !calm;
const syncClip = on => {
  if (on) clip.play().catch(() => {}); else clip.pause();
};
new IntersectionObserver(([e]) => syncClip(e.isIntersecting && wanted), { threshold: .3 }).observe(clip);
['play', 'pause'].forEach(ev => clip.addEventListener(ev, () => {
  playBtn.setAttribute('aria-pressed', !clip.paused);
  playBtn.setAttribute('aria-label', clip.paused ? 'Play the clip' : 'Pause the clip');
}));
playBtn.addEventListener('click', () => { wanted = clip.paused; syncClip(wanted); });

const steps = $$('.steps li');
let redraw = 0;
const stepWatch = new IntersectionObserver(entries => {
  const hit = entries.find(e => e.isIntersecting);
  if (!hit) return;
  steps.forEach(li => li.classList.toggle('on', li === hit.target));
  const n = steps.indexOf(hit.target) + 1;
  if (n === 2 && $('#sheet').dataset.step === '1') $('.s-bp').src = `assets/work/tools.svg?${++redraw}`;
  $('#sheet').dataset.step = n;
  $('.steps').style.setProperty('--n', n);
  $('#sheetCap').textContent = hit.target.dataset.cap;
}, { rootMargin: '-58% 0px -41% 0px' });
steps.forEach(li => stepWatch.observe(li));

const parts = $$('[data-part]');
const drawDraft = () => {
  parts.forEach(box => { $(`[data-for="${box.dataset.part}"]`).hidden = !box.checked; });
  const n = parts.filter(box => box.checked).length;
  $('#draftCap').textContent = n ? `Home page with ${n} ${n === 1 ? 'extra' : 'extras'}` : 'Home page';
};
parts.forEach(box => box.addEventListener('change', () => {
  const blocks = $$('.draft > :not([hidden], .d-float, .d-chat)');
  const before = blocks.map(el => el.offsetTop);
  drawDraft();
  if (!calm) blocks.forEach((el, i) => {
    const dy = before[i] - el.offsetTop;
    if (dy && !el.hidden) el.animate([{ transform: `translateY(${dy}px)` }, { transform: 'none' }], { duration: 450, easing: 'cubic-bezier(.22,1,.36,1)' });
  });
}));
drawDraft();

$('#fCompany').addEventListener('input', e => { $('#dName').textContent = e.target.value.trim() || 'Your business'; });

$('#waForm').addEventListener('submit', e => {
  e.preventDefault();
  const val = id => $(id).value.trim();
  const wanted = parts.filter(box => box.checked).map(box => box.value).join(', ');
  const text = [
    "Hi Chandresh, I'd like to talk about a project.",
    `Name: ${val('#fName')}`,
    val('#fCompany') && `Business: ${val('#fCompany')}`,
    `Project type: ${val('#fType')}`,
    `Budget: ${val('#fBudget')}`,
    wanted && `Should have: ${wanted}`,
    val('#fMessage') && `Details: ${val('#fMessage')}`,
  ].filter(Boolean).join('\n');
  window.open(waUrl(text), '_blank', 'noopener');
});

const contact = $('#contact');
const cross = $('.cross');
if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
  contact.addEventListener('pointermove', e => {
    const r = contact.getBoundingClientRect();
    const x = Math.round(e.clientX - r.left);
    const y = Math.round(e.clientY - r.top);
    cross.style.setProperty('--x', `${x}px`);
    cross.style.setProperty('--y', `${y}px`);
    cross.lastElementChild.textContent = `${x}, ${y}`;
    cross.classList.toggle('on', !e.target.closest('form, .draft'));
  });
  contact.addEventListener('pointerleave', () => cross.classList.remove('on'));
}
