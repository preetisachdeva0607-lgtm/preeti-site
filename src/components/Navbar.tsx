"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { navLinks, siteConfig, waLink, waMessages } from "@/data/content";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "glass-dark shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-3 text-white">
            <img
              src="/images/logo.jpg"
              alt="Student Success Academy Logo"
              width={40}
              height={40}
              className="rounded-full"
            />
            <span className="text-xl leading-tight font-bold font-[family-name:var(--font-poppins)] xl:max-w-44">
              {siteConfig.name}
            </span>
          </Link>

          {/* Desktop nav */}
          {/* "Book a Session" lives in FloatingButtons on desktop to leave room for the links */}
          <div className="hidden 2xl:flex items-center gap-3">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-xs whitespace-nowrap transition-colors ${link.href === "/lms/" ? "font-bold text-coral-300 hover:text-coral-200" : "text-white/80 hover:text-white"}`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="2xl:hidden text-white p-2"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {isOpen && (
        <div className="2xl:hidden glass-dark border-t border-white/10">
          <div className="px-4 py-4 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-2 transition-colors rounded-lg hover:bg-white/10 ${link.href === "/lms/" ? "font-bold text-coral-300" : "text-white/80 hover:text-white"}`}
              >
                {link.label}
              </Link>
            ))}
            <a
              href={waLink(waMessages.bookSession)}
              target="_blank"
              rel="noopener noreferrer"
              className="block mt-2 text-center rounded-full bg-coral-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-coral-600 transition-colors"
            >
              Book a Session
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
