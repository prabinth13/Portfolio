"use client";
import { useEffect, useRef } from "react";

export default function Effects() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.remove("wait"); io.unobserve(e.target); } }), { threshold: 0.1 });
    document.querySelectorAll("[data-reveal]").forEach(el => { (el as HTMLElement).style.transitionDelay = `${[...el.parentElement!.children].indexOf(el) % 6 * 110}ms`; el.classList.add("wait"); io.observe(el); });
    const c = ref.current, g = c?.getContext("2d");
    if (!c || !g) return () => io.disconnect();
    let w = 0, h = 0, raf = 0, my = 0.5, ease = 0.5;
    const size = () => { w = c.width = c.offsetWidth; h = c.height = c.offsetHeight; };
    const draw = (t: number) => {
      g.clearRect(0, 0, w, h);
      g.strokeStyle = getComputedStyle(c).color;
      ease += (my - ease) * .03;
      for (let k = 0; k < 28; k++) {
        g.globalAlpha = .06 + .22 * Math.sin(Math.PI * k / 27);
        g.beginPath();
        for (let x = 0; x <= w + 12; x += 12) {
          const u = x / w, s = t / 4000;
          const y = h * (.72 - .22 * u) + Math.sin(u * 5 + s + k * .11) * h * .13 * (.4 + u) + Math.sin(u * 9 - s * 1.4 + k * .07) * h * .05 + (k - 14) * 5 * (.3 + u) + (ease - .5) * 60 * u;
          x ? g.lineTo(x, y) : g.moveTo(x, y);
        }
        g.stroke();
      }
      raf = requestAnimationFrame(draw);
    };
    const move = (ev: PointerEvent) => { my = ev.clientY / innerHeight; };
    size(); raf = requestAnimationFrame(draw);
    addEventListener("resize", size); addEventListener("pointermove", move);
    return () => { cancelAnimationFrame(raf); io.disconnect(); removeEventListener("resize", size); removeEventListener("pointermove", move); };
  }, []);
  return <canvas ref={ref} aria-hidden="true" />;
}
