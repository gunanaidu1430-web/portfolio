/* =============================================================
   Guna Shekhar Rangineedi — Cinematic Portfolio Engine
   Preloader · Starfield · 3D Carousel · Particle Dot-Matrix
   ============================================================= */

document.addEventListener('DOMContentLoaded', () => {
  // ---- Dynamic year ----
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ---- 1. Cinematic Preloader (00 -> 100) ----
  const preloader = document.getElementById('preloader');
  const preNum = document.getElementById('preloader-num');
  const preFill = document.getElementById('preloader-fill');

  if (preloader && preNum && preFill) {
    document.body.classList.add('loading');
    let progress = 0;
    const tick = () => {
      progress = Math.min(100, progress + (progress < 70 ? 6 : 5));
      preNum.textContent = String(Math.floor(progress)).padStart(2, '0');
      preFill.style.width = `${progress}%`;
      if (progress < 100) {
        setTimeout(tick, 42);
      } else {
        setTimeout(() => {
          preloader.classList.add('done');
          document.body.classList.remove('loading');
        }, 180);
      }
    };
    tick();
  }

  // ---- 2. Sticky navbar & mobile menu ----
  const navbar = document.getElementById('navbar');
  const menuToggle = document.getElementById('menu-toggle');
  const navLinks = document.getElementById('nav-links');

  const onScroll = () => {
    if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 24);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      const open = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!open));
      navLinks.classList.toggle('open', !open);
    });
    navLinks.querySelectorAll('a').forEach((a) =>
      a.addEventListener('click', () => {
        menuToggle.setAttribute('aria-expanded', 'false');
        navLinks.classList.remove('open');
      })
    );
  }

  // ---- 3. Subtle Mouse Parallax on Full-Body Hero Character ----
  const heroChar = document.getElementById('hero-character');
  if (heroChar && window.matchMedia('(pointer: fine)').matches) {
    window.addEventListener(
      'mousemove',
      (e) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 16;
        const y = (e.clientY / window.innerHeight - 0.5) * 10;
        heroChar.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      },
      { passive: true }
    );
  }

  // ---- 4. Scroll Reveal + Active Nav Link ----
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revObs = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add('visible');
            obs.unobserve(en.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => revObs.observe(el));

    const sections = document.querySelectorAll('main section[id]');
    const navItems = document.querySelectorAll('.nav-links a[href^="#"]');
    const secObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            const id = en.target.getAttribute('id');
            navItems.forEach((a) =>
              a.classList.toggle('active', a.getAttribute('href') === `#${id}`)
            );
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );
    sections.forEach((s) => secObs.observe(s));
  } else {
    reveals.forEach((el) => el.classList.add('visible'));
  }

  // ---- 5. Cosmic Starfield Canvas ----
  const starCanvas = document.getElementById('starfield');
  if (starCanvas) {
    const ctx = starCanvas.getContext('2d');
    let w, h, stars;

    const resizeStars = () => {
      w = starCanvas.width = window.innerWidth;
      h = starCanvas.height = window.innerHeight;
      const count = Math.min(180, Math.floor((w * h) / 8500));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.45 + 0.35,
        a: Math.random() * 0.7 + 0.2,
        speed: Math.random() * 0.18 + 0.04,
        twinkle: Math.random() * Math.PI * 2,
      }));
    };

    const drawStars = () => {
      ctx.clearRect(0, 0, w, h);
      for (const s of stars) {
        s.y -= s.speed;
        if (s.y < -4) {
          s.y = h + 4;
          s.x = Math.random() * w;
        }
        s.twinkle += 0.02;
        const alpha = s.a * (0.65 + 0.35 * Math.sin(s.twinkle));
        ctx.fillStyle = `rgba(226, 232, 240, ${alpha})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      requestAnimationFrame(drawStars);
    };

    resizeStars();
    window.addEventListener('resize', resizeStars);
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      drawStars();
    } else {
      drawStars();
    }
  }

  // ---- 6. 3D Coverflow Project Carousel ----
  const cards = Array.from(document.querySelectorAll('.deck-card'));
  const dotsWrap = document.getElementById('carousel-dots');
  const prevBtn = document.getElementById('carousel-prev');
  const nextBtn = document.getElementById('carousel-next');
  let activeIndex = 1; // Center on LifeSpan AI or LOKA (1 = LifeSpan AI)

  if (cards.length) {
    // Build indicator dots
    const dots = cards.map((_, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.setAttribute('aria-label', `Show project ${i + 1}`);
      btn.addEventListener('click', () => {
        activeIndex = i;
        updateCarousel();
      });
      dotsWrap?.appendChild(btn);
      return btn;
    });

    const updateCarousel = () => {
      const n = cards.length;
      cards.forEach((card, i) => {
        card.classList.remove(
          'is-active',
          'is-prev-1',
          'is-next-1',
          'is-prev-2',
          'is-next-2',
          'is-hidden'
        );
        const diff = (i - activeIndex + n) % n;
        if (diff === 0) card.classList.add('is-active');
        else if (diff === 1) card.classList.add('is-next-1');
        else if (diff === 2) card.classList.add('is-next-2');
        else if (diff === n - 1) card.classList.add('is-prev-1');
        else if (diff === n - 2) card.classList.add('is-prev-2');
        else card.classList.add('is-hidden');
      });
      dots.forEach((d, i) => d.classList.toggle('active', i === activeIndex));
    };

    cards.forEach((card, i) => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('a')) return;
        activeIndex = i;
        updateCarousel();
      });
    });

    prevBtn?.addEventListener('click', () => {
      activeIndex = (activeIndex - 1 + cards.length) % cards.length;
      updateCarousel();
    });
    nextBtn?.addEventListener('click', () => {
      activeIndex = (activeIndex + 1) % cards.length;
      updateCarousel();
    });

    // Touch swipe support
    const stage = document.getElementById('carousel-stage');
    let touchStartX = 0;
    stage?.addEventListener('touchstart', (e) => {
      touchStartX = e.touches[0].clientX;
    }, { passive: true });
    stage?.addEventListener('touchend', (e) => {
      const dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 45) {
        activeIndex = dx < 0
          ? (activeIndex + 1) % cards.length
          : (activeIndex - 1 + cards.length) % cards.length;
        updateCarousel();
      }
    });

    updateCarousel();
  }

  // ---- 7. Particle Dot-Matrix Word Switcher ("My Toolkit.") ----
  const toolkitData = {
    java: {
      word: 'JAVA',
      color: '#d8b4fe',
      items: ['Core Java', 'Spring Boot 3.2', 'REST APIs', 'JWT Auth', 'JDBC', 'OOP', 'Maven', 'Postman', 'Eclipse'],
    },
    ai: {
      word: 'AI/ML',
      color: '#a855f7',
      items: ['Python', 'TensorFlow / Keras', 'Deep Neural Networks', 'scikit-learn', 'Pandas', 'NumPy', 'Flask'],
    },
    web: {
      word: 'WEB',
      color: '#38bdf8',
      items: ['React 18', 'JavaScript', 'Node.js / Express', 'HTML5', 'CSS3', 'Chart.js', 'Responsive Design'],
    },
    cloud: {
      word: 'CLOUD',
      color: '#818cf8',
      items: ['PostgreSQL', 'MySQL', 'SQLite', 'Docker', 'Render', 'GitHub Pages', 'Git & GitHub', 'Azure / AWS Basics'],
    },
  };

  const wordCanvas = document.getElementById('particle-word');
  const detailsBox = document.getElementById('toolkit-details');
  const tabs = Array.from(document.querySelectorAll('.toolkit-tab'));

  if (wordCanvas && detailsBox && tabs.length) {
    const ctx = wordCanvas.getContext('2d');
    const offscreen = document.createElement('canvas');
    const offCtx = offscreen.getContext('2d');
    let cw = 900;
    let ch = 220;
    let particles = [];
    let currentKey = 'java';
    let cycleTimer;

    const sizeCanvas = () => {
      const rect = wordCanvas.getBoundingClientRect();
      cw = wordCanvas.width = Math.max(300, Math.floor(rect.width * (window.devicePixelRatio > 1 ? 1.5 : 1)));
      ch = wordCanvas.height = Math.max(140, Math.floor(rect.height * (window.devicePixelRatio > 1 ? 1.5 : 1)));
      offscreen.width = cw;
      offscreen.height = ch;
    };

    const renderSkills = (key) => {
      detailsBox.innerHTML = toolkitData[key].items
        .map((item) => `<span>${item}</span>`)
        .join('');
    };

    const morphToWord = (key) => {
      currentKey = key;
      const { word, color } = toolkitData[key];
      renderSkills(key);

      offCtx.clearRect(0, 0, cw, ch);
      const fontSize = Math.min(ch * 0.78, cw / (word.length * 0.72));
      offCtx.font = `900 ${fontSize}px Cinzel Decorative, Cinzel, Georgia, serif`;
      offCtx.textAlign = 'center';
      offCtx.textBaseline = 'middle';
      offCtx.fillStyle = '#ffffff';
      offCtx.fillText(word, cw / 2, ch / 2 + 4);

      const data = offCtx.getImageData(0, 0, cw, ch).data;
      const gap = Math.max(5, Math.floor(cw / 150));
      const targets = [];
      for (let y = 0; y < ch; y += gap) {
        for (let x = 0; x < cw; x += gap) {
          if (data[(y * cw + x) * 4 + 3] > 140) {
            targets.push({ x, y });
          }
        }
      }

      const maxPts = Math.min(targets.length, 750);
      const step = targets.length / maxPts;
      const next = [];
      for (let i = 0; i < maxPts; i++) {
        const t = targets[Math.floor(i * step)];
        const existing = particles[i];
        next.push({
          x: existing ? existing.x : Math.random() * cw,
          y: existing ? existing.y : Math.random() * ch,
          tx: t.x,
          ty: t.y,
          size: Math.random() * 1.4 + 1.2,
          color,
        });
      }
      particles = next;
    };

    const animateParticles = () => {
      ctx.clearRect(0, 0, cw, ch);
      for (const p of particles) {
        p.x += (p.tx - p.x) * 0.11;
        p.y += (p.ty - p.y) * 0.11;
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x, p.y, p.size, p.size);
      }
      requestAnimationFrame(animateParticles);
    };

    const selectTab = (key, manual = false) => {
      tabs.forEach((t) => t.classList.toggle('active', t.dataset.key === key));
      morphToWord(key);
      if (manual) {
        clearInterval(cycleTimer);
        startAutoCycle();
      }
    };

    const keys = Object.keys(toolkitData);
    const startAutoCycle = () => {
      cycleTimer = setInterval(() => {
        const nextIdx = (keys.indexOf(currentKey) + 1) % keys.length;
        selectTab(keys[nextIdx], false);
      }, 3600);
    };

    tabs.forEach((t) =>
      t.addEventListener('click', () => selectTab(t.dataset.key, true))
    );

    sizeCanvas();
    morphToWord('java');
    animateParticles();
    startAutoCycle();

    window.addEventListener('resize', () => {
      sizeCanvas();
      morphToWord(currentKey);
    });
  }

  // ---- 8. Toast + Copy Email + Contact Form ----
  const toast = document.getElementById('toast');
  let toastTimer;
  const showToast = (msg) => {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
  };

  const copyBtn = document.getElementById('copy-email');
  copyBtn?.addEventListener('click', async () => {
    const email = copyBtn.dataset.email || 'gunarangineedi@gmail.com';
    try {
      await navigator.clipboard.writeText(email);
      showToast(`Copied: ${email}`);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = email;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      showToast(`Copied: ${email}`);
    }
  });

  const form = document.getElementById('contact-form');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('sender-name')?.value.trim() || 'Someone';
    const msg = document.getElementById('sender-msg')?.value.trim() || '';
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(`${msg}\n\n— ${name}`);
    window.location.href = `mailto:gunarangineedi@gmail.com?subject=${subject}&body=${body}`;
    showToast('Opening your email app...');
  });
});
