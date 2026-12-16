import { useEffect, useRef } from 'react';
import './TechText.css';

export default function TechText({
  text = 'React Bits',
  fontFamily = '',
  fontWeight = 600,
  fontSize = 150,
  letterSpacing = -0.05,
  color = 'currentColor',
  accentColor = 'currentColor',
  align = 'center',
  reach = 200,
  softness = 0.7,
  dashLength = 4,
  dashGap = 2,
  strokeWidth = 1.5,
  lineStyle = 'dashed',
  reveal = 'letter',
  specks = 15,
  selection = true,
  labels = true,
  draggable = true,
  bounce = 0.4,
  sweep = true,
  speed = 1,
  clickKick = true,
  intro = 'none',
  introDuration = 2,
  guides = false,
  className = '',
  style
}) {
  const host = useRef(null);
  const canvas = useRef(null);

  useEffect(() => {
    const node = host.current;
    const el = canvas.current;
    const ctx = el?.getContext('2d');
    if (!node || !el || !ctx) return;
    let w = 1, h = 1, dpr = 1, raf = 0, start = performance.now(), fittedSize = fontSize;
    let pointer = { x: 0, y: 0, inside: false };
    let dragged = -1, dragOffset = { x: 0, y: 0 };
    let kick = 0;
    let glyphs = [];
    let bounds = null;
    let disposed = false;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;

    const layout = () => {
      w = Math.max(1, node.clientWidth);
      h = Math.max(1, node.clientHeight);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      el.width = Math.round(w * dpr);
      el.height = Math.round(h * dpr);
      const family = fontFamily || getComputedStyle(node).fontFamily || 'sans-serif';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.font = `${fontWeight} ${fontSize}px ${family}`;
      const measure = ctx.measureText(text);
      const rawWidth = measure.actualBoundingBoxLeft + measure.actualBoundingBoxRight || measure.width;
      const rawHeight = measure.actualBoundingBoxAscent + measure.actualBoundingBoxDescent || fontSize;
      const size = fontSize * Math.min(1, w * .9 / Math.max(rawWidth, 1), h * .72 / Math.max(rawHeight, 1));
      fittedSize = size;
      ctx.font = `${fontWeight} ${size}px ${family}`;
      if ('letterSpacing' in ctx) ctx.letterSpacing = `${letterSpacing * size}px`;
      const chars = Array.from(text).filter(ch => ch.trim());
      const widths = chars.map(ch => ctx.measureText(ch).width);
      const total = widths.reduce((a, b) => a + b, 0) + Math.max(0, chars.length - 1) * letterSpacing * size;
      let x = align === 'left' ? w * .05 : align === 'right' ? w - total - w * .05 : (w - total) / 2;
      const baseline = (h - (ctx.measureText(text).actualBoundingBoxAscent + ctx.measureText(text).actualBoundingBoxDescent)) / 2 + ctx.measureText(text).actualBoundingBoxAscent;
      glyphs = chars.map((char, i) => {
        const width = widths[i];
        const item = { char, x, y: baseline, width, offset: 0, kick: 0 };
        x += width + letterSpacing * size;
        return item;
      });
      bounds = { top: baseline - size * .82, bottom: baseline + size * .2 };
    };

    const locate = e => {
      const r = node.getBoundingClientRect();
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
    };
    const activeIndex = () => {
      if (!pointer.inside && !sweep) return -1;
      const target = pointer.inside ? pointer.x : w * (.5 + .43 * Math.sin((performance.now() - start) * .00022 * speed));
      let best = -1, distance = Infinity;
      glyphs.forEach((g, i) => {
        const d = Math.abs(target - (g.x + g.width / 2));
        if (d < distance) { distance = d; best = i; }
      });
      return distance < (pointer.inside ? reach : w) ? best : -1;
    };
    const draw = now => {
      if (disposed) return;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, el.width, el.height);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const ink = color === 'currentColor' || color === 'inherit' ? getComputedStyle(node).color : color;
      const accent = accentColor === 'currentColor' || accentColor === 'inherit' ? getComputedStyle(node).color : accentColor;
      const focus = activeIndex();
      const family = fontFamily || getComputedStyle(node).fontFamily || 'sans-serif';
      const sample = glyphs[0];
      const size = sample ? fittedSize : fontSize;
      ctx.font = `${fontWeight} ${size}px ${family}`;
      ctx.textBaseline = 'alphabetic';
      ctx.textAlign = 'left';
      const elapsed = (now - start) / 1000;
      glyphs.forEach((g, i) => {
        const x = g.x + g.offset;
        const y = g.y - g.kick;
        const isFocus = i === focus;
        ctx.save();
        ctx.globalAlpha = 1;
        ctx.fillStyle = ink;
        ctx.strokeStyle = ink;
        ctx.lineWidth = strokeWidth * 2;
        ctx.lineCap = 'butt';
        if (isFocus && reveal !== 'off') {
          ctx.setLineDash(lineStyle === 'solid' ? [] : [dashLength, dashGap]);
          ctx.strokeText(g.char, x, y);
          ctx.globalCompositeOperation = 'destination-out';
          ctx.fillText(g.char, x, y);
          ctx.globalCompositeOperation = 'source-over';
          ctx.setLineDash([]);
        } else {
          ctx.fillText(g.char, x, y);
        }
        ctx.restore();
      });
      if (focus >= 0 && selection) {
        const g = glyphs[focus];
        const x = g.x + g.offset - 7;
        const top = bounds.top - 7 - g.kick;
        const width = g.width + 14;
        const height = bounds.bottom - bounds.top + 14;
        ctx.strokeStyle = accent;
        ctx.fillStyle = accent;
        ctx.lineWidth = 1;
        ctx.globalAlpha = .7;
        ctx.strokeRect(x, top, width, height);
        [[x,top],[x+width,top],[x,top+height],[x+width,top+height]].forEach(([px,py]) => ctx.fillRect(px-2,py-2,4,4));
        if (labels) {
          ctx.font = '10px ui-monospace, monospace';
          ctx.fillText(`${g.char}  ${Math.round(g.width)}px`, x, top - 8);
        }
        for (let i = 0; i < specks; i++) {
          const phase = elapsed * 2 + i * 2.399;
          const px = x + (Math.sin(phase) * .5 + .5) * width;
          const py = top + (Math.cos(phase * 1.31) * .5 + .5) * height;
          const s = i % 4 === 0 ? 4 : 2;
          ctx.globalAlpha = .25 + .55 * (Math.sin(phase * 2) * .5 + .5);
          ctx.fillRect(px, py, s, s);
        }
      }
      ctx.globalAlpha = 1;
      glyphs.forEach(g => { g.kick *= .88; if (Math.abs(g.kick) < .15) g.kick = 0; });
      if (!reduced && (pointer.inside || sweep || glyphs.some(g => g.kick))) raf = requestAnimationFrame(draw);
    };
    const wake = () => { if (!raf && !disposed) raf = requestAnimationFrame(draw); };
    const move = e => { locate(e); pointer.inside = true; wake(); };
    const leave = () => { pointer.inside = false; if (dragged < 0) wake(); };
    const down = e => {
      locate(e);
      const index = activeIndex();
      if (index < 0) return;
      if (draggable) {
        dragged = index;
        dragOffset.x = pointer.x - glyphs[index].x;
        node.setPointerCapture?.(e.pointerId);
      }
      if (clickKick) {
        glyphs[index].kick = Math.max(12, fontSize * .12);
        for (let d = 1; d < 4; d++) {
          if (glyphs[index-d]) glyphs[index-d].kick = fontSize * .12 / (d + 1);
          if (glyphs[index+d]) glyphs[index+d].kick = fontSize * .12 / (d + 1);
        }
      }
      wake();
    };
    const up = e => { dragged = -1; try { node.releasePointerCapture?.(e.pointerId); } catch {} wake(); };
    const moveDrag = e => {
      if (dragged < 0) return;
      locate(e);
      glyphs[dragged].offset = pointer.x - dragOffset.x - glyphs[dragged].x;
      wake();
    };
    const resize = () => { layout(); wake(); };
    const observer = new ResizeObserver(resize);
    observer.observe(node);
    node.addEventListener('pointermove', move);
    node.addEventListener('pointermove', moveDrag);
    node.addEventListener('pointerleave', leave);
    node.addEventListener('pointerdown', down);
    node.addEventListener('pointerup', up);
    node.addEventListener('pointercancel', up);
    layout();
    wake();
    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      observer.disconnect();
      node.removeEventListener('pointermove', move);
      node.removeEventListener('pointermove', moveDrag);
      node.removeEventListener('pointerleave', leave);
      node.removeEventListener('pointerdown', down);
      node.removeEventListener('pointerup', up);
      node.removeEventListener('pointercancel', up);
    };
  }, [text, fontFamily, fontWeight, fontSize, letterSpacing, color, accentColor, align, reach, dashLength, dashGap, strokeWidth, lineStyle, reveal, specks, selection, labels, draggable, bounce, sweep, speed, clickKick, intro, introDuration, guides]);

  return <div ref={host} className={`tech-text ${className}`.trim()} style={style} role="img" aria-label={text}><span className="tech-text-label" aria-hidden="true">{text}</span><canvas ref={canvas} className="tech-text-canvas" aria-hidden="true" /></div>;
}
