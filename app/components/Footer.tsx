"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  MapPinIcon,
  PhoneIcon,
  EmailIcon,
} from "./icons/SocialIcons";

gsap.registerPlugin(ScrollTrigger);

const navLinks = [
  { label: "Beranda", href: "#beranda" },
  { label: "Tentang Kami", href: "#tentang" },
  { label: "Mitra Kolaborasi", href: "#mitra" },
  { label: "Produk & Solusi", href: "#produk" },
  { label: "Hubungi Kami", href: "#hubungi" },
];

const services = [
  "Pengembangan Web App Enterprise",
  "Aplikasi Mobile iOS & Android",
  "Sistem Informasi Manajemen (SIM)",
  "Integrasi API & Cloud Services",
  "Konsultasi Transformasi Digital",
  "UI/UX & Product Design",
];

const socialLinks = [
  { name: "Instagram", href: "https://instagram.com/esolusindo", src: "/image/icon/sosial-media/Side View/Instagram-1.png" },
  { name: "Facebook", href: "https://facebook.com/esolusindo", src: "/image/icon/sosial-media/Side View/Facebook-1.png" },
  { name: "LinkedIn", href: "https://linkedin.com/company/esolusindo", src: "/image/icon/sosial-media/Side View/LinkedIn-1.png" },
  { name: "YouTube", href: "https://youtube.com/@esolusindo", src: "/image/icon/sosial-media/Side View/Youtube-1.png" },
  { name: "WhatsApp", href: "https://wa.me/6281233005553", src: "/image/icon/sosial-media/Side View/Whatsapp-1.png" },
];

const contactInfo = [
  {
    icon: <MapPinIcon size={16} />,
    text: "Perum. Demang Mulia A-16, Kebonsari, Jember 68121",
  },
  {
    icon: <PhoneIcon size={16} />,
    text: "+62 812-3300-5553",
  },
  {
    icon: <EmailIcon size={16} />,
    text: "hello@esolusindo.com",
  },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const footerRef = useRef<HTMLElement>(null);
  const brandRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const servicesRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const trigger = { trigger: footerRef.current, start: "top 90%", once: true };

      gsap.fromTo(
        brandRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.75, ease: "power3.out", scrollTrigger: trigger }
      );
      gsap.fromTo(
        navRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.75, delay: 0.1, ease: "power3.out", scrollTrigger: trigger }
      );
      gsap.fromTo(
        servicesRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.75, delay: 0.2, ease: "power3.out", scrollTrigger: trigger }
      );
      gsap.fromTo(
        bottomRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.6, delay: 0.35, ease: "power2.out", scrollTrigger: trigger }
      );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={footerRef}
      className="relative bg-gradient-to-b from-slate-950 via-[#060c1d] to-[#040814] text-white transition-colors duration-400 border-t border-white/10 overflow-hidden"
      role="contentinfo"
    >
      {/* Top Luminous Ambient Glow Line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[2px] bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-60" />

      {/* Ambient background blob */}
      <div
        className="pointer-events-none absolute bottom-0 left-1/4 w-[500px] h-[300px] rounded-full bg-blue-600/10 blur-[130px] select-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-20 pb-10 relative z-10">
        <div className="grid sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 mb-16">
          {/* Brand column */}
          <div ref={brandRef} className="lg:col-span-5 opacity-0">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl overflow-hidden bg-white/10 p-1 border border-white/20 shadow-md">
                <Image
                  src="/image/icon/logoesolusindo.png"
                  alt="Logo Esolusindo"
                  width={40}
                  height={40}
                  className="object-contain w-full h-full"
                />
              </div>
              <span className="font-extrabold text-2xl tracking-tight text-white">
                Esolusindo
              </span>
            </div>

            <p className="text-slate-300 text-sm leading-relaxed max-w-sm mb-6">
              Software house terdepan di Jember yang berdedikasi membangun ekosistem teknologi cerdas, scalable, dan berdampak bagi kemajuan bisnis di era digital.
            </p>

            {/* Contact info list */}
            <div className="space-y-3 mb-8">
              {contactInfo.map((item) => (
                <div key={item.text} className="flex items-start gap-3 text-sm text-slate-300">
                  <span className="mt-0.5 shrink-0 text-cyan-400">{item.icon}</span>
                  <span className="leading-snug">{item.text}</span>
                </div>
              ))}
            </div>

            {/* 3D Social Media Badges */}
            <div className="flex gap-3" role="list" aria-label="Sosial media Esolusindo">
              {socialLinks.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  role="listitem"
                  aria-label={`${s.name} Esolusindo`}
                  className="w-10 h-10 rounded-xl bg-white/[0.07] border border-white/15 flex items-center justify-center p-2 hover:scale-110 hover:-translate-y-1 hover:bg-white/15 transition-all duration-300 shadow-md"
                >
                  <Image
                    src={s.src}
                    alt={s.name}
                    width={28}
                    height={28}
                    className="object-contain"
                  />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation Column */}
          <nav ref={navRef} className="lg:col-span-3 opacity-0" aria-label="Footer navigasi">
            <h3 className="text-xs font-bold uppercase tracking-widest text-cyan-400 mb-5">
              Navigasi Halaman
            </h3>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      const id = link.href.replace("#", "");
                      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="text-sm text-slate-300 hover:text-cyan-300 transition-colors inline-block cursor-pointer"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services Column */}
          <div ref={servicesRef} className="lg:col-span-4 opacity-0">
            <h3 className="text-xs font-bold uppercase tracking-widest text-cyan-400 mb-5">
              Layanan Utama
            </h3>
            <ul className="space-y-2.5">
              {services.map((s) => (
                <li key={s} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                  <span className="text-sm text-slate-300">{s}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          ref={bottomRef}
          className="opacity-0 border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <p className="text-xs text-slate-400 text-center sm:text-left">
            &copy; {currentYear} Esolusindo Software House. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <Link href="#" className="text-xs text-slate-400 hover:text-white transition-colors">
              Kebijakan Privasi
            </Link>
            <span className="text-slate-600" aria-hidden="true">•</span>
            <Link href="#" className="text-xs text-slate-400 hover:text-white transition-colors">
              Syarat & Ketentuan
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
