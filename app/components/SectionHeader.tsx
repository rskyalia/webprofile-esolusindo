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
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          stagger: 0.12,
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
    <div ref={headerRef} className={`text-center mb-16 ${className}`}>
      <span className="opacity-0 block text-sm font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-widest">
        {label}
      </span>
      <h2
        id={titleId}
        className="opacity-0 mt-3 text-3xl md:text-4xl font-bold text-foreground tracking-tight"
      >
        {title}
      </h2>
      {description && (
        <p className="opacity-0 mt-4 text-muted max-w-xl mx-auto text-base leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
