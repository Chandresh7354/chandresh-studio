document.addEventListener('DOMContentLoaded', () => {

  /* EDIT: replace with the real WhatsApp number — country code + number, no + or spaces */
  const WHATSAPP_NUMBER = '91XXXXXXXXXX';

  const ACCENTS = { amber: '#ffb020', coral: '#ff5b4a', violet: '#9b6bff', mint: '#2fd9a8' };

  /* ---------- Preloader ---------- */
  window.addEventListener('load', () => {
    setTimeout(() => document.body.classList.add('loaded'), 400);
  });

  /* ---------- WhatsApp links (float button, footer, direct CTA) ---------- */
  const waUrl = (text) => `https://wa.me/${WHATSAPP_NUMBER}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
  ['waFloat', 'waFooterLink', 'waDirectLink'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.href = waUrl("Hi Chandresh, I'd like to talk about a website project.");
  });

  /* ---------- Footer year ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Navbar scroll state + progress bar ---------- */
  const navbar = document.getElementById('navbar');
  const navProgress = document.getElementById('navProgress');
  const backToTop = document.getElementById('backToTop');
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    navbar.classList.toggle('scrolled', y > 10);
    backToTop.classList.toggle('visible', y > 500);
    const h = document.documentElement.scrollHeight - window.innerHeight;
    navProgress.style.width = `${h > 0 ? (y / h) * 100 : 0}%`;
  }, { passive: true });

  /* ---------- Mobile menu ---------- */
  const navLinks = document.getElementById('navLinks');
  const navToggleIcon = document.getElementById('navToggleIcon');
  window.toggleMenu = () => {
    const open = navLinks.classList.toggle('open');
    navToggleIcon.setAttribute('href', open ? '#icon-close' : '#icon-menu');
  };
  navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggleIcon.setAttribute('href', '#icon-menu');
  }));

  /* ---------- Active nav link + section accent tracking ---------- */
  const sections = document.querySelectorAll('main section[id], .hero[id]');
  const navAnchors = document.querySelectorAll('.nav-link');
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const id = entry.target.id;
      navAnchors.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${id}`));
      const accentKey = entry.target.dataset.accent;
      if (accentKey && ACCENTS[accentKey]) {
        document.documentElement.style.setProperty('--accent', ACCENTS[accentKey]);
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach(s => sectionObserver.observe(s));

  /* ---------- Scroll reveal ---------- */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('in-view'), i * 60);
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.reveal-up').forEach(el => revealObserver.observe(el));

  /* ---------- Timeline sequential light-up ---------- */
  const timelineItems = document.querySelectorAll('.timeline-item');
  const timelineObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const idx = [...timelineItems].indexOf(entry.target);
        setTimeout(() => entry.target.classList.add('lit'), idx * 120);
        timelineObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });
  timelineItems.forEach(el => timelineObserver.observe(el));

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
    const loop = () => {
      rx += (mx - rx) * 0.18; ry += (my - ry) * 0.18;
      ring.style.left = `${rx}px`; ring.style.top = `${ry}px`;
      requestAnimationFrame(loop);
    };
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
        const px = (e.clientX - r.left - r.width / 2) * 0.3;
        const py = (e.clientY - r.top - r.height / 2) * 0.3;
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
      card.style.transform = `perspective(700px) rotateX(${-py * 6}deg) rotateY(${px * 6}deg) translateZ(4px)`;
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
