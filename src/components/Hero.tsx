import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section id="hero" className="px-6 pt-28 pb-16 md:pt-36 md:pb-24">
      <div className="max-w-5xl mx-auto">
        <div className="grid md:grid-cols-12 gap-10 md:gap-12 items-center">
          <div className="md:col-span-7">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#1F4332] mb-4">
              Product Leader · South Lake Tahoe, CA
            </p>
            <h1 className="font-serif text-5xl sm:text-6xl font-semibold text-[#1A1D1A] leading-[1.08] tracking-[-0.02em] mb-6">
              Hi, I&apos;m Amanda.
            </h1>
            <p className="text-lg sm:text-xl text-[#4A4F49] leading-relaxed mb-8 max-w-xl">
              Welcome to my website. I&apos;m a product leader with 12 years in
              tech across enterprise software, developer tools, and data
              platforms. I started out my career in tech building financial data
              pipelines, and since moving into product I&apos;ve launched 0→1
              products, reworked pricing models, and built/scaled data
              infrastructure processing hundreds of millions of events. Outside
              of work, I design and build apps with AI.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/resume"
                className="px-6 py-3 bg-[#1F4332] text-[#F7F4EE] rounded-full text-sm font-medium hover:bg-[#163225] transition-colors"
              >
                View Resume
              </Link>
              <a
                href="/#work"
                className="px-6 py-3 bg-white border border-[#D8D0C0] text-[#1A1D1A] rounded-full text-sm font-medium hover:border-[#1F4332] hover:text-[#1F4332] transition-colors"
              >
                Selected Work
              </a>
              <a
                href="/#contact"
                className="px-5 py-3 text-sm font-medium text-[#4A4F49] hover:text-[#1F4332] transition-colors"
              >
                Get in touch →
              </a>
            </div>
          </div>

          <div className="md:col-span-5 flex justify-center md:justify-end">
            <div className="relative w-full aspect-[4/3] md:aspect-[5/4] rounded-2xl overflow-hidden ring-1 ring-[#1A1D1A]/10 shadow-sm bg-[#EFEAE0]">
              <Image
                src="/headshot.jpg"
                alt="Amanda Moreland in the Tahoe forest"
                fill
                className="object-cover object-top"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
