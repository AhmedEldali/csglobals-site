"use client";
import { useEffect } from "react";

// Fades blocks marked data-reveal in as they scroll into view, on every
// phone. With "reduce motion" on they fade without moving (globals.css).
// Without JavaScript everything is simply visible.
export default function Reveal() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (!("IntersectionObserver" in window) || !els.length) return;
    document.documentElement.classList.add("reveal-on");
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      }
    }, { threshold: 0.12 });
    els.forEach((el, i) => { el.style.transitionDelay = `${Math.min(i % 4, 3) * 90}ms`; io.observe(el); });
    return () => io.disconnect();
  }, []);
  return null;
}
