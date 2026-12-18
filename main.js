//  /* ── CURSOR ──────────────────────────────────────────── */
//     const cursor = document.getElementById('cursor');
//     const ring   = document.getElementById('cursor-ring');
//     let mx = 0, my = 0, rx = 0, ry = 0;
 
//     document.addEventListener('mousemove', e => {
//       mx = e.clientX; my = e.clientY;
//       cursor.style.left = mx + 'px';
//       cursor.style.top  = my + 'px';
//     });
 
//     function animateRing() {
//       rx += (mx - rx) * .12;
//       ry += (my - ry) * .12;
//       ring.style.left = rx + 'px';
//       ring.style.top  = ry + 'px';
//       requestAnimationFrame(animateRing);
//     }
//     animateRing();
 
//     document.querySelectorAll('a, button, .service-card, .trainer-card, .program-card, .price-card').forEach(el => {
//       el.addEventListener('mouseenter', () => {
//         cursor.style.transform = 'translate(-50%,-50%) scale(2.5)';
//         cursor.style.background = 'rgba(232,0,13,.5)';
//         ring.style.transform   = 'translate(-50%,-50%) scale(1.6)';
//       });
//       el.addEventListener('mouseleave', () => {
//         cursor.style.transform = 'translate(-50%,-50%) scale(1)';
//         cursor.style.background = 'var(--red)';
//         ring.style.transform   = 'translate(-50%,-50%) scale(1)';
//       });
//     });
 
    /* ── NAV SCROLL ──────────────────────────────────────── */
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 60);
    });
 
    /* ── SCROLL REVEAL ───────────────────────────────────── */
    const reveals = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          observer.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach(r => observer.observe(r));
 
    /* ── COUNTER ANIMATION ───────────────────────────────── */
    const counters = document.querySelectorAll('[data-count]');
    const countObserver = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          const target = +e.target.dataset.count;
          const suffix = target >= 98 ? '%' : target >= 1000 ? '+' : '+';
          let current = 0;
          const inc = target / 60;
          const timer = setInterval(() => {
            current = Math.min(current + inc, target);
            e.target.textContent = Math.floor(current) + suffix;
            if (current >= target) clearInterval(timer);
          }, 25);
          countObserver.unobserve(e.target);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach(c => countObserver.observe(c));
 
    /* ── SCROLL TO TOP ───────────────────────────────────── */
    const scrollBtn = document.getElementById('scrollTop');
    window.addEventListener('scroll', () => {
      scrollBtn.classList.toggle('show', window.scrollY > 400);
    });
    scrollBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
 
    /* ── PRICE PLAN BUTTONS ──────────────────────────────── */
    document.querySelectorAll('.btn-plan').forEach(btn => {
      btn.addEventListener('click', function() {
        const plan = this.closest('.price-card').querySelector('.plan-name').textContent;
        alert(`Great choice! You selected the ${plan} plan.\nOur team will contact you shortly to complete enrollment.`);
      });
    });

    /* ── MOBILE NAV TOGGLE ───────────────────────────────── */
    const navToggle = document.getElementById('navToggle');
    const htmlEl = document.documentElement;
    if (navToggle) {
      navToggle.addEventListener('click', () => {
        document.body.classList.toggle('nav-open');
      });
    }
 
    /* ── SMOOTH ANCHOR SCROLL ────────────────────────────── */
    document.querySelectorAll('a[href^="#"]').forEach(a => {
      a.addEventListener('click', e => {
        const target = document.querySelector(a.getAttribute('href'));
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
 
    /* ── PARALLAX HERO BG NUMBER ─────────────────────────── */
    const heroBg = document.querySelector('.hero-bg-number');
    window.addEventListener('scroll', () => {
      const y = window.scrollY * 0.35;
      if (heroBg) heroBg.style.transform = `translateY(calc(-50% + ${y}px))`;
    });
 
    /* ── STAGGER REVEAL DELAYS ───────────────────────────── */
    document.querySelectorAll('.services-grid .service-card').forEach((c, i) => {
      c.style.transitionDelay = (i * 0.1) + 's';
    });
    document.querySelectorAll('.trainers-grid .trainer-card').forEach((c, i) => {
      c.style.transitionDelay = (i * 0.12) + 's';
    });
    document.querySelectorAll('.pricing-grid .price-card').forEach((c, i) => {
      c.style.transitionDelay = (i * 0.12) + 's';
    });