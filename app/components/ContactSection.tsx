"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import SectionHeader from "./SectionHeader";
import {
  LocationIcon,
  PhoneIcon,
  EmailIcon,
} from "./icons/SocialIcons";

gsap.registerPlugin(ScrollTrigger);

/* ── Lokasi kantor Esolusindo — Perum. Demang Mulia A-16, Jember ── */
const MAPS_EMBED =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1397.909610340288!2d113.6998616127536!3d-8.1871747010144!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd697a2f8017083%3A0xfe20d93a840a7b7c!2sEsolusindo%20-%20Perum.%20Demang%20Mulia%20A-16%20Jember!5e0!3m2!1sen!2sid!4v1787067624786!5m2!1sen!2sid";
const MAPS_URL = "https://www.google.com/maps/place/Esolusindo+-+Perum.+Demang+Mulia+A-16+Jember/@-8.1871747,113.6998616,17z";

const socialLinks = [
  {
    name: "Instagram",
    href: "https://instagram.com/esolusindo",
    src: "/image/icon/sosial-media/Front View/Instagram.png",
  },
  {
    name: "Facebook",
    href: "https://facebook.com/esolusindo",
    src: "/image/icon/sosial-media/Front View/Facebook.png",
  },
  {
    name: "LinkedIn",
    href: "https://linkedin.com/company/esolusindo",
    src: "/image/icon/sosial-media/Front View/LinkedIn.png",
  },
  {
    name: "YouTube",
    href: "https://youtube.com/@esolusindo",
    src: "/image/icon/sosial-media/Front View/Youtube.png",
  },
  {
    name: "WhatsApp",
    href: "https://wa.me/6281233005553",
    src: "/image/icon/sosial-media/Front View/Whatsapp.png",
  },
];

interface FormState {
  name: string;
  email: string;
  phone: string;
  university: string;
  major: string;
  message: string;
}

