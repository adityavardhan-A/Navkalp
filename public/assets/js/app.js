/* ===== Navkalp — premium motion engine (v2) =====
   preloader · Three.js brand particles · Lenis · GSAP scrollytelling · split-text ·
   scroll progress · cursor spotlight · magnetic · counters · before/after · image guard. */
(function () {
  var WHATSAPP = '918839688659';
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- split text into word spans (for [data-split] plain headings) ---------- */
  function splitWords(el) {
    var txt = el.textContent.trim();
    el.classList.add('split');
    el.innerHTML = '<span class="ln">' + txt.split(/\s+/).map(function (w) {
      return '<span class="wd">' + w + '</span>';
    }).join(' ') + '</span>';
  }
  document.querySelectorAll('[data-split]').forEach(splitWords);

  /* ---------- preloader ---------- */
  function preloader() {
    var pl = document.querySelector('.preload'); if (!pl) return finish();
    var pct = pl.querySelector('.pct'); var n = 0;
    var t = setInterval(function () {
      n += Math.max(1, Math.round((100 - n) * 0.12));
      if (n >= 100) { n = 100; clearInterval(t); setTimeout(finish, 250); }
      if (pct) pct.textContent = n + '%';
    }, 55);
    function finish() { pl.classList.add('done'); document.body.classList.remove('lock'); kickHero(); }
  }
  function kickHero() {
    if (!window.gsap) { document.querySelectorAll('.rv,.wd,.ch').forEach(function (e) { e.style.opacity = 1; e.style.transform = 'none'; }); return; }
    var gsap = window.gsap, tl = gsap.timeline();
    tl.to('.hero .wd, .hero-cine .wd', { yPercent: 0, duration: 1, ease: 'power4.out', stagger: 0.06 })
      .from('.hero .doc .frame', { clipPath: 'inset(100% 0 0 0)', scale: 1.1, duration: 1.1, ease: 'power3.out' }, 0.2)
      .from('.hero .doc .chip', { opacity: 0, y: 30, scale: 0.8, duration: 0.7, ease: 'back.out(1.6)', stagger: 0.12 }, 0.7)
      .from('.hero .doc .badge', { opacity: 0, scale: 0, duration: 0.5, ease: 'back.out(2)' }, 0.9)
      .to('.hero .rv, .hero-cine .rv', { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.1 }, 0.4);
  }

  /* ---------- WebGL brand particles ---------- */
  function webgl() {
    if (reduce || !window.THREE) return;
    var c = document.getElementById('webgl'); if (!c) return;
    var THREE = window.THREE, r;
    try { r = new THREE.WebGLRenderer({ canvas: c, antialias: true, alpha: true }); } catch (e) { return; }
    r.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2)); r.setSize(innerWidth, innerHeight);
    var scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, 0.1, 100); cam.position.z = 16;
    var N = Math.min(1700, Math.floor(innerWidth * innerHeight / 1250));
    var pos = new Float32Array(N * 3), col = new Float32Array(N * 3);
    var pal = [[0.16, 0.64, 0.90], [0.52, 0.78, 0.24], [1.0, 0.82, 0.10]]; // blue, green, gold
    for (var i = 0; i < N; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 44; pos[i * 3 + 1] = (Math.random() - 0.5) * 27; pos[i * 3 + 2] = (Math.random() - 0.5) * 30;
      var p = pal[i % 3]; col[i * 3] = p[0]; col[i * 3 + 1] = p[1]; col[i * 3 + 2] = p[2];
    }
    var geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    var pts = new THREE.Points(geo, new THREE.PointsMaterial({ size: 0.085, vertexColors: true, transparent: true, opacity: 0.82, blending: THREE.AdditiveBlending, depthWrite: false }));
    scene.add(pts);
    var mx = 0, my = 0, sN = 0;
    addEventListener('pointermove', function (e) { mx = (e.clientX / innerWidth) * 2 - 1; my = (e.clientY / innerHeight) * 2 - 1; });
    addEventListener('scroll', function () { var m = document.documentElement.scrollHeight - innerHeight; sN = m > 0 ? scrollY / m : 0; }, { passive: true });
    var cl = new THREE.Clock();
    (function loop() {
      var dt = cl.getDelta();
      pts.rotation.y += dt * 0.025; pts.rotation.z += dt * 0.006;
      cam.position.x += (mx * 2.4 - cam.position.x) * 0.04; cam.position.y += (-my * 1.7 - cam.position.y) * 0.04;
      cam.position.z = 16 - sN * 8; cam.lookAt(0, 0, 0);
      r.render(scene, cam); requestAnimationFrame(loop);
    })();
    addEventListener('resize', function () { r.setSize(innerWidth, innerHeight); cam.aspect = innerWidth / innerHeight; cam.updateProjectionMatrix(); });
  }

  /* ---------- Lenis smooth scroll ---------- */
  function smooth() {
    if (!window.Lenis || reduce) return;
    var l = new window.Lenis({ duration: 1.1, smoothWheel: true });
    (function raf(t) { l.raf(t); requestAnimationFrame(raf); })();
    if (window.ScrollTrigger) l.on('scroll', window.ScrollTrigger.update);
  }

  /* ---------- GSAP scroll animations ---------- */
  function gsapInit() {
    if (!window.gsap) { document.querySelectorAll('.rv,.wd').forEach(function (e) { e.style.opacity = 1; e.style.transform = 'none'; }); return; }
    var gsap = window.gsap; if (window.ScrollTrigger) gsap.registerPlugin(window.ScrollTrigger);
    gsap.utils.toArray('.rv').forEach(function (el) {
      if (el.closest('.hero, .hero-cine')) return;
      gsap.to(el, { opacity: 1, y: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 86%', toggleActions: 'play none none reverse' } });
    });
    gsap.utils.toArray('[data-split]').forEach(function (el) {
      if (el.closest('.hero, .hero-cine')) return;
      gsap.to(el.querySelectorAll('.wd'), { yPercent: 0, duration: 0.9, ease: 'power4.out', stagger: 0.04, scrollTrigger: { trigger: el, start: 'top 85%' } });
    });
    gsap.utils.toArray('[data-stagger]').forEach(function (g) {
      gsap.from(g.children, { opacity: 0, y: 48, scale: 0.94, duration: 0.85, ease: 'back.out(1.3)', stagger: 0.09, scrollTrigger: { trigger: g, start: 'top 82%' } });
    });
    if (window.ScrollTrigger) {
      gsap.utils.toArray('[data-parallax]').forEach(function (el) {
        gsap.to(el, { yPercent: -(parseFloat(el.dataset.parallax) || 14), ease: 'none', scrollTrigger: { trigger: el.closest('section') || el, start: 'top bottom', end: 'bottom top', scrub: true } });
      });
      var track = document.querySelector('.htrack');
      if (track) {
        var dist = track.scrollWidth - innerWidth + 80;
        if (dist > 0) gsap.to(track, { x: -dist, ease: 'none', scrollTrigger: { trigger: '.hwrap', start: 'top 12%', end: '+=' + dist, scrub: 1, pin: true, anticipatePin: 1 } });
      }
      gsap.utils.toArray('[data-grow]').forEach(function (el) {
        gsap.fromTo(el, { scale: 0.92, opacity: 0.4 }, { scale: 1, opacity: 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top 90%', end: 'top 50%', scrub: true } });
      });
      // clean clip-path "curtain" reveal for feature media
      gsap.utils.toArray('.media,.ba,.cta').forEach(function (el) {
        gsap.fromTo(el, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0% 0 0% 0)', duration: 1.2, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 86%' } });
      });
      // service-card images clip up as their row staggers in
      gsap.utils.toArray('.card .ph').forEach(function (ph) {
        gsap.fromTo(ph, { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: 1, ease: 'power3.out', scrollTrigger: { trigger: ph, start: 'top 90%' } });
      });
    }
  }

  /* ---------- scroll progress + cursor spotlight ---------- */
  function ui() {
    var bar = document.querySelector('.progress');
    if (bar) addEventListener('scroll', function () { var m = document.documentElement.scrollHeight - innerHeight; bar.style.width = (m > 0 ? (scrollY / m) * 100 : 0) + '%'; }, { passive: true });
    var sp = document.querySelector('.spotlight');
    if (sp && !reduce && matchMedia('(pointer:fine)').matches) {
      var x = innerWidth / 2, y = innerHeight / 2, tx = x, ty = y;
      addEventListener('pointermove', function (e) { tx = e.clientX; ty = e.clientY; });
      (function loop() { x += (tx - x) * 0.12; y += (ty - y) * 0.12; sp.style.left = x + 'px'; sp.style.top = y + 'px'; requestAnimationFrame(loop); })();
    } else if (sp) sp.style.display = 'none';
  }

  /* ---------- counters ---------- */
  function counters() {
    function run(el) {
      var target = parseFloat(el.dataset.count) || 0, suf = el.dataset.suffix || '', s = null, d = 1700;
      (function step(t) { if (!s) s = t; var p = Math.min((t - s) / d, 1); el.textContent = Math.floor((1 - Math.pow(1 - p, 3)) * target).toLocaleString() + suf; if (p < 1) requestAnimationFrame(step); else el.textContent = target.toLocaleString() + suf; })(performance.now());
    }
    var els = document.querySelectorAll('[data-count]');
    if ('IntersectionObserver' in window) { var io = new IntersectionObserver(function (en) { en.forEach(function (e) { if (e.isIntersecting) { run(e.target); io.unobserve(e.target); } }); }, { threshold: 0.5 }); els.forEach(function (e) { io.observe(e); }); }
    else els.forEach(run);
  }

  /* ---------- magnetic + tilt ---------- */
  function magnetics() {
    if (reduce) return;
    document.querySelectorAll('.mag').forEach(function (el) {
      el.addEventListener('pointermove', function (e) { var r = el.getBoundingClientRect(); el.style.transform = 'translate(' + (e.clientX - r.left - r.width / 2) * 0.3 + 'px,' + (e.clientY - r.top - r.height / 2) * 0.4 + 'px)'; });
      el.addEventListener('pointerleave', function () { el.style.transform = 'translate(0,0)'; });
    });
    document.querySelectorAll('[data-tilt]').forEach(function (el) {
      el.addEventListener('pointermove', function (e) { var r = el.getBoundingClientRect(), px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5; el.style.transform = 'perspective(800px) rotateY(' + px * 8 + 'deg) rotateX(' + (-py * 8) + 'deg) translateY(-6px)'; });
      el.addEventListener('pointerleave', function () { el.style.transform = ''; });
    });
  }

  /* ---------- before/after ---------- */
  function beforeAfter() {
    document.querySelectorAll('.ba').forEach(function (ba) {
      var after = ba.querySelector('.after'), handle = ba.querySelector('.handle'), down = false;
      function set(x) { var r = ba.getBoundingClientRect(), p = Math.max(0, Math.min(1, (x - r.left) / r.width)); after.style.clipPath = 'inset(0 0 0 ' + (p * 100) + '%)'; handle.style.left = (p * 100) + '%'; }
      ba.addEventListener('pointerdown', function (e) { down = true; set(e.clientX); });
      addEventListener('pointerup', function () { down = false; });
      ba.addEventListener('pointermove', function (e) { if (down) set(e.clientX); });
    });
  }

  /* ---------- living, interactive nav ---------- */
  function navHide() {
    var nav = document.querySelector('.nav'); if (!nav) return;
    // shimmer sweep layer (behind content)
    if (!nav.querySelector('.sheen')) { var sh = document.createElement('div'); sh.className = 'sheen'; sh.innerHTML = '<i></i>'; nav.insertBefore(sh, nav.firstChild); }
    // live "Open now" status before the book button
    var book = nav.querySelector('.btn-grad');
    if (book && !nav.querySelector('.livedot')) { var d = document.createElement('span'); d.className = 'livedot'; d.innerHTML = '<i></i>Open now'; nav.insertBefore(d, book); }
    // sliding highlight pill that follows hover, springs back to active
    var links = nav.querySelector('.links');
    if (links) {
      var ind = document.createElement('span'); ind.className = 'navind'; links.appendChild(ind);
      var active = links.querySelector('a.active') || links.querySelector('a');
      function moveTo(a) { if (!a || !a.offsetWidth) { ind.style.opacity = '0'; return; } ind.style.left = a.offsetLeft + 'px'; ind.style.width = a.offsetWidth + 'px'; ind.style.opacity = '1'; }
      setTimeout(function () { moveTo(active); }, 120);
      links.querySelectorAll('a').forEach(function (a) { a.addEventListener('pointerenter', function () { moveTo(a); }); });
      links.addEventListener('pointerleave', function () { moveTo(active); });
      addEventListener('resize', function () { moveTo(active); });
      // magnetic links
      if (!reduce) links.querySelectorAll('a').forEach(function (a) {
        a.addEventListener('pointermove', function (e) { var r = a.getBoundingClientRect(); a.style.transform = 'translate(' + (e.clientX - r.left - r.width / 2) * 0.25 + 'px,' + (e.clientY - r.top - r.height / 2) * 0.35 + 'px)'; });
        a.addEventListener('pointerleave', function () { a.style.transform = ''; });
      });
    }
    // condense on scroll (stays visible so the motion always shows)
    addEventListener('scroll', function () { nav.classList.toggle('scrolled', scrollY > 40); }, { passive: true });
    // mobile menu
    var mb = nav.querySelector('.menu-btn');
    if (mb && links) mb.addEventListener('click', function () { links.classList.toggle('open'); });
  }

  /* ---------- lead form ---------- */
  function lead() {
    document.querySelectorAll('form[data-lead]').forEach(function (f) {
      f.addEventListener('submit', function (e) {
        e.preventDefault();
        var v = function (n) { var x = f.querySelector('[name=' + n + ']'); return x ? x.value : ''; };
        window.open('https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent('Hi Navkalp Physiotherapy! I want to book an assessment.\n\nName: ' + v('name') + '\nPhone: ' + v('phone') + '\nConcern: ' + v('concern')), '_blank');
      });
    });
  }

  /* ---------- use only local, people-free imagery (no external stock people) ---------- */
  function localImages() {
    document.querySelectorAll('img[src*="images.unsplash.com"]').forEach(function (img) {
      var fb = (img.getAttribute('data-fallback') || '').split(',')[0].trim();
      if (fb) img.src = fb;
    });
  }

  /* ---------- replace emojis with clean line icons (premium) ---------- */
  function deEmoji() {
    var I = {
      medal: '<circle cx="12" cy="14" r="6"/><path d="M9 3l3 6 3-6"/>',
      target: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.4"/>',
      chart: '<path d="M4 4v16h16"/><path d="M7 15l4-4 3 2 5-6"/>',
      pulse: '<path d="M3 12h4l2-6 4 12 2-6h6"/>',
      spark: '<path d="M12 3l1.6 7.4L21 12l-7.4 1.6L12 21l-1.6-7.4L3 12l7.4-1.6z"/>',
      home: '<path d="M4 11l8-7 8 7"/><path d="M6 10v10h12V10"/>',
      heart: '<path d="M12 20C4 14 4 7 8.5 7c2.5 0 3.5 2 3.5 2s1-2 3.5-2C20 7 20 14 12 20z"/>',
      plus: '<circle cx="12" cy="12" r="8"/><path d="M12 8v8M8 12h8"/>',
      spine: '<circle cx="12" cy="4" r="1.3" fill="currentColor" stroke="none"/><circle cx="12" cy="8.5" r="1.5" fill="currentColor" stroke="none"/><circle cx="12" cy="13" r="1.6" fill="currentColor" stroke="none"/><circle cx="12" cy="17.5" r="1.4" fill="currentColor" stroke="none"/><circle cx="12" cy="21" r="1.2" fill="currentColor" stroke="none"/>',
      pin: '<path d="M12 21s-7-6.5-7-11.5a7 7 0 0114 0C19 14.5 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.3"/>',
      phone: '<path d="M6 3h3l1.5 5-2 1.5c1 2.5 3.5 5 6 6l1.5-2 5 1.5V18a2 2 0 01-2 2C10 20 4 14 4 5a2 2 0 012-2z"/>',
      mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
      clock: '<circle cx="12" cy="12" r="8"/><path d="M12 7v5l3.5 2"/>',
      cap: '<path d="M3 8l9-4 9 4-9 4z"/><path d="M7 10v5c0 0 2 2 5 2s5-2 5-2v-5"/>'
    };
    var M = { '🏅': 'medal', '★': 'medal', '🎯': 'target', '🔍': 'target', '🏸': 'target', '📈': 'chart', '📊': 'chart', '🧠': 'pulse', '⚡': 'pulse', '🏃': 'pulse', '🦴': 'spine', '✋': 'plus', '🩹': 'plus', '✨': 'spark', '🏠': 'home', '💙': 'heart', '📍': 'pin', '📞': 'phone', '✉️': 'mail', '✉': 'mail', '🕒': 'clock', '🎓': 'cap' };
    // emoji ranges (deliberately KEEP ★ ✓ ✔ ◆ and → arrows)
    var EMO = '[\\u{1F000}-\\u{1FAFF}\\u{1F1E6}-\\u{1F1FF}\\u{FE0F}\\u{200D}\\u{25B6}\\u{25C0}\\u{23EF}\\u{23F5}\\u{23F8}\\u{2600}-\\u{2604}\\u{2606}-\\u{26FF}\\u{2700}-\\u{2712}\\u{2715}-\\u{27BF}\\u{2B00}-\\u{2BFF}]';
    var reOne = new RegExp(EMO, 'u'), reAll = new RegExp(EMO, 'gu');
    function svg(name) { return '<svg class="ic-svg" viewBox="0 0 24 24" aria-hidden="true">' + (I[name] || I.spark) + '</svg>'; }
    document.querySelectorAll('.ic,.bi,.feat-ic').forEach(function (el) {
      var t = (el.textContent || '').trim();
      if (M[t]) el.innerHTML = svg(M[t]);
      else if (reOne.test(t)) el.innerHTML = svg('spark'); // any unmapped emoji -> neutral icon
    });
    // hamburger menu button -> clean line icon
    document.querySelectorAll('.menu-btn').forEach(function (b) {
      b.innerHTML = '<svg class="ic-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
    });
    // final safety sweep: strip any residual emoji from every text node on the page
    try {
      var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null), nodes = [], nd;
      while ((nd = w.nextNode())) nodes.push(nd);
      nodes.forEach(function (node) {
        var tag = node.parentNode && node.parentNode.nodeName;
        if (tag === 'SCRIPT' || tag === 'STYLE') return;
        var v = node.nodeValue.replace(reAll, '');
        if (v !== node.nodeValue) node.nodeValue = v.replace(/\s{2,}/g, ' ');
      });
      document.querySelectorAll('.btn,.wa').forEach(function (b) { if (!b.children.length) b.textContent = b.textContent.replace(/^\s+/, ''); });
    } catch (e) {}
  }

  /* ---------- image guard (brand colours) ---------- */
  function guard() {
    function card(alt) {
      var l = encodeURIComponent(alt && alt.trim() ? alt.trim() : 'Navkalp Physiotherapy');
      return 'data:image/svg+xml;charset=utf-8,<svg xmlns="http://www.w3.org/2000/svg" width="900" height="640"><rect width="900" height="640" fill="%23eef4fb"/><circle cx="250" cy="470" r="260" fill="%231f7ae0" opacity="0.16"/><circle cx="700" cy="170" r="200" fill="%234e9e2e" opacity="0.16"/><text x="50%25" y="52%25" text-anchor="middle" font-family="Georgia,serif" font-size="38" font-weight="600" fill="%230f2238" opacity="0.7">' + l + '</text></svg>';
    }
    function fix(img) {
      var fb = img.getAttribute('data-fallback');
      if (fb) {
        var list = fb.split(',').map(function (s) { return s.trim(); }).filter(Boolean);
        var i = parseInt(img.dataset.fi || '0', 10);
        if (i < list.length) { img.dataset.fi = i + 1; img.src = list[i]; return; }
      }
      if (img.dataset.g) return; img.dataset.g = '1'; img.src = card(img.getAttribute('alt'));
    }
    document.querySelectorAll('img').forEach(function (img) { img.addEventListener('error', function () { fix(img); }); if (img.complete && img.naturalWidth === 0) fix(img); });
  }

  /* ---------- looping marquee (JS-driven so it always animates) ---------- */
  function marquee() {
    document.querySelectorAll('.marquee .row').forEach(function (row) {
      var rev = row.classList.contains('rev'), spd = rev ? 0.35 : -0.45;
      var half = row.scrollWidth / 2, x = rev ? -half : 0;
      function measure() { half = row.scrollWidth / 2; }
      addEventListener('load', measure); addEventListener('resize', measure);
      function step() {
        x += spd;
        if (!rev && x <= -half) x += half;
        if (rev && x >= 0) x -= half;
        row.style.transform = 'translate3d(' + x + 'px,0,0)';
        requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  }

  /* ---------- testimonials: duplicate the row so the marquee loops seamlessly ---------- */
  function testimonialLoop() {
    document.querySelectorAll('.ttrack').forEach(function (track) {
      if (track.dataset.dup) return; track.dataset.dup = '1';
      Array.prototype.slice.call(track.children).forEach(function (k) {
        var c = k.cloneNode(true); c.setAttribute('aria-hidden', 'true'); track.appendChild(c);
      });
    });
  }

  function year() { var y = document.getElementById('year'); if (y) y.textContent = new Date().getFullYear(); }

  function boot() {
    document.body.classList.add('lock');
    localImages(); deEmoji(); year(); guard(); navHide(); counters(); magnetics(); beforeAfter(); lead(); ui();
    smooth(); gsapInit(); marquee(); testimonialLoop(); preloader();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
