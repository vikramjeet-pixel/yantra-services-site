"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

/** Lenis smooth (lerped) scrolling + soft blur-rise reveals. */
export default function ScrollFx() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 1 });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Anchor links glide through Lenis instead of jumping.
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a) return;
      const target = document.querySelector(a.getAttribute("href") ?? "");
      if (target) {
        e.preventDefault();
        lenis.scrollTo(target as HTMLElement, { offset: -90, duration: 1.6 });
      }
    };
    document.addEventListener("click", onClick);

    const els = gsap.utils.toArray<HTMLElement>("[data-reveal]");
    const triggers = els.map((el) =>
      gsap.fromTo(
        el,
        { y: 34, opacity: 0, filter: "blur(8px)" },
        {
          y: 0,
          opacity: 1,
          filter: "blur(0px)",
          duration: 1.05,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%" },
        },
      ),
    );
    return () => {
      document.removeEventListener("click", onClick);
      triggers.forEach((t) => {
        t.scrollTrigger?.kill();
        t.kill();
      });
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);
  return null;
}
