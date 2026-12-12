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

    // Scroll progress bar
    const bar = document.getElementById("scroll-progress");
    const onScroll = (e: { progress?: number; scroll?: number; limit?: number }) => {
      const progress =
        typeof e.progress === "number" && e.progress > 0
          ? e.progress
          : e.limit
            ? (e.scroll ?? 0) / e.limit
            : 0;
      if (bar) bar.style.transform = `scaleX(${Math.min(1, Math.max(0, progress))})`;
    };
    lenis.on("scroll", onScroll);

    // Card spotlight follows the mouse
    const onMove = (e: PointerEvent) => {
      const card = (e.target as HTMLElement).closest<HTMLElement>(".spotlight");
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    document.addEventListener("pointermove", onMove);

    // Per-word headline reveals
    const splitTriggers: gsap.core.Tween[] = [];
    document.querySelectorAll<HTMLElement>("[data-split]").forEach((el) => {
      const walk = (node: Node) => {
        if (node.nodeType === Node.TEXT_NODE) {
          const frag = document.createDocumentFragment();
          (node.textContent ?? "").split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) frag.appendChild(document.createTextNode(" "));
            else if (el.hasAttribute("data-letters")) {
              const word = document.createElement("span");
              word.className = "inline-block whitespace-nowrap";
              part.split("").forEach((ch) => {
                const span = document.createElement("span");
                span.className = "split-word";
                span.textContent = ch;
                word.appendChild(span);
              });
              frag.appendChild(word);
            } else {
              const span = document.createElement("span");
              span.className = "split-word";
              span.textContent = part;
              frag.appendChild(span);
            }
          });
          node.parentNode?.replaceChild(frag, node);
        } else if (node.nodeType === Node.ELEMENT_NODE && (node as Element).tagName !== "BR") {
          const el = node as HTMLElement;
          if (el.classList.contains("text-sunset")) {
            // Gradient-clipped text must stay whole or it renders invisible.
            el.classList.add("split-word");
          } else {
            Array.from(node.childNodes).forEach(walk);
          }
        }
      };
      Array.from(el.childNodes).forEach(walk);
      splitTriggers.push(
        gsap.fromTo(
          el.querySelectorAll(".split-word"),
          { y: 44, opacity: 0, filter: "blur(10px)" },
          {
            y: 0,
            opacity: 1,
            filter: "blur(0px)",
            duration: 0.95,
            stagger: el.hasAttribute("data-letters") ? 0.028 : 0.055,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 88%" },
          },
        ),
      );
    });

    // Process stacking cards: previous card scales down as the next covers it
    const stackCards = gsap.utils.toArray<HTMLElement>("[data-stack-card]");
    // A card only scales/dims once the NEXT card's top edge reaches this
    // card's bottom edge (i.e. it is actually being covered), finishing
    // when the next card sticks. Until then it stays fully bright, and
    // the incoming/topmost card is never dimmed.
    const stackTriggers = stackCards.slice(0, -1).map((card, i) =>
      gsap.to(card, {
        scale: 0.94,
        filter: "brightness(0.65)",
        transformOrigin: "center top",
        ease: "none",
        scrollTrigger: {
          trigger: stackCards[i + 1],
          // Card i sticks at top:104+i*14; covering starts when the next
          // card top hits its bottom edge, ends at next card's sticky top.
          start: () => `top ${104 + i * 14 + card.offsetHeight}`,
          end: () => `top ${104 + (i + 1) * 14}`,
          scrub: true,
          invalidateOnRefresh: true,
        },
      }),
    );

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
      document.removeEventListener("pointermove", onMove);
      splitTriggers.forEach((t) => {
        t.scrollTrigger?.kill();
        t.kill();
      });
      stackTriggers.forEach((t) => {
        t.scrollTrigger?.kill();
        t.kill();
      });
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
