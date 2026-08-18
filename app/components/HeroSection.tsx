"use client";

import { useEffect, useRef } from "react";
import { gsap, scrollToSection } from "../lib/gsap";

export default function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const btnRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const scrollHintRef = useRef<HTMLButtonElement>(null);
  const blob1Ref = useRef<HTMLDivElement>(null);
  const blob2Ref = useRef<HTMLDivElement>(null);
  const blob3Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        badgeRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6 }
      )
        .fromTo(
          titleRef.current,
          { opacity: 0, y: 50 },
          { opacity: 1, y: 0, duration: 0.85 },
          "-=0.25"
        )
        .fromTo(
          subRef.current,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.7 },
          "-=0.45"
        )
        .fromTo(
          btnRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.6 },
          "-=0.35"
        )
        .fromTo(
          statsRef.current?.children ?? [],
          { opacity: 0, y: 24, scale: 0.9 },
          { opacity: 1, y: 0, scale: 1, duration: 0.55, stagger: 0.1 },
          "-=0.2"
        )
        .fromTo(
          scrollHintRef.current,
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.5 },
          "-=0.1"
        );

      gsap.to(scrollHintRef.current, {
        y: 6,
        duration: 1.4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      [blob1Ref, blob2Ref, blob3Ref].forEach((ref, i) => {
        gsap.to(ref.current, {
          y: i % 2 === 0 ? 30 : -24,
          x: i === 1 ? 20 : -12,
          duration: 4 + i,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      });

      gsap.to(blob1Ref.current, {
        y: 120,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1.2,
        },
      });

      gsap.to(blob2Ref.current, {
        y: -80,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1.5,
        },
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const handleScrollDown = () => {
    scrollToSection("tentang");
  };

  return (
    <section
      id="beranda"
      ref={heroRef}
      className="relative min-h-dvh flex flex-col overflow-hidden bg-linear-to-br from-blue-900 via-blue-800 to-blue-700"
      aria-labelledby="hero-title"
    >
      <div
        className="absolute inset-0 overflow-hidden pointer-events-none"
        aria-hidden="true"
      >
        <div
          ref={blob1Ref}
          className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-blue-600/30 blur-3xl"
        />
        <div
          ref={blob2Ref}
          className="absolute -bottom-32 -left-32 w-80 h-80 rounded-full bg-blue-500/20 blur-3xl"
        />
        <div
          ref={blob3Ref}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-150 h-150 rounded-full bg-blue-700/10 blur-3xl"
        />
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      {/* Konten utama — pt untuk navbar fixed (h-16) */}
      <div className="relative z-10 flex flex-1 flex-col max-w-5xl mx-auto w-full px-6 lg:px-8 pt-28 md:pt-32 pb-8">
        <div className="flex-1 flex flex-col items-center justify-center text-center">
          <div ref={badgeRef} className="opacity-0 mb-6">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-white/90 text-sm font-medium backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" aria-hidden="true" />
              Software House Jember
            </span>
          </div>

          <h1
            id="hero-title"
            ref={titleRef}
            className="opacity-0 text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight tracking-tight mb-6"
          >
            Solusi Digital
            <br />
            <span className="text-blue-200">Terpercaya</span> untuk
            <br />
            Bisnis Anda
          </h1>

          <p
            ref={subRef}
            className="opacity-0 text-lg md:text-xl text-blue-100/80 max-w-2xl mx-auto leading-relaxed mb-10"
          >
            Kami membangun aplikasi web, mobile, dan sistem informasi berkualitas
            tinggi yang membantu bisnis Anda tumbuh lebih cepat dan efisien.
          </p>

          <div
            ref={btnRef}
            className="opacity-0 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a
              href="#produk"
              className="px-8 py-3.5 rounded-xl bg-white text-blue-800 font-semibold text-base hover:bg-blue-50 transition-all duration-200 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
            >
              Lihat Produk Kami
            </a>
            <a
              href="https://wa.me/6281234567890"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3.5 rounded-xl bg-transparent border-2 border-white/50 text-white font-semibold text-base hover:bg-white/10 hover:border-white transition-all duration-200 backdrop-blur-sm"
            >
              Hubungi Kami
            </a>
          </div>
        </div>

        {/* Stats + scroll hint — area bawah terpisah agar tidak saling menutupi */}
        <div className="mt-10 md:mt-14 shrink-0">
          <div
            ref={statsRef}
            className="grid grid-cols-3 gap-6 md:gap-8 max-w-lg mx-auto"
            aria-label="Statistik perusahaan"
          >
            {[
              { value: "50+", label: "Proyek Selesai" },
              { value: "30+", label: "Klien Puas" },
              { value: "5+", label: "Tahun Pengalaman" },
            ].map((stat) => (
              <div key={stat.label} className="opacity-0 text-center">
                <div className="text-2xl md:text-3xl font-bold text-white">{stat.value}</div>
                <div className="text-xs md:text-sm text-blue-200/80 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>

          <button
            ref={scrollHintRef}
            type="button"
            onClick={handleScrollDown}
            className="opacity-0 mt-8 md:mt-10 mx-auto flex flex-col items-center gap-2 text-white/60 hover:text-white/90 transition-colors cursor-pointer"
            aria-label="Scroll ke section Tentang"
          >
            <span className="text-xs tracking-widest uppercase">Scroll</span>
            <div className="w-5 h-8 rounded-full border border-white/40 flex items-start justify-center pt-1.5">
              <div className="w-1 h-2 rounded-full bg-white/70" />
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}
