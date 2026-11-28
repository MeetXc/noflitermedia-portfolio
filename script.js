/* ==========================================================================
   noflitermedia® — Interactive Logic & Motion
   ========================================================================== */

(() => {
  // 1. Custom Kinetic Cursor
  const cursorDot = document.getElementById('cursorDot');
  const cursorRing = document.getElementById('cursorRing');
  const cursorLabel = document.getElementById('cursorLabel');

  let mouseX = -100, mouseY = -100;
  let ringX = -100, ringY = -100;

  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursorDot.style.left = `${mouseX}px`;
      cursorDot.style.top = `${mouseY}px`;
    });

    const animateRing = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      cursorRing.style.left = `${ringX}px`;
      cursorRing.style.top = `${ringY}px`;
      requestAnimationFrame(animateRing);
    };
    requestAnimationFrame(animateRing);

    document.querySelectorAll('[data-cursor]').forEach((el) => {
      el.addEventListener('mouseenter', () => {
        const label = el.getAttribute('data-cursor');
        if (label) {
          cursorLabel.textContent = label;
          cursorRing.classList.add('active');
        }
      });
      el.addEventListener('mouseleave', () => {
        cursorRing.classList.remove('active');
      });
    });
  }

  // 2. Acid / Cyber Theme Toggle
  const vibeToggle = document.getElementById('vibeToggle');
  if (vibeToggle) {
    vibeToggle.addEventListener('click', () => {
      const isCyber = document.body.classList.toggle('cyber-mode');
      vibeToggle.querySelector('.mono-xs').textContent = isCyber ? 'CYBER: ON' : 'ACID: ON';
      showToast(isCyber ? 'CYBER MODE ACTIVATED ⚡' : 'ACID LIME MODE ACTIVATED ⚡');
    });
  }

  // 3. Mobile Drawer
  const hamburger = document.getElementById('hamburger');
  const mobileDrawer = document.getElementById('mobileDrawer');
  if (hamburger && mobileDrawer) {
    const toggleDrawer = (forceClose = false) => {
      const isOpen = forceClose ? false : !mobileDrawer.classList.contains('open');
      mobileDrawer.classList.toggle('open', isOpen);
      hamburger.setAttribute('aria-expanded', String(isOpen));
      mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
    };

    hamburger.addEventListener('click', () => toggleDrawer());
    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => toggleDrawer(true));
    });
  }

  // 4. Work Category Filtering
  const filterBtns = document.querySelectorAll('.filter-btn');
  const workCards = document.querySelectorAll('.work-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;

      workCards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('is-hidden', !match);
      });
    });
  });

  // 5. Generative Reactive Canvas for SYNTX // 004
  const canvas = document.getElementById('syntxCanvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let t = 0;
    let pointerBoost = 0;

    const resize = () => {
      const rect = canvas.parentElement.getBoundingClientRect();
      canvas.width = rect.width * Math.min(window.devicePixelRatio || 1, 2);
      canvas.height = rect.height * Math.min(window.devicePixelRatio || 1, 2);
    };
    resize();
    window.addEventListener('resize', resize);

    canvas.parentElement.addEventListener('mousemove', () => {
      pointerBoost = 1;
    });

    const drawWaves = () => {
      const { width: w, height: h } = canvas;
      ctx.clearRect(0, 0, w, h);
      pointerBoost *= 0.96;
      t += 0.025 + pointerBoost * 0.03;

      const colors = ['#CCFF00', '#FF2E93', '#00F0FF', '#8B5CF6'];
      colors.forEach((color, idx) => {
        ctx.beginPath();
        ctx.strokeStyle = color;
        ctx.lineWidth = 2.2;
        ctx.globalAlpha = 0.72;
        for (let x = 0; x <= w; x += 10) {
          const norm = x / w;
          const amp = (22 + idx * 9 + pointerBoost * 24) * Math.sin(norm * Math.PI);
          const y = h / 2 + Math.sin(norm * (6 + idx * 1.4) + t * (1 + idx * 0.2)) * amp;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      });

      requestAnimationFrame(drawWaves);
    };
    requestAnimationFrame(drawWaves);
  }

  // 6. Services Accordion
  const serviceItems = document.querySelectorAll('.service-item');
  serviceItems.forEach((item) => {
    const trigger = item.querySelector('.service-trigger');
    trigger.addEventListener('click', () => {
      const wasActive = item.classList.contains('active');
      serviceItems.forEach((el) => {
        el.classList.remove('active');
        el.querySelector('.service-trigger').setAttribute('aria-expanded', 'false');
      });
      if (!wasActive) {
        item.classList.add('active');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // 7. Case Study Modal
  const CASE_STUDIES = {
    kuro: {
      title: 'Acid Concrete: FW26 Drop',
      client: 'KURO LABS // STREETWEAR & FOOTWEAR',
      tags: ['CAMPAIGN', 'TIKTOK SEEDING', 'LOOKBOOK'],
      image: 'assets/work-streetwear.jpg',
      brief: 'Kuro Labs needed to launch their technical FW26 sneaker capsule to Gen-Z hypebeasts without looking like a legacy sportswear ad.',
      exec: 'We shot a raw, flash-lit guerrilla lookbook in 48 hours, seeded 45 underground creators with unbranded silver briefcases, and hijacked FYPs with 12-second kinetic edits.',
      metrics: ['24M+ ORGANIC VIEWS', '4,000 PAIRS SOLD IN 4 MIN', '+340% ROAS']
    },
    volt: {
      title: 'Liquid Chrome Stage & Identity',
      client: 'VOLT.FM // MUSIC FESTIVAL & ENERGY',
      tags: ['3D & MOTION', 'BRAND SYSTEM', 'AR FILTERS'],
      image: 'assets/work-festival.jpg',
      brief: 'Create an unmistakable visual world for a 2-day electronic music festival that feels electric both on a 60-foot LED stage and on a phone screen.',
      exec: 'Built a custom 3D liquid-chrome & iridescent glass toolkit in Blender, paired with reactive stage visuals and an Instagram/TikTok AR face filter used 190k times.',
      metrics: ['60,000+ ATTENDEES', '190K AR SHARES', 'SOLD OUT IN 36 HRS']
    },
    stash: {
      title: 'Creator Banking Reimagined',
      client: 'STASH PAY // GEN-Z FINTECH',
      tags: ['DIGITAL / WEB', '3D PRODUCT', 'LAUNCH FILM'],
      image: 'assets/work-fintech.jpg',
      brief: 'Make a fintech waitlist launch feel like a limited-edition hardware drop instead of a boring banking app.',
      exec: 'Designed a brutalist 3D product showcase site with interactive card customizers, meme-native launch trailers, and a referral leaderboard.',
      metrics: ['180K WAITLIST SIGNUPS', '4.2M LAUNCH FILM VIEWS', '68% REFERRAL SHARE']
    },
    syntx: {
      title: 'Spatial Sound Browser Experience',
      client: 'SYNTX AUDIO // INTERACTIVE WEB DROP',
      tags: ['WEBGL + SOUND', 'CREATIVE DEV', 'MERCH DROP'],
      image: 'assets/work-festival.jpg',
      brief: 'Turn an album & headphone launch into a playable browser toy where fans earn early-access merch codes.',
      exec: 'Engineered a 60fps audio-reactive canvas microsite where users remix 4 stems live in the browser and export custom visualizers to their stories.',
      metrics: ['AWWWARDS SOTD', '5m 12s AVG TIME ON SITE', '92% DROP COMPLETION']
    }
  };

  const modal = document.getElementById('caseModal');
  const modalClose = document.getElementById('modalClose');
  const modalHero = document.getElementById('modalHero');
  const modalTags = document.getElementById('modalTags');
  const modalTitle = document.getElementById('modalTitle');
  const modalClient = document.getElementById('modalClient');
  const modalBrief = document.getElementById('modalBrief');
  const modalExec = document.getElementById('modalExec');
  const modalMetrics = document.getElementById('modalMetrics');

  const openModal = (key) => {
    const data = CASE_STUDIES[key];
    if (!data) return;

    modalHero.innerHTML = `<img src="${data.image}" alt="${data.title}" />`;
    modalTags.innerHTML = data.tags.map((t) => `<span class="pill pill-outline">${t}</span>`).join('');
    modalTitle.textContent = data.title;
    modalClient.textContent = data.client;
    modalBrief.textContent = data.brief;
    modalExec.textContent = data.exec;
    modalMetrics.innerHTML = data.metrics.map((m) => `<span class="metric-pill">${m}</span>`).join('');

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  workCards.forEach((card) => {
    card.addEventListener('click', () => openModal(card.dataset.project));
  });

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
  });

  // 8. Interactive Brief Builder Chips & Submit
  document.querySelectorAll('.chip-group').forEach((group) => {
    group.querySelectorAll('.chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        group.querySelectorAll('.chip').forEach((c) => c.classList.remove('active'));
        chip.classList.add('active');
      });
    });
  });

  const briefForm = document.getElementById('briefForm');
  if (briefForm) {
    briefForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('userName').value.trim() || 'Legend';
      const scope = document.querySelector('#scopeChips .chip.active')?.dataset.val || 'Project';
      showToast(`BRIEF RECEIVED, ${name.toUpperCase()}! (${scope}) — WE'LL HIT YOU BACK IN <24H ✶`);
      briefForm.reset();
    });
  }

  // 9. Live Clock in Footer
  const liveClock = document.getElementById('liveClock');
  const updateClock = () => {
    if (!liveClock) return;
    const now = new Date();
    liveClock.textContent = now.toLocaleTimeString([], { hour12: false }) + ' LOCAL';
  };
  updateClock();
  setInterval(updateClock, 1000);

  // Toast helper
  let toastTimer;
  function showToast(msg) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 3600);
  }
})();
