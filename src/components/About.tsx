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
    label: "Can learn anything",
    description:
      "Telecom compliance, data infrastructure, developer SDKs, fintech regulation — I thrive in complex, technical domains by asking good questions and going deep.",
  },
  {
    label: "Long-term thinker",
    description:
      "I push back on short-term \"yes\" culture. I'd rather build a clear vision and get buy-in than ship something that doesn't hold up.",
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 px-6 bg-[#f2ede7]">
      <div className="max-w-5xl mx-auto">
        <p className="text-[#b5714f] text-sm font-medium tracking-widest uppercase mb-4">
          About
        </p>
        <h2 className="font-serif text-4xl md:text-5xl font-semibold text-[#2d2926] mb-12">
          Passionate and tenacious.
        </h2>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <div className="space-y-5 text-[#2d2926] leading-relaxed">
            <p>
              I&apos;m a product manager with a decade of experience across
              enterprise, consumer, and developer tools. I&apos;ve taken
              products from zero to one, from infancy to maturity, and from
              &quot;broken&quot; to something teams are proud of.
            </p>
            <p>
              My career has taken me through telecom, health data, fintech
              compliance, feature flagging, mobile push, and event streaming.
              The common thread? I go deep on the problem, build trust with
              my engineering and design partners, and keep the customer at
              the center of every decision.
            </p>
            <p>
              When I&apos;m not building products, I&apos;m on a mountain —
              as a backcountry ski patrol board member, trail crew leader, or
              somewhere underwater with a PADI certification.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {values.map((v) => (
              <div key={v.label} className="bg-[#faf8f5] rounded-2xl p-5">
                <p className="font-medium text-[#2d2926] mb-1">{v.label}</p>
                <p className="text-sm text-[#8a7d72] leading-relaxed">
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
