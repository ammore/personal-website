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
              I build data platforms, developer tools, and new products from
              scratch. Over the last decade I&apos;ve led product at OneSignal,
              LaunchDarkly, Hearsay Systems, and Twilio, and I build AI apps on
              the side.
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
