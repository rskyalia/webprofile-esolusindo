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
    text: "+62 812-3456-7890",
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
      className="bg-blue-950 dark:bg-slate-950 text-white transition-colors duration-300"
      role="contentinfo"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-16 pb-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

          {/* Brand column */}
          <div ref={brandRef} className="lg:col-span-2 opacity-0">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg overflow-hidden">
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

            {/* Contact info dengan colored icons */}
            <div className="space-y-2.5 mb-6">
              {contactInfo.map((item) => (
                <div key={item.text} className="flex items-start gap-2.5 text-sm text-blue-200/70">
                  <span className="mt-0.5 shrink-0">{item.icon}</span>
                  <span>{item.text}</span>
                </div>
              ))}
            </div>

            {/* Social icons */}
            <div className="flex gap-3" role="list" aria-label="Sosial media Esolusindo">
              {socialLinks.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  role="listitem"
                  aria-label={`${s.name} Esolusindo`}
                  className="hover:scale-110 hover:-translate-y-1 transition-all duration-200 drop-shadow-md hover:drop-shadow-xl"
                >
                  <Image
                    src={s.src}
                    alt={s.name}
                    width={34}
                    height={34}
                    className="object-contain"
                  />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <nav ref={navRef} className="opacity-0" aria-label="Footer navigasi">
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Navigasi
            </h3>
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

          {/* Services */}
          <div ref={servicesRef} className="opacity-0">
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Layanan
            </h3>
            <ul className="space-y-2.5">
              {services.map((s) => (
                <li key={s}>
                  <span className="text-sm text-blue-200/70">{s}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div ref={bottomRef} className="opacity-0 border-t border-blue-800/50 dark:border-slate-700/50 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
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
