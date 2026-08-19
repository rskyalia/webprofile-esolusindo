"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionHeader from "./SectionHeader";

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
    category: "Koperasi",
  },
  {
    name: "Palang Merah Indonesia",
    logo: "/image/mitra/PalangMerahIndonesia.png",
    category: "Sosial",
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
    name: "UIN Khas Jember",
    logo: "/image/mitra/UinKhasJember.png",
    category: "Pendidikan",
  },
];

const categoryColors: Record<string, string> = {
  Kesehatan: "bg-rose-50 text-rose-600 dark:bg-rose-900/30 dark:text-rose-400",
  Koperasi: "bg-amber-50 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400",
  Sosial: "bg-red-50 text-red-600 dark:bg-red-900/30 dark:text-red-400",
  Pemerintahan: "bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400",
  Pendidikan: "bg-emerald-50 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400",
};

export default function MitraSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardsRef.current?.children ?? [],
        { opacity: 0, y: 40, scale: 0.92 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.55,
          stagger: 0.07,
          ease: "back.out(1.2)",
          scrollTrigger: {
            trigger: cardsRef.current,
            start: "top 80%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ctaRef.current,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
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
      className="relative py-24 bg-surface transition-colors duration-300 overflow-hidden"
      aria-labelledby="mitra-title"
    >
      {/* Decorative background illustration */}
      <div className="pointer-events-none absolute -left-20 top-1/2 -translate-y-1/2 opacity-[0.18] dark:opacity-[0.12] select-none" aria-hidden="true">
        <Image
          src="/image/background/illustration-project/DrawKit Vector Illustration Project Manager (12).svg"
          alt=""
          width={540}
          height={540}
          className="object-contain"
          priority={false}
        />
      </div>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeader
          label="Mitra Kami"
          title="Dipercaya oleh Berbagai Institusi"
          titleId="mitra-title"
          description="Kami telah bekerja sama dengan institusi kesehatan, pendidikan, pemerintahan, dan organisasi sosial di berbagai daerah."
        />

        <div
          ref={cardsRef}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-5"
          role="list"
          aria-label="Daftar mitra Esolusindo"
        >
          {mitraList.map((mitra) => (
            <div
              key={mitra.name}
              role="listitem"
              className="opacity-0 group bg-background rounded-2xl p-5 border border-border-base shadow-sm hover:shadow-lg hover:border-blue-300 dark:hover:border-blue-600 transition-all duration-300 flex flex-col items-center gap-4"
            >
              <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-white dark:bg-slate-100 flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform duration-300 p-1.5">
                <Image
                  src={mitra.logo}
                  alt={`Logo ${mitra.name}`}
                  fill
                  sizes="80px"
                  className="object-contain p-1"
                />
              </div>

              <p className="text-center text-sm font-semibold text-foreground leading-tight group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors">
                {mitra.name}
              </p>

              <span
                className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${
                  categoryColors[mitra.category] ?? "bg-slate-100 text-slate-600"
                }`}
              >
                {mitra.category}
              </span>
            </div>
          ))}
        </div>

        <div ref={ctaRef} className="opacity-0 mt-14 text-center">
          <p className="text-muted text-sm mb-4">
            Tertarik menjadi mitra Esolusindo?
          </p>
          <a
            href="https://wa.me/6281234567890"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-700 text-white font-medium text-sm hover:bg-blue-800 transition-colors shadow-md hover:shadow-lg"
          >
            <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
              <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.112 1.524 5.836L0 24l6.336-1.51A11.94 11.94 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.885 0-3.652-.49-5.19-1.35l-.373-.22-3.861.921.959-3.772-.243-.389A9.96 9.96 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
            </svg>
            Hubungi via WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
