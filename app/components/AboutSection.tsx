"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionHeader from "./SectionHeader";
import TiltCard from "./3d/TiltCard";

gsap.registerPlugin(ScrollTrigger);

const values = [
  {
    icon: (
      <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: "Terpercaya & Berintegritas",
    desc: "Komitmen penuh terhadap mutu kode, transparansi pengembangan, dan ketepatan waktu rilis.",
    gradient: "from-blue-600 to-cyan-500",
  },
  {
    icon: (
      <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: "Inovasi Berkelanjutan",
    desc: "Memanfaatkan teknologi modern & arsitektur scalable agar sistem Anda selalu siap menghadapi masa depan.",
    gradient: "from-indigo-600 to-blue-500",
  },
  {
    icon: (
      <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    title: "Kolaborasi Solutif",
    desc: "Bekerja berdampingan sebagai mitra strategis untuk mencapai hasil bisnis yang berdampak nyata.",
    gradient: "from-sky-600 to-blue-700",
  },
];

const stats = [
  { value: "50+", label: "Proyek Selesai", color: "text-blue-600 dark:text-cyan-400" },
  { value: "30+", label: "Mitra & Klien", color: "text-indigo-600 dark:text-blue-400" },
  { value: "5+", label: "Tahun Pengalaman", color: "text-sky-600 dark:text-sky-400" },
];

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);
  const valuesRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const st = { trigger: sectionRef.current, start: "top 75%", once: true };

      // Entrance animations
      gsap.fromTo(
        visualRef.current,
        { opacity: 0, x: -50, rotateY: -10 },
        { opacity: 1, x: 0, rotateY: 0, duration: 0.9, ease: "power3.out", scrollTrigger: st }
      );
      gsap.fromTo(
        contentRef.current,
        { opacity: 0, x: 50 },
        { opacity: 1, x: 0, duration: 0.9, ease: "power3.out", scrollTrigger: st }
      );

      // Value cards stagger
      if (valuesRef.current) {
        gsap.fromTo(
          Array.from(valuesRef.current.children),
          { opacity: 0, y: 30, scale: 0.95 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.6,
            stagger: 0.12,
            ease: "power3.out",
            scrollTrigger: { trigger: valuesRef.current, start: "top 85%", once: true },
          }
        );
      }

      // Stats stagger
      if (statsRef.current) {
        gsap.fromTo(
          Array.from(statsRef.current.children),
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            stagger: 0.1,
            ease: "back.out(1.4)",
            scrollTrigger: { trigger: statsRef.current, start: "top 90%", once: true },
          }
        );
      }

      // Continuous floating physics for badges
      gsap.to(".about-badge-1", {
        y: -10,
        duration: 3.2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
      gsap.to(".about-badge-2", {
        y: 10,
        duration: 3.8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 0.7,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="tentang"
      ref={sectionRef}
      className="relative py-28 bg-background transition-colors duration-400 overflow-hidden"
      aria-labelledby="about-title"
    >
      {/* ── Ambient Background Glows ── */}
      <div
        className="pointer-events-none absolute top-1/3 left-0 w-80 h-80 rounded-full bg-blue-500/10 dark:bg-blue-600/15 blur-[100px] select-none"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-10 right-0 w-96 h-96 rounded-full bg-indigo-500/10 dark:bg-indigo-600/15 blur-[120px] select-none"
        aria-hidden="true"
      />

      {/* Decorative Vector Silhouette */}
      <div
        className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.07] dark:opacity-[0.04] select-none"
        aria-hidden="true"
      >
        <Image
          src="/image/background/illustration-project/DrawKit Vector Illustration Project Manager (3).svg"
          alt=""
          width={800}
          height={800}
          className="object-contain"
          priority={false}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <SectionHeader
          label="Tentang Kami"
          title="Partner Transformasi Digital Anda"
          titleId="about-title"
          description="Esolusindo adalah software house asal Jember yang mengedepankan inovasi, presisi teknis, dan nilai bisnis nyata untuk setiap klien."
        />

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* ── Left Column: 3D Visual Stage ── */}
          <div ref={visualRef} className="lg:col-span-6 opacity-0">
            <div className="relative p-3 sm:p-6">
              {/* Main 3D Card */}
              <TiltCard
                maxTilt={8}
                scale={1.02}
                glareOpacity={0.2}
                className="rounded-3xl p-8 sm:p-10 bg-gradient-to-br from-blue-900 via-blue-950 to-slate-950 text-white shadow-[0_25px_60px_-15px_rgba(30,58,138,0.4)] border border-blue-500/30 overflow-hidden relative"
              >
                {/* Background glowing grid inside card */}
                <div
                  className="absolute inset-0 opacity-20"
                  style={{
                    backgroundImage: `radial-gradient(rgba(255,255,255,0.2) 1px, transparent 1px)`,
                    backgroundSize: "20px 20px",
                  }}
                  aria-hidden="true"
                />

                <div className="relative z-10 text-center py-6">
                  {/* Glowing 3D Emblem */}
                  <div className="relative w-28 h-28 mx-auto mb-6">
                    <div className="absolute inset-0 rounded-3xl bg-blue-500 blur-xl opacity-60 animate-pulse" />
                    <div className="relative w-full h-full rounded-3xl bg-gradient-to-tr from-blue-600 to-cyan-400 p-1 flex items-center justify-center shadow-2xl border border-white/40">
                      <div className="w-full h-full rounded-[22px] bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-3">
                        <Image
                          src="/image/icon/logoesolusindo.png"
                          alt="Esolusindo Icon"
                          width={64}
                          height={64}
                          className="object-contain"
                        />
                      </div>
                    </div>
                  </div>

                  <h3 className="text-2xl font-black tracking-tight text-white mb-1">
                    Esolusindo HQ
                  </h3>
                  <p className="text-cyan-300 font-medium text-sm">
                    Jember, Jawa Timur — Indonesia
                  </p>
                  <p className="text-slate-300/80 text-xs mt-3 max-w-xs mx-auto leading-relaxed">
                    Membangun ekosistem teknologi yang memberdayakan bisnis, institusi kesehatan, dan pemerintahan.
                  </p>
                </div>
              </TiltCard>

              {/* 3D Floating Badge 1: Proyek Selesai */}
              <div className="about-badge-1 absolute -bottom-4 -right-2 sm:right-2 z-20 w-48 sm:w-56">
                <TiltCard
                  maxTilt={14}
                  scale={1.05}
                  glareOpacity={0.25}
                  className="p-4 rounded-2xl glass-card-elevated border border-blue-400/40 shadow-[0_15px_30px_rgba(0,0,0,0.25)] flex items-center gap-3.5"
                >
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-blue-600 to-cyan-500 text-white flex items-center justify-center shrink-0 shadow-lg">
                    <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-[11px] font-medium text-muted">Proyek Selesai</p>
                    <p className="text-base sm:text-lg font-black text-foreground">50+ Berhasil</p>
                  </div>
                </TiltCard>
              </div>

              {/* 3D Floating Badge 2: Rating Kepuasan */}
              <div className="about-badge-2 absolute -top-4 -left-2 sm:left-2 z-20 w-44 sm:w-52">
                <TiltCard
                  maxTilt={14}
                  scale={1.05}
                  glareOpacity={0.25}
                  className="p-3.5 sm:p-4 rounded-2xl bg-gradient-to-tr from-blue-700 to-indigo-600 text-white shadow-[0_15px_30px_rgba(37,99,235,0.4)] border border-white/25 flex items-center gap-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center shrink-0 backdrop-blur-sm">
                    <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-[10px] text-white/80 font-medium">Rating Klien</p>
                    <p className="text-base sm:text-lg font-black text-white">4.9 / 5.0</p>
                  </div>
                </TiltCard>
              </div>
            </div>

            {/* Stats Row with 3D Elevation */}
            <div ref={statsRef} className="grid grid-cols-3 gap-3 sm:gap-4 mt-8">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="opacity-0 text-center p-4 rounded-2xl glass-card-elevated hover:-translate-y-1 hover:shadow-lg transition-all duration-300"
                >
                  <p className={`text-2xl sm:text-3xl font-black ${s.color}`}>{s.value}</p>
                  <p className="text-xs text-muted font-medium mt-1 leading-tight">{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* ── Right Column: Content & 3D Value Cards ── */}
          <div ref={contentRef} className="lg:col-span-6 opacity-0 flex flex-col justify-center">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight mb-4 leading-snug">
              Dedikasi Penuh untuk Menghadirkan Solusi Perangkat Lunak Terbaik
            </h3>
            <p className="text-muted leading-relaxed mb-4 text-base">
              Kami memadukan keahlian teknik pemrograman teruji dengan pemahaman mendalam atas proses bisnis Anda. Dari aplikasi mobile responsif hingga dashboard terpadu berskala besar, kami siap mewujudkan ide Anda.
            </p>

            {/* 3D Interactive Values List */}
            <div ref={valuesRef} className="space-y-3.5 mb-8">
              {values.map((val) => (
                <TiltCard
                  key={val.title}
                  maxTilt={5}
                  scale={1.01}
                  glareOpacity={0.12}
                  className="opacity-0 p-4 sm:p-5 rounded-2xl glass-card-elevated glow-border-hover transition-all duration-300 flex items-start gap-4"
                >
                  <div
                    className={`w-11 h-11 rounded-xl bg-gradient-to-br ${val.gradient} text-white flex items-center justify-center shrink-0 shadow-md translate-z-20`}
                  >
                    {val.icon}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-foreground text-sm sm:text-base">
                      {val.title}
                    </h4>
                    <p className="text-muted text-xs sm:text-sm mt-1 leading-relaxed">
                      {val.desc}
                    </p>
                  </div>
                </TiltCard>
              ))}
            </div>

            {/* CTA Button */}
            <div>
              <a
                href="#hubungi"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("hubungi")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="btn-3d-primary inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl text-white font-bold text-sm cursor-pointer shadow-lg"
              >
                <span>Konsultasikan Kebutuhan Anda</span>
                <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
