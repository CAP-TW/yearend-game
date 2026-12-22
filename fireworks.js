(function () {
  if (document.getElementById('partyCanvas')) return;
  const canvas = document.createElement('canvas');
  canvas.id = 'partyCanvas';
  canvas.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:0;';
  document.body.prepend(canvas);

  const ctx = canvas.getContext('2d');
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const ambientParticles = Array.from({ length: 36 }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    radius: Math.random() * 2.4 + 0.8,
    speedY: Math.random() * 0.45 + 0.15,
    speedX: (Math.random() - 0.5) * 0.3,
    alpha: Math.random() * 0.65 + 0.25,
    phase: Math.random() * Math.PI * 2,
    twinkleSpeed: Math.random() * 0.03 + 0.015,
  }));

  const fireworks = [];
  const palette = ['#ea580c', '#f59e0b', '#fbbf24', '#dc2626', '#fb7185', '#d97706'];

  function spawnFirework(x, y) {
    const originX = x !== undefined ? x : Math.random() * width * 0.7 + width * 0.15;
    const originY = y !== undefined ? y : Math.random() * height * 0.4 + height * 0.1;
    const count = 38;
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.2;
      const speed = Math.random() * 4.5 + 1.5;
      fireworks.push({
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: 1,
        decay: Math.random() * 0.015 + 0.01,
        size: Math.random() * 2.5 + 1.4,
        color: palette[Math.floor(Math.random() * palette.length)],
      });
    }
  }

  let autoTimer = 0;
  function animate() {
    ctx.clearRect(0, 0, width, height);

    for (const p of ambientParticles) {
      p.y -= p.speedY;
      p.x += p.speedX;
      p.phase += p.twinkleSpeed;
      if (p.y < -10) { p.y = height + 10; p.x = Math.random() * width; }
      if (p.x < -10) p.x = width + 10;
      if (p.x > width + 10) p.x = -10;

      const currentAlpha = p.alpha * (0.65 + 0.35 * Math.sin(p.phase));
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(217, 119, 6, ${currentAlpha * 0.65})`;
      ctx.fill();
    }

    autoTimer++;
    if (autoTimer > 150) {
      spawnFirework();
      autoTimer = 0;
    }

    for (let i = fireworks.length - 1; i >= 0; i--) {
      const f = fireworks[i];
      f.x += f.vx;
      f.y += f.vy;
      f.vy += 0.055;
      f.vx *= 0.98;
      f.vy *= 0.98;
      f.alpha -= f.decay;
      if (f.alpha <= 0) { fireworks.splice(i, 1); continue; }

      ctx.save();
      ctx.globalAlpha = f.alpha;
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.size, 0, Math.PI * 2);
      ctx.fillStyle = f.color;
      ctx.shadowBlur = 10;
      ctx.shadowColor = f.color;
      ctx.fill();
      ctx.restore();
    }

    requestAnimationFrame(animate);
  }

  animate();
  setTimeout(() => spawnFirework(width * 0.25, height * 0.25), 350);
  setTimeout(() => spawnFirework(width * 0.75, height * 0.22), 750);
})();