const inputClass =
  "w-full px-4 py-2.5 rounded-xl border border-border-base bg-surface text-foreground text-sm placeholder-muted focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition";

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);

  const [form, setForm] = useState<FormState>({
    name: "", email: "", phone: "", university: "", major: "", message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const trigger = { trigger: sectionRef.current, start: "top 75%", once: true };
      gsap.fromTo(leftRef.current, { opacity: 0, x: -40 }, { opacity: 1, x: 0, duration: 0.8, ease: "power3.out", scrollTrigger: trigger });
      gsap.fromTo(rightRef.current, { opacity: 0, x: 40 }, { opacity: 1, x: 0, duration: 0.8, ease: "power3.out", scrollTrigger: trigger });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="hubungi"
      ref={sectionRef}
      className="relative py-24 bg-surface transition-colors duration-300 overflow-hidden"
      aria-labelledby="contact-title"
    >
      {/* Decorative background illustration */}
      <div className="pointer-events-none absolute -right-16 bottom-0 opacity-[0.18] dark:opacity-[0.12] select-none" aria-hidden="true">
        <Image
          src="/image/background/illustration-project/DrawKit Vector Illustration Project Manager (18).svg"
          alt=""
          width={500}
          height={500}
          className="object-contain"
          priority={false}
        />
      </div>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeader
          label="Hubungi Kami"
          title="Mari Berkolaborasi"
          titleId="contact-title"
          description="Ada proyek atau ingin magang bersama kami? Kirimkan pesan dan tim kami akan segera menghubungi Anda."
        />

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* ── Left: Contact Info ── */}
          <div ref={leftRef} className="opacity-0 space-y-5">

            {/* Location card */}
            <div className="bg-background rounded-2xl p-5 border border-border-base shadow-sm">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-red-50 dark:bg-red-900/20 flex items-center justify-center shrink-0">
                  <LocationIcon size={22} />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Lokasi Kantor</h3>
                  <p className="text-muted text-sm leading-relaxed">
                    Jl. Letjen Suprapto Cluster Demang Mulia<br />
                    No. Perum Blok J19, Lingkungan Krajan,<br />
                    Kebonsari, Kec. Sumbersari,<br />
                    Kabupaten Jember, Jawa Timur 68122
                  </p>
                  <a
                    href={MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 mt-2.5 text-blue-600 dark:text-blue-400 text-sm font-medium hover:underline"
                  >
                    Lihat di Google Maps
                    <svg width="13" height="13" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>

            {/* ── Google Maps Embed ── */}
            <div className="rounded-2xl overflow-hidden border border-border-base shadow-sm relative">
              {/* Actual iframe embed */}
              <iframe
                title="Lokasi Kantor Esolusindo di Google Maps"
                src={MAPS_EMBED}
                width="100%"
                height="220"
                style={{ border: 0, display: "block" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                aria-label="Peta lokasi kantor Esolusindo di Jember"
              />
              {/* Overlay button to open in new tab */}
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-3 right-3 flex items-center gap-1.5 bg-white dark:bg-slate-800 text-blue-700 dark:text-blue-400 text-xs font-semibold px-3 py-1.5 rounded-lg shadow-md hover:bg-blue-700 hover:text-white dark:hover:bg-blue-700 dark:hover:text-white transition-all duration-200 border border-blue-100 dark:border-slate-600"
                aria-label="Buka lokasi di Google Maps"
              >
                <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
                Buka Maps
              </a>
            </div>

            {/* WhatsApp */}
            <a
              href="https://wa.me/6281234567890"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 bg-emerald-500 hover:bg-emerald-600 text-white rounded-2xl px-5 py-4 transition-colors shadow-md hover:shadow-lg group"
              aria-label="Chat via WhatsApp"
            >
              <div className="w-14 h-14 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
                <Image
                  src="/image/icon/sosial-media/Front View/Whatsapp.png"
                  alt="WhatsApp"
                  width={44}
                  height={44}
                  className="object-contain"
                />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-lg">Chat via WhatsApp</p>
                <p className="text-white/80 text-sm mt-0.5">+62 812-3456-7890 • Respons cepat</p>
              </div>
              <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth={2} className="group-hover:translate-x-1 transition-transform" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </a>

            {/* Social Media */}
            <div>
              <h3 className="text-sm font-semibold text-foreground mb-3">Ikuti Kami</h3>
              <div className="flex gap-3" role="list" aria-label="Tautan media sosial Esolusindo">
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
                      width={36}
                      height={36}
                      className="object-contain"
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* ── Right: Internship Form ── */}
          <div ref={rightRef} className="opacity-0">
            <div className="bg-background rounded-2xl border border-border-base shadow-sm overflow-hidden">
              {/* Form header */}
              <div className="bg-linear-to-r from-blue-700 to-blue-800 px-6 py-5">
                <h3 className="text-white font-bold text-lg">Formulir Pengajuan Magang</h3>
                <p className="text-blue-100 text-sm mt-1">
                  Bergabunglah bersama tim Esolusindo dan kembangkan skill-mu bersama kami.
                </p>
              </div>

              {submitted ? (
                <div className="p-10 text-center">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center mx-auto mb-4">
                    <svg width="32" height="32" fill="none" viewBox="0 0 24 24" stroke="#059669" strokeWidth={2} aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h4 className="text-lg font-bold text-foreground mb-2">Terima Kasih!</h4>
                  <p className="text-muted text-sm leading-relaxed">
                    Pengajuan magang kamu berhasil terkirim. Tim kami akan menghubungi kamu dalam 2–3 hari kerja.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-6 px-5 py-2.5 rounded-xl bg-blue-700 text-white text-sm font-medium hover:bg-blue-800 transition-colors cursor-pointer"
                  >
                    Kirim Lagi
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="p-6 space-y-4"
                  noValidate
                  aria-label="Formulir pengajuan magang"
                >
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-foreground mb-1.5">
                        Nama Lengkap <span aria-hidden="true" className="text-red-500">*</span>
                      </label>
                      <input id="name" type="text" name="name" value={form.name} onChange={handleChange} required placeholder="John Doe" className={inputClass} autoComplete="name" />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-foreground mb-1.5">
                        Email <span aria-hidden="true" className="text-red-500">*</span>
                      </label>
                      <input id="email" type="email" name="email" value={form.email} onChange={handleChange} required placeholder="john@email.com" className={inputClass} autoComplete="email" />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-1.5">
                      No. WhatsApp <span aria-hidden="true" className="text-red-500">*</span>
                    </label>
                    <input id="phone" type="tel" name="phone" value={form.phone} onChange={handleChange} required placeholder="08123456789" className={inputClass} autoComplete="tel" />
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="university" className="block text-sm font-medium text-foreground mb-1.5">
                        Perguruan Tinggi <span aria-hidden="true" className="text-red-500">*</span>
                      </label>
                      <input id="university" type="text" name="university" value={form.university} onChange={handleChange} required placeholder="Universitas Jember" className={inputClass} />
                    </div>
                    <div>
                      <label htmlFor="major" className="block text-sm font-medium text-foreground mb-1.5">
                        Program Studi
                      </label>
                      <input id="major" type="text" name="major" value={form.major} onChange={handleChange} placeholder="Teknik Informatika" className={inputClass} />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-foreground mb-1.5">
                      Motivasi / Pesan
                    </label>
                    <textarea
                      id="message" name="message" value={form.message} onChange={handleChange} rows={3}
                      placeholder="Ceritakan motivasimu dan keahlian yang kamu miliki..."
                      className={`${inputClass} resize-none`}
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-blue-700 text-white font-semibold text-sm hover:bg-blue-800 active:scale-95 transition-all duration-200 shadow-md hover:shadow-lg cursor-pointer"
                  >
                    Kirim Pengajuan Magang
                  </button>

                  <p className="text-xs text-center text-muted">
                    Dengan mengirim formulir ini, kamu menyetujui bahwa data akan digunakan untuk proses seleksi magang.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
