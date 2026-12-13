"use client";

import { useEffect, useRef } from "react";
import { FIELD_PRESETS, sampleHarmonicY, type FieldPresetName } from "./wave.ts";

export interface HarmonicFieldProps {
  lines?: number;
  steps?: number;
  preset?: FieldPresetName;
  leftQuietZone?: number;
  className?: string;
}

/**
 * Accessible, DPR-aware generative harmonic wave canvas that pauses automatically when
 * scrolled outside the viewport or when the user prefers reduced motion.
 */
export function HarmonicField({
  lines = 22,
  steps = 72,
  preset = "obsidian",
  leftQuietZone = 0.08,
  className = "pointer-events-none absolute inset-0 h-full w-full",
}: HarmonicFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef({ x: 0.78, y: 0.45, tx: 0.78, ty: 0.45, active: 0, targetActive: 0 });
  const palette = FIELD_PRESETS[preset];

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    if (!canvas || !host) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let raf = 0;
    let visible = true;

    const resize = () => {
      const rect = host.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const render = (time: number) => {
      if (!width || !height) return;
      ctx.clearRect(0, 0, width, height);

      const p = pointerRef.current;
      p.x += (p.tx - p.x) * 0.06;
      p.y += (p.ty - p.y) * 0.06;
      p.active += (p.targetActive - p.active) * 0.06;

      const phase = time * 0.00055;
      const denom = Math.max(1, lines - 1);

      for (let i = 0; i < lines; i++) {
        const lineFrac = i / denom;
        const baseY = height * (0.12 + lineFrac * 0.78);
        const isAccent = i % 4 === 1 || i === Math.floor(lines / 2);
        const alpha = (0.045 + Math.sin(lineFrac * Math.PI) * 0.14) * (isAccent ? 1.35 : 1);

        ctx.beginPath();
        for (let s = 0; s <= steps; s++) {
          const xFrac = s / steps;
          const x = xFrac * width;
          const y = sampleHarmonicY({
            xFrac,
            lineFrac,
            baseY,
            height,
            phase,
            pointerX: p.x,
            pointerY: p.y,
            pointerStrength: p.active,
            leftQuietZone,
          });
          if (s === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }

        const [r, g, b] = isAccent ? palette.accentRgb : palette.baseRgb;
        const clampedAlpha = Math.min(alpha, isAccent ? 0.32 : 0.2).toFixed(3);
        ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${clampedAlpha})`;
        ctx.lineWidth = isAccent ? 1.05 : 0.75;
        ctx.stroke();
      }
    };

    const onMove = (e: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointerRef.current.tx = (e.clientX - rect.left) / rect.width;
      pointerRef.current.ty = (e.clientY - rect.top) / rect.height;
      pointerRef.current.targetActive = 1;
    };

    const onLeave = () => {
      pointerRef.current.targetActive = 0;
    };

    const loop = (now: number) => {
      if (visible) render(now);
      raf = window.requestAnimationFrame(loop);
    };

    resize();
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);

    const ro = new ResizeObserver(() => {
      resize();
      if (reduced) render(0);
    });
    ro.observe(host);

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 },
    );
    io.observe(host);

    if (reduced) render(0);
    else raf = window.requestAnimationFrame(loop);

    return () => {
      window.cancelAnimationFrame(raf);
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      ro.disconnect();
      io.disconnect();
    };
  }, [leftQuietZone, lines, palette, steps]);

  return <canvas ref={canvasRef} aria-hidden="true" className={className} />;
}
