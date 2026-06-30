/* ============================================================
   Sonix — Interactions
   Loader, nav, theme, reveal, counters, typing, player,
   carousel, faq, newsletter, particles, cursor, ripple, etc.
   ============================================================ */
(() => {
  'use strict';

  /* ---------- Loading screen ---------- */
  window.addEventListener('load', () => {
    setTimeout(() => document.getElementById('loader')?.classList.add('hide'), 600);
  });

  /* ---------- Theme toggle ---------- */
  const themeToggle = document.getElementById('themeToggle');
  const savedTheme = localStorage.getItem('sonix-theme');
  if (savedTheme === 'light') document.documentElement.setAttribute('data-theme', 'light');
  themeToggle?.addEventListener('click', () => {
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    document.documentElement.setAttribute('data-theme', isLight ? 'dark' : 'light');
    localStorage.setItem('sonix-theme', isLight ? 'dark' : 'light');
    themeToggle.querySelector('i').className = isLight ? 'fa-solid fa-moon' : 'fa-solid fa-sun';
  });

  /* ---------- Mobile nav ---------- */
  const burger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  burger?.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    burger.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
  });
  navLinks?.querySelectorAll('a').forEach(a =>
    a.addEventListener('click', () => {
      navLinks.classList.remove('open');
      burger.classList.remove('open');
    })
  );

  /* ---------- Navbar scrolled state + scroll progress + back top ---------- */
  const navbar = document.getElementById('navbar');
  const progress = document.getElementById('scrollProgress');
  const backTop = document.getElementById('backTop');
  const onScroll = () => {
    const y = window.scrollY;
    navbar?.classList.toggle('scrolled', y > 30);
    backTop?.classList.toggle('show', y > 500);
    const h = document.documentElement.scrollHeight - window.innerHeight;
    if (progress) progress.style.width = (y / h) * 100 + '%';
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  backTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* ---------- Active section highlight ---------- */
  const sections = document.querySelectorAll('main section[id]');
  const linkMap = new Map();
  document.querySelectorAll('.nav-link').forEach(l => linkMap.set(l.getAttribute('href').slice(1), l));
  const navObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        linkMap.get(e.target.id)?.classList.add('active');
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach(s => navObs.observe(s));

  /* ---------- Reveal on scroll ---------- */
  const revealObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); revealObs.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

  /* ---------- Counter animation ---------- */
  const counters = document.querySelectorAll('[data-count]');
  const countObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target, target = +el.dataset.count;
      let n = 0, step = Math.max(1, target / 60);
      const tick = () => { n += step; if (n >= target) { el.textContent = target + '+'; return; } el.textContent = Math.floor(n); requestAnimationFrame(tick); };
      tick(); countObs.unobserve(el);
    });
  }, { threshold: 0.4 });
  counters.forEach(c => countObs.observe(c));

  /* ---------- Typing rotator ---------- */
  const typed = document.getElementById('typed');
  const words = ['everyone', 'every mood', 'every moment', 'you'];
  let wi = 0, ci = 0, deleting = false;
  const type = () => {
    if (!typed) return;
    const w = words[wi];
    typed.textContent = w.substring(0, ci);
    if (!deleting && ci < w.length) ci++;
    else if (deleting && ci > 0) ci--;
    else { deleting = !deleting; if (!deleting) wi = (wi + 1) % words.length; setTimeout(type, 900); return; }
    setTimeout(type, deleting ? 60 : 110);
  };
  type();

  /* ---------- Ripple effect ---------- */
  document.querySelectorAll('.ripple').forEach(btn => {
    btn.addEventListener('click', e => {
      const r = document.createElement('span');
      r.className = 'ripple-wave';
      const rect = btn.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      r.style.width = r.style.height = size + 'px';
      r.style.left = (e.clientX - rect.left - size / 2) + 'px';
      r.style.top = (e.clientY - rect.top - size / 2) + 'px';
      btn.appendChild(r);
      setTimeout(() => r.remove(), 600);
    });
  });

  /* ---------- Card tilt (hero player) ---------- */
  document.querySelectorAll('[data-tilt]').forEach(host => {
    const card = host.querySelector('.player-card');
    if (!card) return;
    host.addEventListener('mousemove', e => {
      const r = host.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateZ(0)`;
    });
    host.addEventListener('mouseleave', () => card.style.transform = '');
  });

  /* ---------- Data: playlists/artists/features/testimonials/faq ---------- */
  const playlists = [
    { title: 'Today\'s Top Hits', sub: 'Sonix • 4.2M followers', badge: 'New', img: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=500&q=80' },
    { title: 'RapCaviar', sub: 'The world of hip-hop', badge: 'Hot', img: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=500&q=80' },
    { title: 'Chill Vibes', sub: 'Lo-fi & ambient', badge: 'Chill', img: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=500&q=80' },
    { title: 'Indie Mix', sub: 'Discover indie gems', badge: 'Indie', img: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=500&q=80' },
    { title: 'Workout Power', sub: 'Pump it up', badge: 'Sport', img: 'https://images.unsplash.com/photo-1517438476312-10d79c077509?w=500&q=80' },
    { title: 'Bollywood Beats', sub: 'Featuring Sitaare Ikkis', badge: 'Featured', img: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=500&q=80' },
    { title: 'Jazz Lounge', sub: 'Smooth & timeless', badge: 'Jazz', img: 'https://images.unsplash.com/photo-1415201364774-f6f0bb35f28f?w=500&q=80' },
    { title: 'Focus Flow', sub: 'Deep work tracks', badge: 'Focus', img: 'https://images.unsplash.com/photo-1483821120554-c1cd64dabd61?w=500&q=80' }
  ];
  const plGrid = document.getElementById('playlistGrid');
  playlists.forEach(p => {
    const el = document.createElement('article');
    el.className = 'pl-card reveal';
    el.dataset.reveal = 'fade-up';
    el.innerHTML = `
      <div class="pl-cover">
        <span class="pl-badge">${p.badge}</span>
        <img src="${p.img}" alt="${p.title}" loading="lazy" />
        <button class="pl-play" aria-label="Play ${p.title}"><i class="fa-solid fa-play"></i></button>
      </div>
      <p class="pl-title">${p.title}</p>
      <p class="pl-sub">${p.sub}</p>`;
    plGrid.appendChild(el);
    revealObs.observe(el);
  });

  const artists = [
    { name: 'Aurora Vale', listeners: '32.4M monthly', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80' },
    { name: 'Kai Mercer', listeners: '18.9M monthly', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80' },
    { name: 'Luna Reyes', listeners: '45.1M monthly', img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80' },
    { name: 'Theo Park', listeners: '12.3M monthly', img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80' },
    { name: 'Mira Chen', listeners: '27.8M monthly', img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80' },
    { name: 'Jonah Cole', listeners: '9.6M monthly', img: 'https://images.unsplash.com/photo-1463453091185-61582044d556?w=400&q=80' }
  ];
  const arGrid = document.getElementById('artistGrid');
  artists.forEach(a => {
    const el = document.createElement('article');
    el.className = 'artist reveal';
    el.dataset.reveal = 'fade-up';
    el.innerHTML = `
      <div class="artist-avatar">
        <img src="${a.img}" alt="${a.name}" loading="lazy" />
        <span class="verified" aria-label="Verified"><i class="fa-solid fa-check"></i></span>
      </div>
      <p class="artist-name">${a.name}</p>
      <p class="artist-listeners">${a.listeners}</p>
      <button class="follow">Follow</button>`;
    arGrid.appendChild(el);
    revealObs.observe(el);
  });
  document.querySelectorAll('.follow').forEach(b => b.addEventListener('click', () => {
    b.classList.toggle('active');
    b.textContent = b.classList.contains('active') ? 'Following' : 'Follow';
  }));

  const features = [
    { i: 'fa-cloud-arrow-down', t: 'Offline Listening', d: 'Save tracks to listen anywhere — no signal, no problem.' },
    { i: 'fa-waveform-lines', t: 'Lossless Audio', d: 'Studio-grade 24-bit / 192kHz on every supported device.' },
    { i: 'fa-wand-magic-sparkles', t: 'AI Recommendations', d: 'A taste model that learns from every play, skip and like.' },
    { i: 'fa-podcast', t: 'Podcasts & Shows', d: '5M+ exclusive shows from creators around the world.' },
    { i: 'fa-closed-captioning', t: 'Real-time Lyrics', d: 'Synced word-by-word lyrics in 60+ languages.' },
    { i: 'fa-arrows-rotate', t: 'Cross-platform Sync', d: 'Pick up exactly where you left off across every device.' }
  ];
  const fGrid = document.getElementById('featureGrid');
  features.forEach(f => {
    const el = document.createElement('article');
    el.className = 'feature reveal';
    el.dataset.reveal = 'fade-up';
    el.innerHTML = `<div class="feature-icon"><i class="fa-solid ${f.i}"></i></div><h3>${f.t}</h3><p>${f.d}</p>`;
    fGrid.appendChild(el);
    revealObs.observe(el);
  });

  /* ---------- Carousel ---------- */
  const testimonials = [
    { q: 'Sonix completely replaced my old streaming app. The AI mixes are uncanny — like a friend who knows my taste.', n: 'Priya S.', r: 'Product designer', img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80' },
    { q: 'Lossless on the commute is a game changer. I hear things in my favorite tracks I never noticed before.', n: 'Marcus L.', r: 'Audio engineer', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80' },
    { q: 'The interface is the cleanest I\'ve used. Everything just feels fast and intentional.', n: 'Ava K.', r: 'Software engineer', img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&q=80' },
    { q: 'Family plan with kid-safe mode is exactly what we needed. Worth every cent.', n: 'Diego R.', r: 'Dad of three', img: 'https://images.unsplash.com/photo-1463453091185-61582044d556?w=200&q=80' }
  ];
  const track = document.getElementById('carouselTrack');
  const dots = document.getElementById('dots');
  testimonials.forEach((t, i) => {
    const s = document.createElement('div');
    s.className = 'slide';
    s.innerHTML = `<div class="t-card glass">
      <div class="t-stars">${'★'.repeat(5)}</div>
      <p class="t-quote">"${t.q}"</p>
      <div class="t-user"><img src="${t.img}" alt="${t.n}" loading="lazy"/><div><p class="t-name">${t.n}</p><p class="t-role">${t.r}</p></div></div>
    </div>`;
    track.appendChild(s);
    const d = document.createElement('button');
    d.className = 'dot' + (i === 0 ? ' active' : '');
    d.setAttribute('aria-label', `Slide ${i + 1}`);
    d.addEventListener('click', () => go(i));
    dots.appendChild(d);
  });
  let idx = 0;
  const go = i => {
    idx = (i + testimonials.length) % testimonials.length;
    track.style.transform = `translateX(-${idx * 100}%)`;
    dots.querySelectorAll('.dot').forEach((d, k) => d.classList.toggle('active', k === idx));
  };
  document.getElementById('prevSlide').addEventListener('click', () => go(idx - 1));
  document.getElementById('nextSlide').addEventListener('click', () => go(idx + 1));
  let auto = setInterval(() => go(idx + 1), 6000);
  document.getElementById('carousel').addEventListener('mouseenter', () => clearInterval(auto));
  document.getElementById('carousel').addEventListener('mouseleave', () => auto = setInterval(() => go(idx + 1), 6000));

  /* ---------- FAQ ---------- */
  const faqs = [
    { q: 'Can I cancel my subscription anytime?', a: 'Yes. You can cancel from your account settings in one click — no calls, no forms.' },
    { q: 'Does Sonix support offline listening?', a: 'All Premium plans include unlimited offline downloads on up to 5 devices.' },
    { q: 'Is lossless audio really included?', a: 'Yes. Every Premium tier streams in 24-bit lossless quality on supported devices.' },
    { q: 'Can I share my plan with family?', a: 'The Family plan supports up to 6 accounts living at the same address.' },
    { q: 'Which devices are supported?', a: 'iOS, Android, Windows, macOS, web, smart speakers, TVs, cars and most wearables.' }
  ];
  const faqList = document.getElementById('faqList');
  faqs.forEach((f, i) => {
    const el = document.createElement('div');
    el.className = 'faq-item reveal';
    el.dataset.reveal = 'fade-up';
    el.innerHTML = `<button class="faq-q" aria-expanded="false">${f.q}<i class="fa-solid fa-plus"></i></button><div class="faq-a"><p>${f.a}</p></div>`;
    faqList.appendChild(el);
    revealObs.observe(el);
    el.querySelector('.faq-q').addEventListener('click', () => {
      const open = el.classList.toggle('open');
      el.querySelector('.faq-q').setAttribute('aria-expanded', open);
    });
  });

  /* ---------- Newsletter ---------- */
  const form = document.getElementById('newsletterForm');
  const msg = document.getElementById('formMsg');
  form?.addEventListener('submit', e => {
    e.preventDefault();
    const email = document.getElementById('emailInput').value.trim();
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    msg.textContent = ok ? '🎉 Subscribed! Check your inbox for a welcome mix.' : 'Please enter a valid email address.';
    msg.className = 'form-msg ' + (ok ? 'ok' : 'err');
    if (ok) form.reset();
  });

  /* ---------- Audio player + playlist ---------- */
  const audio = document.getElementById('audio');
  const playBtn = document.getElementById('playBtn');
  const seek = document.getElementById('seek');
  const playDemo = document.getElementById('playDemo');
  const trackTitle = document.getElementById('trackTitle');
  const trackArtist = document.getElementById('trackArtist');
  const prevTrack = document.getElementById('prevTrack');
  const nextTrack = document.getElementById('nextTrack');

  const playlist = [
    { title: 'Aaj Phir', artist: 'Hate Story 2', src: 'assets/music/aaj-phir.mp3' },
    { title: 'Be Intehaan', artist: 'Race 2', src: 'assets/music/be-intehaan.mp3' },
    { title: 'Toota Jo Kabhi Taara', artist: 'Atif Aslam', src: 'assets/music/toota-jo-kabhi-taara.mp3' },
    { title: 'A Catalyst Thought', artist: 'Pagglait', src: 'assets/music/catalyst-thought.mp3' }
  ];
  let trackIdx = 0;
  const loadTrack = (i, autoplay = false) => {
    trackIdx = (i + playlist.length) % playlist.length;
    const t = playlist[trackIdx];
    audio.src = t.src;
    if (trackTitle) trackTitle.textContent = t.title;
    if (trackArtist) trackArtist.textContent = t.artist;
    if (autoplay) audio.play().catch(() => {});
  };
  loadTrack(0);

  const setIcon = playing => {
    const ic = playing ? 'fa-pause' : 'fa-play';
    playBtn.innerHTML = `<i class="fa-solid ${ic}"></i>`;
  };
  const toggle = () => audio.paused ? audio.play() : audio.pause();
  playBtn?.addEventListener('click', toggle);
  playDemo?.addEventListener('click', toggle);
  prevTrack?.addEventListener('click', () => loadTrack(trackIdx - 1, true));
  nextTrack?.addEventListener('click', () => loadTrack(trackIdx + 1, true));
  audio?.addEventListener('ended', () => loadTrack(trackIdx + 1, true));
  audio?.addEventListener('play', () => setIcon(true));
  audio?.addEventListener('pause', () => setIcon(false));
  audio?.addEventListener('timeupdate', () => {
    if (audio.duration) seek.value = (audio.currentTime / audio.duration) * 100;
  });
  seek?.addEventListener('input', () => {
    if (audio.duration) audio.currentTime = (seek.value / 100) * audio.duration;
  });

  /* ---------- Custom cursor ---------- */
  const dot = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  if (window.matchMedia('(min-width:901px)').matches) {
    let rx = 0, ry = 0, dx = 0, dy = 0;
    document.addEventListener('mousemove', e => {
      dx = e.clientX; dy = e.clientY;
      dot.style.transform = `translate(${dx - 3}px,${dy - 3}px)`;
    });
    const animate = () => {
      rx += (dx - rx) * 0.15; ry += (dy - ry) * 0.15;
      ring.style.transform = `translate(${rx - 18}px,${ry - 18}px)`;
      requestAnimationFrame(animate);
    };
    animate();
    document.querySelectorAll('a,button,input,.pl-card,.artist,.plan,.feature').forEach(el => {
      el.addEventListener('mouseenter', () => ring.classList.add('hover'));
      el.addEventListener('mouseleave', () => ring.classList.remove('hover'));
    });
  }

  /* ---------- Mouse parallax on blobs ---------- */
  const blobs = document.querySelectorAll('.blob');
  document.addEventListener('mousemove', e => {
    const x = (e.clientX / window.innerWidth - 0.5);
    const y = (e.clientY / window.innerHeight - 0.5);
    blobs.forEach((b, i) => {
      const f = (i + 1) * 14;
      b.style.translate = `${x * f}px ${y * f}px`;
    });
  });

  /* ---------- Particles ---------- */
  const canvas = document.getElementById('particles');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let parts = [];
    const resize = () => {
      canvas.width = window.innerWidth; canvas.height = window.innerHeight;
      const count = Math.min(70, Math.floor(window.innerWidth / 22));
      parts = Array.from({ length: count }, () => ({
        x: Math.random() * canvas.width, y: Math.random() * canvas.height,
        r: Math.random() * 1.6 + 0.4,
        vx: (Math.random() - 0.5) * 0.3, vy: (Math.random() - 0.5) * 0.3,
        a: Math.random() * 0.5 + 0.15
      }));
    };
    resize(); window.addEventListener('resize', resize);
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      parts.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(29,185,84,${p.a})`;
        ctx.fill();
      });
      requestAnimationFrame(draw);
    };
    draw();
  }
})();
