"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionHeader from "./SectionHeader";
import TiltCard from "./3d/TiltCard";

gsap.registerPlugin(ScrollTrigger);

const mitraList = [
  {
    name: "Klinik Bhakti Pratama",
    logo: "/image/mitra/KlinikBhaktiPratama.png",
    category: "Kesehatan",
  },
  {
    name: "Klinik Dokterku Taman Gading",
    logo: "/image/mitra/KlinikDokterkuTamanGading.png",
    category: "Kesehatan",
  },
  {
    name: "Klinik Pratama Rawat Inap Harapan Sehat",
    logo: "/image/mitra/KlinikPratamaRawatInapHarapanSehat.png",
    category: "Kesehatan",
  },
  {
    name: "Koperasi Pegawai Republik Indonesia",
    logo: "/image/mitra/KoperasiPegawaiRepublikIndonesia.png",
    category: "Koperasi & Bisnis",
  },
  {
    name: "Palang Merah Indonesia",
    logo: "/image/mitra/PalangMerahIndonesia.png",
    category: "Sosial & Kemanusiaan",
  },
  {
    name: "Pemerintah Kabupaten Sabu Raijua",
    logo: "/image/mitra/PemerintahKabupatenSabuRaijua.png",
    category: "Pemerintahan",
  },
  {
    name: "Rumah Sakit Cahya Medika",
    logo: "/image/mitra/RumahSakitCahyaMedika.jpeg",
    category: "Kesehatan",
  },
  {
    name: "SMPN 3 Jember",
    logo: "/image/mitra/Smpn3Jember.png",
    category: "Pendidikan",
  },
  {
    name: "UIN KHAS Jember",
    logo: "/image/mitra/UinKhasJember.png",
    category: "Pendidikan Tinggi",
  },
];

const categoryColors: Record<string, string> = {
  Kesehatan: "bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20",
  "Koperasi & Bisnis": "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
  "Sosial & Kemanusiaan": "bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20",
  Pemerintahan: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20",
  Pendidikan: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
  "Pendidikan Tinggi": "bg-teal-500/10 text-teal-600 dark:text-teal-400 border-teal-500/20",
};

export default function MitraSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardsRef.current?.children ?? [],
        { opacity: 0, y: 40, scale: 0.9 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.6,
          stagger: 0.08,
          ease: "back.out(1.3)",
          scrollTrigger: {
            trigger: cardsRef.current,
            start: "top 80%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ctaRef.current,
        { opacity: 0, y: 25 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ctaRef.current,
            start: "top 90%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="mitra"
      ref={sectionRef}
      className="relative py-28 bg-surface transition-colors duration-400 overflow-hidden"
      aria-labelledby="mitra-title"
    >
      {/* Ambient background glows */}
      <div
        className="pointer-events-none absolute top-1/2 left-10 w-96 h-96 rounded-full bg-blue-500/10 dark:bg-blue-600/15 blur-[120px] select-none"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-1/3 right-10 w-80 h-80 rounded-full bg-indigo-500/10 dark:bg-indigo-600/15 blur-[100px] select-none"
        aria-hidden="true"
      />

      {/* Decorative Vector Silhouette */}
      <div
        className="pointer-events-none absolute -left-20 top-1/2 -translate-y-1/2 opacity-[0.06] dark:opacity-[0.03] select-none"
        aria-hidden="true"
      >
        <Image
          src="/image/background/illustration-project/DrawKit Vector Illustration Project Manager (12).svg"
          alt=""
          width={580}
          height={580}
          className="object-contain"
          priority={false}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <SectionHeader
          label="Kemitraan & Portofolio"
          title="Dipercaya Berbagai Institusi & Organisasi"
          titleId="mitra-title"
          description="Kolaborasi kami telah membantu berbagai institusi pelayanan kesehatan, pendidikan, instansi pemerintah, dan sektor swasta berakselerasi secara digital."
        />

        <div
          ref={cardsRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          role="list"
          aria-label="Daftar mitra Esolusindo"
        >
          {mitraList.map((mitra) => (
            <div key={mitra.name} role="listitem" className="opacity-0">
              <TiltCard
                maxTilt={8}
                scale={1.03}
                glareOpacity={0.18}
                className="h-full rounded-3xl glass-card-elevated glow-border-hover p-6 flex flex-col items-center justify-between text-center gap-5 border border-border-base transition-all duration-300 group"
              >
                {/* 3D Elevated Logo Pedestal */}
                <div className="relative w-24 h-24 rounded-2xl bg-white dark:bg-slate-900/90 shadow-md border border-slate-200/80 dark:border-slate-700/60 flex items-center justify-center p-2.5 translate-z-20 group-hover:shadow-[0_10px_25px_rgba(37,99,235,0.2)] transition-shadow">
                  <Image
                    src={mitra.logo}
                    alt={`Logo ${mitra.name}`}
                    fill
                    sizes="96px"
                    className="object-contain p-2"
                  />
                </div>

                {/* Name */}
                <div className="flex-1 flex items-center justify-center">
                  <h3 className="text-base font-bold text-foreground leading-snug group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors">
                    {mitra.name}
                  </h3>
                </div>

                {/* Category Badge */}
                <span
                  className={`text-xs font-semibold px-3 py-1 rounded-full border ${
                    categoryColors[mitra.category] ?? "bg-slate-100 text-slate-600 border-slate-200"
                  }`}
                >
                  {mitra.category}
                </span>
              </TiltCard>
            </div>
          ))}
        </div>

        {/* 3D Partnership CTA Card */}
        <div ref={ctaRef} className="opacity-0 mt-16 max-w-2xl mx-auto">
          <TiltCard
            maxTilt={6}
            scale={1.02}
            glareOpacity={0.2}
            className="p-8 rounded-3xl bg-gradient-to-r from-blue-900/80 via-blue-950/80 to-slate-950/80 text-white border border-blue-400/30 backdrop-blur-xl shadow-2xl text-center"
          >
            <h4 className="text-xl sm:text-2xl font-bold mb-2">
              Siap Memulai Proyek Bersama Esolusindo?
            </h4>
            <p className="text-blue-200/80 text-sm mb-6 max-w-md mx-auto leading-relaxed">
              Diskusikan kebutuhan sistem atau solusi digital Anda bersama tim ahli kami tanpa dipungut biaya.
            </p>
            <a
              href="https://wa.me/6281233005553"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-3d-primary inline-flex items-center gap-2.5 px-8 py-3.5 rounded-xl text-white font-bold text-sm shadow-[0_10px_25px_rgba(37,99,235,0.4)] cursor-pointer"
            >
              <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.112 1.524 5.836L0 24l6.336-1.51A11.94 11.94 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.885 0-3.652-.49-5.19-1.35l-.373-.22-3.861.921.959-3.772-.243-.389A9.96 9.96 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
              </svg>
              <span>Hubungi via WhatsApp</span>
            </a>
          </TiltCard>
        </div>
      </div>
    </section>
  );
}
