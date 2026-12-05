"use client";

import { useEffect, useRef, type ReactNode } from "react";

export default function ViewportReveal({
  children,
  className,
}: {
  children: ReactNode;
  className: string;
}) {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = container.current;
    if (!element || !("IntersectionObserver" in window)) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;

        entry.target.setAttribute("data-revealed", "");
        if (!reducedMotion.matches && !document.querySelector(".motion-control input:checked")) {
          entry.target.setAttribute("data-reveal-playing", "");
        }
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.28 });

    function finishReveal(event: AnimationEvent) {
      if (!(event.target instanceof Element)) return;

      const item = event.target.closest<HTMLElement>("[data-display-reveal]");
      if (item?.dataset.displayReveal === event.animationName) {
        item.removeAttribute("data-reveal-playing");
      }
    }

    element
      .querySelectorAll("[data-display-reveal]:not([data-revealed])")
      .forEach((item) => observer.observe(item));
    element.addEventListener("animationend", finishReveal);
    element.addEventListener("animationcancel", finishReveal);

    return () => {
      observer.disconnect();
      element.removeEventListener("animationend", finishReveal);
      element.removeEventListener("animationcancel", finishReveal);
    };
  }, []);

  return (
    <div ref={container} className={className}>
      {children}
    </div>
  );
}
