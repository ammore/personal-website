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
        scrolled ? "bg-[#000000]/95 backdrop-blur-sm shadow-sm" : "bg-transparent"
      }`}
    >
      <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
        <a
          href="#hero"
          className="font-serif text-lg font-semibold text-white hover:text-[#a3a3a3] transition-colors"
        >
          Amanda Moreland
        </a>
        <div className="flex items-center gap-8">
          <a href="/#about" className="text-sm text-[#a3a3a3] hover:text-white transition-colors">
            About
          </a>
          <a href="/work" className="text-sm text-[#a3a3a3] hover:text-white transition-colors">
            Work
          </a>
          <a href="/#contact" className="text-sm text-[#a3a3a3] hover:text-white transition-colors">
            Contact
          </a>
          <a
            href="https://drive.google.com/file/d/104pjTVX8Lvq2Z2IsPpB5SXyT31z_PpY4/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm px-4 py-2 bg-white text-black rounded-full hover:bg-[#e5e5e5] transition-colors"
          >
            Resume
          </a>
        </div>
      </div>
    </nav>
  );
}
