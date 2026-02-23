"use client";

import { useState, useEffect } from "react";
import { siteContent } from "../../../data/content";

const { nav } = siteContent;

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-slate-950/90 backdrop-blur-md border-b border-slate-800"
          : "bg-transparent"
      }`}
    >
      <nav className="section-container flex items-center justify-between h-16">
        {/* Logo */}
        <a
          href="#"
          className="text-xl font-bold text-white hover:text-blue-400 transition-colors"
        >
          {nav.logo}
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-6">
          {nav.links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-slate-400 hover:text-white text-sm font-medium transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div className="hidden md:block">
          <a href={nav.ctaHref} className="btn-primary text-sm py-2 px-4">
            {nav.ctaLabel}
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-slate-300 hover:text-white p-2"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Otevřít menu"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {menuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-slate-950 border-t border-slate-800 px-4 py-4">
          <ul className="flex flex-col gap-3">
            {nav.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="block text-slate-300 hover:text-white py-1 text-sm font-medium"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a
                href={nav.ctaHref}
                className="btn-primary text-sm py-2 px-4 w-full"
                onClick={() => setMenuOpen(false)}
              >
                {nav.ctaLabel}
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
