"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import TiltCard from "./3d/TiltCard";

gsap.registerPlugin(ScrollTrigger);

/* ── Magnetic button hook ── */
function useMagnetic(ref: React.RefObject<HTMLElement | null>, strength = 0.35) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) * strength;
      const dy = (e.clientY - cy) * strength;
      gsap.to(el, { x: dx, y: dy, duration: 0.3, ease: "power2.out" });
    };
    const onLeave = () => {
      gsap.to(el, { x: 0, y: 0, duration: 0.5, ease: "elastic.out(1, 0.4)" });
    };

    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, [ref, strength]);
}

export default function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const descRef = useRef<HTMLDivElement>(null);
  const btn1Ref = useRef<HTMLAnchorElement>(null);
  const btn2Ref = useRef<HTMLAnchorElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const floatingCardsRef = useRef<HTMLDivElement>(null);

  useMagnetic(btn1Ref as React.RefObject<HTMLElement>);
  useMagnetic(btn2Ref as React.RefObject<HTMLElement>);

  useEffect(() => {
    const ctx = gsap.context(() => {
      /* ── Entrance animations ── */
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        bgRef.current,
        { scale: 1.1, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1.6, ease: "power2.out" }
      )
        .fromTo(overlayRef.current, { opacity: 0 }, { opacity: 1, duration: 1 }, "-=1.2")
        .fromTo(badgeRef.current, { opacity: 0, y: 30, scale: 0.9 }, { opacity: 1, y: 0, scale: 1, duration: 0.6 }, "-=0.7")
        .fromTo(titleRef.current, { opacity: 0, y: 40, rotateX: 12 }, { opacity: 1, y: 0, rotateX: 0, duration: 0.85 }, "-=0.4")
        .fromTo(descRef.current, { opacity: 0, y: 25 }, { opacity: 1, y: 0, duration: 0.6 }, "-=0.3")
        .fromTo(
          [btn1Ref.current, btn2Ref.current],
          { opacity: 0, y: 25, scale: 0.9 },
          { opacity: 1, y: 0, scale: 1, duration: 0.5, stagger: 0.12 },
          "-=0.2"
        )
        .fromTo(statsRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5 }, "-=0.2")
        .fromTo(
          floatingCardsRef.current?.children ?? [],
          { opacity: 0, scale: 0.8, y: 30 },
          { opacity: 1, scale: 1, y: 0, duration: 0.7, stagger: 0.15, ease: "back.out(1.5)" },
          "-=0.4"
        );

      /* ── Parallax on scroll ── */
      gsap.to(bgRef.current, {
        yPercent: 15,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1.5,
        },
      });

      /* ── Continuous floating animation for decorative badges ── */
      gsap.to(".hero-float-1", {
        y: -12,
        rotation: 1.5,
        duration: 3.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
      gsap.to(".hero-float-2", {
        y: 12,
        rotation: -1.5,
        duration: 4.2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 0.8,
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="beranda"
      ref={heroRef}
      className="relative min-h-[100svh] flex items-center justify-center overflow-hidden bg-[#04091a]"
      aria-labelledby="hero-title"
    >
      {/* ── Ambient Glowing 3D Orbs in Background ── */}
      <div
        className="pointer-events-none absolute top-1/4 left-1/10 w-96 h-96 rounded-full bg-blue-600/25 blur-[100px] animate-orb-1 select-none"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-1/4 right-1/10 w-[480px] h-[480px] rounded-full bg-indigo-600/20 blur-[120px] animate-orb-2 select-none"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-sky-500/10 blur-[140px] animate-pulse-glow select-none"
        aria-hidden="true"
      />

      {/* ── Background Image with Smooth Parallax & Blending ── */}
      <div
        ref={bgRef}
        className="absolute inset-0 opacity-0 will-change-transform select-none"
        aria-hidden="true"
      >
        <Image
          src="/image/background/background-esolusindo/esolusindo.png"
          alt="Esolusindo Background"
          fill
          priority
          className="object-cover object-center md:object-right-top"
          sizes="100vw"
        />
      </div>

      {/* ── Multi-Layer Gradient Overlay (Crisp Legibility + 3D Depth) ── */}
      <div
        ref={overlayRef}
        className="absolute inset-0 opacity-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(105deg, rgba(4,9,26,0.94) 0%, rgba(5,15,45,0.88) 38%, rgba(8,24,68,0.72) 65%, rgba(15,35,95,0.45) 85%, rgba(20,45,120,0.25) 100%)",
        }}
        aria-hidden="true"
      />

      {/* Top & Bottom Vignette for seamless transitions */}
      <div
        className="absolute inset-0 pointer-events-none bg-gradient-to-t from-[#04091a] via-transparent to-[#04091a]/80"
        aria-hidden="true"
      />

      {/* ── Main Content Container ── */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-6 lg:px-12 pt-28 pb-20 grid lg:grid-cols-12 gap-12 items-center min-h-[100svh]">
        {/* Left Column: Text & 3D Interactive Elements */}
        <div className="lg:col-span-7 flex flex-col justify-center">
          {/* 3D Floating Pill Badge */}
          <div ref={badgeRef} className="opacity-0 mb-6 flex items-center gap-3 flex-wrap">
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-blue-500/15 border border-blue-400/30 text-blue-200 text-xs sm:text-sm font-semibold backdrop-blur-xl shadow-[0_4px_20px_rgba(37,99,235,0.25)]">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyan-400 shadow-[0_0_10px_#22d3ee]" />
              </span>
              <span>Software House Jember & Konsultan IT</span>
            </div>
          </div>

          {/* 3D Elevated Title */}
          <h1
            id="hero-title"
            ref={titleRef}
            className="opacity-0 font-extrabold text-white leading-[1.12] tracking-tight mb-6"
            style={{
              fontSize: "clamp(2.4rem, 5.5vw, 4.2rem)",
              textShadow: "0 8px 32px rgba(0,0,0,0.8), 0 2px 8px rgba(0,0,0,0.6)",
            }}
          >
            Solusi Digital{" "}
            <span
              className="inline-block relative"
              style={{
                background: "linear-gradient(135deg, #60a5fa 0%, #38bdf8 50%, #93c5fd 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                textShadow: "0 0 40px rgba(56, 189, 248, 0.4)",
              }}
            >
              Inovatif
            </span>{" "}
            <br />
            untuk Bisnis Anda
          </h1>

          {/* Accent Line with glowing pulse */}
          <div className="mb-6 flex items-center gap-2">
            <div className="h-1.5 w-16 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 shadow-[0_0_16px_rgba(56,189,248,0.9)]" />
            <div className="h-1 w-6 rounded-full bg-blue-400/40" />
            <div className="h-1 w-2 rounded-full bg-cyan-400/30" />
          </div>

          {/* 3D Glassmorphic Description Card with Tilt */}
          <div ref={descRef} className="opacity-0 mb-8 max-w-xl">
            <TiltCard
              maxTilt={6}
              scale={1.01}
              glareOpacity={0.15}
              className="p-5 rounded-2xl bg-slate-900/60 border border-white/15 backdrop-blur-xl shadow-[0_15px_35px_rgba(0,0,0,0.4)]"
            >
              <p className="text-base sm:text-lg text-slate-200 leading-relaxed font-normal">
                Kami merancang dan mengembangkan aplikasi{" "}
                <strong className="text-cyan-300 font-semibold">Web</strong>,{" "}
                <strong className="text-blue-300 font-semibold">Mobile</strong>, serta{" "}
                <strong className="text-indigo-300 font-semibold">Sistem Informasi</strong> enterprise
                berkualitas tinggi untuk akselerasi pertumbuhan bisnis Anda.
              </p>
            </TiltCard>
          </div>

          {/* 3D CTA Buttons */}
          <div className="flex items-center gap-4 flex-wrap mb-10">
            <a
              ref={btn1Ref}
              href="#produk"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("produk")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="btn-3d-primary inline-flex items-center gap-2.5 px-8 py-4 rounded-2xl text-white font-bold text-sm sm:text-base cursor-pointer group shadow-[0_10px_30px_rgba(37,99,235,0.4)]"
            >
              <span>Lihat Produk</span>
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="group-hover:translate-x-1 transition-transform"
                aria-hidden="true"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </a>

            <a
              ref={btn2Ref}
              href="#hubungi"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("hubungi")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="btn-3d-glass inline-flex items-center gap-2 px-8 py-4 rounded-2xl text-white font-semibold text-sm sm:text-base cursor-pointer"
            >
              <span>Hubungi Kami</span>
            </a>
          </div>

          {/* Social Proof 3D Mini-Stats */}
          <div
            ref={statsRef}
            className="opacity-0 grid grid-cols-3 gap-3 sm:gap-4 max-w-lg pt-4 border-t border-white/10"
          >
            {[
              { value: "50+", label: "Proyek Selesai", color: "text-cyan-400" },
              { value: "5+", label: "Tahun Pengalaman", color: "text-blue-400" },
              { value: "99%", label: "Klien Puas", color: "text-emerald-400" },
            ].map((s) => (
              <div
                key={s.label}
                className="p-3 rounded-xl bg-white/[0.04] border border-white/10 backdrop-blur-md text-center hover:bg-white/[0.08] transition-all duration-300 shadow-md"
              >
                <div
                  className={`text-xl sm:text-2xl font-black ${s.color}`}
                  style={{ textShadow: "0 0 15px currentColor" }}
                >
                  {s.value}
                </div>
                <div className="text-[11px] sm:text-xs text-slate-300/80 mt-0.5 font-medium whitespace-nowrap">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Floating 3D Interactive Feature Badges (Desktop) */}
        <div
          ref={floatingCardsRef}
          className="lg:col-span-5 hidden lg:flex flex-col gap-6 justify-center items-end relative"
        >
          {/* 3D Floating Feature Card 1 */}
          <div className="hero-float-1 w-80">
            <TiltCard
              maxTilt={12}
              scale={1.04}
              glareOpacity={0.3}
              className="p-5 rounded-2xl bg-gradient-to-br from-slate-900/80 to-blue-950/70 border border-blue-400/30 backdrop-blur-xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex items-center gap-4"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-blue-600 to-cyan-400 flex items-center justify-center text-white shrink-0 shadow-[0_0_20px_rgba(56,189,248,0.6)]">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                </svg>
              </div>
              <div>
                <h4 className="text-white font-bold text-sm">Efisiensi & Skalabilitas</h4>
                <p className="text-blue-200/70 text-xs mt-0.5">Arsitektur modern & performa tinggi</p>
              </div>
            </TiltCard>
          </div>

          {/* 3D Floating Feature Card 2 */}
          <div className="hero-float-2 w-84 mr-4">
            <TiltCard
              maxTilt={14}
              scale={1.04}
              glareOpacity={0.35}
              className="p-5 rounded-2xl bg-gradient-to-br from-slate-900/85 to-indigo-950/80 border border-indigo-400/30 backdrop-blur-xl shadow-[0_20px_50px_rgba(0,0,0,0.6)] flex items-center gap-4"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-indigo-600 to-purple-500 flex items-center justify-center text-white shrink-0 shadow-[0_0_20px_rgba(168,85,247,0.5)]">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
              </div>
              <div>
                <h4 className="text-white font-bold text-sm">Keamanan & Standar Enterprise</h4>
                <p className="text-indigo-200/70 text-xs mt-0.5">Proteksi data & dukungan 24/7</p>
              </div>
            </TiltCard>
          </div>
        </div>
      </div>

      {/* ── 3D Scroll Indicator ── */}
      <div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/60 z-10 select-none cursor-pointer hover:text-white transition-colors"
        onClick={() => {
          document.getElementById("tentang")?.scrollIntoView({ behavior: "smooth" });
        }}
        aria-hidden="true"
      >
        <span className="text-[10px] tracking-[0.25em] uppercase font-semibold text-blue-200/70">Scroll</span>
        <div className="w-5 h-8 rounded-full border-2 border-white/30 flex items-start justify-center pt-1.5 shadow-[0_0_12px_rgba(255,255,255,0.2)]">
          <div className="w-1 h-2 rounded-full bg-cyan-400 animate-bounce shadow-[0_0_8px_#22d3ee]" />
        </div>
      </div>
    </section>
  );
}
