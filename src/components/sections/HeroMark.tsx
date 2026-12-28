'use client';

import React, { useEffect, useRef } from 'react';

/* The HandySof mark built from small blocks in 3D. It assembles on load, sways
   slowly, scatters where the pointer passes, then pulls itself back together.
   Shapes are in the coordinates of logo-icon.png (413 x 722). */

const MARK_WIDTH = 413;
const MARK_HEIGHT = 722;
const STEP = 13.3;
const BOLT = [
  [184, 0], [0, 260], [331, 484], [229, 722], [413, 456], [84, 231],
];
const BLUE = [0, 96, 142];
const TEAL = [0, 166, 156];
const SHADES = 24;

const POINTER_REACH = 0.32; // share of the mark's height
const SPRING = 42;
const DAMPING = 7.5;

interface Block {
  // Home position, centred on the mark
  hx: number; hy: number; hz: number;
  // Current position and velocity, in screen pixels around the mark's centre
  x: number; y: number; z: number;
  vx: number; vy: number; vz: number;
  teal: boolean;
  delay: number;
  // How easily the pointer knocks it away; varied so blocks scatter unevenly
  looseness: number;
}

function insideBolt(x: number, y: number) {
  let inside = false;
  for (let i = 0, j = BOLT.length - 1; i < BOLT.length; j = i++) {
    const [xi, yi] = BOLT[i];
    const [xj, yj] = BOLT[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) {
      inside = !inside;
    }
  }
  return inside;
}

const insidePost = (x: number, y: number) =>
  y >= 70 && y <= 644 && ((x >= 0 && x <= 71) || (x >= 342 && x <= 413));

function createBlocks(): Block[] {
  const blocks: Block[] = [];
  const kindAt = (x: number, y: number) =>
    insideBolt(x, y) ? 'bolt' : insidePost(x, y) ? 'post' : null;

  for (let y = STEP / 2; y < MARK_HEIGHT; y += STEP) {
    for (let x = STEP / 2; x < MARK_WIDTH; x += STEP) {
      const kind = kindAt(x, y);
      if (!kind) continue;
      // The bolt is thicker than the posts it locks together
      const depth = kind === 'bolt' ? 4 : 2;
      const onEdge =
        kindAt(x - STEP, y) !== kind || kindAt(x + STEP, y) !== kind ||
        kindAt(x, y - STEP) !== kind || kindAt(x, y + STEP) !== kind;
      for (let layer = -depth; layer <= depth; layer++) {
        // Blocks buried inside are never seen
        if (!onEdge && Math.abs(layer) !== depth) continue;
        blocks.push({
          hx: x - MARK_WIDTH / 2, hy: y - MARK_HEIGHT / 2, hz: layer * STEP,
          x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0,
          teal: kind === 'bolt',
          delay: kind === 'bolt' ? 0.45 : 0,
          looseness: 0.25 + Math.random() ** 2 * 2.6,
        });
      }
    }
  }
  return blocks;
}

/** Shades from far (faded towards the white page) to near (full, slightly deepened). */
function createShades([r, g, b]: number[]) {
  return Array.from({ length: SHADES }, (_, i) => {
    const t = i / (SHADES - 1);
    const fade = 0.5 * (1 - t);
    const deepen = 1 - 0.12 * t;
    const mix = (c: number) => Math.round((c + (255 - c) * fade) * deepen);
    return `rgb(${mix(r)},${mix(g)},${mix(b)})`;
  });
}

