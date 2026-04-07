"use client";

import { useState, useEffect } from "react";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-[#0f172a]/95 backdrop-blur-sm shadow-sm" : "bg-transparent"
      }`}
    >
      <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
        <a
          href="#hero"
          className="font-serif text-lg font-semibold text-[#0f172a] hover:text-[#0d9488] transition-colors"
        >
          Amanda Moreland
        </a>
        <div className="flex items-center gap-8">
          <a href="/#about" className="text-sm text-[#64748b] hover:text-[#0f172a] transition-colors">
            About
          </a>
          <a href="/work" className="text-sm text-[#64748b] hover:text-[#0f172a] transition-colors">
            Work
          </a>
          <a href="/#contact" className="text-sm text-[#64748b] hover:text-[#0f172a] transition-colors">
            Contact
          </a>
          <a
            href="https://drive.google.com/file/d/104pjTVX8Lvq2Z2IsPpB5SXyT31z_PpY4/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm px-4 py-2 bg-[#0d9488] text-white rounded-full hover:bg-[#0f766e] transition-colors"
          >
            Resume
          </a>
        </div>
      </div>
    </nav>
  );
}
