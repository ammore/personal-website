import TrackedLink from "@/components/TrackedLink";
import { contact, mailtoHref } from "@/data/contact";

export default function Contact() {
  return (
    <section id="contact" className="py-16 md:py-24 px-6 border-t border-[#E2DCD0]/80">
      <div className="max-w-5xl mx-auto">
        <div className="bg-white border border-[#E2DCD0] rounded-3xl p-8 sm:p-12">
          <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#1F4332] mb-3">
            Contact
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1A1D1A] tracking-[-0.02em] mb-4">
            Let&apos;s talk.
          </h2>
          <p className="text-[#4A4F49] text-base sm:text-lg leading-relaxed max-w-2xl mb-8">
            If you&apos;re hiring for a senior product role in data
            infrastructure, developer tools, or AI products, or just want to
            talk about what you&apos;re building, I&apos;d love to hear from
            you.
          </p>
          <div className="flex flex-wrap gap-3">
            <TrackedLink
              event="contact_link_clicked"
              properties={{ method: "email" }}
              href={mailtoHref}
              className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#1F4332] text-[#F7F4EE] rounded-full text-sm font-medium hover:bg-[#163225] transition-colors"
            >
              <span>✉</span>
              <span>{contact.email}</span>
            </TrackedLink>
            <TrackedLink
              event="contact_link_clicked"
              properties={{ method: "linkedin" }}
              href={contact.linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 border border-[#D8D0C0] bg-[#F7F4EE] text-[#1A1D1A] rounded-full text-sm font-medium hover:border-[#1F4332] hover:text-[#1F4332] transition-colors"
            >
              <span className="font-bold text-xs">in</span>
              <span>LinkedIn</span>
            </TrackedLink>
            <TrackedLink
              event="contact_link_clicked"
              properties={{ method: "github" }}
              href={contact.github.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 border border-[#D8D0C0] bg-[#F7F4EE] text-[#1A1D1A] rounded-full text-sm font-medium hover:border-[#1F4332] hover:text-[#1F4332] transition-colors"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0016 8c0-4.42-3.58-8-8-8z" />
              </svg>
              <span>GitHub</span>
            </TrackedLink>
          </div>
        </div>
      </div>
    </section>
  );
}
