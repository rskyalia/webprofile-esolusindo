"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";

/**
 * Preloader — shown once per session.
 * Sequence:
 *  1. Logo + tagline fade / scale in
 *  2. Progress bar fills left→right (simulated, ~1.6 s)
 *  3. Counter 0 → 100 %
 *  4. Two curtain panels wipe up (top) & down (bottom) revealing the page
 */
export default function Preloader({ onComplete }: { onComplete: () => void }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const topCurtainRef = useRef<HTMLDivElement>(null);
  const botCurtainRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const progressWrapRef = useRef<HTMLDivElement>(null);

  // keep progress counter in sync
  const [count, setCount] = useState(0);

  useEffect(() => {
    // Don't run if already done (e.g. hot-reload)
    const done = sessionStorage.getItem("preloader-done");
    if (done) {
      onComplete();
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          sessionStorage.setItem("preloader-done", "1");
          onComplete();
        },
      });

      /* ── 1. Entrance: logo + tagline ── */
      tl.set(rootRef.current, { autoAlpha: 1 })
        .fromTo(
          logoRef.current,
          { scale: 0.6, opacity: 0, y: 24 },
          { scale: 1, opacity: 1, y: 0, duration: 0.75, ease: "back.out(1.7)" }
        )
        .fromTo(
          taglineRef.current,
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.55, ease: "power3.out" },
          "-=0.3"
        )
        .fromTo(
          progressWrapRef.current,
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" },
          "-=0.2"
        );

      /* ── 2. Progress bar + counter (runs 1.4 s) ── */
      tl.to(
        progressBarRef.current,
        {
          width: "100%",
          duration: 1.4,
          ease: "power1.inOut",
          onUpdate() {
            const p = Math.round(
              (gsap.getProperty(progressBarRef.current, "width") as number /
                (progressWrapRef.current?.offsetWidth ?? 1)) *
                100
            );
            setCount(Math.min(p, 100));
          },
        },
        "+=0.1"
      );

      /* ── 3. Brief pause, then curtain exit ── */
      tl.to([logoRef.current, taglineRef.current, progressWrapRef.current], {
        opacity: 0,
        y: -20,
        duration: 0.35,
        ease: "power2.in",
        stagger: 0.06,
      });

      tl.to(
        topCurtainRef.current,
        { yPercent: -100, duration: 0.65, ease: "power3.inOut" },
        "<"
      ).to(
        botCurtainRef.current,
        { yPercent: 100, duration: 0.65, ease: "power3.inOut" },
        "<"
      );

      /* ── 4. Hide root after curtains gone ── */
      tl.set(rootRef.current, { autoAlpha: 0 });
    }, rootRef);

    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    /* Root: covers full viewport, sits above everything */
    <div
      ref={rootRef}
      className="fixed inset-0 z-[9999] pointer-events-none"
      style={{ visibility: "visible" }}
      aria-hidden="true"
    >
      {/* ── Top curtain ── */}
      <div
        ref={topCurtainRef}
        className="absolute inset-x-0 top-0 h-1/2 bg-[#060d1f]"
        style={{ transformOrigin: "top center" }}
      />

      {/* ── Bottom curtain ── */}
      <div
        ref={botCurtainRef}
        className="absolute inset-x-0 bottom-0 h-1/2 bg-[#060d1f]"
        style={{ transformOrigin: "bottom center" }}
      />

      {/* ── Center content (sits between curtains) ── */}
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 bg-[#060d1f]">
        {/* Logo */}
        <div ref={logoRef} className="flex flex-col items-center gap-3 opacity-0">
          <div className="w-20 h-20 rounded-2xl overflow-hidden shadow-2xl ring-4 ring-white/10">
            <Image
              src="/image/icon/logoesolusindo.png"
              alt="Logo Esolusindo"
              width={80}
              height={80}
              className="object-contain w-full h-full"
              priority
            />
          </div>
          <span className="text-2xl font-bold text-white tracking-tight">
            Esolusindo
          </span>
        </div>

        {/* Tagline */}
        <p
          ref={taglineRef}
          className="text-blue-300/80 text-sm tracking-widest uppercase opacity-0"
        >
          Solutions Today, Innovation Tomorrow
        </p>

        {/* Progress */}
        <div ref={progressWrapRef} className="w-56 opacity-0">
          {/* Bar */}
          <div className="h-[3px] w-full rounded-full bg-white/10 overflow-hidden">
            <div
              ref={progressBarRef}
              className="h-full rounded-full bg-gradient-to-r from-blue-500 to-blue-300"
              style={{ width: "0%" }}
            />
          </div>
          {/* Counter */}
          <div className="mt-2 text-right">
            <span ref={counterRef} className="text-xs text-blue-300/60 tabular-nums">
              {count}%
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
