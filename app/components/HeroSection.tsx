"use client";

import { useEffect, useRef } from "react";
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

/* ── Shooting star data ── */
const STARS = Array.from({ length: 60 }, (_, i) => ({
  id: i,
  cx: Math.random() * 100,
  cy: Math.random() * 55,
  r: Math.random() * 1.4 + 0.3,
}));

const SHOOTING = Array.from({ length: 5 }, (_, i) => ({
  id: i,
  x1: 5 + i * 18,
  y1: 5 + i * 4,
  len: 60 + i * 20,
  angle: -30 - i * 5,
}));

const BIRDS = [
  { x: 38, y: 20, scale: 1 },
  { x: 44, y: 17, scale: 0.7 },
  { x: 50, y: 19, scale: 0.9 },
  { x: 55, y: 16, scale: 0.6 },
];

export default function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const moonRef = useRef<SVGCircleElement>(null);
  const glowRef = useRef<SVGCircleElement>(null);
  const cloud1Ref = useRef<SVGGElement>(null);
  const cloud2Ref = useRef<SVGGElement>(null);
  const layer1Ref = useRef<SVGGElement>(null);
  const layer2Ref = useRef<SVGGElement>(null);
  const layer3Ref = useRef<SVGGElement>(null);
  const starsRef = useRef<SVGGElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const btn1Ref = useRef<HTMLAnchorElement>(null);
  const btn2Ref = useRef<HTMLAnchorElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);

  useMagnetic(btn1Ref as React.RefObject<HTMLElement>);
  useMagnetic(btn2Ref as React.RefObject<HTMLElement>);

  useEffect(() => {
    const ctx = gsap.context(() => {
      /* ── Entrance animations ── */
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(starsRef.current, { opacity: 0 }, { opacity: 1, duration: 1.2 })
        .fromTo(moonRef.current, { scale: 0, opacity: 0, transformOrigin: "center" },
          { scale: 1, opacity: 1, duration: 1.2, ease: "back.out(1.5)" }, "-=0.6")
        .fromTo(glowRef.current, { scale: 0.5, opacity: 0 },
          { scale: 1, opacity: 1, duration: 1 }, "-=1")
        .fromTo([cloud1Ref.current, cloud2Ref.current],
          { opacity: 0, x: -30 }, { opacity: 0.85, x: 0, duration: 1, stagger: 0.2 }, "-=0.8")
        .fromTo(layer3Ref.current, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.9 }, "-=0.7")
        .fromTo(layer2Ref.current, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.9 }, "-=0.7")
        .fromTo(layer1Ref.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.9 }, "-=0.7")
        .fromTo(badgeRef.current, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.5 }, "-=0.5")
        .fromTo(titleRef.current, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.7 }, "-=0.4")
        .fromTo(descRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6 }, "-=0.4")
        .fromTo([btn1Ref.current, btn2Ref.current],
          { opacity: 0, y: 20, scale: 0.9 },
          { opacity: 1, y: 0, scale: 1, duration: 0.5, stagger: 0.12 }, "-=0.3");

      /* ── Moon float ── */
      gsap.to(moonRef.current, {
        y: -14, duration: 3.5, repeat: -1, yoyo: true, ease: "sine.inOut",
      });
      gsap.to(glowRef.current, {
        scale: 1.12, opacity: 0.55, duration: 3.5, repeat: -1, yoyo: true, ease: "sine.inOut",
      });

      /* ── Clouds drift ── */
      gsap.to(cloud1Ref.current, {
        x: 18, duration: 12, repeat: -1, yoyo: true, ease: "sine.inOut",
      });
      gsap.to(cloud2Ref.current, {
        x: -22, duration: 16, repeat: -1, yoyo: true, ease: "sine.inOut",
      });

      /* ── Stars twinkle ── */
      gsap.to(".star-dot", {
        opacity: 0.15,
        duration: () => 1 + Math.random() * 2,
        stagger: { each: 0.05, repeat: -1, yoyo: true, from: "random" },
        ease: "sine.inOut",
      });

      /* ── Shooting stars loop ── */
      SHOOTING.forEach((s) => {
        gsap.fromTo(
          `#shoot-${s.id}`,
          { opacity: 0, strokeDashoffset: s.len },
          {
            opacity: 1, strokeDashoffset: -s.len * 2,
            duration: 1.2, ease: "power2.in",
            repeat: -1, repeatDelay: 3 + s.id * 1.8,
            delay: s.id * 1.2,
          }
        );
      });

      /* ── Bird float ── */
      gsap.to(".bird-svg", {
        y: -6, duration: 2.2, repeat: -1, yoyo: true,
        ease: "sine.inOut", stagger: 0.4,
      });

      /* ── Parallax on scroll ── */
      gsap.to(layer3Ref.current, {
        y: 60, ease: "none",
        scrollTrigger: { trigger: heroRef.current, start: "top top", end: "bottom top", scrub: 1.5 },
      });
      gsap.to(layer2Ref.current, {
        y: 90, ease: "none",
        scrollTrigger: { trigger: heroRef.current, start: "top top", end: "bottom top", scrub: 2 },
      });
      gsap.to(layer1Ref.current, {
        y: 130, ease: "none",
        scrollTrigger: { trigger: heroRef.current, start: "top top", end: "bottom top", scrub: 2.5 },
      });
      gsap.to(moonRef.current, {
        y: -80, ease: "none",
        scrollTrigger: { trigger: heroRef.current, start: "top top", end: "bottom top", scrub: 3 },
      });
      gsap.to(cloud1Ref.current, {
        y: -50, ease: "none",
        scrollTrigger: { trigger: heroRef.current, start: "top top", end: "bottom top", scrub: 2 },
      });

      /* ── Text fade out on scroll ── */
      gsap.to([titleRef.current, descRef.current, btn1Ref.current, btn2Ref.current, badgeRef.current], {
        opacity: 0, y: -40,
        scrollTrigger: { trigger: heroRef.current, start: "20% top", end: "50% top", scrub: 1 },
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
      style={{ background: "linear-gradient(180deg, #0a1628 0%, #0d2155 30%, #1a3a8f 60%, #2563eb 85%, #3b82f6 100%)" }}
    >
      {/* ── SVG Landscape Scene ── */}
      <svg
        viewBox="0 0 1440 820"
        className="absolute inset-0 w-full h-full"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          {/* Moon glow gradient */}
          <radialGradient id="moonGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
            <stop offset="40%" stopColor="#e8f4fd" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#93c5fd" stopOpacity="0" />
          </radialGradient>
          {/* Sky gradient */}
          <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#060d1f" />
            <stop offset="50%" stopColor="#0f2460" />
            <stop offset="100%" stopColor="#1d4ed8" />
          </linearGradient>
          {/* Mountain gradients */}
          <linearGradient id="mtn1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e3a8a" />
            <stop offset="100%" stopColor="#1e40af" />
          </linearGradient>
          <linearGradient id="mtn2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#312e81" />
            <stop offset="100%" stopColor="#3730a3" />
          </linearGradient>
          <linearGradient id="mtn3" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4c1d95" />
            <stop offset="100%" stopColor="#6d28d9" />
          </linearGradient>
          {/* Snow cap */}
          <linearGradient id="snow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f0f9ff" />
            <stop offset="100%" stopColor="#bfdbfe" />
          </linearGradient>
          {/* Foreground wave */}
          <linearGradient id="fgWave" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#dbeafe" />
          </linearGradient>
          {/* Fog */}
          <linearGradient id="fog" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1d4ed8" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Sky */}
        <rect width="1440" height="820" fill="url(#skyGrad)" />

        {/* Stars */}
        <g ref={starsRef}>
          {STARS.map((s) => (
            <circle
              key={s.id}
              className="star-dot"
              cx={`${s.cx}%`}
              cy={`${s.cy}%`}
              r={s.r}
              fill="white"
              opacity={0.7 + Math.random() * 0.3}
            />
          ))}
        </g>

        {/* Shooting stars */}
        {SHOOTING.map((s) => (
          <line
            key={s.id}
            id={`shoot-${s.id}`}
            x1={`${s.x1}%`}
            y1={`${s.y1}%`}
            x2={`${s.x1 + 5}%`}
            y2={`${s.y1 + 3}%`}
            stroke="white"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeDasharray={s.len}
            strokeDashoffset={s.len}
            opacity={0}
          />
        ))}

        {/* Moon glow aura */}
        <circle ref={glowRef} cx="52%" cy="26%" r="80" fill="url(#moonGlow)" opacity={0.45} />

        {/* Moon */}
        <circle ref={moonRef} cx="52%" cy="26%" r="46" fill="white" opacity={0.97} />
        {/* Moon surface detail */}
        <circle cx="51%" cy="24%" r="10" fill="#e2e8f0" opacity={0.25} />
        <circle cx="54%" cy="27%" r="6" fill="#e2e8f0" opacity={0.18} />

        {/* Birds */}
        {BIRDS.map((b, i) => (
          <g key={i} className="bird-svg" transform={`translate(${b.x * 14.4}, ${b.y * 8.2}) scale(${b.scale})`}>
            <path d="M0 0 Q4 -6 8 0 Q12 -6 16 0" stroke="white" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          </g>
        ))}

        {/* Cloud 1 */}
        <g ref={cloud1Ref} opacity={0}>
          <ellipse cx="22%" cy="20%" rx="90" ry="22" fill="white" opacity={0.12} />
          <ellipse cx="24%" cy="19%" rx="55" ry="18" fill="white" opacity={0.10} />
          <ellipse cx="20%" cy="21%" rx="45" ry="14" fill="white" opacity={0.08} />
        </g>

        {/* Cloud 2 */}
        <g ref={cloud2Ref} opacity={0}>
          <ellipse cx="70%" cy="15%" rx="110" ry="25" fill="white" opacity={0.10} />
          <ellipse cx="72%" cy="14%" rx="65" ry="19" fill="white" opacity={0.09} />
          <ellipse cx="68%" cy="16%" rx="50" ry="15" fill="white" opacity={0.07} />
        </g>

        {/* ── Mountain Layer 3 (far/dark) ── */}
        <g ref={layer3Ref} opacity={0}>
          <path
            d="M-50 580 L120 320 L200 420 L300 260 L400 380 L520 210 L640 370 L750 240 L860 360 L960 200 L1080 340 L1200 190 L1320 310 L1440 220 L1490 580 Z"
            fill="url(#mtn1)"
            opacity={0.9}
          />
          {/* Snow caps far */}
          <path d="M300 260 L330 295 L270 295 Z" fill="url(#snow)" opacity={0.5} />
          <path d="M520 210 L555 252 L485 252 Z" fill="url(#snow)" opacity={0.55} />
          <path d="M960 200 L995 248 L925 248 Z" fill="url(#snow)" opacity={0.5} />
          <path d="M1200 190 L1238 234 L1162 234 Z" fill="url(#snow)" opacity={0.5} />
        </g>

        {/* ── Mountain Layer 2 (mid) ── */}
        <g ref={layer2Ref} opacity={0}>
          <path
            d="M-50 620 L80 400 L180 500 L320 340 L450 460 L560 290 L680 430 L800 310 L920 440 L1040 290 L1160 420 L1280 300 L1400 420 L1490 620 Z"
            fill="url(#mtn2)"
            opacity={0.95}
          />
          {/* Snow caps mid */}
          <path d="M320 340 L356 384 L284 384 Z" fill="url(#snow)" opacity={0.65} />
          <path d="M560 290 L600 338 L520 338 Z" fill="url(#snow)" opacity={0.7} />
          <path d="M800 310 L836 354 L764 354 Z" fill="url(#snow)" opacity={0.65} />
          <path d="M1040 290 L1076 334 L1004 334 Z" fill="url(#snow)" opacity={0.65} />
        </g>

        {/* Fog/haze band */}
        <rect x="0" y="460" width="1440" height="120" fill="url(#fog)" opacity={0.4} />

        {/* Trees silhouette */}
        <g opacity={0.6}>
          {Array.from({ length: 28 }, (_, i) => {
            const x = i * 52 + 10;
            const h = 28 + (i % 5) * 8;
            return (
              <path
                key={i}
                d={`M${x} 580 L${x - 12} 580 L${x} ${580 - h} L${x + 12} 580 Z`}
                fill="#1e3a8a"
                opacity={0.55 + (i % 3) * 0.1}
              />
            );
          })}
        </g>

        {/* ── Foreground Layer 1 (white wave / snow) ── */}
        <g ref={layer1Ref} opacity={0}>
          {/* Main white wave */}
          <path
            d="M650 820 L650 520 Q720 460 820 510 Q920 555 1000 490 Q1100 425 1200 470 Q1300 510 1400 460 L1490 440 L1490 820 Z"
            fill="url(#fgWave)"
          />
          {/* Organic detail shapes */}
          <path
            d="M700 820 L700 560 Q760 500 840 540 Q900 570 960 530 Q1020 495 1080 520 L1080 820 Z"
            fill="white"
            opacity={0.6}
          />
          {/* Dark rocky foreground left */}
          <path
            d="M-50 820 L-50 640 Q50 590 120 620 Q200 650 280 590 Q350 540 420 570 Q480 595 540 560 L540 820 Z"
            fill="#1e1b4b"
          />
          <path
            d="M-50 820 L-50 680 Q60 640 130 660 Q200 680 260 650 Q310 628 360 650 L360 820 Z"
            fill="#312e81"
            opacity={0.8}
          />
          {/* Ice/snow detail left */}
          <path
            d="M80 640 Q130 600 190 620 Q230 632 260 610 L260 650 Q220 665 180 650 Q130 635 80 660 Z"
            fill="url(#snow)"
            opacity={0.6}
          />
        </g>
      </svg>

      {/* ── Text Content — bottom right overlay ── */}
      <div className="relative z-10 flex flex-col justify-end min-h-screen pb-24 px-6 lg:px-16">
        <div className="max-w-lg ml-auto mr-0 lg:mr-8 text-right">
          {/* Badge */}
          <div ref={badgeRef} className="opacity-0 mb-4 flex justify-end">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/25 text-white/90 text-sm font-medium backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" aria-hidden="true" />
              Software House Jember
            </span>
          </div>

          {/* Title */}
          <h1
            id="hero-title"
            ref={titleRef}
            className="opacity-0 text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight tracking-tight mb-4"
          >
            Solusi Digital
            <br />
            <span className="text-blue-200">Inovatif</span> untuk
            <br />
            Bisnis Anda
          </h1>

          {/* Description */}
          <p ref={descRef} className="opacity-0 text-base md:text-lg text-blue-100/80 leading-relaxed mb-8">
            Kami membangun aplikasi web, mobile, dan sistem informasi
            berkualitas tinggi yang membantu bisnis Anda tumbuh lebih cepat.
          </p>

          {/* CTA Buttons */}
          <div className="flex items-center justify-end gap-4">
            <a
              ref={btn1Ref}
              href="#produk"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("produk")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="inline-block px-7 py-3.5 rounded-2xl bg-white text-blue-900 font-semibold text-sm hover:bg-blue-50 transition-colors shadow-xl hover:shadow-2xl"
            >
              Lihat Produk
            </a>
            <a
              ref={btn2Ref}
              href="#hubungi"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("hubungi")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="inline-block px-7 py-3.5 rounded-2xl bg-blue-700/80 backdrop-blur-sm border border-white/30 text-white font-semibold text-sm hover:bg-blue-700 transition-colors shadow-lg"
            >
              Hubungi Kami
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40 z-10" aria-hidden="true">
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-5 h-8 rounded-full border border-white/25 flex items-start justify-center pt-1.5">
          <div className="w-1 h-2 rounded-full bg-white/50 animate-bounce" />
        </div>
      </div>
    </section>
  );
}
