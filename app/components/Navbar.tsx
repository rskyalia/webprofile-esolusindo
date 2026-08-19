"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import ThemeToggle from "./ThemeToggle";
import { useTheme } from "./ThemeProvider";

const navItems = [
  { label: "Beranda", href: "#beranda" },
  { label: "Tentang", href: "#tentang" },
  { label: "Mitra", href: "#mitra" },
  { label: "Produk", href: "#produk" },
  { label: "Hubungi", href: "#hubungi" },
];

const OFFSET = 80;

function scrollToSection(href: string) {
  const id = href.replace("#", "");
  const el = document.getElementById(id);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY - OFFSET;
  window.scrollTo({ top, behavior: "smooth" });
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("beranda");
  const { theme } = useTheme();
  const headerRef = useRef<HTMLElement>(null);

  // Entrance animation
  useEffect(() => {
    gsap.fromTo(
      headerRef.current,
      { y: -90, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.9, ease: "power3.out", delay: 0.1 }
    );
  }, []);

  // Scroll tracking
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 25);
      const sections = navItems.map((item) => item.href.replace("#", ""));
      for (const section of [...sections].reverse()) {
        const el = document.getElementById(section);
        if (el && window.scrollY >= el.offsetTop - OFFSET - 30) {
          setActiveSection(section);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    scrollToSection(href);
  };

  return (
    <header
      ref={headerRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 opacity-0 px-4 sm:px-8 pt-3 sm:pt-4 pointer-events-none`}
    >
      <div className="max-w-7xl mx-auto pointer-events-auto">
        <nav
          className={`h-16 px-5 sm:px-6 rounded-2xl flex items-center justify-between transition-all duration-400 ${
            scrolled
              ? theme === "dark"
                ? "bg-slate-900/85 backdrop-blur-2xl border border-white/10 shadow-[0_15px_35px_rgba(0,0,0,0.5)]"
                : "bg-white/85 backdrop-blur-2xl border border-slate-200/80 shadow-[0_15px_35px_rgba(0,0,0,0.08)]"
              : "bg-slate-950/40 backdrop-blur-xl border border-white/15 shadow-[0_8px_30px_rgba(0,0,0,0.3)]"
          }`}
        >
          {/* Logo with 3D depth */}
          <Link
            href="#beranda"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("#beranda");
            }}
            className="flex items-center gap-3 group cursor-pointer select-none"
            aria-label="Esolusindo - Beranda"
          >
            <div className="relative w-9 h-9 rounded-xl overflow-hidden bg-white/10 p-1 shadow-md group-hover:scale-105 group-hover:rotate-2 transition-all duration-300 border border-white/20">
              <Image
                src="/image/icon/logoesolusindo.png"
                alt="Logo Esolusindo"
                width={36}
                height={36}
                className="object-contain w-full h-full"
              />
            </div>
            <span
              className={`font-extrabold text-lg tracking-tight transition-colors ${
                scrolled
                  ? theme === "dark"
                    ? "text-white"
                    : "text-slate-900"
                  : "text-white"
              }`}
            >
              Esolusindo
            </span>
          </Link>

          {/* Desktop Menu with 3D active pill */}
          <ul className="hidden md:flex items-center gap-1.5 p-1 rounded-xl bg-black/10 dark:bg-white/5 border border-white/10" role="menubar">
            {navItems.map((item) => {
              const id = item.href.replace("#", "");
              const isActive = activeSection === id;
              return (
                <li key={item.href} role="none">
                  <button
                    role="menuitem"
                    onClick={() => handleNavClick(item.href)}
                    className={`relative px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 cursor-pointer ${
                      isActive
                        ? "bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-[0_4px_15px_rgba(37,99,235,0.4)] translate-y-[-1px]"
                        : scrolled
                        ? theme === "dark"
                          ? "text-slate-300 hover:text-white hover:bg-white/10"
                          : "text-slate-600 hover:text-blue-600 hover:bg-blue-50/80"
                        : "text-white/80 hover:text-white hover:bg-white/15"
                    }`}
                  >
                    {item.label}
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Right Action: Theme Toggle & 3D CTA Button */}
          <div className="hidden md:flex items-center gap-3">
            <ThemeToggle
              className={`p-2 rounded-xl border transition-all duration-200 ${
                scrolled
                  ? theme === "dark"
                    ? "border-slate-700 text-slate-200 hover:bg-slate-800"
                    : "border-slate-200 text-slate-700 hover:bg-slate-100"
                  : "border-white/20 text-white hover:bg-white/15"
              }`}
            />
            <a
              href="https://wa.me/6281233005553"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-3d-primary px-5 py-2.5 rounded-xl text-white text-sm font-bold shadow-[0_6px_20px_rgba(37,99,235,0.35)] flex items-center gap-2 cursor-pointer"
            >
              <span>Konsultasi Gratis</span>
            </a>
          </div>

          {/* Mobile Right Controls */}
          <div className="md:hidden flex items-center gap-2">
            <ThemeToggle
              className={`p-2 rounded-lg border ${
                scrolled
                  ? theme === "dark"
                    ? "border-slate-700 text-slate-200"
                    : "border-slate-200 text-slate-700"
                  : "border-white/20 text-white"
              }`}
            />
            <button
              className={`p-2 rounded-xl transition-all ${
                scrolled
                  ? theme === "dark"
                    ? "text-white hover:bg-slate-800"
                    : "text-slate-900 hover:bg-slate-100"
                  : "text-white hover:bg-white/20"
              }`}
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
              aria-expanded={menuOpen}
            >
              <svg
                width="22"
                height="22"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.2}
                aria-hidden="true"
              >
                {menuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </nav>

        {/* Mobile Dropdown Menu with 3D Glass */}
        {menuOpen && (
          <div
            className={`md:hidden mt-2 p-3 rounded-2xl border shadow-2xl transition-all duration-300 ${
              theme === "dark"
                ? "bg-slate-900/95 border-slate-700 backdrop-blur-2xl"
                : "bg-white/95 border-slate-200 backdrop-blur-2xl"
            }`}
          >
            <ul className="space-y-1" role="menu">
              {navItems.map((item) => {
                const id = item.href.replace("#", "");
                const isActive = activeSection === id;
                return (
                  <li key={item.href} role="none">
                    <button
                      role="menuitem"
                      onClick={() => handleNavClick(item.href)}
                      className={`w-full text-left px-4 py-3 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                        isActive
                          ? "bg-blue-600 text-white shadow-md"
                          : theme === "dark"
                          ? "text-slate-200 hover:bg-slate-800"
                          : "text-slate-700 hover:bg-blue-50 hover:text-blue-600"
                      }`}
                    >
                      {item.label}
                    </button>
                  </li>
                );
              })}
              <li role="none" className="pt-2">
                <a
                  href="https://wa.me/6281233005553"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-3d-primary block w-full text-center py-3 rounded-xl text-white text-sm font-bold"
                >
                  Konsultasi Gratis via WhatsApp
                </a>
              </li>
            </ul>
          </div>
        )}
      </div>
    </header>
  );
}
