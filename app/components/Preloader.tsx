"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";

export default function Preloader({ onComplete }: { onComplete: () => void }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const topCurtainRef = useRef<HTMLDivElement>(null);
  const botCurtainRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const progressWrapRef = useRef<HTMLDivElement>(null);

  const [count, setCount] = useState(0);

  useEffect(() => {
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

      /* ── 1. Entrance: logo + tagline with 3D feel ── */
      tl.set(rootRef.current, { autoAlpha: 1 })
        .fromTo(
          logoRef.current,
          { scale: 0.7, opacity: 0, y: 30, rotateX: 15 },
          { scale: 1, opacity: 1, y: 0, rotateX: 0, duration: 0.8, ease: "back.out(1.7)" }
        )
        .fromTo(
          taglineRef.current,
          { opacity: 0, y: 15 },
          { opacity: 1, y: 0, duration: 0.55, ease: "power3.out" },
          "-=0.3"
        )
        .fromTo(
          progressWrapRef.current,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.45, ease: "power2.out" },
          "-=0.2"
        );

      /* ── 2. Progress bar + counter ── */
      tl.to(
        progressBarRef.current,
        {
          width: "100%",
          duration: 1.3,
          ease: "power2.inOut",
          onUpdate() {
            const p = Math.round(
              (gsap.getProperty(progressBarRef.current, "width") as number /
                (progressWrapRef.current?.offsetWidth ?? 1)) *
                100
            );
            setCount(Math.min(p, 100));
          },
        },
        "+=0.05"
      );

      /* ── 3. Exit Animation: Curtains Split ── */
      tl.to([logoRef.current, taglineRef.current, progressWrapRef.current], {
        opacity: 0,
        scale: 0.9,
        y: -15,
        duration: 0.35,
        ease: "power2.in",
        stagger: 0.05,
      });

      tl.to(
        topCurtainRef.current,
        { yPercent: -100, duration: 0.7, ease: "power4.inOut" },
        "<"
      ).to(
        botCurtainRef.current,
        { yPercent: 100, duration: 0.7, ease: "power4.inOut" },
        "<"
      );

      /* ── 4. Hide root ── */
      tl.set(rootRef.current, { autoAlpha: 0 });
    }, rootRef);

    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[9999] pointer-events-none"
      style={{ visibility: "visible" }}
      aria-hidden="true"
    >
      {/* ── Top curtain ── */}
      <div
        ref={topCurtainRef}
        className="absolute inset-x-0 top-0 h-1/2 bg-[#040814]"
        style={{ transformOrigin: "top center" }}
      />

      {/* ── Bottom curtain ── */}
      <div
        ref={botCurtainRef}
        className="absolute inset-x-0 bottom-0 h-1/2 bg-[#040814]"
        style={{ transformOrigin: "bottom center" }}
      />

      {/* ── Center content ── */}
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 bg-[#040814]">
        {/* Glowing 3D Emblem Container */}
        <div ref={logoRef} className="flex flex-col items-center gap-4 opacity-0 relative">
          <div className="relative w-24 h-24">
            <div className="absolute inset-0 rounded-3xl bg-blue-500 blur-2xl opacity-50 animate-pulse" />
            <div className="relative w-full h-full rounded-3xl bg-gradient-to-tr from-blue-600 to-cyan-400 p-1 flex items-center justify-center shadow-2xl border border-white/20">
              <div className="w-full h-full rounded-[22px] bg-[#060c1d] flex items-center justify-center p-3">
                <Image
                  src="/image/icon/logoesolusindo.png"
                  alt="Logo Esolusindo"
                  width={80}
                  height={80}
                  className="object-contain w-full h-full"
                  priority
                />
              </div>
            </div>
          </div>
          <span className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Esolusindo
          </span>
        </div>

        {/* Tagline */}
        <p
          ref={taglineRef}
          className="text-cyan-300 text-xs sm:text-sm tracking-[0.25em] uppercase font-bold opacity-0"
        >
          Solutions Today, Innovation Tomorrow
        </p>

        {/* Progress bar container */}
        <div ref={progressWrapRef} className="w-64 opacity-0 mt-2">
          <div className="h-[4px] w-full rounded-full bg-white/10 overflow-hidden relative">
            <div
              ref={progressBarRef}
              className="h-full rounded-full bg-gradient-to-r from-blue-600 via-cyan-400 to-blue-400 shadow-[0_0_12px_#38bdf8]"
              style={{ width: "0%" }}
            />
          </div>
          <div className="mt-2.5 flex justify-between items-center text-xs">
            <span className="text-slate-400 text-[11px] font-medium">Memuat Sistem</span>
            <span ref={counterRef} className="text-cyan-300 font-bold tabular-nums">
              {count}%
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
