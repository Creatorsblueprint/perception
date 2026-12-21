"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";

export function OpticalLightCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;
    const pointer = { x: 0.5, y: 0.42, tx: 0.5, ty: 0.42 };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      pointer.tx = (e.clientX - rect.left) / rect.width;
      pointer.ty = (e.clientY - rect.top) / rect.height;
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const drawFrame = (timeMs: number) => {
      const t = timeMs * 0.00035;
      pointer.x += (pointer.tx - pointer.x) * 0.045;
      pointer.y += (pointer.ty - pointer.y) * 0.045;

      ctx.clearRect(0, 0, width, height);

      // Deep ambient base wash
      ctx.fillStyle = "#041628";
      ctx.fillRect(0, 0, width, height);

      // Orb 1: Slate Blue atmospheric dome
      const g1x = width * (0.28 + Math.sin(t * 0.9) * 0.1 + (pointer.x - 0.5) * 0.12);
      const g1y = height * (0.3 + Math.cos(t * 0.7) * 0.08 + (pointer.y - 0.5) * 0.08);
      const r1 = Math.max(width, height) * 0.58;
      const g1 = ctx.createRadialGradient(g1x, g1y, 0, g1x, g1y, r1);
      g1.addColorStop(0, "rgba(25, 48, 73, 0.72)");
      g1.addColorStop(0.45, "rgba(12, 32, 53, 0.28)");
      g1.addColorStop(1, "rgba(4, 22, 40, 0)");
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, width, height);

      // Orb 2: Subtle Brushed Champagne prism refraction following cursor
      const g2x = width * (0.52 + Math.cos(t * 0.8) * 0.09 + (pointer.x - 0.5) * 0.28);
      const g2y = height * (0.48 + Math.sin(t * 0.65) * 0.07 + (pointer.y - 0.5) * 0.22);
      const r2 = Math.max(width, height) * 0.34;
      const g2 = ctx.createRadialGradient(g2x, g2y, 0, g2x, g2y, r2);
      g2.addColorStop(0, "rgba(197, 160, 89, 0.16)");
      g2.addColorStop(0.35, "rgba(148, 160, 176, 0.08)");
      g2.addColorStop(1, "rgba(4, 22, 40, 0)");
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, width, height);

      // Orb 3: Cool silver caustic accent
      const g3x = width * (0.76 + Math.sin(t * 1.1) * 0.08);
      const g3y = height * (0.28 + Math.cos(t * 0.85) * 0.09);
      const r3 = Math.max(width, height) * 0.38;
      const g3 = ctx.createRadialGradient(g3x, g3y, 0, g3x, g3y, r3);
      g3.addColorStop(0, "rgba(148, 160, 176, 0.13)");
      g3.addColorStop(1, "rgba(4, 22, 40, 0)");
      ctx.fillStyle = g3;
      ctx.fillRect(0, 0, width, height);

      // Delicate optical prism diagonal light shafts
      ctx.save();
      ctx.translate(width * 0.5 + (pointer.x - 0.5) * 48, height * 0.5);
      ctx.rotate(-0.34 + Math.sin(t * 0.6) * 0.04);
      const beamGrad = ctx.createLinearGradient(-width * 0.4, 0, width * 0.4, 0);
      beamGrad.addColorStop(0, "rgba(148, 160, 176, 0)");
      beamGrad.addColorStop(0.45, "rgba(197, 160, 89, 0.045)");
      beamGrad.addColorStop(0.5, "rgba(240, 242, 246, 0.07)");
      beamGrad.addColorStop(0.55, "rgba(197, 160, 89, 0.045)");
      beamGrad.addColorStop(1, "rgba(148, 160, 176, 0)");
      ctx.fillStyle = beamGrad;
      ctx.fillRect(-width * 0.6, -height * 0.9, width * 1.2, height * 1.8);
      ctx.restore();

      if (!reduceMotion) {
        rafId = requestAnimationFrame(drawFrame);
      }
    };

    if (reduceMotion) {
      drawFrame(0);
    } else {
      rafId = requestAnimationFrame(drawFrame);
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, [reduceMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none"
    />
  );
}
