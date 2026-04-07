import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen flex items-center px-6 pt-20"
    >
      <div className="max-w-5xl mx-auto w-full py-24 grid md:grid-cols-2 gap-16 items-center">
        <div>
          <p className="text-[#0d9488] text-sm font-medium tracking-widest uppercase mb-6">
            Product Manager
          </p>
          <h1 className="font-serif text-6xl md:text-7xl font-semibold text-white leading-tight mb-8">
            Hi, I&apos;m
            <br />
            Amanda.
          </h1>
          <p className="text-xl text-[#94a3b8] leading-relaxed mb-10">
            Ten years of figuring out what to build and making sure it actually gets built.
          </p>
          <div className="flex items-center gap-3 text-[#94a3b8] text-sm mb-12">
            <span>📍</span>
            <span>South Lake Tahoe, CA</span>
          </div>
          <div className="flex flex-wrap gap-4">
            <a
              href="/work"
              className="px-6 py-3 bg-[#0d9488] text-white rounded-full text-sm hover:bg-[#0f766e] transition-colors"
            >
              View My Work
            </a>
            <a
              href="/#contact"
              className="px-6 py-3 border border-[#334155] text-[#cbd5e1] rounded-full text-sm hover:border-[#0d9488] hover:text-white transition-colors"
            >
              Get in Touch
            </a>
          </div>
        </div>

        <div className="flex justify-center md:justify-end">
          <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-3xl overflow-hidden">
            <Image
              src="/headshot.jpg"
              alt="Amanda Moreland"
              fill
              className="object-cover object-top"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
