"use client";

import { useEffect, useRef } from "react";
import { gsap } from "../lib/gsap";

interface SectionHeaderProps {
  label: string;
  title: string;
  titleId?: string;
  description?: string;
  className?: string;
}

export default function SectionHeader({
  label,
  title,
  titleId,
  description,
  className = "",
}: SectionHeaderProps) {
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headerRef.current?.children ?? [],
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: headerRef.current,
            start: "top 88%",
            once: true,
          },
        }
      );
    }, headerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={headerRef} className={`text-center mb-16 max-w-3xl mx-auto px-4 ${className}`}>
      {/* 3D Glass Badge */}
      <div className="opacity-0 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 dark:bg-blue-400/10 border border-blue-500/20 dark:border-blue-400/20 text-blue-600 dark:text-blue-400 text-xs font-bold uppercase tracking-widest backdrop-blur-md shadow-sm mb-4">
        <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" aria-hidden="true" />
        {label}
      </div>

      {/* Elegant 3D Title */}
      <h2
        id={titleId}
        className="opacity-0 text-3xl sm:text-4xl md:text-5xl font-extrabold text-foreground tracking-tight leading-[1.2]"
      >
        {title}
      </h2>

      {/* Description */}
      {description && (
        <p className="opacity-0 mt-4 text-muted text-base sm:text-lg leading-relaxed max-w-2xl mx-auto">
          {description}
        </p>
      )}
    </div>
  );
}