export default function HeroMark({ className = '' }: { className?: string }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const box = boxRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!box || !canvas || !ctx) return;

    const blocks = createBlocks();
    const blueShades = createShades(BLUE);
    const tealShades = createShades(TEAL);
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    let width = 0, height = 0, centerX = 0, centerY = 0, scale = 1;
    let frame = 0, last = 0, time = 0, tiltX = 0, tiltY = 0;
    let visible = true;
    const pointer = { x: 0, y: 0, active: false };

    const measure = () => {
      const area = canvas.getBoundingClientRect();
      const mark = box.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = area.width;
      height = area.height;
      centerX = mark.left - area.left + mark.width / 2;
      centerY = mark.top - area.top + mark.height / 2;
      scale = mark.height / MARK_HEIGHT;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    const step = (dt: number, still: boolean) => {
      const yaw = still ? -0.45 : Math.sin(time * 0.55 - 0.8) * 0.6 + tiltY;
      const pitch = still ? 0.12 : Math.sin(time * 0.4) * 0.1 + tiltX;
      const cosY = Math.cos(yaw), sinY = Math.sin(yaw);
      const cosX = Math.cos(pitch), sinX = Math.sin(pitch);
      const px = pointer.x - centerX, py = pointer.y - centerY;
      const reach = POINTER_REACH * MARK_HEIGHT * scale;
      const damp = Math.exp(-DAMPING * dt);

      for (const b of blocks) {
        const rx = b.hx * cosY + b.hz * sinY;
        const rz = b.hz * cosY - b.hx * sinY;
        const tx = rx * scale;
        const ty = (b.hy * cosX - rz * sinX) * scale;
        const tz = (rz * cosX + b.hy * sinX) * scale;
        if (still) {
          b.x = tx; b.y = ty; b.z = tz;
          continue;
        }
        if (time > b.delay) {
          b.vx += (tx - b.x) * SPRING * dt;
          b.vy += (ty - b.y) * SPRING * dt;
          b.vz += (tz - b.z) * SPRING * dt;
        }
        if (pointer.active) {
          const dx = b.x - px, dy = b.y - py;
          const distance = Math.hypot(dx, dy) || 1;
          const blockReach = reach * (0.7 + 0.35 * b.looseness);
          if (distance < blockReach) {
            const push = (1 - distance / blockReach) * 7000 * b.looseness * dt;
            b.vx += (dx / distance) * push;
            b.vy += (dy / distance) * push;
            // Near blocks fly towards the viewer, far ones away
            b.vz += (b.hz >= 0 ? 1 : -1) * push * 0.7;
          }
        }
        b.vx *= damp; b.vy *= damp; b.vz *= damp;
        b.x += b.vx * dt; b.y += b.vy * dt; b.z += b.vz * dt;
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      blocks.sort((a, b) => a.z - b.z);
      const camera = 900;
      const range = MARK_WIDTH * 0.45 * scale;
      const size = STEP * scale * 0.86;
      for (const b of blocks) {
        const perspective = camera / Math.max(camera - b.z, 200);
        const s = size * perspective;
        const shade = Math.round(
          Math.min(Math.max((b.z + range) / (2 * range), 0), 1) * (SHADES - 1),
        );
        ctx.fillStyle = (b.teal ? tealShades : blueShades)[shade];
        ctx.fillRect(
          centerX + b.x * perspective - s / 2,
          centerY + b.y * perspective - s / 2,
          s, s,
        );
      }
    };

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000 || 0.016, 0.033);
      last = now;
      time += dt;
      const ease = 1 - Math.exp(-3 * dt);
      const aimY = pointer.active ? ((pointer.x - centerX) / width) * 0.5 : 0;
      const aimX = pointer.active ? ((centerY - pointer.y) / height) * 0.3 : 0;
      tiltY += (aimY - tiltY) * ease;
      tiltX += (aimX - tiltX) * ease;
      step(dt, false);
      draw();
      frame = requestAnimationFrame(tick);
    };

    const start = () => {
      cancelAnimationFrame(frame);
      if (reducedMotion.matches) {
        step(0, true);
        draw();
      } else if (visible) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    };

    const onPointer = (event: PointerEvent) => {
      const area = canvas.getBoundingClientRect();
      pointer.x = event.clientX - area.left;
      pointer.y = event.clientY - area.top;
      pointer.active = true;
    };
    const releasePointer = () => {
      pointer.active = false;
    };
    const onPointerUp = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') releasePointer();
    };

    measure();
    // Blocks start scattered around the mark and fly into place
    for (const b of blocks) {
      const angle = Math.random() * Math.PI * 2;
      const distance = (0.5 + Math.random()) * MARK_HEIGHT * scale;
      b.x = Math.cos(angle) * distance;
      b.y = Math.sin(angle) * distance * 0.6;
      b.z = (Math.random() - 0.5) * 500;
    }

    const resizer = new ResizeObserver(() => {
      measure();
      if (reducedMotion.matches) start();
    });
    resizer.observe(canvas);
    // Do no work while the hero is off screen
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else cancelAnimationFrame(frame);
    });
    observer.observe(canvas);

    reducedMotion.addEventListener('change', start);
    window.addEventListener('pointermove', onPointer, { passive: true });
    window.addEventListener('pointerdown', onPointer, { passive: true });
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', releasePointer);
    document.documentElement.addEventListener('pointerleave', releasePointer);

    return () => {
      cancelAnimationFrame(frame);
      resizer.disconnect();
      observer.disconnect();
      reducedMotion.removeEventListener('change', start);
      window.removeEventListener('pointermove', onPointer);
      window.removeEventListener('pointerdown', onPointer);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', releasePointer);
      document.documentElement.removeEventListener('pointerleave', releasePointer);
    };
  }, []);

  return (
    // The box sets the mark's size; the canvas fills the whole hero so blocks
    // can scatter freely. The nearest positioned ancestor must be the hero.
    <div ref={boxRef} className={className} aria-hidden="true">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />
    </div>
  );
}
