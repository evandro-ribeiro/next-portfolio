"use client";

import { useEffect, useRef } from "react";

const spacing = 21;
const radius = 150;

export default function PointerEffects() {
  const field = useRef<HTMLCanvasElement>(null);
  const glow = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = field.current!;
    const light = glow.current!;
    const context = canvas.getContext("2d");
    if (!context) return;
    const ctx = context;

    let frame = 0;
    let previous = 0;
    let width = 0;
    let height = 0;
    let visible = false;
    let active = false;
    let x = 0;
    let y = 0;
    let lightX = 0;
    let lightY = 0;
    const dots: { x: number; y: number; dx: number; dy: number }[] = [];

    function requestDraw() {
      if (!frame && width) frame = requestAnimationFrame(draw);
    }

    function draw(time: number) {
      frame = 0;
      const elapsed = previous ? Math.min(time - previous, 40) : 16;
      previous = time;
      const ease = 1 - Math.exp(-elapsed / 85);
      lightX += (x - lightX) * ease;
      lightY += (y - lightY) * ease;
      light.style.transform = `translate3d(${lightX}px,${lightY}px,0)`;
      let moving = active && Math.hypot(x - lightX, y - lightY) > 0.2;

      if (visible) {
        const bounds = canvas.getBoundingClientRect();
        const px = x - bounds.left;
        const py = y - bounds.top;
        const inside = active && py >= 0 && py <= height && px >= 0 && px <= width;
        ctx.clearRect(0, 0, width, height);
        ctx.fillStyle = "#76efc8";
        for (const dot of dots) {
          const dx = dot.x - px;
          const dy = dot.y - py;
          const distance = Math.hypot(dx, dy);
          // A soft falloff pushes nearby points away and lets the grid settle.
          const force = inside ? Math.max(0, 1 - distance / radius) ** 2 : 0;
          const push = (force * 53) / (distance + 6);
          const targetX = dx * push;
          const targetY = dy * push;
          const follow = force ? ease : ease * 0.55;
          dot.dx += (targetX - dot.dx) * follow;
          dot.dy += (targetY - dot.dy) * follow;
          if (Math.abs(targetX - dot.dx) + Math.abs(targetY - dot.dy) > 0.08)
            moving = true;

          const energy = Math.min(1, Math.hypot(dot.dx, dot.dy) / 24);
          ctx.globalAlpha = 0.26 + energy * 0.7;
          ctx.beginPath();
          ctx.arc(dot.x + dot.dx, dot.y + dot.dy, 1.2 + energy, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      if (moving) requestDraw();
      else previous = 0;
    }

    function leave() {
      active = false;
      light.style.opacity = "0";
      requestDraw();
    }

    function move(event: PointerEvent) {
      if (!width || event.pointerType !== "mouse") return;
      x = event.clientX;
      y = event.clientY;
      if (!active) {
        lightX = x;
        lightY = y;
        light.style.opacity = "1";
      }
      active = true;
      requestDraw();
    }

    const resize = new ResizeObserver(() => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      dots.length = 0;
      if (!width) {
        leave();
        return;
      }
      const ratio = Math.min(window.devicePixelRatio, 2);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      for (let i = (width % spacing) / 2; i < width; i += spacing) {
        for (let j = (height % spacing) / 2; j < height; j += spacing) {
          dots.push({ x: i, y: j, dx: 0, dy: 0 });
        }
      }
      requestDraw();
    });
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) requestDraw();
    });
    function scroll() {
      if (visible && active) requestDraw();
    }

    resize.observe(canvas);
    visibility.observe(canvas);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("blur", leave);
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      visibility.disconnect();
      window.removeEventListener("pointermove", move);
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("blur", leave);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <>
      <div ref={glow} className="pointer-light" aria-hidden />
      <canvas ref={field} className="contact-dots" aria-hidden />
    </>
  );
}
