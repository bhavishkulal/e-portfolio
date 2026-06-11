/* ===========================
   Bhavish Bellare Portfolio JS
   =========================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ======================
     TYPEWRITER EFFECT
  ====================== */
  const typeTarget = document.getElementById('typewriter-text');
  const phrases = [
    'Python Intern @ KGE Technologies',
    'B.Tech CS @ REVA University',
    'Chess Strategist',
    'Tech Enthusiast',
    'Open Source Explorer'
  ];

  let phraseIndex = 0;
  let charIndex = 0;
  let deleting = false;

  const TYPE_SPEED   = 90;   // ms per char when typing
  const DELETE_SPEED = 45;   // ms per char when deleting
  const PAUSE_FULL   = 2200; // ms pause when phrase is complete
  const PAUSE_EMPTY  = 400;  // ms pause before typing next phrase

  function tick() {
    const phrase = phrases[phraseIndex];

    if (!deleting) {
      typeTarget.textContent = phrase.slice(0, charIndex + 1);
      charIndex++;
      if (charIndex === phrase.length) {
        deleting = true;
        setTimeout(tick, PAUSE_FULL);
        return;
      }
      setTimeout(tick, TYPE_SPEED);
    } else {
      typeTarget.textContent = phrase.slice(0, charIndex - 1);
      charIndex--;
      if (charIndex === 0) {
        deleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        setTimeout(tick, PAUSE_EMPTY);
        return;
      }
      setTimeout(tick, DELETE_SPEED);
    }
  }

  if (typeTarget) setTimeout(tick, 800);


  /* ======================
     THEME TOGGLE
  ====================== */
  const body = document.body;

  const sunDesktop  = document.getElementById('sun-icon-desktop');
  const moonDesktop = document.getElementById('moon-icon-desktop');
  const sunMobile   = document.getElementById('sun-icon-mobile');
  const moonMobile  = document.getElementById('moon-icon-mobile');
  const btnDesktop  = document.getElementById('theme-toggle-desktop');
  const btnMobile   = document.getElementById('theme-toggle-mobile');

  function applyTheme(theme) {
    body.setAttribute('data-theme', theme);
    localStorage.setItem('bb-theme', theme);

    const isDark = theme === 'dark';

    // Desktop icons
    if (sunDesktop)  sunDesktop.style.display  = isDark ? 'block' : 'none';
    if (moonDesktop) moonDesktop.style.display = isDark ? 'none'  : 'block';

    // Mobile icons
    if (sunMobile)   sunMobile.style.display   = isDark ? 'none'  : 'block';
    if (moonMobile)  moonMobile.style.display  = isDark ? 'block' : 'none';
  }

  function toggleTheme() {
    const current = body.getAttribute('data-theme') || 'dark';
    applyTheme(current === 'dark' ? 'light' : 'dark');
  }

  // Restore persisted theme
  const saved = localStorage.getItem('bb-theme') || 'dark';
  applyTheme(saved);

  if (btnDesktop) btnDesktop.addEventListener('click', toggleTheme);
  if (btnMobile)  btnMobile.addEventListener('click',  toggleTheme);


  /* ======================
     SCROLL HANDLER
     - Header: hide when scrolling down, show when scrolling up (after landing)
     - Bottom bar: appear after scrolling past landing
  ====================== */
  const header    = document.getElementById('main-header');
  const bottomBar = document.getElementById('bottom-bar');
  const landing   = document.getElementById('home');

  let lastY = 0;

  function onScroll() {
    const y = window.scrollY;
    const landingH = landing ? landing.offsetHeight : window.innerHeight;
    const threshold = landingH - 80;

    // --- Desktop sticky header ---
    if (y > threshold) {
      if (y < lastY) {
        header.classList.add('visible');     // scrolling up → show
      } else {
        header.classList.remove('visible');  // scrolling down → hide
      }
    } else {
      header.classList.remove('visible');    // still in landing zone
    }

    // --- Mobile bottom bar ---
    if (y > threshold) {
      bottomBar.classList.add('visible');
    } else {
      bottomBar.classList.remove('visible');
    }

    lastY = y;
  }

  window.addEventListener('scroll', onScroll, { passive: true });


  /* ======================
     SCROLLSPY
     Highlights the correct nav link / bottom-bar item based on scroll pos.
  ====================== */
  const sectionIds   = ['about', 'experience', 'education', 'skills', 'contact'];
  const desktopLinks = document.querySelectorAll('.nav-link-item');
  const mobileItems  = document.querySelectorAll('.bottom-bar-item[data-target]');

  function scrollspy() {
    const offset = 160;
    let active = null;

    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (!el) continue;
      if (window.scrollY + offset >= el.offsetTop) {
        active = id;
      }
    }

    // Near bottom of page → force contact
    if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight - 60) {
      active = 'contact';
    }

    desktopLinks.forEach(a => {
      const href = a.getAttribute('href')?.replace('#', '');
      a.classList.toggle('active', href === active);
    });

    mobileItems.forEach(item => {
      const t = item.getAttribute('data-target');
      item.classList.toggle('active', t === active);
    });
  }

  window.addEventListener('scroll', scrollspy, { passive: true });
  scrollspy();

});
