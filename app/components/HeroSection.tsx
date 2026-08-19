"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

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
  const descRef = useRef<HTMLParagraphElement>(null);
  const btn1Ref = useRef<HTMLAnchorElement>(null);
  const btn2Ref = useRef<HTMLAnchorElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const accentRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useMagnetic(btn1Ref as React.RefObject<HTMLElement>);
  useMagnetic(btn2Ref as React.RefObject<HTMLElement>);

  useEffect(() => {
    const ctx = gsap.context(() => {
      /* ── Entrance animations ── */
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(bgRef.current,
          { scale: 1.08, opacity: 0 },
          { scale: 1, opacity: 1, duration: 1.6, ease: "power2.out" })
        .fromTo(overlayRef.current,
          { opacity: 0 }, { opacity: 1, duration: 1 }, "-=1.2")
        .fromTo(badgeRef.current,
          { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.55 }, "-=0.6")
        .fromTo(titleRef.current,
          { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.8 }, "-=0.35")
        .fromTo(accentRef.current,
          { opacity: 0, scaleX: 0, transformOrigin: "left center" },
          { opacity: 1, scaleX: 1, duration: 0.5 }, "-=0.3")
        .fromTo(cardRef.current,
          { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.55 }, "-=0.2")
        .fromTo(descRef.current,
          { opacity: 0 }, { opacity: 1, duration: 0.4 }, "-=0.3")
        .fromTo([btn1Ref.current, btn2Ref.current],
          { opacity: 0, y: 20, scale: 0.92 },
          { opacity: 1, y: 0, scale: 1, duration: 0.5, stagger: 0.12 }, "-=0.2")
        .fromTo(statsRef.current,
          { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.45 }, "-=0.2");

      /* ── Parallax: background scales/moves on scroll ── */
      gsap.to(bgRef.current, {
        yPercent: 18,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1.5,
        },
      });

      /* ── Subtle text lift on scroll (stays visible) ── */
      gsap.to([badgeRef.current, titleRef.current, accentRef.current, cardRef.current, btn1Ref.current, btn2Ref.current, statsRef.current], {
        y: -24,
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

  return (
    <section
      id="beranda"
      ref={heroRef}
      className="relative min-h-screen overflow-hidden"
      aria-labelledby="hero-title"
    >
      {/* ── Background Image with parallax ── */}
      <div
        ref={bgRef}
        className="absolute inset-0 opacity-0 will-change-transform"
        aria-hidden="true"
      >
        <Image
          src="/image/background/background-esolusindo/background-esolusindo.png"
          alt=""
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
      </div>

      {/* ── Gradient overlay — lebih kuat di kiri untuk keterbacaan teks ── */}
      <div
        ref={overlayRef}
        className="absolute inset-0 opacity-0"
        style={{
          background:
            "linear-gradient(105deg, rgba(4,14,45,0.88) 0%, rgba(8,24,72,0.82) 35%, rgba(15,40,110,0.65) 60%, rgba(30,65,180,0.30) 85%, rgba(37,99,235,0.10) 100%)",
        }}
        aria-hidden="true"
      />

      {/* ── Text Content — center-left, dengan glass backdrop ── */}
      <div className="relative z-10 flex flex-col justify-center min-h-screen px-6 lg:px-20">
        <div className="max-w-2xl">

          {/* Badge */}
          <div ref={badgeRef} className="opacity-0 mb-6">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/20 border border-blue-400/40 text-blue-200 text-sm font-semibold backdrop-blur-md shadow-lg">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" aria-hidden="true" />
              Software House Jember
            </span>
          </div>

          {/* Title */}
          <h1
            id="hero-title"
            ref={titleRef}
            className="opacity-0 font-extrabold text-white leading-[1.08] tracking-tight mb-6"
            style={{
              fontSize: "clamp(2.6rem, 6vw, 4.5rem)",
              textShadow: "0 4px 32px rgba(0,0,0,0.7), 0 1px 4px rgba(0,0,0,0.5)",
            }}
          >
            Solusi Digital
            <br />
            <span
              style={{
                background: "linear-gradient(90deg, #60a5fa 0%, #a5f3fc 50%, #7dd3fc 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Inovatif
            </span>{" "}
            untuk
            <br />
            Bisnis Anda
          </h1>

          {/* Accent line */}
          <div ref={accentRef} className="mb-6 flex items-center gap-3 opacity-0">
            <div className="h-1 w-14 rounded-full bg-blue-400 shadow-[0_0_12px_rgba(96,165,250,0.8)]" />
            <div className="h-0.5 w-8 rounded-full bg-blue-400/40" />
          </div>

          {/* Description — glass card */}
          <div ref={cardRef} className="mb-8 p-5 rounded-2xl bg-black/30 border border-white/10 backdrop-blur-md shadow-xl opacity-0">
            <p
              ref={descRef}
              className="opacity-0 text-lg text-white/90 leading-relaxed font-medium"
            >
              Kami membangun aplikasi{" "}
              <span className="text-blue-300 font-semibold">web</span>,{" "}
              <span className="text-blue-300 font-semibold">mobile</span>, dan{" "}
              <span className="text-blue-300 font-semibold">sistem informasi</span>{" "}
              berkualitas tinggi yang membantu bisnis Anda tumbuh lebih cepat.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex items-center gap-4 flex-wrap">
            <a
              ref={btn1Ref}
              href="#produk"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("produk")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-white text-blue-950 font-bold text-sm hover:bg-blue-50 transition-all shadow-2xl hover:shadow-blue-500/30 hover:-translate-y-0.5 active:scale-95"
            >
              Lihat Produk
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <a
              ref={btn2Ref}
              href="#hubungi"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("hubungi")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-blue-500/25 backdrop-blur-sm border border-blue-400/50 text-white font-bold text-sm hover:bg-blue-500/40 transition-all shadow-lg hover:-translate-y-0.5 active:scale-95"
            >
              Hubungi Kami
            </a>
          </div>

          {/* Social proof mini-stats */}
          <div ref={statsRef} className="mt-10 flex items-center gap-6 opacity-0">
            {[
              { value: "50+", label: "Proyek Selesai" },
              { value: "5+", label: "Tahun Pengalaman" },
              { value: "99%", label: "Klien Puas" },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-xl font-extrabold text-white" style={{ textShadow: "0 0 20px rgba(96,165,250,0.6)" }}>
                  {s.value}
                </div>
                <div className="text-xs text-blue-200/70 mt-0.5 whitespace-nowrap">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/50 z-10" aria-hidden="true">
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-5 h-8 rounded-full border border-white/30 flex items-start justify-center pt-1.5">
          <div className="w-1 h-2 rounded-full bg-white/60 animate-bounce" />
        </div>
      </div>
    </section>
  );
}
