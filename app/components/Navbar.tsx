"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import ThemeToggle from "./ThemeToggle";
import { useTheme } from "./ThemeProvider";
import { gsap, scrollToSection, NAVBAR_OFFSET } from "../lib/gsap";

const navItems = [
  { label: "Beranda", href: "#beranda" },
  { label: "Tentang", href: "#tentang" },
  { label: "Mitra", href: "#mitra" },
  { label: "Produk", href: "#produk" },
  { label: "Hubungi", href: "#hubungi" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("beranda");
  const { theme } = useTheme();
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.fromTo(
      headerRef.current,
      { y: -80, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: "power3.out", delay: 0.2 }
    );
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      const sections = navItems.map((item) => item.href.replace("#", ""));
      for (const section of [...sections].reverse()) {
        const el = document.getElementById(section);
        if (el && window.scrollY >= el.offsetTop - NAVBAR_OFFSET - 20) {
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

  const scrolledBg =
    theme === "dark"
      ? "bg-slate-900/95 backdrop-blur-md shadow-lg shadow-black/20 border-b border-slate-700"
      : "bg-white/95 backdrop-blur-md shadow-md border-b border-blue-100";

  const heroNavBg =
    "bg-blue-950/70 backdrop-blur-lg border-b border-white/10 shadow-sm shadow-black/10";

  return (
    <header
      ref={headerRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 opacity-0 ${
        scrolled ? scrolledBg : heroNavBg
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link
          href="#beranda"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("#beranda");
          }}
          className="flex items-center gap-2 group"
          aria-label="Esolusindo - Beranda"
        >
          <div className="w-8 h-8 rounded-lg overflow-hidden bg-blue-700 flex items-center justify-center">
            <Image
              src="/image/icon/logoesolusindo.png"
              alt="Logo Esolusindo"
              width={32}
              height={32}
              className="object-contain"
            />
          </div>
          <span
            className={`font-semibold text-lg tracking-tight transition-colors ${
              scrolled
                ? theme === "dark"
                  ? "text-white"
                  : "text-blue-900"
                : "text-white"
            }`}
          >
            Esolusindo
          </span>
        </Link>

        <ul className="hidden md:flex items-center gap-1" role="menubar">
          {navItems.map((item) => {
            const sectionId = item.href.replace("#", "");
            const isActive = activeSection === sectionId;
            return (
              <li key={item.href} role="none">
                <button
                  role="menuitem"
                  onClick={() => handleNavClick(item.href)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 cursor-pointer ${
                    isActive
                      ? "bg-blue-700 text-white"
                      : scrolled
                      ? theme === "dark"
                        ? "text-slate-300 hover:text-white hover:bg-slate-700"
                        : "text-slate-700 hover:text-blue-700 hover:bg-blue-50"
                      : "text-white/90 hover:text-white hover:bg-white/10"
                  }`}
                >
                  {item.label}
                </button>
              </li>
            );
          })}

          <li role="none">
            <ThemeToggle
              className={
                scrolled
                  ? theme === "dark"
                    ? "text-slate-300 hover:text-white hover:bg-slate-700"
                    : "text-slate-600 hover:text-blue-700 hover:bg-blue-50"
                  : "text-white/90 hover:text-white hover:bg-white/10"
              }
            />
          </li>

          <li role="none">
            <a
              href="https://wa.me/6281234567890"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-1 px-4 py-2 rounded-lg bg-blue-700 text-white text-sm font-medium hover:bg-blue-800 transition-colors shadow-sm"
            >
              Konsultasi Gratis
            </a>
          </li>
        </ul>

        <div className="md:hidden flex items-center gap-1">
          <ThemeToggle
            className={
              scrolled
                ? theme === "dark"
                  ? "text-slate-300 hover:bg-slate-700"
                  : "text-slate-600 hover:bg-blue-50"
                : "text-white/90 hover:bg-white/10"
            }
          />
          <button
            className={`p-2 rounded-lg transition-colors ${
              scrolled
                ? theme === "dark"
                  ? "text-white hover:bg-slate-700"
                  : "text-blue-900 hover:bg-blue-50"
                : "text-white hover:bg-white/10"
            }`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
            aria-expanded={menuOpen}
          >
            <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className={`md:hidden border-t shadow-lg ${theme === "dark" ? "bg-slate-900 border-slate-700" : "bg-white border-blue-100"}`}>
          <ul className="py-2 px-4" role="menu">
            {navItems.map((item) => {
              const sectionId = item.href.replace("#", "");
              const isActive = activeSection === sectionId;
              return (
                <li key={item.href} role="none">
                  <button
                    role="menuitem"
                    onClick={() => handleNavClick(item.href)}
                    className={`w-full text-left px-4 py-3 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                      isActive
                        ? "bg-blue-700 text-white"
                        : theme === "dark"
                        ? "text-slate-300 hover:text-white hover:bg-slate-700"
                        : "text-slate-700 hover:text-blue-700 hover:bg-blue-50"
                    }`}
                  >
                    {item.label}
                  </button>
                </li>
              );
            })}
            <li role="none" className="pt-2 pb-1">
              <a
                href="https://wa.me/6281234567890"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-center px-4 py-3 rounded-lg bg-blue-700 text-white text-sm font-medium hover:bg-blue-800 transition-colors"
              >
                Konsultasi Gratis
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
