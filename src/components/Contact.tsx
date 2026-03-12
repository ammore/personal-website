export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6 bg-[#f2ede7]">
      <div className="max-w-5xl mx-auto">
        <p className="text-[#b5714f] text-sm font-medium tracking-widest uppercase mb-4">
          Contact
        </p>
        <h2 className="font-serif text-4xl md:text-5xl font-semibold text-[#2d2926] mb-6">
          Let&apos;s talk.
        </h2>
        <p className="text-[#8a7d72] text-lg max-w-xl leading-relaxed mb-12">
          Whether you&apos;re thinking about a role, a collaboration, or just
          want to connect — I&apos;m always happy to have a conversation.
        </p>

        <div className="flex flex-wrap gap-4">
          <a
            href="mailto:amanda.m.moreland@gmail.com"
            className="flex items-center gap-3 px-6 py-4 bg-[#2d2926] text-white rounded-2xl text-sm hover:bg-[#b5714f] transition-colors"
          >
            <span>✉</span>
            <span>amanda.m.moreland@gmail.com</span>
          </a>
          <a
            href="https://www.linkedin.com/in/ammoreland/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-6 py-4 border border-[#e5ddd5] bg-[#faf8f5] text-[#2d2926] rounded-2xl text-sm hover:border-[#b5714f] hover:text-[#b5714f] transition-colors"
          >
            <span>in</span>
            <span>LinkedIn</span>
          </a>
          <a
            href="https://drive.google.com/file/d/104pjTVX8Lvq2Z2IsPpB5SXyT31z_PpY4/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-6 py-4 border border-[#e5ddd5] bg-[#faf8f5] text-[#2d2926] rounded-2xl text-sm hover:border-[#b5714f] hover:text-[#b5714f] transition-colors"
          >
            <span>↓</span>
            <span>Resume</span>
          </a>
        </div>
      </div>
    </section>
  );
}
