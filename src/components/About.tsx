import Image from "next/image";

const values = [
  {
    label: "Collaboration first",
    description:
      "I believe the best products come from teams that communicate openly and trust each other. I invest heavily in the relationships across engineering, design, and the business.",
  },
  {
    label: "Customer obsessed",
    description:
      "I've built Customer Advisory Councils, run deep user research programs, and made it a priority to bring the customer's voice into every decision.",
  },
  {
    label: "Long-term thinker",
    description:
      "I push back on short-term \"yes\" culture. I'd rather build a clear vision and get buy-in than ship something that doesn't hold up.",
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 px-6 bg-[#000000]">
      <div className="max-w-5xl mx-auto">
        <p className="text-[#ffffff] text-sm font-medium tracking-widest uppercase mb-6">
          About
        </p>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <div className="space-y-6 text-[#d4d4d4] leading-relaxed">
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
            <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden">
              <Image
                src="/amanda-mtb.jpg"
                alt="Amanda mountain biking"
                fill
                className="object-cover"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {values.map((v) => (
              <div key={v.label} className="bg-[#111111] rounded-2xl p-5">
                <p className="font-medium text-white mb-1">{v.label}</p>
                <p className="text-sm text-[#a3a3a3] leading-relaxed">
                  {v.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
