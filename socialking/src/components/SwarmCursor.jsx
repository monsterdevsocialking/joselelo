import { useEffect, useRef } from 'react';
import './SwarmCursor.css';

const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

/**
 * SwarmCursor — fluid particle field for the SocialKing editorial cover.
 * Uses a lightweight canvas simulation with a stable particle orbit,
 * pointer velocity, vortex flow, click bursts and reduced-motion support.
 */
export default function SwarmCursor({
  children,
  count = 680,
  size = 2.4,
  shape = 'dot',
  color = '#171717',
  accentColor = '#ffffff',
  spread = 104,
  speed = 1,
  swirl = 0.68,
  tail = 0.58,
  trail = 0.65,
  wander = 0.42,
  depth = 0.55,
  idle = 'roam',
  clickEffect = 'burst',
  intro = true,
  enabled = true,
  lightMode = false,
  dpr,
  className = '',
  style = {},
}) {
  const rootRef = useRef(null);
  const canvasRef = useRef(null);
  const settingsRef = useRef(null);
  settingsRef.current = {
    count: clamp(Math.round(count), 1, 2000),
    size: clamp(size, 0.5, 16),
    shape,
    color: color || (lightMode ? '#18181b' : '#ffffff'),
    accentColor: accentColor || color || (lightMode ? '#18181b' : '#ffffff'),
    spread: clamp(spread, 20, 400),
    speed: clamp(speed, 0, 4),
    swirl: clamp(swirl, 0, 1),
    tail: clamp(tail, 0, 1),
    trail: clamp(trail, 0, 3),
    wander: clamp(wander, 0, 2),
    depth: clamp(depth, 0, 1),
    idle,
    clickEffect,
    intro,
    enabled,
    dpr,
    lightMode,
  };

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d', { alpha: true, desynchronized: true });
    if (!root || !canvas || !ctx) return undefined;

    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    const pointer = { x: 0, y: 0, vx: 0, vy: 0, inside: false, lastX: 0, lastY: 0 };
    const view = { width: 1, height: 1, ratio: 1 };
    let particles = [];
    let raf = 0;
    let lastTime = 0;
    let elapsed = 0;
    let introTime = 0;
    let burst = null;
    let visible = true;
    let seeded = false;

    const random = (min, max) => min + Math.random() * (max - min);

    const seed = () => {
      const s = settingsRef.current;
      const total = s.count;
      particles = Array.from({ length: total }, (_, i) => {
        const angle = i * 2.399963229728653 + random(-0.12, 0.12);
        const radius = Math.sqrt((i + Math.random() * 0.8) / total) * s.spread * 1.8;
        const x = view.width * 0.5 + Math.cos(angle) * radius;
        const y = view.height * 0.5 + Math.sin(angle) * radius;
        return {
          x, y, px: x, py: y, vx: random(-8, 8), vy: random(-8, 8),
          angle, orbit: random(0.45, 1.45), radius: radius * random(0.35, 0.95),
          phase: random(0, Math.PI * 2), frequency: random(0.55, 1.35),
          grain: random(0.65, 1.35), depth: random(-1, 1),
        };
      });
      seeded = true;
    };

    const resize = () => {
      const rect = root.getBoundingClientRect();
      view.width = Math.max(1, rect.width);
      view.height = Math.max(1, rect.height);
      view.ratio = Math.min(settingsRef.current.dpr || window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(view.width * view.ratio);
      canvas.height = Math.round(view.height * view.ratio);
      canvas.style.width = '100%';
      canvas.style.height = '100%';
      ctx.setTransform(view.ratio, 0, 0, view.ratio, 0, 0);
      if (!pointer.inside) {
        pointer.x = view.width * 0.5;
        pointer.y = view.height * 0.5;
      }
      if (!seeded) seed();
      else {
        const sx = view.width / Math.max(1, resize.previousWidth || view.width);
        const sy = view.height / Math.max(1, resize.previousHeight || view.height);
        particles.forEach(p => { p.x *= sx; p.y *= sy; p.px *= sx; p.py *= sy; });
      }
      resize.previousWidth = view.width;
      resize.previousHeight = view.height;
    };

    const onPointerMove = event => {
      const rect = root.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      if (x < 0 || y < 0 || x > rect.width || y > rect.height) return;
      const dx = x - pointer.x;
      const dy = y - pointer.y;
      pointer.vx = clamp(dx * 18, -1800, 1800);
      pointer.vy = clamp(dy * 18, -1800, 1800);
      pointer.lastX = pointer.x;
      pointer.lastY = pointer.y;
      pointer.x = x;
      pointer.y = y;
      pointer.inside = true;
    };

    const onPointerLeave = () => {
      pointer.inside = false;
      pointer.vx *= 0.25;
      pointer.vy *= 0.25;
    };

    const onPointerDown = event => {
      const s = settingsRef.current;
      if (!s.enabled || reducedMotion || s.clickEffect === 'none') return;
      const rect = root.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      if (x < 0 || y < 0 || x > rect.width || y > rect.height) return;
      burst = { x, y, age: 0 };
      if (s.clickEffect === 'burst') {
        const radius = s.spread * 2.5;
        particles.forEach(p => {
          const dx = p.x - x;
          const dy = p.y - y;
          const distance = Math.hypot(dx, dy) || 1;
          if (distance < radius) {
            const force = (1 - distance / radius) * 520;
            p.vx += dx / distance * force;
            p.vy += dy / distance * force;
          }
        });
      }
    };

    const observer = new ResizeObserver(resize);
    observer.observe(root);
    const intersection = new IntersectionObserver(entries => {
      visible = entries.some(entry => entry.isIntersecting);
      if (visible) { lastTime = 0; wake(); }
    });
    intersection.observe(root);
    root.addEventListener('pointermove', onPointerMove, { passive: true });
    root.addEventListener('pointerleave', onPointerLeave, { passive: true });
    root.addEventListener('pointerdown', onPointerDown, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);
    resize();

    function onVisibility() {
      if (!document.hidden) { lastTime = 0; wake(); }
    }

    function wake() {
      if (!raf && visible && !document.hidden) raf = requestAnimationFrame(frame);
    }

    function frame(now) {
      raf = 0;
      if (!visible || document.hidden) return;
      const s = settingsRef.current;
      const dt = lastTime ? clamp((now - lastTime) / 1000, 0.001, 1 / 30) : 1 / 60;
      lastTime = now;
      elapsed += dt;
      introTime = s.intro && !reducedMotion ? Math.min(1, introTime + dt / 1.35) : 1;

      if (!s.enabled) {
        ctx.clearRect(0, 0, view.width, view.height);
        raf = requestAnimationFrame(frame);
        return;
      }

      const idleX = view.width * (0.5 + 0.24 * Math.sin(elapsed * 0.19));
      const idleY = view.height * (0.5 + 0.19 * Math.sin(elapsed * 0.27 + 1.1));
      const anchorX = pointer.inside ? pointer.x : (s.idle === 'gather' ? view.width * 0.5 : idleX);
      const anchorY = pointer.inside ? pointer.y : (s.idle === 'gather' ? view.height * 0.5 : idleY);
      const motion = Math.hypot(pointer.vx, pointer.vy);
      const ease = introTime * introTime * (3 - 2 * introTime);
      if (burst) { burst.age += dt; if (burst.age > 0.95) burst = null; }

      ctx.clearRect(0, 0, view.width, view.height);
      const base = s.spread;
      const drag = 0.88 - s.tail * 0.055;
      const maxSpeed = 460 + s.speed * 260;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const phase = elapsed * p.frequency * (0.55 + s.speed * 0.45) + p.phase;
        const curl = s.swirl * (18 + base * 0.18) * Math.sin(phase + p.angle * 1.7);
        const orbitAngle = p.angle + elapsed * (0.12 + p.orbit * 0.12) * (0.35 + s.speed);
        const breathing = 0.82 + 0.18 * Math.sin(phase * 0.7);
        const radius = p.radius * breathing;
        const targetX = anchorX + Math.cos(orbitAngle) * radius;
        const targetY = anchorY + Math.sin(orbitAngle) * radius;
        const dx = targetX - p.x;
        const dy = targetY - p.y;
        const spring = 3.2 + (1 - s.tail) * 3.2;
        const distance = Math.hypot(dx, dy) + 0.001;
        const tangentX = -dy / distance;
        const tangentY = dx / distance;
        const noise = s.wander * 15;

        let ax = dx * spring + tangentX * curl + Math.sin(phase * 1.3) * noise;
        let ay = dy * spring + tangentY * curl + Math.cos(phase * 1.1) * noise;

        if (pointer.inside && motion > 30) {
          const wakeRadius = base * 2.8;
          const px = p.x - anchorX;
          const py = p.y - anchorY;
          const d = Math.hypot(px, py) + 1;
          const wake = Math.exp(-d / wakeRadius) * Math.min(1, motion / 950);
          ax += pointer.vx * wake * 0.28;
          ay += pointer.vy * wake * 0.28;
          ax += (-py / d) * wake * s.swirl * 240;
          ay += (px / d) * wake * s.swirl * 240;
        }

        if (burst) {
          const bx = p.x - burst.x;
          const by = p.y - burst.y;
          const bd = Math.hypot(bx, by) + 1;
          const radiusBurst = base * 2.8;
          const impulse = Math.exp(-burst.age * 4.2) * Math.max(0, 1 - bd / radiusBurst) * 1150;
          ax += bx / bd * impulse;
          ay += by / bd * impulse;
        }

        p.vx = (p.vx + ax * dt) * drag;
        p.vy = (p.vy + ay * dt) * drag;
        const velocity = Math.hypot(p.vx, p.vy);
        if (velocity > maxSpeed) {
          p.vx = p.vx / velocity * maxSpeed;
          p.vy = p.vy / velocity * maxSpeed;
        }
        p.px = p.x;
        p.py = p.y;
        p.x += p.vx * dt;
        p.y += p.vy * dt;

        const edge = base * 3.2;
        if (p.x < -edge || p.x > view.width + edge || p.y < -edge || p.y > view.height + edge) {
          p.x = anchorX + Math.cos(p.angle) * p.radius;
          p.y = anchorY + Math.sin(p.angle) * p.radius;
          p.vx *= 0.1;
          p.vy *= 0.1;
        }

        const depthScale = 1 + s.depth * p.depth * 0.22;
        const particleSize = s.size * p.grain * depthScale;
        const speedRatio = clamp(velocity / 620, 0, 1);
        const alpha = (0.48 + speedRatio * 0.42) * ease;
        const flash = burst ? Math.max(0, 1 - burst.age / 0.42) : 0;
        const tint = flash > 0.05 || speedRatio > 0.72;
        const streak = s.shape === 'streak' || (s.shape !== 'square' && velocity > 170);
        ctx.globalAlpha = alpha;
        ctx.fillStyle = tint ? s.accentColor : s.color;
        ctx.strokeStyle = tint ? s.accentColor : s.color;
        if (streak) {
          ctx.lineWidth = Math.max(0.8, particleSize * (s.shape === 'streak' ? 1.15 : 0.8));
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          const trailLength = Math.min(22, velocity * 0.014 * s.trail + particleSize);
          ctx.lineTo(p.x - p.vx / (velocity || 1) * trailLength, p.y - p.vy / (velocity || 1) * trailLength);
          ctx.stroke();
        } else if (s.shape === 'square') {
          ctx.fillRect(p.x - particleSize / 2, p.y - particleSize / 2, particleSize, particleSize);
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, Math.max(0.55, particleSize / 2), 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
      pointer.vx *= Math.exp(-dt * 7);
      pointer.vy *= Math.exp(-dt * 7);
      raf = requestAnimationFrame(frame);
    }

    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      intersection.disconnect();
      root.removeEventListener('pointermove', onPointerMove);
      root.removeEventListener('pointerleave', onPointerLeave);
      root.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return (
    <div ref={rootRef} className={`swarm-cursor ${className}`} style={style}>
      <canvas ref={canvasRef} className="swarm-cursor-canvas" aria-hidden="true" />
      {children ? <div className="swarm-cursor-content">{children}</div> : null}
    </div>
  );
}
