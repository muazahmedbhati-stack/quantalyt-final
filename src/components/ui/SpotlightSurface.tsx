"use client";

import type { CSSProperties, MouseEvent, ReactNode } from "react";
import Link from "next/link";

interface SpotlightSurfaceProps {
  children: ReactNode;
  className?: string;
  href?: string;
  as?: "div" | "article";
  spotlightColor?: string;
}

/**
 * Interactive dark-surface card/link with cursor-tracked radial spotlight
 * and top hairline illumination without React state re-renders.
 */
export function SpotlightSurface({
  children,
  className = "",
  href,
  as = "div",
  spotlightColor = "rgba(139, 44, 255, 0.13)",
}: SpotlightSurfaceProps) {
  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
  };

  const baseClassName = `group relative overflow-hidden transition-[border-color,background-color,transform,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:shadow-[0_12px_36px_-18px_rgba(139,44,255,0.45)] ${className}`;

  const spotlightOverlay = (
    <>
      <span
        aria-hidden="true"
        style={
          {
            background: `radial-gradient(360px circle at var(--spot-x, 50%) var(--spot-y, 0%), ${spotlightColor}, transparent 70%)`,
          } as CSSProperties
        }
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[1px] scale-x-0 bg-gradient-to-r from-transparent via-[#8B2CFF] to-transparent transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
      />
    </>
  );

  if (href) {
    return (
      <Link href={href} onMouseMove={handleMouseMove} className={baseClassName}>
        {spotlightOverlay}
        {children}
      </Link>
    );
  }

  const Tag = as;
  return (
    <Tag onMouseMove={handleMouseMove} className={baseClassName}>
      {spotlightOverlay}
      {children}
    </Tag>
  );
}
