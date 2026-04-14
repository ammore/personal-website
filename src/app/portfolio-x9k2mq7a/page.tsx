import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Amanda Moreland — Portfolio",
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
        <p className="text-[#ffffff] text-sm font-medium tracking-widest uppercase mb-4">
          Portfolio
        </p>
        <h1 className="font-serif text-5xl md:text-6xl font-semibold text-white mb-6">
          Full portfolio.
        </h1>
        <p className="text-[#a3a3a3] text-lg max-w-2xl leading-relaxed mb-20">
          A complete view of case studies and personal projects. This page is unlisted.
        </p>

        <div className="space-y-24">
          {projects.map((project) => (
            <article key={project.slug}>
              <div className="mb-4 flex flex-wrap gap-2 items-center">
                {project.company && (
                  <span className="text-xs text-[#ffffff] font-medium bg-[#111111] px-3 py-1 rounded-full">
                    {project.company}
                  </span>
                )}
                {!project.company && (
                  <span className="text-xs text-[#a3a3a3] font-medium bg-[#111111] px-3 py-1 rounded-full">
                    Personal Project
                  </span>
                )}
                {project.timeline && (
                  <span className="text-xs text-[#a3a3a3]">{project.timeline}</span>
                )}
                {project.role && (
                  <span className="text-xs text-[#a3a3a3]">· {project.role}</span>
                )}
              </div>

              <h2 className="font-serif text-3xl md:text-4xl font-semibold text-white mb-3">
                {project.title}
              </h2>
              <p className="text-lg text-[#a3a3a3] leading-relaxed mb-6">
                {project.tagline}
              </p>

              <div className="flex flex-wrap gap-2 mb-8">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs text-[#a3a3a3] border border-[#262626] px-3 py-1 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="space-y-8">
                <section>
                  <h3 className="font-serif text-xl font-semibold text-white mb-3">
                    Overview
                  </h3>
                  <p className="text-[#d4d4d4] leading-relaxed">{project.summary}</p>
                </section>

                <section>
                  <h3 className="font-serif text-xl font-semibold text-white mb-3">
                    The Problem
                  </h3>
                  <p className="text-[#d4d4d4] leading-relaxed">{project.problem}</p>
                </section>

                <section>
                  <h3 className="font-serif text-xl font-semibold text-white mb-3">
                    My Approach
                  </h3>
                  <p className="text-[#d4d4d4] leading-relaxed">{project.approach}</p>
                </section>

                <section>
                  <h3 className="font-serif text-xl font-semibold text-white mb-3">
                    What We Built
                  </h3>
                  <ul className="space-y-3">
                    {project.built.map((item, i) => (
                      <li key={i} className="flex gap-3 text-[#d4d4d4] leading-relaxed">
                        <span className="text-[#ffffff] mt-0.5 shrink-0">→</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </section>

                <section>
                  <h3 className="font-serif text-xl font-semibold text-white mb-3">
                    Outcome
                  </h3>
                  <p className="text-[#d4d4d4] leading-relaxed">{project.outcome}</p>
                </section>

                {project.links && project.links.length > 0 && (
                  <section>
                    <h3 className="font-serif text-xl font-semibold text-white mb-3">
                      Links
                    </h3>
                    <div className="flex flex-wrap gap-3">
                      {project.links.map((link) => (
                        <a
                          key={link.url}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm px-4 py-2 border border-[#262626] rounded-full text-[#d4d4d4] hover:border-[#ffffff] hover:text-white transition-colors"
                        >
                          {link.label} ↗
                        </a>
                      ))}
                    </div>
                  </section>
                )}

                {project.url && (
                  <section>
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm px-4 py-2 border border-[#262626] rounded-full text-[#d4d4d4] hover:border-[#ffffff] hover:text-white transition-colors inline-block"
                    >
                      Visit site ↗
                    </a>
                  </section>
                )}
              </div>

              <div className="border-t border-[#111111] mt-16" />
            </article>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
