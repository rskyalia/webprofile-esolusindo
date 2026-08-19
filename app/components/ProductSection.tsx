"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionHeader from "./SectionHeader";

gsap.registerPlugin(ScrollTrigger);

const products = [
  {
    title: "EduSolve",
    category: "Aplikasi Pendidikan",
    desc: "Sistem manajemen sekolah terintegrasi: absensi digital, e-learning, raport online, dan laporan akademik.",
    color: "from-blue-600 to-blue-800",
    icon: (
      <svg width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth={1.8} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
      </svg>
    ),
    tags: ["Web App", "Mobile", "SaaS"],
  },
  {
    title: "BizTrack",
    category: "Manajemen Bisnis",
    desc: "Platform ERP untuk UMKM: point of sale, manajemen stok, laporan keuangan, dan analitik penjualan real-time.",
    color: "from-indigo-600 to-blue-700",
    icon: (
      <svg width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth={1.8} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    tags: ["POS", "Inventory", "Finance"],
  },
  {
    title: "GovPortal",
    category: "Layanan Pemerintahan",
    desc: "Sistem informasi desa dan kelurahan: surat online, data kependudukan, pengaduan warga, dan transparansi anggaran.",
    color: "from-blue-700 to-cyan-700",
    icon: (
      <svg width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth={1.8} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
    tags: ["Government", "Web", "API"],
  },
  {
    title: "HealthSync",
    category: "Aplikasi Kesehatan",
    desc: "Sistem rekam medis elektronik dan manajemen klinik: jadwal dokter, antrian digital, riwayat pasien, dan billing.",
    color: "from-sky-600 to-blue-700",
    icon: (
      <svg width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth={1.8} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
    tags: ["Healthcare", "Mobile", "Cloud"],
  },
  {
    title: "AgriSmart",
    category: "Pertanian Digital",
    desc: "Platform monitoring pertanian berbasis IoT: sensor kelembaban, prakiraan cuaca, manajemen panen, dan marketplace hasil tani.",
    color: "from-blue-600 to-teal-600",
    icon: (
      <svg width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth={1.8} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064" />
      </svg>
    ),
    tags: ["IoT", "Agriculture", "Analytics"],
  },
  {
    title: "Custom Development",
    category: "Pengembangan Kustom",
    desc: "Solusi khusus sesuai kebutuhan bisnis Anda: web app, mobile app, API integration, dan sistem informasi dari nol.",
    color: "from-slate-700 to-blue-800",
    icon: (
      <svg width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth={1.8} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
    tags: ["Web", "Mobile", "Custom"],
  },
];

export default function ProductSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardsRef.current?.children ?? [],
        { opacity: 0, y: 50, rotateX: 8 },
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          duration: 0.65,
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
      className="relative py-24 bg-background transition-colors duration-300 overflow-hidden"
      aria-labelledby="product-title"
    >
      {/* Decorative background illustration */}
      <div className="pointer-events-none absolute -right-24 top-1/2 -translate-y-1/2 opacity-[0.18] dark:opacity-[0.12] select-none" aria-hidden="true">
        <Image
          src="/image/background/illustration-project/DrawKit Vector Illustration Project Manager (7).svg"
          alt=""
          width={600}
          height={600}
          className="object-contain"
          priority={false}
        />
      </div>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeader
          label="Produk Kami"
          title="Solusi Teknologi Terlengkap"
          titleId="product-title"
          description="Dari aplikasi pendidikan hingga sistem pemerintahan, kami hadir dengan produk yang siap pakai maupun dikembangkan khusus."
        />

        <div
          ref={cardsRef}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          role="list"
          aria-label="Produk Esolusindo"
          style={{ perspective: "1000px" }}
        >
          {products.map((product) => (
            <article
              key={product.title}
              role="listitem"
              className="opacity-0 group relative bg-background rounded-2xl border border-border-base shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col"
            >
              <div className={`h-2 w-full bg-linear-to-r ${product.color}`} aria-hidden="true" />

              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-start justify-between mb-4">
                  <div
                    className={`w-12 h-12 rounded-xl bg-linear-to-br ${product.color} flex items-center justify-center shadow-md`}
                  >
                    {product.icon}
                  </div>
                  <span className="text-xs font-medium text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 px-2.5 py-1 rounded-full">
                    {product.category}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors">
                  {product.title}
                </h3>

                <p className="text-muted text-sm leading-relaxed flex-1 mb-4">
                  {product.desc}
                </p>

                <div className="flex flex-wrap gap-2 mt-auto">
                  {product.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs text-muted bg-surface px-2.5 py-1 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="px-6 pb-5">
                <a
                  href="https://wa.me/6281234567890"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full text-center py-2.5 rounded-xl border border-blue-200 dark:border-blue-700 text-blue-700 dark:text-blue-400 text-sm font-medium hover:bg-blue-700 hover:text-white hover:border-blue-700 dark:hover:bg-blue-700 dark:hover:text-white transition-all duration-200"
                  aria-label={`Tanya tentang ${product.title}`}
                >
                  Tanya Sekarang
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
