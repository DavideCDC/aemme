/* ============================================================
   AEMME PETROLI SRL — main.js v3.0 Maximum Impact
   ============================================================ */
(function () {
  'use strict';

  /* ===== UTILITIES ===== */
  function qs(sel, ctx) { return (ctx || document).querySelector(sel); }
  function qsa(sel, ctx) { return (ctx || document).querySelectorAll(sel); }
  function on(el, ev, fn, opts) { if (el) el.addEventListener(ev, fn, opts || false); }
  function clamp(v, min, max) { return Math.max(min, Math.min(max, v)); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  var isMobile = !window.matchMedia('(hover: hover)').matches;
  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ===== ANNO FOOTER ===== */
  var yearEl = qs('#year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ===== LOADER ===== */
  var loader = qs('#loader');
  function hideLoader() {
    if (!loader) return;
    setTimeout(function () {
      loader.classList.add('loaded');
      document.body.style.overflow = '';
      // Avvia text reveal dopo loader
      setTimeout(initHeroTextReveal, 200);
    }, 1400);
  }
  document.body.style.overflow = 'hidden';
  if (document.readyState === 'complete') { hideLoader(); }
  else { on(window, 'load', hideLoader); }

  /* ============================================================
     HERO TEXT SPLIT + STAGGER REVEAL
     Ogni parola del titolo hero entra dal basso con ritardo
  ============================================================ */
  function initHeroTextReveal() {
    if (prefersReducedMotion) return;
    var titleLines = qsa('.hero-title-line');
    titleLines.forEach(function (line, lineIdx) {
      var words = line.textContent.trim().split(' ');
      line.innerHTML = '';
      words.forEach(function (word, wIdx) {
        var span = document.createElement('span');
        span.className = 'word-wrap';
        span.style.cssText = 'display:inline-block;overflow:hidden;margin-right:0.28em;vertical-align:bottom;';
        var inner = document.createElement('span');
        inner.className = 'word-inner';
        inner.textContent = word;
        inner.style.cssText = [
          'display:inline-block',
          'transform:translateY(110%)',
          'opacity:0',
          'transition:transform 0.85s cubic-bezier(0.16,1,0.3,1) ' + (0.1 + lineIdx * 0.22 + wIdx * 0.07) + 's, opacity 0.85s ease ' + (0.1 + lineIdx * 0.22 + wIdx * 0.07) + 's'
        ].join(';');
        span.appendChild(inner);
        line.appendChild(span);
      });
    });
    // Trigger
    setTimeout(function () {
      qsa('.word-inner').forEach(function (el) {
        el.style.transform = 'translateY(0)';
        el.style.opacity = '1';
      });
    }, 80);
  }

  /* ============================================================
     CURSORE CUSTOM + TRAIL
  ============================================================ */
  var cursor = qs('#cursor');
  var trail = qs('#cursor-trail');
  var mx = 0, my = 0, tx = 0, ty = 0;
  var cursorScale = 1;

  if (cursor && !isMobile) {
    on(document, 'mousemove', function (e) {
      mx = e.clientX; my = e.clientY;
      cursor.style.left = mx + 'px';
      cursor.style.top = my + 'px';
    });

    (function animTrail() {
      tx = lerp(tx, mx, 0.1);
      ty = lerp(ty, my, 0.1);
      if (trail) {
        trail.style.left = tx + 'px';
        trail.style.top = ty + 'px';
      }
      requestAnimationFrame(animTrail);
    })();

    // Scale cursore su elementi interattivi
    qsa('a,button,.about-card,.product-showcase-item,.dist-card,.partner-logo-card,.roadmap-step').forEach(function (el) {
      on(el, 'mouseenter', function () {
        cursor.style.transform = 'translate(-50%,-50%) scale(2.2)';
        cursor.style.opacity = '0.5';
      });
      on(el, 'mouseleave', function () {
        cursor.style.transform = 'translate(-50%,-50%) scale(1)';
        cursor.style.opacity = '1';
      });
    });

    on(document, 'mouseleave', function () { cursor.style.opacity = '0'; if (trail) trail.style.opacity = '0'; });
    on(document, 'mouseenter', function () { cursor.style.opacity = '1'; if (trail) trail.style.opacity = '1'; });
  }

  /* ============================================================
     CLICK RIPPLE + BURST DI PARTICELLE
     Al click esplode un'onda + 8 particelle mini dal punto di click
  ============================================================ */
  if (!prefersReducedMotion) {
    on(document, 'click', function (e) {
      // Onda ripple
      var ripple = document.createElement('div');
      ripple.style.cssText = [
        'position:fixed',
        'pointer-events:none',
        'z-index:9998',
        'left:' + e.clientX + 'px',
        'top:' + e.clientY + 'px',
        'width:6px',
        'height:6px',
        'margin-left:-3px',
        'margin-top:-3px',
        'border-radius:50%',
        'border:1.5px solid rgba(201,169,110,0.7)',
        'transform:scale(0)',
        'animation:rippleOut 0.7s cubic-bezier(0.16,1,0.3,1) forwards'
      ].join(';');
      document.body.appendChild(ripple);
      setTimeout(function () { ripple.remove(); }, 750);

      // Burst particelle
      for (var i = 0; i < 8; i++) {
        (function (i) {
          var dot = document.createElement('div');
          var angle = (i / 8) * Math.PI * 2;
          var dist = 40 + Math.random() * 30;
          var dx = Math.cos(angle) * dist;
          var dy = Math.sin(angle) * dist;
          dot.style.cssText = [
            'position:fixed',
            'pointer-events:none',
            'z-index:9997',
            'left:' + e.clientX + 'px',
            'top:' + e.clientY + 'px',
            'width:3px',
            'height:3px',
            'margin-left:-1.5px',
            'margin-top:-1.5px',
            'border-radius:50%',
            'background:rgba(201,169,110,0.8)',
            'transition:transform 0.6s cubic-bezier(0.16,1,0.3,1), opacity 0.5s ease 0.1s'
          ].join(';');
          document.body.appendChild(dot);
          requestAnimationFrame(function () {
            requestAnimationFrame(function () {
              dot.style.transform = 'translate(' + dx + 'px,' + dy + 'px) scale(0)';
              dot.style.opacity = '0';
            });
          });
          setTimeout(function () { dot.remove(); }, 700);
        })(i);
      }
    });

    // CSS keyframe ripple iniettato dinamicamente
    var rippleStyle = document.createElement('style');
    rippleStyle.textContent = '@keyframes rippleOut{to{transform:scale(22);opacity:0;}}';
    document.head.appendChild(rippleStyle);
  }

  /* ============================================================
     PARTICELLE CONSTELLATION NETWORK
     Collegamento con linee tra particelle vicine
  ============================================================ */
  var canvas = qs('#particles-canvas');
  if (canvas) {
    var ctx = canvas.getContext('2d');
    var particles = [];
    var W, H;
    var mouseX = -9999, mouseY = -9999;

    on(document, 'mousemove', function (e) { mouseX = e.clientX; mouseY = e.clientY; }, { passive: true });

    function resizeCanvas() { W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; }

    function Particle() { this.reset(true); }
    Particle.prototype.reset = function (init) {
      this.x = Math.random() * W;
      this.y = init ? Math.random() * H : -10;
      this.size = Math.random() * 1.8 + 0.4;
      this.speedX = (Math.random() - 0.5) * 0.25;
      this.speedY = (Math.random() - 0.5) * 0.25;
      this.opacity = Math.random() * 0.55 + 0.1;
      this.life = Math.random() * 300 + 150;
      this.age = init ? Math.random() * this.life : 0;
      var colors = ['rgba(201,169,110', 'rgba(143,168,200', 'rgba(180,150,95', 'rgba(120,148,185', 'rgba(217,188,138'];
      this.color = colors[Math.floor(Math.random() * colors.length)];
    };
    Particle.prototype.update = function () {
      // Leggera attrazione verso il mouse
      var dxm = mouseX - this.x, dym = mouseY - this.y;
      var distM = Math.sqrt(dxm * dxm + dym * dym);
      if (distM < 180 && distM > 1) {
        this.x += dxm / distM * 0.3;
        this.y += dym / distM * 0.3;
      }
      this.x += this.speedX;
      this.y += this.speedY;
      this.age++;
      if (this.age > this.life || this.x < -20 || this.x > W + 20 || this.y < -20 || this.y > H + 20) this.reset(false);
    };
    Particle.prototype.draw = function () {
      var progress = this.age / this.life;
      var fade = progress < 0.1 ? progress / 0.1 : progress > 0.8 ? (1 - progress) / 0.2 : 1;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = this.color + ',' + (this.opacity * fade) + ')';
      ctx.fill();
    };

    function drawConnections() {
      var maxDist = 120;
      for (var i = 0; i < particles.length; i++) {
        for (var j = i + 1; j < particles.length; j++) {
          var dx = particles[i].x - particles[j].x;
          var dy = particles[i].y - particles[j].y;
          var dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < maxDist) {
            var alpha = (1 - dist / maxDist) * 0.18;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = 'rgba(201,169,110,' + alpha + ')';
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
    }

    function initParticles() {
      particles = [];
      var count = Math.min(90, Math.floor((W * H) / 14000));
      for (var i = 0; i < count; i++) { var p = new Particle(); particles.push(p); }
    }

    function animParticles() {
      ctx.clearRect(0, 0, W, H);
      drawConnections();
      particles.forEach(function (p) { p.update(); p.draw(); });
      requestAnimationFrame(animParticles);
    }

    resizeCanvas(); initParticles(); animParticles();
    on(window, 'resize', function () { resizeCanvas(); initParticles(); }, { passive: true });
  }

  /* ============================================================
     AURORA BACKGROUND — gradiente che segue il mouse
  ============================================================ */
  if (!isMobile && !prefersReducedMotion) {
    var hero = qs('.hero');
    if (hero) {
      var auroraX = 50, auroraY = 50;
      var targetAX = 50, targetAY = 50;
      on(hero, 'mousemove', function (e) {
        var rect = hero.getBoundingClientRect();
        targetAX = ((e.clientX - rect.left) / rect.width) * 100;
        targetAY = ((e.clientY - rect.top) / rect.height) * 100;
      });
      (function auroraLoop() {
        auroraX = lerp(auroraX, targetAX, 0.04);
        auroraY = lerp(auroraY, targetAY, 0.04);
        hero.style.setProperty('--aurora-x', auroraX.toFixed(1) + '%');
        hero.style.setProperty('--aurora-y', auroraY.toFixed(1) + '%');
        requestAnimationFrame(auroraLoop);
      })();
    }
  }

  /* ============================================================
     SCROLL PARALLAX ORBS HERO
  ============================================================ */
  if (!isMobile && !prefersReducedMotion) {
    var orb1 = qs('.hero-orb--1');
    var orb2 = qs('.hero-orb--2');
    var orb3 = qs('.hero-orb--3');
    on(window, 'scroll', function () {
      var sy = window.scrollY;
      if (orb1) orb1.style.transform = 'translateY(' + (sy * 0.18) + 'px)';
      if (orb2) orb2.style.transform = 'translateY(' + (sy * -0.12) + 'px)';
      if (orb3) orb3.style.transform = 'translateY(' + (sy * 0.08) + 'px)';
    }, { passive: true });
  }

  /* ============================================================
     HEADER SCROLL
  ============================================================ */
  var header = qs('#header');
  if (header) {
    function onScroll() { header.classList.toggle('scrolled', window.scrollY > 40); }
    on(window, 'scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ============================================================
     MENU MOBILE
  ============================================================ */
  var nav = qs('.nav');
  var toggle = qs('#navToggle');
  if (nav && toggle) {
    on(toggle, 'click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open);
      document.body.style.overflow = open ? 'hidden' : '';
    });
    qsa('.nav-link', nav).forEach(function (link) {
      on(link, 'click', function () {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
    on(document, 'click', function (e) {
      if (nav.classList.contains('is-open') && !nav.contains(e.target) && !toggle.contains(e.target)) {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      }
    });
  }

  /* ============================================================
     FADE-UP + SCALE REVEAL
  ============================================================ */
  var fadeEls = qsa('.fade-up');
  if ('IntersectionObserver' in window && fadeEls.length) {
    var fadeObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          fadeObserver.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -50px 0px', threshold: 0.06 });
    fadeEls.forEach(function (el) { fadeObserver.observe(el); });
  } else {
    fadeEls.forEach(function (el) { el.classList.add('visible'); });
  }

  /* ============================================================
     SECTION SCALE REVEAL — sezioni scalano 0.95 → 1 su scroll
  ============================================================ */
  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    var scaleSections = qsa('section');
    scaleSections.forEach(function (sec) {
      sec.style.transition = 'transform 0.9s cubic-bezier(0.16,1,0.3,1), opacity 0.9s ease';
      sec.style.transform = 'scale(0.97)';
      sec.style.opacity = '0';
      var scaleObs = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.style.transform = 'scale(1)';
            entry.target.style.opacity = '1';
            scaleObs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.05 });
      scaleObs.observe(sec);
    });
  }

  /* ============================================================
     COUNT-UP CON SPRING PHYSICS
  ============================================================ */
  function animateCountUp(el) {
    var target = parseInt(el.getAttribute('data-target'), 10);
    if (!target) return;
    var duration = 2200;
    var start = null;
    function easeOutExpo(t) { return t === 1 ? 1 : 1 - Math.pow(2, -10 * t); }
    function step(ts) {
      if (!start) start = ts;
      var progress = Math.min((ts - start) / duration, 1);
      var val = Math.round(easeOutExpo(progress) * target);
      el.textContent = val;
      if (progress < 1) { requestAnimationFrame(step); }
      else { el.textContent = target; }
    }
    requestAnimationFrame(step);
  }

  var counters = qsa('.count-up');
  if ('IntersectionObserver' in window && counters.length) {
    var counterObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { animateCountUp(entry.target); counterObserver.unobserve(entry.target); }
      });
    }, { threshold: 0.5 });
    counters.forEach(function (el) { counterObserver.observe(el); });
  }

  /* ============================================================
     TEXT SCRAMBLE su hover per titoli di sezione
  ============================================================ */
  var chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#@*';
  function scrambleText(el) {
    var original = el.getAttribute('data-original') || el.textContent;
    el.setAttribute('data-original', original);
    var iterations = 0;
    var interval = setInterval(function () {
      el.textContent = original.split('').map(function (ch, idx) {
        if (idx < iterations) return original[idx];
        if (ch === ' ') return ' ';
        return chars[Math.floor(Math.random() * chars.length)];
      }).join('');
      iterations += 0.4;
      if (iterations >= original.length) { clearInterval(interval); el.textContent = original; }
    }, 28);
  }

  qsa('.section-eyebrow').forEach(function (el) {
    on(el, 'mouseenter', function () { scrambleText(el); });
  });
  qsa('.roadmap-phase').forEach(function (el) {
    on(el, 'mouseenter', function () { scrambleText(el); });
  });

  /* ============================================================
     3D TILT UNIVERSALE su tutte le card
  ============================================================ */
  if (!isMobile) {
    var tiltEls = qsa('.fuel-card, .partner-logo-card, .about-card, .product-showcase-item, .dist-card, .roadmap-step, .contact-card');
    tiltEls.forEach(function (el) {
      var intensity = el.classList.contains('fuel-card') ? 14 :
        el.classList.contains('about-card') ? 6 :
          el.classList.contains('product-showcase-item') ? 4 : 8;
      on(el, 'mousemove', function (e) {
        var rect = el.getBoundingClientRect();
        var cx = rect.left + rect.width / 2;
        var cy = rect.top + rect.height / 2;
        var dx = clamp((e.clientX - cx) / (rect.width / 2), -1, 1);
        var dy = clamp((e.clientY - cy) / (rect.height / 2), -1, 1);
        el.style.transform = 'perspective(700px) rotateX(' + (dy * -intensity / 2) + 'deg) rotateY(' + (dx * intensity / 2) + 'deg) translateZ(8px)';
        el.style.boxShadow = '0 ' + (20 + Math.abs(dy) * 20) + 'px ' + (50 + Math.abs(dx) * 30) + 'px rgba(0,0,0,0.3), 0 0 ' + (20 + Math.abs(dx) * 20) + 'px rgba(201,169,110,0.08)';
        el.style.transition = 'transform 0.1s ease, box-shadow 0.1s ease';
      });
      on(el, 'mouseleave', function () {
        el.style.transform = '';
        el.style.boxShadow = '';
        el.style.transition = 'transform 0.6s cubic-bezier(0.16,1,0.3,1), box-shadow 0.6s ease';
      });
    });
  }

  /* ============================================================
     MAGNETIC BUTTONS (potenziato)
  ============================================================ */
  if (!isMobile) {
    qsa('.btn, .partner-badge-pill, .roadmap-tags span').forEach(function (btn) {
      on(btn, 'mousemove', function (e) {
        var rect = btn.getBoundingClientRect();
        var dx = (e.clientX - rect.left - rect.width / 2) * 0.22;
        var dy = (e.clientY - rect.top - rect.height / 2) * 0.22;
        btn.style.transform = 'translate(' + dx + 'px,' + (dy - 2) + 'px) scale(1.04)';
        btn.style.transition = 'transform 0.1s ease';
      });
      on(btn, 'mouseleave', function () {
        btn.style.transform = '';
        btn.style.transition = 'transform 0.5s cubic-bezier(0.34,1.56,0.64,1)';
      });
    });
  }

  /* ============================================================
     SMOOTH NAV ACTIVE STATE (colore palette aggiornata)
  ============================================================ */
  var sections = qsa('main section[id]');
  var navLinks = qsa('.nav-link[href^="#"]');
  if ('IntersectionObserver' in window && sections.length && navLinks.length) {
    var sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var id = entry.target.getAttribute('id');
          navLinks.forEach(function (link) {
            var isActive = link.getAttribute('href') === '#' + id;
            link.style.color = isActive ? '#c9a96e' : '';
            link.style.fontWeight = isActive ? '700' : '';
          });
        }
      });
    }, { rootMargin: '-40% 0px -50% 0px', threshold: 0 });
    sections.forEach(function (s) { sectionObserver.observe(s); });
  }

  /* ============================================================
     HERO CARD COUNT-UP
  ============================================================ */
  var heroCounters = qsa('.fuel-stat-num, .hero-card-stat-num');
  if ('IntersectionObserver' in window && heroCounters.length) {
    var heroCounterObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { animateCountUp(entry.target); heroCounterObserver.unobserve(entry.target); }
      });
    }, { threshold: 0.5 });
    heroCounters.forEach(function (el) { heroCounterObserver.observe(el); });
  }

  /* ============================================================
     CONTACT FORM
  ============================================================ */
  var form = qs('#contactForm');
  var formResult = qs('#formResult');
  if (form) {
    on(form, 'submit', function (e) {
      e.preventDefault();
      
      var origBtnText = 'Invia messaggio';
      var btn = form.querySelector('button[type=submit]');
      var span = btn.querySelector('span');
      if(span) origBtnText = span.textContent;
      
      btn.disabled = true;
      if(span) span.textContent = 'Invio in corso…';
      btn.style.opacity = '0.7';

      var formData = new FormData(form);

      fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData
      })
      .then(function(response) {
        return response.json();
      })
      .then(function(data) {
        if (data.success) {
          if(span) span.textContent = '✓ Messaggio inviato!';
          btn.style.opacity = '1';
          btn.style.background = 'linear-gradient(135deg, #2d8a6b, #1a6b51)';
          if(formResult) {
            formResult.style.display = 'block';
            formResult.style.color = '#4ade80';
            formResult.textContent = 'Messaggio inviato con successo!';
          }
          form.reset();
        } else {
          if(span) span.textContent = 'Errore invio';
          btn.style.opacity = '1';
          if(formResult) {
            formResult.style.display = 'block';
            formResult.style.color = '#f87171';
            formResult.textContent = data.message || 'Si è verificato un errore.';
          }
        }
      })
      .catch(function(error) {
        if(span) span.textContent = 'Errore di rete';
        btn.style.opacity = '1';
        if(formResult) {
          formResult.style.display = 'block';
          formResult.style.color = '#f87171';
          formResult.textContent = 'Errore di connessione. Riprova più tardi.';
        }
      })
      .finally(function() {
        setTimeout(function () {
          btn.disabled = false;
          if(span) span.textContent = origBtnText;
          btn.style.background = '';
          if(formResult) formResult.style.display = 'none';
        }, 5000);
      });
    });
  }

  /* ============================================================
     SCROLL PROGRESS BAR (colori aggiornati palette morbida)
  ============================================================ */
  var progressBar = document.createElement('div');
  progressBar.style.cssText = 'position:fixed;top:0;left:0;height:2px;background:linear-gradient(90deg,#c9a96e,#8fa8c8);z-index:10000;width:0%;transition:width 0.08s linear;pointer-events:none;';
  document.body.appendChild(progressBar);
  on(window, 'scroll', function () {
    var docH = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.width = (docH > 0 ? (window.scrollY / docH) * 100 : 0) + '%';
  }, { passive: true });

  /* ============================================================
     SMOOTH SCROLL per link interni
  ============================================================ */
  qsa('a[href^="#"]').forEach(function (link) {
    on(link, 'click', function (e) {
      var target = qs(link.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  /* ============================================================
     HERO SCROLL INDICATOR — fade out al scroll
  ============================================================ */
  var scrollIndicator = qs('.hero-scroll-indicator');
  if (scrollIndicator) {
    on(window, 'scroll', function () {
      var opacity = Math.max(0, 1 - window.scrollY / 200);
      scrollIndicator.style.opacity = opacity;
    }, { passive: true });
  }

  /* ============================================================
     NUMERO INFINITO — animazione breathing
  ============================================================ */
  var infinityEl = qs('.number-value');
  if (infinityEl && infinityEl.textContent.trim() === '∞') {
    infinityEl.style.cssText = 'display:inline-block;animation:infinityBreath 3s ease-in-out infinite;';
    var infStyle = document.createElement('style');
    infStyle.textContent = '@keyframes infinityBreath{0%,100%{transform:scale(1);opacity:0.7;}50%{transform:scale(1.15);opacity:1;}}';
    document.head.appendChild(infStyle);
  }
  /* ============================================================
     ABOUT SLIDER LOGIC
  ============================================================ */
  var aboutSlider = qs('#aboutSlider');
  var slidePrev = qs('#aboutSliderPrev');
  var slideNext = qs('#aboutSliderNext');
  var dotsContainer = qs('#aboutSliderDots');

  if (aboutSlider && slidePrev && slideNext && dotsContainer) {
    var slides = qsa('.about-slide', aboutSlider);
    
    // Create dots
    slides.forEach(function(_, i) {
      var dot = document.createElement('div');
      dot.className = 'about-dot';
      if(i === 0) dot.classList.add('active');
      
      dot.addEventListener('click', function() {
        var slideWidth = slides[0].offsetWidth + parseInt(window.getComputedStyle(aboutSlider).gap || 0);
        aboutSlider.scrollTo({ left: slideWidth * i, behavior: 'smooth' });
      });
      dotsContainer.appendChild(dot);
    });

    var dots = qsa('.about-dot', dotsContainer);

    // Update dots on scroll
    aboutSlider.addEventListener('scroll', function() {
      // Find current active slide
      var slideWidth = slides[0].offsetWidth;
      var index = Math.round(aboutSlider.scrollLeft / slideWidth);
      
      dots.forEach(function(d, i) {
        if(i === index) d.classList.add('active');
        else d.classList.remove('active');
      });
    }, { passive: true });

    // Prev / Next logic
    slidePrev.addEventListener('click', function() {
      var slideWidth = slides[0].offsetWidth + parseInt(window.getComputedStyle(aboutSlider).gap || 0);
      aboutSlider.scrollBy({ left: -slideWidth, behavior: 'smooth' });
    });

    slideNext.addEventListener('click', function() {
      var slideWidth = slides[0].offsetWidth + parseInt(window.getComputedStyle(aboutSlider).gap || 0);
      aboutSlider.scrollBy({ left: slideWidth, behavior: 'smooth' });
    });
  }

})();
