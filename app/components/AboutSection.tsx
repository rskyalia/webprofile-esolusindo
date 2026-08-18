"use client";

import { useEffect, useRef } from "react";
import { gsap } from "../lib/gsap";
import SectionHeader from "./SectionHeader";
import { OFFICE_ADDRESS } from "../lib/company";

const values = [
  {
    icon: (
      <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: "Terpercaya",
    desc: "Kami berkomitmen pada kualitas dan ketepatan waktu di setiap proyek.",
  },
  {
    icon: (
      <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: "Inovatif",
    desc: "Teknologi mutakhir untuk solusi yang relevan dan future-proof.",
  },
  {
    icon: (
      <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    title: "Kolaboratif",
    desc: "Tim berpengalaman yang bekerja bersama klien menuju hasil terbaik.",
  },
];

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const valuesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const baseConfig = {
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          once: true,
        },
      };
      gsap.fromTo(imageRef.current, { opacity: 0, x: -60 }, { opacity: 1, x: 0, ...baseConfig });
      gsap.fromTo(contentRef.current, { opacity: 0, x: 60 }, { opacity: 1, x: 0, ...baseConfig });

      gsap.fromTo(
        valuesRef.current?.children ?? [],
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: valuesRef.current,
            start: "top 85%",
            once: true,
          },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="tentang"
      ref={sectionRef}
      className="py-24 bg-background transition-colors duration-300"
      aria-labelledby="about-title"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeader
          label="Tentang Kami"
          title="Mengenal Esolusindo"
          titleId="about-title"
          description="Software house lokal Jember yang hadir untuk membantu transformasi digital bisnis Anda."
        />

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div ref={imageRef} className="opacity-0">
            <div className="relative">
              <div className="aspect-4/3 rounded-2xl overflow-hidden bg-linear-to-br from-blue-100 to-blue-200 dark:from-blue-900/40 dark:to-blue-800/40 flex items-center justify-center shadow-xl">
                <div className="text-center p-8">
                  <div className="w-24 h-24 rounded-2xl bg-blue-700 flex items-center justify-center mx-auto mb-4 shadow-lg">
                    <span className="text-white text-4xl font-bold">E</span>
                  </div>
                  <p className="text-blue-800 dark:text-blue-200 font-medium text-lg">Esolusindo HQ</p>
                  <p className="text-blue-600 dark:text-blue-400 text-sm mt-1">{OFFICE_ADDRESS.line3}, {OFFICE_ADDRESS.line4}</p>
                </div>
              </div>

              <div className="absolute -bottom-6 -right-6 bg-background rounded-xl shadow-xl p-4 border border-border-base">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-blue-700 flex items-center justify-center shrink-0">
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

              <div className="absolute -top-6 -left-6 bg-blue-700 rounded-xl shadow-xl p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-white/20 flex items-center justify-center shrink-0">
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
          </div>

          <div ref={contentRef} className="opacity-0">
            <h3 className="text-2xl font-bold text-foreground mb-4 leading-snug">
              Partner Teknologi Digital Terbaik di Jember
            </h3>
            <p className="text-muted leading-relaxed mb-6">
              Esolusindo adalah perusahaan software house yang berlokasi di Jember, Jawa Timur.
              Kami spesialis dalam pengembangan aplikasi web, mobile, dan sistem informasi
              untuk berbagai industri — mulai dari UMKM, pendidikan, pemerintahan, hingga korporasi.
            </p>
            <p className="text-muted leading-relaxed mb-8">
              Dengan tim yang berpengalaman dan passion di bidang teknologi, kami hadir untuk
              membantu bisnis Anda bertransformasi secara digital dengan solusi yang tepat sasaran,
              efisien, dan scalable.
            </p>

            <div ref={valuesRef} className="grid gap-4">
              {values.map((val) => (
                <div
                  key={val.title}
                  className="opacity-0 flex items-start gap-4 p-4 rounded-xl bg-blue-50 dark:bg-blue-900/20 hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors"
                >
                  <div className="w-10 h-10 rounded-lg bg-blue-700 text-white flex items-center justify-center shrink-0 shadow-sm">
                    {val.icon}
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground text-sm">{val.title}</h4>
                    <p className="text-muted text-sm mt-0.5">{val.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
