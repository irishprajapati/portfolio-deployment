'use client';

import { useEffect, useRef } from 'react';
import { clamp, plateTopPercent, PLATE_Y, requestY } from '@/lib/request';

const WIDTH = 400;
const HEIGHT = 500;
const PLATE_WIDTH = 260;
const PLATE_HEIGHT = 34;
const CX = WIDTH / 2;

const topPct = (index: number) => plateTopPercent(PLATE_Y[index]);
const plateY = (index: number) => (topPct(index) / 100) * HEIGHT;

const PATH_TOP = plateY(0) - 46;
const PATH_BOTTOM = plateY(2) + 58;

/**
 * Static stand-in for the WebGL stage: served to everyone on first paint, and
 * used permanently for mobile, reduced motion, save-data and low-power
 * devices. The request marker still travels on scroll, with no React renders
 * and no WebGL — it writes one SVG transform per animation frame.
 */
export function StaticStage() {
  const traveler = useRef<SVGGElement>(null);
  const svg = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let frame = 0;

    const update = () => {
      frame = 0;
      const node = traveler.current;
      const stage = svg.current;
      if (!node || !stage) return;
      // Progress follows the diagram through the viewport, so the marker keeps
      // moving on layouts that do not pin the hero.
      const rect = stage.getBoundingClientRect();
      const p = clamp((window.innerHeight - rect.top) / (window.innerHeight + rect.height));
      const y = (plateTopPercent(requestY(p)) / 100) * HEIGHT;
      node.setAttribute('transform', `translate(0 ${(y - PATH_TOP).toFixed(1)})`);
    };

    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const plate = (index: number, stroke: string, key: string) => {
    const y = plateY(index) - PLATE_HEIGHT / 2;
    return (
      <g key={key}>
        <rect
          x={CX - PLATE_WIDTH / 2}
          y={y}
          width={PLATE_WIDTH}
          height={PLATE_HEIGHT}
          rx={8}
          fill="#101A33"
          stroke={stroke}
          strokeOpacity={0.75}
        />
        <rect
          x={CX - PLATE_WIDTH / 2 + 10}
          y={y + PLATE_HEIGHT - 7}
          width={PLATE_WIDTH - 20}
          height={1.5}
          fill={stroke}
          fillOpacity={0.25}
        />
      </g>
    );
  };

  return (
    <svg
      ref={svg}
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      className="h-full w-full"
      role="presentation"
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <linearGradient id="stage-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6EE7F9" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#6EE7F9" stopOpacity="0.05" />
        </linearGradient>
        <radialGradient id="stage-glow">
          <stop offset="0%" stopColor="#FFB454" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#FFB454" stopOpacity="0" />
        </radialGradient>
      </defs>

      <line
        x1={CX}
        y1={PATH_TOP}
        x2={CX}
        y2={PATH_BOTTOM}
        stroke="url(#stage-fade)"
        strokeWidth={1}
        strokeDasharray="3 7"
      />

      {plate(0, '#6EE7F9', 'api')}
      {plate(1, '#FFB454', 'service')}
      {plate(2, '#6EE7F9', 'db')}

      <g ref={traveler} transform="translate(0 0)">
        <circle cx={CX} cy={PATH_TOP} r={38} fill="url(#stage-glow)" />
        <circle cx={CX} cy={PATH_TOP} r={5} fill="#FFB454" />
      </g>

      <line
        x1={CX + PLATE_WIDTH / 2 + 14}
        y1={PATH_TOP}
        x2={CX + PLATE_WIDTH / 2 + 14}
        y2={PATH_BOTTOM}
        stroke="#1E2A4A"
        strokeWidth={1}
      />
    </svg>
  );
}
