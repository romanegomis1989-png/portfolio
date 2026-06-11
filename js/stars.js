/**
 * stars-animated.js — Pluie de traînées lumineuses animées
 */
(function () {
  let canvas = document.getElementById('starsCanvas');
  if (!canvas) {
    canvas = document.createElement('canvas');
    canvas.id = 'starsCanvas';
    document.body.prepend(canvas);
  }

  canvas.style.position = 'fixed';
  canvas.style.top = '0'; canvas.style.left = '0';
  canvas.style.width = '100%'; canvas.style.height = '100%';
  canvas.style.zIndex = '0'; canvas.style.pointerEvents = 'none';

  const style = document.createElement('style');
  style.textContent = `
    #starsCanvas { position: fixed; inset: 0; z-index: 0; pointer-events: none; }
    section, footer { position: relative; z-index: 1; }
    #navbar { z-index: 100 !important; }
    #scroll-top { z-index: 200 !important; }
    .mobile-menu { z-index: 99 !important; }
  `;
  document.head.appendChild(style);

  const ctx = canvas.getContext('2d');
  let W, H, drops = [], stars = [];

  const COLORS = [
    '#002c78ff', '#c00080ff', '#007890ff',
    '#451584ff', '#8a4c00ff',
    '#62176aff', '#11540cff',
    '#98003fff', '#CC00AA',
    '#474747ff', '#717171ff',
  ];

  const DROP_COUNT = 60;
  const STAR_COUNT = 200;

  function rand(min, max) { return Math.random() * (max - min) + min; }

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  function makeDrop() {
    const len = rand(10, 100);
    return {
      x:     rand(0, W),
      y:     rand(-H, 0),         // démarre hors écran en haut
      len,
      speed: rand(3.8, 5.5),
      color: COLORS[Math.floor(rand(0, COLORS.length))],
      alpha: rand(0.5, 1.0),
      glow:  rand(4, 14),
      dotR:  rand(1, 3),
    };
  }

  function initDrops() {
    drops = [];
    for (let i = 0; i < DROP_COUNT; i++) {
      const d = makeDrop();
      d.y = rand(-H, H); // positions initiales réparties
      drops.push(d);
    }
  }

  function initStars() {
    stars = [];
    for (let i = 0; i < STAR_COUNT; i++) {
      stars.push({
        x: rand(0, W), y: rand(0, H),
        r: rand(0.3, 1.4),
        alpha: rand(0.2, 0.8),
        twinkleOffset: rand(0, Math.PI * 2),
        twinkleSpeed:  rand(0.01, 0.04),
      });
    }
  }

  let t = 0;

  function draw() {
    // Fond noir avec légère persistance pour les traînes
    ctx.fillStyle = 'rgba(0,0,0,0.18)';
    ctx.fillRect(0, 0, W, H);

    // Étoiles statiques scintillantes
    stars.forEach(s => {
      const a = s.alpha * (0.5 + 0.5 * Math.sin(t * s.twinkleSpeed + s.twinkleOffset));
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = '#FFFFFF';
      ctx.globalAlpha = a;
      ctx.fill();
      ctx.globalAlpha = 1;
    });

    // Traînées
    drops.forEach(d => {
      // Traîne (ligne du haut vers le bas)
      const grad = ctx.createLinearGradient(d.x, d.y - d.len, d.x, d.y);
      grad.addColorStop(0, 'transparent');
      grad.addColorStop(1, d.color);

      ctx.save();
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.2;
      ctx.globalAlpha = d.alpha;
      ctx.shadowColor = d.color;
      ctx.shadowBlur = d.glow;
      ctx.beginPath();
      ctx.moveTo(d.x, d.y - d.len);
      ctx.lineTo(d.x, d.y);
      ctx.stroke();

      // Point lumineux en bas
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.dotR, 0, Math.PI * 2);
      ctx.fillStyle = d.color;
      ctx.globalAlpha = d.alpha;
      ctx.shadowBlur = d.glow * 2;
      ctx.fill();

      // Halo du point
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.dotR * 2.5, 0, Math.PI * 2);
      ctx.fillStyle = d.color;
      ctx.globalAlpha = d.alpha * 0.15;
      ctx.fill();

      ctx.restore();

      // Mouvement
      d.y += d.speed;
      if (d.y - d.len > H) {
        Object.assign(d, makeDrop());
        d.y = -d.len;
      }
    });

    t++;
    requestAnimationFrame(draw);
  }

  window.addEventListener('resize', () => { resize(); initDrops(); initStars(); });

  resize();
  initDrops();
  initStars();
  draw();
})();
