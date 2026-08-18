"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { gsap } from "../lib/gsap";
import { OFFICE_ADDRESS } from "../lib/company";

const navLinks = [
  { label: "Beranda", href: "#beranda" },
  { label: "Tentang", href: "#tentang" },
  { label: "Mitra", href: "#mitra" },
  { label: "Produk", href: "#produk" },
  { label: "Hubungi", href: "#hubungi" },
];

const services = [
  "Pengembangan Web App",
  "Aplikasi Mobile",
  "Sistem Informasi",
  "UI/UX Design",
  "Cloud Solutions",
  "Konsultasi IT",
];

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const footerRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        contentRef.current?.children ?? [],
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 90%",
            once: true,
          },
        }
      );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={footerRef}
      className="bg-blue-950 dark:bg-slate-950 text-white transition-colors duration-300"
      role="contentinfo"
    >
      <div ref={contentRef} className="max-w-7xl mx-auto px-6 lg:px-8 pt-16 pb-8">
        <div className="opacity-0 grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg overflow-hidden bg-blue-700 flex items-center justify-center shadow-md">
                <Image
                  src="/image/icon/logoesolusindo.png"
                  alt="Logo Esolusindo"
                  width={36}
                  height={36}
                  className="object-contain"
                />
              </div>
              <span className="font-bold text-xl">Esolusindo</span>
            </div>
            <p className="text-blue-200/70 text-sm leading-relaxed max-w-xs mb-6">
              Software house Jember yang berkomitmen menghadirkan solusi teknologi digital terbaik untuk bisnis dan institusi Anda.
            </p>
            <div className="space-y-2">
              {[
                {
                  icon: <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z" />,
                  text: OFFICE_ADDRESS.short,
                },
                {
                  icon: <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />,
                  text: "+62 812-3456-7890",
                },
                {
                  icon: <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />,
                  text: "hello@esolusindo.com",
                },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2 text-sm text-blue-200/70">
                  <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                    {item.icon}
                  </svg>
                  <span>{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          <nav aria-label="Footer navigasi">
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Navigasi</h3>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-blue-200/70 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Layanan</h3>
            <ul className="space-y-2.5">
              {services.map((s) => (
                <li key={s}>
                  <span className="text-sm text-blue-200/70">{s}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="opacity-0 border-t border-blue-800/50 dark:border-slate-700/50 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-blue-200/50 text-center sm:text-left">
            &copy; {currentYear} Esolusindo Software House. Semua hak dilindungi.
          </p>
          <div className="flex items-center gap-4">
            <Link href="#" className="text-xs text-blue-200/50 hover:text-white transition-colors">
              Kebijakan Privasi
            </Link>
            <span className="text-blue-800 dark:text-slate-600" aria-hidden="true">•</span>
            <Link href="#" className="text-xs text-blue-200/50 hover:text-white transition-colors">
              Syarat & Ketentuan
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
