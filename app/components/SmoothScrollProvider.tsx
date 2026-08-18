"use client";

import { createContext, useCallback, useContext, useEffect } from "react";
import { initGsap, scrollToSection } from "../lib/gsap";
import { ScrollTrigger } from "../lib/gsap";

type SmoothScrollContextValue = {
  scrollTo: (target: string | HTMLElement, duration?: number) => void;
};

const SmoothScrollContext = createContext<SmoothScrollContextValue | null>(null);

export function useSmoothScroll() {
  const ctx = useContext(SmoothScrollContext);
  if (!ctx) {
    throw new Error("useSmoothScroll must be used within SmoothScrollProvider");
  }
  return ctx;
}

export default function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const scrollTo = useCallback(
    (target: string | HTMLElement, duration?: number) => {
      scrollToSection(target, duration);
    },
    []
  );

  useEffect(() => {
    initGsap();

    const handleClick = (event: MouseEvent) => {
      const anchor = (event.target as HTMLElement).closest<HTMLAnchorElement>(
        'a[href^="#"]'
      );
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;

      const id = href.slice(1);
      const target = document.getElementById(id);
      if (!target) return;

      event.preventDefault();
      scrollToSection(target);
    };

    document.addEventListener("click", handleClick);

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    window.addEventListener("resize", refresh);

    return () => {
      document.removeEventListener("click", handleClick);
      window.removeEventListener("load", refresh);
      window.removeEventListener("resize", refresh);
    };
  }, []);

  return (
    <SmoothScrollContext.Provider value={{ scrollTo }}>
      {children}
    </SmoothScrollContext.Provider>
  );
}
