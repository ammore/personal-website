import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import TrackedLink from "@/components/TrackedLink";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Amanda Moreland | Portfolio",
  description: "Full product portfolio.",
  robots: {
    index: false,
    follow: false,
    googleBot: { index: false, follow: false },
  },
};

export default function PortfolioPage() {
  return (
    <>
      <Nav />
      <main className="max-w-3xl mx-auto px-6 pt-32 pb-24">
        <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#8C5332] mb-3">
          Portfolio
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#1A1D1A] tracking-[-0.02em] mb-5">
          Full portfolio.
        </h1>
        <p className="text-[#4A4F49] text-lg max-w-2xl leading-relaxed mb-16">
          A complete view of case studies and personal projects. This page is
          unlisted.
        </p>

        <div className="space-y-20">
          {projects.map((project) => (
            <article key={project.slug}>
              <div className="mb-4 flex flex-wrap gap-2.5 items-center">
                <span className="text-xs font-medium text-[#1F4332] bg-[#E6EFEA] px-3 py-1 rounded-full">
                  {project.company ?? project.status ?? "Side Project"}
                </span>
                {project.timeline && (
                  <span className="text-xs text-[#6E736B]">
                    {project.timeline}
                  </span>
                )}
                {project.role && (
                  <span className="text-xs text-[#6E736B]">
                    · {project.role}
                  </span>
                )}
              </div>

              <h2 className="font-serif text-3xl md:text-4xl font-semibold text-[#1A1D1A] mb-3">
                {project.title}
              </h2>
              <p className="text-lg text-[#4A4F49] leading-relaxed mb-6">
                {project.tagline}
              </p>

              <div className="flex flex-wrap gap-2 mb-8">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs text-[#6E736B] bg-white border border-[#E2DCD0] px-3 py-1 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="space-y-7">
                <section>
                  <h3 className="font-serif text-xl font-semibold text-[#1A1D1A] mb-2">
                    Overview
                  </h3>
                  <p className="text-[#4A4F49] leading-relaxed">
                    {project.summary}
                  </p>
                </section>

                <section>
                  <h3 className="font-serif text-xl font-semibold text-[#1A1D1A] mb-2">
                    The Problem
                  </h3>
                  <p className="text-[#4A4F49] leading-relaxed">
                    {project.problem}
                  </p>
                </section>

                <section>
                  <h3 className="font-serif text-xl font-semibold text-[#1A1D1A] mb-2">
                    My Approach
                  </h3>
                  <p className="text-[#4A4F49] leading-relaxed">
                    {project.approach}
                  </p>
                </section>

                <section>
                  <h3 className="font-serif text-xl font-semibold text-[#1A1D1A] mb-3">
                    What We Built
                  </h3>
                  <ul className="space-y-2.5">
                    {project.built.map((item, i) => (
                      <li
                        key={i}
                        className="flex gap-3 text-[#4A4F49] leading-relaxed"
                      >
                        <span className="text-[#1F4332] mt-0.5 shrink-0">→</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </section>

                <section>
                  <h3 className="font-serif text-xl font-semibold text-[#1A1D1A] mb-2">
                    Outcome
                  </h3>
                  <p className="text-[#4A4F49] leading-relaxed">
                    {project.outcome}
                  </p>
                </section>

                {project.links && project.links.length > 0 && (
                  <section>
                    <h3 className="font-serif text-xl font-semibold text-[#1A1D1A] mb-3">
                      Links
                    </h3>
                    <div className="flex flex-wrap gap-3">
                      {project.links.map((link) => (
                        <TrackedLink
                          key={link.url}
                          event="project_reference_link_clicked"
                          properties={{
                            project_slug: project.slug,
                            link_label: link.label,
                            link_location: "portfolio",
                          }}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm font-medium px-4 py-2 bg-white border border-[#D8D0C0] rounded-full text-[#1A1D1A] hover:border-[#1F4332] hover:text-[#1F4332] transition-colors"
                        >
                          {link.label} ↗
                        </TrackedLink>
                      ))}
                    </div>
                  </section>
                )}
              </div>

              <div className="border-t border-[#E2DCD0] mt-16" />
            </article>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
