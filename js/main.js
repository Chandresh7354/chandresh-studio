document.addEventListener('DOMContentLoaded', () => {

  /* EDIT: replace with the real WhatsApp number — country code + number, no + or spaces */
  const WHATSAPP_NUMBER = '91XXXXXXXXXX';

  const ACCENTS = { amber: '#ffb020', coral: '#ff5b4a', violet: '#9b6bff', mint: '#2fd9a8' };

  /* ---------- Preloader ---------- */
  window.addEventListener('load', () => setTimeout(() => document.body.classList.add('loaded'), 400));

  /* ---------- WhatsApp links (float button, sidebar CTA) ---------- */
  const waUrl = (text) => `https://wa.me/${WHATSAPP_NUMBER}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
  ['waFloat', 'waDirectLink'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.href = waUrl("Hi Chandresh, I'd like to talk about a website project.");
  });

  /* ---------- Footer year ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Back-to-top visibility ---------- */
  const backToTop = document.getElementById('backToTop');
  window.addEventListener('scroll', () => backToTop.classList.toggle('visible', window.scrollY > 500), { passive: true });

  /* ---------- Sidebar scrollspy + moving indicator ---------- */
  const navLinks = [...document.querySelectorAll('.side-nav-link')];
  const indicator = document.getElementById('navIndicator');
  const navTargets = navLinks.map(a => document.getElementById(a.dataset.target)).filter(Boolean);
  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const link = navLinks.find(a => a.dataset.target === entry.target.id);
      if (!link) return;
      navLinks.forEach(a => a.classList.remove('active'));
      link.classList.add('active');
      indicator.style.transform = `translateY(${link.offsetTop}px)`;
      indicator.style.height = `${link.offsetHeight}px`;
    });
  }, { rootMargin: '-40% 0px -50% 0px' });
  navTargets.forEach(el => navObserver.observe(el));

  /* ---------- Section accent tracking (every bento card) ---------- */
  const accentObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const key = entry.target.dataset.accent;
      if (key && ACCENTS[key]) document.documentElement.style.setProperty('--accent', ACCENTS[key]);
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  document.querySelectorAll('.card[data-accent]').forEach(el => accentObserver.observe(el));

  /* ---------- Scroll reveal ---------- */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('in-view'), i * 60);
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal-up').forEach(el => revealObserver.observe(el));

  /* ---------- Hero title scramble-decode ---------- */
  const scrambleEl = document.getElementById('scrambleTitle');
  if (scrambleEl) {
    const finalText = scrambleEl.dataset.text || scrambleEl.textContent;
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
    let frame = 0;
    const totalFrames = 28;
    scrambleEl.textContent = '';
    const step = () => {
      frame++;
      const revealCount = Math.floor((frame / totalFrames) * finalText.length);
      let out = '';
      for (let i = 0; i < finalText.length; i++) {
        if (finalText[i] === ' ') { out += ' '; continue; }
        out += i < revealCount ? finalText[i] : chars[Math.floor(Math.random() * chars.length)];
      }
      scrambleEl.textContent = out;
      if (frame < totalFrames) requestAnimationFrame(() => setTimeout(step, 18));
      else scrambleEl.textContent = finalText;
    };
    setTimeout(step, 500);
  }

  /* ---------- Typed role cycler ---------- */
  const roles = ['a web designer', 'a full-stack developer', 'your next website\'s builder', 'an automation & AI integrator'];
  const typedEl = document.getElementById('typedRole');
  if (typedEl) {
    let roleIdx = 0, charIdx = 0, deleting = false;
    const tick = () => {
      const current = roles[roleIdx];
      charIdx += deleting ? -1 : 1;
      typedEl.textContent = current.slice(0, charIdx);
      let delay = deleting ? 40 : 70;
      if (!deleting && charIdx === current.length) { delay = 1400; deleting = true; }
      else if (deleting && charIdx === 0) { deleting = false; roleIdx = (roleIdx + 1) % roles.length; delay = 300; }
      setTimeout(tick, delay);
    };
    tick();
  }

  /* ---------- Stats count-up ---------- */
  const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.count, 10);
      const duration = 1200;
      const start = performance.now();
      const run = (now) => {
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.floor(eased * target);
        if (p < 1) requestAnimationFrame(run);
        else el.textContent = target;
      };
      requestAnimationFrame(run);
      statObserver.unobserve(el);
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('.stat-number').forEach(el => statObserver.observe(el));

  /* ---------- Custom cursor: dot + ring, accent-aware ---------- */
  const isFinePointer = window.matchMedia('(pointer: fine)').matches;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (isFinePointer && !prefersReducedMotion) {
    document.documentElement.classList.add('has-cursor');
    const dot = document.getElementById('cursorDot');
    const ring = document.getElementById('cursorRing');
    let mx = 0, my = 0, rx = 0, ry = 0;
    window.addEventListener('mousemove', (e) => { mx = e.clientX; my = e.clientY; dot.style.left = `${mx}px`; dot.style.top = `${my}px`; });
    const loop = () => { rx += (mx - rx) * 0.18; ry += (my - ry) * 0.18; ring.style.left = `${rx}px`; ring.style.top = `${ry}px`; requestAnimationFrame(loop); };
    loop();
    document.addEventListener('mousedown', () => ring.classList.add('press'));
    document.addEventListener('mouseup', () => ring.classList.remove('press'));
    document.querySelectorAll('a, button, input, select, textarea, .tilt-card').forEach(el => {
      el.addEventListener('mouseenter', () => ring.classList.add('pointer'));
      el.addEventListener('mouseleave', () => ring.classList.remove('pointer'));
    });

    /* ---------- Magnetic buttons ---------- */
    document.querySelectorAll('.btn-magnetic').forEach(btn => {
      btn.addEventListener('mousemove', (e) => {
        const r = btn.getBoundingClientRect();
        const px = (e.clientX - r.left - r.width / 2) * 0.25;
        const py = (e.clientY - r.top - r.height / 2) * 0.25;
        btn.style.transform = `translate(${px}px, ${py}px)`;
      });
      btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
    });
  }

  /* ---------- Tilt cards ---------- */
  document.querySelectorAll('.tilt-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(700px) rotateX(${-py * 5}deg) rotateY(${px * 5}deg) translateZ(2px)`;
    });
    card.addEventListener('mouseleave', () => { card.style.transform = ''; });
  });

  /* ---------- Contact form -> WhatsApp ---------- */
  const waForm = document.getElementById('waForm');
  if (waForm) {
    waForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('fName').value.trim();
      const company = document.getElementById('fCompany').value.trim();
      const type = document.getElementById('fType').value;
      const budget = document.getElementById('fBudget').value;
      const message = document.getElementById('fMessage').value.trim();
      const lines = [
        `Hi Chandresh, I'd like to talk about a website project.`,
        `Name: ${name}`,
        company && `Business: ${company}`,
        `Project type: ${type}`,
        `Budget: ${budget}`,
        message && `Details: ${message}`,
      ].filter(Boolean);
      window.open(waUrl(lines.join('\n')), '_blank');
    });
  }
});
