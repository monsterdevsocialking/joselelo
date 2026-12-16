import { useEffect, useRef } from 'react';
import './SwarmCursor.css';

const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

export default function SwarmCursor({
  children,
  count = 520,
  size = 2.2,
  color = '#171717',
  accentColor = '#ffffff',
  spread = 105,
  speed = 1,
  swirl = 0.58,
  tail = 0.55,
  clickEffect = 'burst',
  enabled = true,
  intro = true,
  className = '',
  style = {},
}) {
  const rootRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d', { alpha: true });
    if (!root || !canvas || !ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const total = clamp(Math.round(count), 1, 2000);
    const particles = Array.from({ length: total }, (_, i) => ({
      x: Math.random() * Math.max(1, root.clientWidth),
      y: Math.random() * Math.max(1, root.clientHeight),
      vx: 0, vy: 0, phase: Math.random() * Math.PI * 2,
      radius: size * (0.55 + Math.random() * 0.75),
      seed: i * 0.017,
    }));
    const pointer = { x: 0, y: 0, inside: false, px: 0, py: 0 };
    let width = 1, height = 1, dpr = 1, raf = 0, last = 0, elapsed = 0;
    let burst = null;
    let visible = true;

    const resize = () => {
      const rect = root.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = width + 'px';
      canvas.style.height = height + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!pointer.x && !pointer.y) {
        pointer.x = pointer.px = width / 2;
        pointer.y = pointer.py = height / 2;
      }
    };
    const locate = (event) => {
      const rect = root.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      pointer.inside = x >= 0 && y >= 0 && x <= rect.width && y <= rect.height;
      if (pointer.inside) { pointer.x = x; pointer.y = y; }
    };
    const onMove = (event) => locate(event);
    const onDown = (event) => {
      locate(event);
      if (pointer.inside && clickEffect !== 'none') burst = { x: pointer.x, y: pointer.y, age: 0 };
    };
    const onLeave = () => { pointer.inside = false; };
    const observer = new ResizeObserver(resize);
    observer.observe(root);
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    root.addEventListener('pointerleave', onLeave);
    resize();

    const draw = (now) => {
      raf = 0;
      if (!visible || document.hidden) return;
      const dt = Math.min(0.032, last ? (now - last) / 1000 : 1 / 60);
      last = now;
      elapsed += dt;
      ctx.clearRect(0, 0, width, height);
      if (!enabled) { raf = requestAnimationFrame(draw); return; }
      const targetX = pointer.inside ? pointer.x : width * (0.5 + 0.22 * Math.sin(elapsed * 0.22));
      const targetY = pointer.inside ? pointer.y : height * (0.5 + 0.18 * Math.cos(elapsed * 0.27));
      const introScale = intro && !reduced ? Math.min(1, elapsed / 1.2) : 1;
      if (burst) { burst.age += dt; if (burst.age > 0.8) burst = null; }

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const dx = targetX - p.x, dy = targetY - p.y;
        const distance = Math.hypot(dx, dy) + 0.001;
        const angle = Math.atan2(dy, dx);
        const orbit = Math.sin(elapsed * (0.9 + speed * 0.35) + p.phase) * swirl * 22;
        const pull = Math.max(0, distance - spread) * 0.72 + distance * 0.018;
        const curl = swirl * (0.65 + Math.sin(elapsed + p.phase) * 0.25);
        let ax = (dx / distance) * pull - Math.sin(angle) * (orbit + curl * 18);
        let ay = (dy / distance) * pull + Math.cos(angle) * (orbit + curl * 18);
        if (burst) {
          const bx = p.x - burst.x, by = p.y - burst.y;
          const bd = Math.hypot(bx, by) + 1;
          const force = Math.exp(-burst.age * 5) * Math.max(0, 1 - bd / (spread * 2.4)) * 850;
          ax += bx / bd * force; ay += by / bd * force;
        }
        p.vx = (p.vx + ax * dt) * (0.91 - tail * 0.025);
        p.vy = (p.vy + ay * dt) * (0.91 - tail * 0.025);
        const maxV = 520 * speed;
        const velocity = Math.hypot(p.vx, p.vy);
        if (velocity > maxV) { p.vx = p.vx / velocity * maxV; p.vy = p.vy / velocity * maxV; }
        p.x += p.vx * dt; p.y += p.vy * dt;
        if (p.x < -20 || p.x > width + 20 || p.y < -20 || p.y > height + 20) {
          p.x = targetX + (Math.random() - 0.5) * spread * 2;
          p.y = targetY + (Math.random() - 0.5) * spread * 2;
          p.vx = p.vy = 0;
        }
        const alpha = (0.38 + Math.min(0.62, velocity / 500)) * introScale;
        ctx.globalAlpha = alpha;
        ctx.strokeStyle = burst && burst.age < 0.25 ? accentColor : color;
        ctx.lineWidth = p.radius;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x - p.vx * 0.018, p.y - p.vy * 0.018);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(draw);
    };
    const onVisibility = () => {
      if (!document.hidden && !raf) { last = 0; raf = requestAnimationFrame(draw); }
    };
    document.addEventListener('visibilitychange', onVisibility);
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      root.removeEventListener('pointerleave', onLeave);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [count, size, color, accentColor, spread, speed, swirl, tail, clickEffect, enabled, intro]);

  return (
    <div ref={rootRef} className={`swarm-cursor ${className}`} style={style}>
      <canvas ref={canvasRef} className="swarm-cursor-canvas" aria-hidden="true" />
      {children ? <div className="swarm-cursor-content">{children}</div> : null}
    </div>
  );
}
