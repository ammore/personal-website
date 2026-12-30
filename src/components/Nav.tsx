"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#F7F4EE]/92 backdrop-blur-md border-b border-[#E2DCD0]/80"
          : "bg-[#F7F4EE]/75 backdrop-blur-sm"
      }`}
    >
      <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between gap-4">
        <Link
          href="/"
          className="font-serif text-lg font-semibold text-[#1A1D1A] hover:text-[#1F4332] transition-colors tracking-[-0.01em]"
        >
          Amanda Moreland
        </Link>
        <div className="flex items-center gap-5 sm:gap-7">
          <a
            href="/#work"
            className="text-sm text-[#4A4F49] hover:text-[#1A1D1A] transition-colors"
          >
            Work
          </a>
          <Link
            href="/projects"
            className="text-sm text-[#4A4F49] hover:text-[#1A1D1A] transition-colors"
          >
            Projects
          </Link>
          <Link
            href="/resume"
            className="text-sm text-[#4A4F49] hover:text-[#1A1D1A] transition-colors"
          >
            Resume
          </Link>
          <a
            href="/#contact"
            className="hidden sm:inline-flex items-center px-4 py-1.5 rounded-full bg-[#1F4332] text-[#F7F4EE] text-sm font-medium hover:bg-[#163225] transition-colors"
          >
            Contact
          </a>
        </div>
      </div>
    </nav>
  );
}
