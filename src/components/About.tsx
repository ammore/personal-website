import Image from "next/image";

export default function About() {
  return (
    <section
      id="about"
      className="py-16 md:py-24 px-6 border-t border-[#E2DCD0]/80 bg-[#EFEAE0]/45"
    >
      <div className="max-w-5xl mx-auto">
        <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#8C5332] mb-3">
          About
        </p>
        <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1A1D1A] tracking-[-0.02em] mb-10">
          A bit more about me.
        </h2>

        <div className="grid md:grid-cols-12 gap-8 md:gap-12 items-center">
          <div className="md:col-span-5">
            <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden ring-1 ring-[#1A1D1A]/10 shadow-sm bg-[#EFEAE0]">
              <Image
                src="/amanda-mtb.jpg"
                alt="Amanda mountain biking in Tahoe with her dog"
                fill
                className="object-cover"
              />
            </div>
          </div>

          <div className="md:col-span-7 space-y-5 text-[#4A4F49] leading-relaxed text-base sm:text-lg">
            <p>
              I like working on the hard, foundational parts of software: core
              data models, event pipelines, APIs, and pricing. Most of my career
              has been spent taking complex infrastructure and turning it into
              products that customers love.
            </p>
            <p>
              At OneSignal I led three platform teams across 16 engineers,
              shipping Custom Events, Event Streams, and a full redesign of the
              core user model. Before that I worked on LaunchDarkly&apos;s
              migration to Contexts, grew compliant communications software at
              Hearsay Systems, and built financial data pipelines at Twilio.
            </p>
            <p>
              Outside of work, I spend a lot of time building side projects and
              apps with my partner, figuring out how we can use AI to make
              everyday life easier for our family. When I&apos;m not at my desk,
              I&apos;m usually out on the trails riding my bike, hiking, or
              skiing.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
