"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const values = [
  {
    icon: (
      <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: "Terpercaya",
    desc: "Kami berkomitmen pada kualitas dan ketepatan waktu di setiap proyek.",
    color: "bg-blue-700",
  },
  {
    icon: (
      <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: "Inovatif",
    desc: "Teknologi mutakhir untuk solusi yang relevan dan future-proof.",
    color: "bg-indigo-600",
  },
  {
    icon: (
      <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    title: "Kolaboratif",
    desc: "Tim berpengalaman yang bekerja bersama klien menuju hasil terbaik.",
    color: "bg-blue-600",
  },
];

const stats = [
  { value: "50+", label: "Proyek Selesai" },
  { value: "30+", label: "Klien Puas" },
  { value: "5+", label: "Tahun Pengalaman" },
];

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const valuesRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const st = { trigger: sectionRef.current, start: "top 75%", once: true };

      // Main panels slide in
      gsap.fromTo(imageRef.current,
        { opacity: 0, x: -60, scale: 0.95 },
        { opacity: 1, x: 0, scale: 1, duration: 0.9, ease: "power3.out", scrollTrigger: st }
      );
      gsap.fromTo(contentRef.current,
        { opacity: 0, x: 60 },
        { opacity: 1, x: 0, duration: 0.9, ease: "power3.out", scrollTrigger: st }
      );

      // Value cards stagger
      if (valuesRef.current) {
        gsap.fromTo(
          Array.from(valuesRef.current.children),
          { opacity: 0, y: 28, scale: 0.95 },
          {
            opacity: 1, y: 0, scale: 1, duration: 0.55, stagger: 0.13, ease: "power3.out",
            scrollTrigger: { trigger: valuesRef.current, start: "top 85%", once: true },
          }
        );
      }

      // Stats count-up feel
      if (statsRef.current) {
        gsap.fromTo(
          Array.from(statsRef.current.children),
          { opacity: 0, y: 20 },
          {
            opacity: 1, y: 0, duration: 0.5, stagger: 0.1, ease: "back.out(1.5)",
            scrollTrigger: { trigger: statsRef.current, start: "top 90%", once: true },
          }
        );
      }

      // Floating cards — continuous loop
      gsap.to(".float-card-1", {
        y: -10, duration: 3, repeat: -1, yoyo: true, ease: "sine.inOut",
      });
      gsap.to(".float-card-2", {
        y: 10, duration: 3.8, repeat: -1, yoyo: true, ease: "sine.inOut", delay: 0.7,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="tentang"
      ref={sectionRef}
      className="relative py-24 bg-background transition-colors duration-300 overflow-hidden"
      aria-labelledby="about-title"
    >
      {/* Decorative background illustration */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.18] dark:opacity-[0.12] select-none" aria-hidden="true">
        <Image
          src="/image/background/illustration-project/DrawKit Vector Illustration Project Manager (3).svg"
          alt=""
          width={700}
          height={700}
          className="object-contain"
          priority={false}
        />
      </div>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-sm font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-widest">
            Tentang Kami
          </span>
          <h2
            id="about-title"
            className="mt-3 text-3xl md:text-4xl font-bold text-foreground tracking-tight"
          >
            Mengenal Esolusindo
          </h2>
          <p className="mt-4 text-muted max-w-xl mx-auto text-base leading-relaxed">
            Software house lokal Jember yang hadir untuk membantu transformasi digital bisnis Anda.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* ── Left: Visual ── */}
          <div ref={imageRef} className="opacity-0">
            <div className="relative pt-6 pb-6 pl-6">
              {/* Main image card */}
              <div className="aspect-4/3 rounded-2xl overflow-hidden bg-linear-to-br from-blue-100 to-blue-200 dark:from-blue-900/40 dark:to-blue-800/40 flex items-center justify-center shadow-xl border border-blue-200/50 dark:border-blue-700/30">
                <div className="text-center p-8">
                  <div className="w-24 h-24 rounded-2xl bg-blue-700 flex items-center justify-center mx-auto mb-4 shadow-lg">
                    <span className="text-white text-4xl font-bold">E</span>
                  </div>
                  <p className="text-blue-800 dark:text-blue-200 font-semibold text-lg">Esolusindo HQ</p>
                  <p className="text-blue-600 dark:text-blue-400 text-sm mt-1">Jember, Jawa Timur</p>
                </div>
              </div>

              {/* Floating card 1 — bottom right */}
              <div className="float-card-1 absolute -bottom-4 -right-4 bg-background rounded-2xl shadow-xl p-4 border border-border-base min-w-44">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-700 flex items-center justify-center shrink-0 shadow-md">
                    <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth={2} aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs text-muted">Proyek Selesai</p>
                    <p className="text-lg font-bold text-foreground">50+ Proyek</p>
                  </div>
                </div>
              </div>

              {/* Floating card 2 — top left */}
              <div className="float-card-2 absolute -top-4 -left-4 bg-blue-700 rounded-2xl shadow-xl p-4 min-w-40">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
                    <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth={2} aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs text-white/70">Rating Klien</p>
                    <p className="text-lg font-bold text-white">4.9 / 5.0</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Stats row */}
            <div ref={statsRef} className="grid grid-cols-3 gap-4 mt-10">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="opacity-0 text-center p-4 rounded-2xl bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800/30 hover:shadow-md hover:-translate-y-1 transition-all duration-300"
                >
                  <p className="text-2xl font-bold text-blue-700 dark:text-blue-400">{s.value}</p>
                  <p className="text-xs text-muted mt-1 leading-tight">{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* ── Right: Content ── */}
          <div ref={contentRef} className="opacity-0">
            <h3 className="text-2xl font-bold text-foreground mb-4 leading-snug">
              Partner Teknologi Digital Terbaik di Jember
            </h3>
            <p className="text-muted leading-relaxed mb-4">
              Esolusindo adalah perusahaan software house yang berlokasi di Jember, Jawa Timur.
              Kami spesialis dalam pengembangan aplikasi web, mobile, dan sistem informasi
              untuk berbagai industri — mulai dari UMKM, pendidikan, pemerintahan, hingga korporasi.
            </p>
            <p className="text-muted leading-relaxed mb-8">
              Dengan tim yang berpengalaman dan passion di bidang teknologi, kami hadir untuk
              membantu bisnis Anda bertransformasi secara digital dengan solusi yang tepat sasaran,
              efisien, dan scalable.
            </p>

            {/* Value cards */}
            <div ref={valuesRef} className="grid gap-3">
              {values.map((val) => (
                <div
                  key={val.title}
                  className="opacity-0 flex items-start gap-4 p-4 rounded-2xl bg-blue-50 dark:bg-blue-900/20 hover:bg-blue-100 dark:hover:bg-blue-900/30 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 cursor-default"
                >
                  <div className={`w-10 h-10 rounded-xl ${val.color} text-white flex items-center justify-center shrink-0 shadow-md`}>
                    {val.icon}
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground text-sm">{val.title}</h4>
                    <p className="text-muted text-sm mt-0.5 leading-relaxed">{val.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="mt-8">
              <a
                href="#hubungi"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("hubungi")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-700 text-white font-semibold text-sm hover:bg-blue-800 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 shadow-md"
              >
                Hubungi Kami
                <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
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
