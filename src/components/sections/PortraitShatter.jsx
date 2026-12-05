import { useEffect, useMemo, useState } from 'react';
import { prefersReducedMotion } from '../../hooks/useMotion.js';

const COLS = 4;
const ROWS = 5;

/* Deterministic pseudo-random so the shard pattern is identical on every render. */
function seeded(seed) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/** Builds triangular glass shards over a jittered grid (all values in %). */
function buildShards() {
  const rand = seeded(42);
  const pts = [];
  for (let r = 0; r <= ROWS; r += 1) {
    const row = [];
    for (let c = 0; c <= COLS; c += 1) {
      const edgeX = c === 0 || c === COLS;
      const edgeY = r === 0 || r === ROWS;
      const x = (c / COLS) * 100 + (edgeX ? 0 : (rand() - 0.5) * (100 / COLS) * 0.7);
      const y = (r / ROWS) * 100 + (edgeY ? 0 : (rand() - 0.5) * (100 / ROWS) * 0.7);
      row.push([x, y]);
    }
    pts.push(row);
  }

  const shards = [];
  for (let r = 0; r < ROWS; r += 1) {
    for (let c = 0; c < COLS; c += 1) {
      const a = pts[r][c];
      const b = pts[r][c + 1];
      const d = pts[r + 1][c];
      const e = pts[r + 1][c + 1];
      const tris = (r + c) % 2 ? [[a, b, e], [a, e, d]] : [[a, b, d], [b, e, d]];
      tris.forEach((tri) => {
        const cx = (tri[0][0] + tri[1][0] + tri[2][0]) / 3;
        const cy = (tri[0][1] + tri[1][1] + tri[2][1]) / 3;
        const dist = Math.hypot(cx - 50, cy - 50);
        shards.push({
          clip: `polygon(${tri.map(([x, y]) => `${x.toFixed(2)}% ${y.toFixed(2)}%`).join(',')})`,
          dx: (cx - 50) / 10,
          dy: (cy - 50) / 10,
          rot: (rand() - 0.5) * 14,
          shade: 0.9 + rand() * 0.25,
          origin: `${cx.toFixed(1)}% ${cy.toFixed(1)}%`,
          delay: Math.round(dist * 9 + rand() * 120),
        });
      });
    }
  }
  return shards;
}

/**
 * The portrait as panes of glass: the shards fly in and assemble on load,
 * split apart on hover (or tap on touch screens) and click back together on leave.
 */
export default function PortraitShatter({ src, alt, width, height }) {
  const shards = useMemo(buildShards, []);
  const reduced = prefersReducedMotion();
  const [assembled, setAssembled] = useState(reduced);
  const [split, setSplit] = useState(false);

  useEffect(() => {
    if (reduced) return undefined;
    const id = setTimeout(() => setAssembled(true), 120);
    return () => clearTimeout(id);
  }, [reduced]);

  const onPointerEnter = (e) => e.pointerType === 'mouse' && !reduced && setSplit(true);
  const onPointerLeave = (e) => e.pointerType === 'mouse' && setSplit(false);
  const onClick = () => !reduced && setSplit((s) => !s);

  const state = !assembled ? 'is-scattered' : split ? 'is-split' : 'is-whole';

  return (
    <div className={`shatter ${state}`} onPointerEnter={onPointerEnter} onPointerLeave={onPointerLeave} onClick={onClick}>
      {/* The real image stays for screen readers and as the base layer once assembled */}
      <img className="shatter__base" src={src} width={width} height={height} alt={alt} fetchPriority="high" />
      <div className="shatter__shards" aria-hidden="true">
        {shards.map((s, i) => (
          <span
            className="shard"
            key={i}
            style={{
              clipPath: s.clip,
              transformOrigin: s.origin,
              '--dx': s.dx,
              '--dy': s.dy,
              '--rot': s.rot,
              '--shade': s.shade,
              '--delay': `${s.delay}ms`,
            }}
          >
            <img src={src} alt="" width={width} height={height} decoding="async" />
          </span>
        ))}
      </div>
    </div>
  );
}
