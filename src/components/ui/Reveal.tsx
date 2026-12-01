"use client";

import { useEffect, useRef, useState } from "react";

type RevealVariant = "up" | "fade" | "scale";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
  variant?: RevealVariant;
}

const hiddenState: Record<RevealVariant, string> = {
  up: "translate-y-4 opacity-0",
  fade: "opacity-0",
  scale: "scale-[0.98] translate-y-2 opacity-0",
};

/**
 * Renders visible in initial SSR HTML (avoiding hidden-content SEO penalties)
 * and smoothly animates off-screen blocks as visitors scroll them into view.
 */
export function Reveal({
  children,
  className = "",
  delayMs = 0,
  variant = "up",
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.95) {
      return;
    }

    setHidden(true);

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setHidden(false);
          observer.disconnect();
        }
      },
      { threshold: 0.06, rootMargin: "0px 0px -18px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delayMs}ms` }}
      className={`transition-[opacity,transform] duration-600 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-[opacity,transform] ${
        hidden ? hiddenState[variant] : "translate-y-0 scale-100 opacity-100"
      } ${className}`}
    >
      {children}
    </div>
  );
}
