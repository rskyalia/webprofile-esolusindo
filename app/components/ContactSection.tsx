"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import SectionHeader from "./SectionHeader";
import TiltCard from "./3d/TiltCard";
import { LocationIcon } from "./icons/SocialIcons";

gsap.registerPlugin(ScrollTrigger);

/* ── Lokasi kantor Esolusindo ── */
const MAPS_EMBED =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1397.909610340288!2d113.6998616127536!3d-8.1871747010144!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd697a2f8017083%3A0xfe20d93a840a7b7c!2sEsolusindo%20-%20Perum.%20Demang%20Mulia%20A-16%20Jember!5e0!3m2!1sen!2sid!4v1787067624786!5m2!1sen!2sid";
const MAPS_URL = "https://maps.app.goo.gl/kEdYaQEHVgVyyqu36";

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
  "w-full px-4 py-3 rounded-xl border border-border-base bg-surface text-foreground text-sm placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500 transition shadow-inner";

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
      gsap.fromTo(
        leftRef.current,
        { opacity: 0, x: -40 },
        { opacity: 1, x: 0, duration: 0.8, ease: "power3.out", scrollTrigger: trigger }
      );
      gsap.fromTo(
        rightRef.current,
        { opacity: 0, x: 40 },
        { opacity: 1, x: 0, duration: 0.8, ease: "power3.out", scrollTrigger: trigger }
      );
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
      className="relative py-28 bg-surface transition-colors duration-400 overflow-hidden"
      aria-labelledby="contact-title"
    >
      {/* Ambient background glows */}
      <div
        className="pointer-events-none absolute bottom-0 right-10 w-96 h-96 rounded-full bg-blue-500/10 dark:bg-blue-600/15 blur-[120px] select-none"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-10 left-10 w-80 h-80 rounded-full bg-indigo-500/10 dark:bg-indigo-600/15 blur-[100px] select-none"
        aria-hidden="true"
      />

      {/* Decorative Vector Silhouette */}
      <div
        className="pointer-events-none absolute -right-16 bottom-0 opacity-[0.06] dark:opacity-[0.03] select-none"
        aria-hidden="true"
      >
        <Image
          src="/image/background/illustration-project/DrawKit Vector Illustration Project Manager (18).svg"
          alt=""
          width={550}
          height={550}
          className="object-contain"
          priority={false}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <SectionHeader
          label="Hubungi Kami"
          title="Mari Wujudkan Ide Digital Anda"
          titleId="contact-title"
          description="Punya proyek perangkat lunak baru atau ingin bergabung dalam program magang Esolusindo? Hubungi kami sekarang."
        />

        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* ── Left Column: Contact Details & 3D Cards ── */}
          <div ref={leftRef} className="lg:col-span-5 opacity-0 space-y-6">
            {/* 3D Location Card */}
            <TiltCard
              maxTilt={6}
              scale={1.02}
              glareOpacity={0.15}
              className="p-6 rounded-3xl glass-card-elevated border border-border-base shadow-lg"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-red-500 to-rose-600 text-white flex items-center justify-center shrink-0 shadow-md shadow-rose-500/30">
                  <LocationIcon size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-foreground text-base mb-1">
                    Kantor Pusat Esolusindo
                  </h3>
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
                    className="inline-flex items-center gap-1.5 mt-3 text-blue-600 dark:text-cyan-400 text-sm font-semibold hover:underline"
                  >
                    Buka Google Maps
                    <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                </div>
              </div>
            </TiltCard>

            {/* ── Google Maps Embed with 3D Frame ── */}
            <div className="rounded-3xl overflow-hidden border border-border-base shadow-xl relative glass-card-elevated p-1">
              <iframe
                title="Lokasi Kantor Esolusindo di Google Maps"
                src={MAPS_EMBED}
                width="100%"
                height="220"
                style={{ border: 0, display: "block", borderRadius: "20px" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                aria-label="Peta lokasi kantor Esolusindo di Jember"
              />
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-4 right-4 flex items-center gap-1.5 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md text-blue-600 dark:text-cyan-400 text-xs font-bold px-3.5 py-2 rounded-xl shadow-lg border border-blue-200 dark:border-slate-700 hover:bg-blue-600 hover:text-white dark:hover:bg-blue-600 dark:hover:text-white transition-all"
              >
                <span>Buka di Maps</span>
                <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </div>

            {/* 3D WhatsApp Direct Contact Card */}
            <TiltCard
              maxTilt={8}
              scale={1.03}
              glareOpacity={0.2}
            >
              <a
                href="https://wa.me/6281233005553"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-3xl p-5 shadow-[0_12px_30px_rgba(16,185,129,0.35)] border border-emerald-400/30 group cursor-pointer block"
                aria-label="Chat via WhatsApp"
              >
                <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center shrink-0 shadow-inner">
                  <Image
                    src="/image/icon/sosial-media/Front View/Whatsapp.png"
                    alt="WhatsApp"
                    width={40}
                    height={40}
                    className="object-contain"
                  />
                </div>
                <div className="flex-1">
                  <p className="font-bold text-lg leading-tight">Konsultasi WhatsApp</p>
                  <p className="text-emerald-100 text-xs sm:text-sm mt-0.5">+62 812-3300-5553 • Respons Cepat</p>
                </div>
                <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth={2.5} className="group-hover:translate-x-1 transition-transform" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </TiltCard>

            {/* 3D Social Media Badges */}
            <div className="pt-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-muted mb-3">
                Kanal Media Sosial
              </h4>
              <div className="flex gap-3.5 flex-wrap" role="list" aria-label="Tautan media sosial Esolusindo">
                {socialLinks.map((s) => (
                  <a
                    key={s.name}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    role="listitem"
                    aria-label={`${s.name} Esolusindo`}
                    className="w-12 h-12 rounded-2xl glass-card-elevated flex items-center justify-center p-2.5 hover:scale-110 hover:-translate-y-1 transition-all duration-300 shadow-md hover:shadow-xl hover:border-blue-400/50"
                  >
                    <Image
                      src={s.src}
                      alt={s.name}
                      width={32}
                      height={32}
                      className="object-contain"
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* ── Right Column: 3D Internship / Contact Form ── */}
          <div ref={rightRef} className="lg:col-span-7 opacity-0">
            <TiltCard
              maxTilt={5}
              scale={1.01}
              glareOpacity={0.12}
              className="rounded-3xl glass-card-elevated border border-border-base shadow-2xl overflow-hidden"
            >
              {/* Form Header */}
              <div className="bg-gradient-to-r from-blue-700 via-blue-800 to-indigo-800 px-7 py-6 text-white">
                <span className="text-xs uppercase tracking-widest text-cyan-300 font-bold">
                  Program Karir & Magang
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold mt-1">
                  Formulir Pengajuan Magang & Kerja Sama
                </h3>
                <p className="text-blue-100/80 text-xs sm:text-sm mt-1">
                  Kembangkan keahlian teknologi dan berkolaborasi bersama engineer profesional di Esolusindo.
                </p>
              </div>

              {submitted ? (
                <div className="p-10 sm:p-14 text-center">
                  <div className="w-16 h-16 rounded-3xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 flex items-center justify-center mx-auto mb-5 shadow-lg">
                    <svg width="32" height="32" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h4 className="text-2xl font-bold text-foreground mb-2">Pesan Berhasil Terkirim!</h4>
                  <p className="text-muted text-sm max-w-md mx-auto leading-relaxed">
                    Terima kasih telah menghubungi kami. Tim Esolusindo akan meninjau berkas Anda dan menghubungi Anda via WhatsApp/Email dalam 1–2 hari kerja.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="btn-3d-primary mt-8 px-6 py-3 rounded-xl text-white text-sm font-bold cursor-pointer"
                  >
                    Kirim Formulir Lain
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="p-7 sm:p-8 space-y-4"
                  noValidate
                  aria-label="Formulir pengajuan magang"
                >
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className="block text-xs font-bold uppercase tracking-wider text-muted mb-1.5">
                        Nama Lengkap <span aria-hidden="true" className="text-red-500">*</span>
                      </label>
                      <input
                        id="name"
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        placeholder="Nama Anda"
                        className={inputClass}
                        autoComplete="name"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-muted mb-1.5">
                        Alamat Email <span aria-hidden="true" className="text-red-500">*</span>
                      </label>
                      <input
                        id="email"
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        required
                        placeholder="email@domain.com"
                        className={inputClass}
                        autoComplete="email"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-xs font-bold uppercase tracking-wider text-muted mb-1.5">
                      No. WhatsApp Aktif <span aria-hidden="true" className="text-red-500">*</span>
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      required
                      placeholder="08xxxxxxxxxx"
                      className={inputClass}
                      autoComplete="tel"
                    />
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="university" className="block text-xs font-bold uppercase tracking-wider text-muted mb-1.5">
                        Institusi / Kampus <span aria-hidden="true" className="text-red-500">*</span>
                      </label>
                      <input
                        id="university"
                        type="text"
                        name="university"
                        value={form.university}
                        onChange={handleChange}
                        required
                        placeholder="Nama Universitas / Sekolah"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="major" className="block text-xs font-bold uppercase tracking-wider text-muted mb-1.5">
                        Program Studi / Jurusan
                      </label>
                      <input
                        id="major"
                        type="text"
                        name="major"
                        value={form.major}
                        onChange={handleChange}
                        placeholder="Teknik Informatika / SI / dll"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-xs font-bold uppercase tracking-wider text-muted mb-1.5">
                      Motivasi atau Ringkasan Kebutuhan
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      rows={3}
                      placeholder="Tuliskan keahlian Anda, posisi magang yang diminati, atau detail proyek yang ingin didiskusikan..."
                      className={`${inputClass} resize-none`}
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn-3d-primary w-full py-4 rounded-xl text-white font-bold text-sm sm:text-base cursor-pointer shadow-xl mt-2"
                  >
                    Kirim Pengajuan Sekarang
                  </button>

                  <p className="text-[11px] text-center text-muted mt-2">
                    🔒 Data Anda aman dan hanya digunakan untuk keperluan komunikasi resmi tim Esolusindo.
                  </p>
                </form>
              )}
            </TiltCard>
          </div>
        </div>
      </div>
    </section>
  );
}
