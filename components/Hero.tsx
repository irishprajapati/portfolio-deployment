'use client';

import { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { HERO, HERO_LAYERS } from '@/lib/content';
import { activeLayer, clamp, plateTopPercent, PLATE_Y } from '@/lib/request';
import { StaticStage } from './StaticStage';

/** three.js is heavy: only fetch it on devices that can afford it. */
const RequestScene = dynamic(() => import('./RequestScene'), { ssr: false });

type Mode = 'static' | 'canvas';

function canUseWebGL() {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl')),
    );
  } catch {
    return false;
  }
}

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const [mode, setMode] = useState<Mode>('static');
  const [active, setActive] = useState(-1);

  // Capability check happens after hydration so the server always ships the
  // static diagram (and reduced-motion / low-end visitors keep it).
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const nav = navigator as Navigator & {
      connection?: { saveData?: boolean };
      deviceMemory?: number;
    };
    const saveData = Boolean(nav.connection?.saveData);
    const lowMemory = typeof nav.deviceMemory === 'number' && nav.deviceMemory <= 4;
    const lowCores = (navigator.hardwareConcurrency ?? 8) <= 4;
    // Below the sticky layout there is no scroll travel, so the lightweight
    // SVG stage is the better experience on phones and tablets.
    const belowDesktop = window.matchMedia('(max-width: 1023px)').matches;

    if (reduce || saveData || lowMemory || lowCores || belowDesktop || !canUseWebGL()) {
      setMode('static');
      return;
    }
    setMode('canvas');
  }, []);

  useEffect(() => {
    let frame = 0;

    const measure = () => {
      frame = 0;
      const el = sectionRef.current;
      const stage = stageRef.current;
      if (!el) return;

      let p = 0;
      if (window.matchMedia('(min-width: 1024px)').matches) {
        // Sticky layout: the travel is spread across the tall scroll section.
        const span = el.offsetHeight - window.innerHeight;
        p = span > 0 ? clamp(-el.getBoundingClientRect().top / span) : 0;
      } else if (stage) {
        // Flowing layout: the travel follows the diagram through the viewport.
        const rect = stage.getBoundingClientRect();
        p = clamp((window.innerHeight - rect.top) / (window.innerHeight + rect.height));
      }

      progress.current = p;
      const next = activeLayer(p);
      setActive((prev) => (prev === next ? prev : next));
    };

    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <section id="top" ref={sectionRef} className="relative">
      {/* Sticky scroll-travel only where the viewport can hold the full scene. */}
      <div className="lg:h-[165svh]">
        <div className="flex items-center overflow-hidden lg:sticky lg:top-0 lg:min-h-[100svh]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_75%_20%,rgba(110,231,249,0.10),transparent_70%),radial-gradient(50%_45%_at_15%_85%,rgba(255,180,84,0.08),transparent_70%)]"
          />

          <div className="container-x relative grid w-full items-center gap-10 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:py-0">
            <div className="max-w-xl">
              <p className="kicker flex items-center gap-3">
                <span aria-hidden="true" className="inline-block h-px w-8 bg-cyan/60" />
                {HERO.eyebrow}
              </p>

              <h1 className="mt-5 text-[clamp(2.6rem,7vw,4.2rem)] font-semibold leading-[0.95] tracking-[-0.03em] text-white">
                {HERO.name}
              </h1>

              <p className="mt-3 font-mono text-[12px] uppercase tracking-[0.22em] text-amber">
                {HERO.role}
              </p>

              <p className="body-copy mt-5 max-w-md sm:mt-6">{HERO.lede}</p>

              <ol className="mt-6 space-y-px border border-line bg-panel/30 sm:mt-8">
                {HERO_LAYERS.map((layer, index) => {
                  const isActive = active === index;
                  return (
                    <li
                      key={layer.id}
                      aria-current={isActive ? 'step' : undefined}
                      className={`border-l-2 px-4 py-3.5 transition-colors ${
                        isActive
                          ? index === 1
                            ? 'border-l-amber bg-panel/70'
                            : 'border-l-cyan bg-panel/70'
                          : 'border-l-transparent'
                      }`}
                    >
                      <div className="flex items-baseline justify-between gap-3">
                        <h2 className="font-mono text-[11px] uppercase tracking-[0.24em] text-ink">
                          <span aria-hidden="true" className="mr-2 text-muted">
                            0{index + 1}
                          </span>
                          {layer.name}
                        </h2>
                        <a
                          href={layer.href}
                          className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted underline decoration-line underline-offset-4 transition hover:text-ink hover:decoration-cyan"
                        >
                          {layer.linkLabel}
                        </a>
                      </div>
                      <p className="mt-1.5 text-[13px] leading-relaxed text-muted">{layer.note}</p>
                    </li>
                  );
                })}
              </ol>

              <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.3em] text-muted/70">
                {HERO.hint} ↓
              </p>
            </div>

            <div
              ref={stageRef}
              aria-hidden="true"
              className="relative mx-auto aspect-[4/5] w-full max-w-[240px] sm:max-w-[300px] lg:aspect-[4/5] lg:h-[clamp(420px,66vh,600px)] lg:max-w-none"
            >
              <div className="absolute inset-0">
                {mode === 'canvas' ? <RequestScene progress={progress} /> : <StaticStage />}
              </div>

              <ul className="absolute inset-0">
                {HERO_LAYERS.map((layer, index) => (
                  <li
                    key={layer.id}
                    className="absolute left-0 right-0 flex -translate-y-1/2 items-center gap-3"
                    style={{ top: `${plateTopPercent(PLATE_Y[index])}%` }}
                  >
                    <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-muted">
                      {layer.name}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`h-px flex-1 ${
                        active === index
                          ? index === 1
                            ? 'bg-amber/70'
                            : 'bg-cyan/70'
                          : 'bg-line'
                      }`}
                    />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
