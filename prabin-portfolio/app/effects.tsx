"use client";
import { useEffect, useRef } from "react";

export default function Effects() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.remove("wait"); io.unobserve(e.target); } }), { threshold: 0.1 });
    document.querySelectorAll("[data-reveal]").forEach(el => { el.classList.add("wait"); io.observe(el); });
    const c = ref.current, g = c?.getContext("2d");
    if (!c || !g) return () => io.disconnect();
    let w = 0, h = 0, raf = 0, mx = -999, my = -999;
    let dots: number[][] = [];
    const size = () => {
      w = c.width = c.offsetWidth; h = c.height = c.offsetHeight;
      dots = Array.from({ length: Math.min(70, Math.floor(w * h / 16000)) }, () => [Math.random() * w, Math.random() * h, (Math.random() - .5) * .25, (Math.random() - .5) * .25]);
    };
    const line = (a: number[], x: number, y: number, max: number) => {
      const d = Math.hypot(a[0] - x, a[1] - y);
      if (d < max) { g.globalAlpha = (1 - d / max) * .35; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(x, y); g.stroke(); }
    };
    const draw = () => {
      g.clearRect(0, 0, w, h);
      g.strokeStyle = g.fillStyle = getComputedStyle(c).color;
      dots.forEach((a, i) => {
        a[0] += a[2]; a[1] += a[3];
        if (a[0] < 0 || a[0] > w) a[2] *= -1;
        if (a[1] < 0 || a[1] > h) a[3] *= -1;
        g.globalAlpha = .5; g.beginPath(); g.arc(a[0], a[1], 2, 0, 7); g.fill();
        dots.slice(i + 1).forEach(b => line(a, b[0], b[1], 130));
        line(a, mx, my, 180);
      });
      raf = requestAnimationFrame(draw);
    };
    const move = (e: PointerEvent) => { const r = c.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; };
    size(); draw();
    addEventListener("resize", size); addEventListener("pointermove", move);
    return () => { cancelAnimationFrame(raf); io.disconnect(); removeEventListener("resize", size); removeEventListener("pointermove", move); };
  }, []);
  return <canvas ref={ref} aria-hidden="true" />;
}
