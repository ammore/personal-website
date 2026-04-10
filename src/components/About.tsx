import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="py-24 px-6 bg-[#000000]">
      <div className="max-w-5xl mx-auto">
        <p className="text-[#ffffff] text-sm font-medium tracking-widest uppercase mb-12 text-center">
          About
        </p>

        <div className="flex flex-col md:flex-row items-center gap-12 md:gap-16">
          <div className="relative w-full md:w-1/2 aspect-[3/4] rounded-2xl overflow-hidden flex-shrink-0">
            <Image
              src="/amanda-mtb.jpg"
              alt="Amanda mountain biking"
              fill
              className="object-cover"
            />
          </div>

          <div className="space-y-6 text-[#d4d4d4] leading-relaxed text-lg md:text-xl">
            <p>
              I&apos;m a product manager with about a decade of experience
              across enterprise software, consumer apps, and developer tools.
              I&apos;ve launched 0→1 products, scaled infrastructure, and
              fixed things that were quietly on fire.
            </p>
            <p>
              Outside of work, I&apos;m probably hanging out with my two
              kids, mountain biking, or skiing.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
