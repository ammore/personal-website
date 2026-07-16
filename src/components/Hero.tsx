import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="hero"
      className="px-6 pt-24 pb-10 md:pt-28 md:pb-14"
    >
      <div className="max-w-5xl mx-auto w-full grid md:grid-cols-2 gap-10 md:gap-14 items-center">
        <div>
          <h1 className="font-serif text-6xl md:text-7xl font-semibold text-white leading-tight mb-6">
            Hi, I&apos;m
            <br />
            Amanda.
          </h1>
          <div className="flex items-center gap-3 text-[#a3a3a3] text-sm mb-8">
            <span>📍</span>
            <span>South Lake Tahoe, CA</span>
          </div>
          <div className="flex flex-wrap gap-4">
            <a
              href="/resume"
              className="px-6 py-3 bg-white text-black rounded-full text-sm hover:bg-[#e5e5e5] transition-colors"
            >
              Resume
            </a>
            <a
              href="/#contact"
              className="px-6 py-3 border border-[#262626] text-[#d4d4d4] rounded-full text-sm hover:border-[#ffffff] hover:text-white transition-colors"
            >
              Get in Touch
            </a>
          </div>
        </div>

        <div className="flex justify-center md:justify-end">
          <div className="relative w-full aspect-[16/10] rounded-3xl overflow-hidden">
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
