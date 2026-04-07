export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <p className="text-[#0d9488] text-sm font-medium tracking-widest uppercase mb-4">
          Contact
        </p>
        <h2 className="font-serif text-4xl md:text-5xl font-semibold text-white mb-6">
          Let&apos;s talk.
        </h2>
        <div className="flex flex-wrap gap-4 mt-6">
          <a
            href="mailto:amanda.m.moreland@gmail.com"
            className="flex items-center gap-3 px-6 py-4 bg-[#0d9488] text-white rounded-2xl text-sm hover:bg-[#0f766e] transition-colors"
          >
            <span>✉</span>
            <span>amanda.m.moreland@gmail.com</span>
          </a>
          <a
            href="https://www.linkedin.com/in/ammoreland/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-6 py-4 border border-[#334155] bg-[#1e293b] text-[#cbd5e1] rounded-2xl text-sm hover:border-[#0d9488] hover:text-white transition-colors"
          >
            <span>in</span>
            <span>LinkedIn</span>
          </a>
          <a
            href="https://calendly.com/amanda-m-moreland/30min"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-6 py-4 border border-[#334155] bg-[#1e293b] text-[#cbd5e1] rounded-2xl text-sm hover:border-[#0d9488] hover:text-white transition-colors"
          >
            <span>◷</span>
            <span>Schedule a call</span>
          </a>
          <a
            href="https://drive.google.com/file/d/104pjTVX8Lvq2Z2IsPpB5SXyT31z_PpY4/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-6 py-4 border border-[#334155] bg-[#1e293b] text-[#cbd5e1] rounded-2xl text-sm hover:border-[#0d9488] hover:text-white transition-colors"
          >
            <span>↓</span>
            <span>Resume</span>
          </a>
        </div>
      </div>
    </section>
  );
}
