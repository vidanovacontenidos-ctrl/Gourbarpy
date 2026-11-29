"use client";

import { useEffect, useRef } from "react";

interface EmbersProps {
  /** Partículas por cada 100.000 px² (se reduce automáticamente en móvil). */
  density?: number;
  className?: string;
}

interface Particle {
  x: number;
  y: number;
  r: number;
  vy: number;
  vx: number;
  life: number;
  max: number;
  hue: number;
  phase: number;
}

/**
 * Brasas/chispas que suben, dibujadas en <canvas>.
 * - Se pausa cuando no está en pantalla o la pestaña está oculta.
 * - Se desactiva si el usuario prefiere reducir movimiento.
 */
export function Embers({ density = 6, className = "" }: EmbersProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let width = 0;
    let height = 0;
    let particles: Particle[] = [];
    let raf = 0;
    let visible = true;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const spawn = (initial = false): Particle => ({
      x: Math.random() * width,
      y: initial ? Math.random() * height : height + 10,
      r: Math.random() * 1.8 + 0.6,
      vy: -(Math.random() * 0.9 + 0.35),
      vx: (Math.random() - 0.5) * 0.35,
      life: 0,
      max: Math.random() * 260 + 180,
      hue: Math.random() * 28 + 18,
      phase: Math.random() * Math.PI * 2,
    });

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const mobileFactor = width < 768 ? 0.55 : 1;
      const count = Math.round(((width * height) / 100000) * density * mobileFactor);
      particles = Array.from({ length: Math.min(count, 140) }, () => spawn(true));
    };

    const tick = () => {
      if (!visible) return;
      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = "lighter";
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.life++;
        p.phase += 0.04;
        p.x += p.vx + Math.sin(p.phase) * 0.25;
        p.y += p.vy;
        const t = p.life / p.max;
        const alpha = Math.max(0, Math.sin(Math.PI * t)) * (0.6 + Math.sin(p.phase * 3) * 0.25);
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 4);
        grad.addColorStop(0, `hsla(${p.hue + 15}, 100%, 75%, ${alpha})`);
        grad.addColorStop(0.4, `hsla(${p.hue}, 100%, 55%, ${alpha * 0.6})`);
        grad.addColorStop(1, `hsla(${p.hue}, 100%, 45%, 0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 4, 0, Math.PI * 2);
        ctx.fill();
        if (p.life >= p.max || p.y < -20) particles[i] = spawn();
      }
      ctx.globalCompositeOperation = "source-over";
      raf = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(([entry]) => {
      const wasVisible = visible;
      visible = entry.isIntersecting && !document.hidden;
      if (visible && !wasVisible) raf = requestAnimationFrame(tick);
    });
    const onVisibility = () => {
      const wasVisible = visible;
      visible = !document.hidden;
      if (visible && !wasVisible) raf = requestAnimationFrame(tick);
    };

    resize();
    io.observe(canvas);
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVisibility);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [density]);

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      aria-hidden
    />
  );
}

/** Humo suave hecho con gradientes animados (CSS puro, muy liviano). */
export function Smoke({ className = "" }: { className?: string }) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden>
      <div className="absolute -left-1/4 bottom-0 h-2/3 w-3/4 animate-smoke rounded-full bg-[radial-gradient(closest-side,rgba(250,247,242,0.08),transparent)] blur-3xl" />
      <div
        className="absolute -right-1/4 bottom-1/4 h-1/2 w-2/3 animate-smoke rounded-full bg-[radial-gradient(closest-side,rgba(250,247,242,0.06),transparent)] blur-3xl"
        style={{ animationDelay: "-7s" }}
      />
    </div>
  );
}
