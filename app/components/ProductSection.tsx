"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionHeader from "./SectionHeader";
import TiltCard from "./3d/TiltCard";

gsap.registerPlugin(ScrollTrigger);

const products = [
  {
    title: "EduSolve",
    category: "Aplikasi Pendidikan",
    desc: "Sistem informasi manajemen sekolah modern terintegrasi: absensi digital, raport online, CBT e-learning, dan administrasi siswa.",
    gradient: "from-blue-600 to-cyan-500",
    shadowColor: "shadow-blue-500/25",
    icon: (
      <svg width="26" height="26" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth={2} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
      </svg>
    ),
    tags: ["Web App", "Mobile", "SaaS Cloud"],
  },
  {
    title: "BizTrack ERP",
    category: "Manajemen Bisnis & UMKM",
    desc: "Platform POS & ERP komprehensif: kasir digital, kontrol inventori multi-gudang, pembukuan keuangan otomatis, & analitik penjualan real-time.",
    gradient: "from-indigo-600 to-blue-600",
    shadowColor: "shadow-indigo-500/25",
    icon: (
      <svg width="26" height="26" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth={2} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    tags: ["POS Kasir", "Inventory", "Laporan Keuangan"],
  },
  {
    title: "GovPortal",
    category: "Layanan Publik & Desa",
    desc: "Sistem administrasi desa & kelurahan pintar: pelayanan surat daring kilat, transparansi APBDes, dan integrasi kependudukan.",
    gradient: "from-sky-600 to-blue-700",
    shadowColor: "shadow-sky-500/25",
    icon: (
      <svg width="26" height="26" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth={2} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
    tags: ["Smart City", "E-Government", "Web Portal"],
  },
  {
    title: "HealthSync",
    category: "Kesehatan & Rekam Medis",
    desc: "Sistem Rekam Medis Elektronik (RME) standar Kemenkes & manajemen klinik: antrean pasien digital, jadwal dokter, farmasi, dan billing.",
    gradient: "from-blue-600 to-teal-500",
    shadowColor: "shadow-teal-500/25",
    icon: (
      <svg width="26" height="26" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth={2} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
    tags: ["RME Kemenkes", "Klinik & RS", "Telemedicine"],
  },
  {
    title: "AgriSmart IoT",
    category: "Pertanian & Perkebunan",
    desc: "Solusi presisi monitoring pertanian berbasis IoT: sensor kelembaban tanah, otomasi irigasi cerdas, estimasi panen, & logistik tani.",
    gradient: "from-emerald-600 to-cyan-600",
    shadowColor: "shadow-emerald-500/25",
    icon: (
      <svg width="26" height="26" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth={2} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064" />
      </svg>
    ),
    tags: ["IoT Hardware", "Telemetry", "Smart Agro"],
  },
  {
    title: "Custom Development",
    category: "Pengembangan Kustom",
    desc: "Bangun aplikasi khusus sesuai alur bisnis unik Anda. Arsitektur modular, keamanan teruji, integrasi API, dan maintenance terjamin.",
    gradient: "from-blue-700 to-indigo-800",
    shadowColor: "shadow-indigo-500/25",
    icon: (
      <svg width="26" height="26" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth={2} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
    tags: ["Custom App", "Mobile & Web", "API Service"],
  },
];

export default function ProductSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardsRef.current?.children ?? [],
        { opacity: 0, y: 50, rotateX: 10 },
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: cardsRef.current,
            start: "top 78%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="produk"
      ref={sectionRef}
      className="relative py-28 bg-background transition-colors duration-400 overflow-hidden"
      aria-labelledby="product-title"
    >
      {/* Ambient background glows */}
      <div
        className="pointer-events-none absolute top-1/4 right-0 w-96 h-96 rounded-full bg-blue-500/10 dark:bg-blue-600/15 blur-[120px] select-none"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-1/4 left-0 w-80 h-80 rounded-full bg-cyan-500/10 dark:bg-cyan-600/15 blur-[100px] select-none"
        aria-hidden="true"
      />

      {/* Decorative Vector Silhouette */}
      <div
        className="pointer-events-none absolute -right-20 top-1/2 -translate-y-1/2 opacity-[0.06] dark:opacity-[0.03] select-none"
        aria-hidden="true"
      >
        <Image
          src="/image/background/illustration-project/DrawKit Vector Illustration Project Manager (7).svg"
          alt=""
          width={650}
          height={650}
          className="object-contain"
          priority={false}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <SectionHeader
          label="Produk & Solusi"
          title="Solusi Teknologi Handal & Siap Pakai"
          titleId="product-title"
          description="Dari aplikasi pendidikan terintegrasi hingga platform enterprise, kami menghadirkan produk yang siap diimplementasikan maupun dikustomisasi."
        />

        <div
          ref={cardsRef}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-7"
          role="list"
          aria-label="Produk Esolusindo"
        >
          {products.map((product) => (
            <div key={product.title} role="listitem" className="opacity-0">
              <TiltCard
                maxTilt={10}
                scale={1.025}
                glareOpacity={0.2}
                className="h-full rounded-3xl glass-card-elevated glow-border-hover overflow-hidden flex flex-col justify-between group border border-border-base transition-all duration-300"
              >
                {/* Top Glowing Gradient Accent Bar */}
                <div className={`h-2 w-full bg-gradient-to-r ${product.gradient}`} aria-hidden="true" />

                <div className="p-7 flex flex-col flex-1">
                  {/* Header: 3D Elevated Icon & Category Badge */}
                  <div className="flex items-start justify-between gap-3 mb-5">
                    <div
                      className={`w-13 h-13 rounded-2xl bg-gradient-to-br ${product.gradient} flex items-center justify-center ${product.shadowColor} shadow-lg translate-z-30 group-hover:scale-105 transition-transform duration-300`}
                    >
                      {product.icon}
                    </div>
                    <span className="text-xs font-bold text-blue-600 dark:text-cyan-400 bg-blue-500/10 dark:bg-cyan-500/10 border border-blue-400/20 px-3 py-1.5 rounded-full backdrop-blur-md">
                      {product.category}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-xl font-bold text-foreground mb-2.5 group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors">
                    {product.title}
                  </h3>

                  <p className="text-muted text-sm leading-relaxed flex-1 mb-6">
                    {product.desc}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mt-auto pt-2">
                    {product.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] font-medium text-muted bg-surface-2/80 border border-border-base px-2.5 py-1 rounded-lg"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card Footer: 3D Button */}
                <div className="px-7 pb-6 pt-2">
                  <a
                    href="https://wa.me/6281233005553"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full text-center py-3 rounded-xl border border-blue-500/30 dark:border-blue-400/30 bg-blue-500/5 hover:bg-blue-600 hover:text-white hover:border-blue-600 text-blue-600 dark:text-cyan-400 dark:hover:bg-blue-600 dark:hover:text-white text-sm font-bold shadow-sm hover:shadow-lg hover:shadow-blue-500/30 active:scale-[0.98] transition-all duration-200"
                    aria-label={`Konsultasikan ${product.title}`}
                  >
                    Konsultasikan Produk
                  </a>
                </div>
              </TiltCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
