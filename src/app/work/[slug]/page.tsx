import { notFound } from "next/navigation";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import TrackedLink from "@/components/TrackedLink";
import { getProject, projects } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) notFound();

  const backHref = project.type === "personal" ? "/projects" : "/#work";
  const backLabel =
    project.type === "personal" ? "← All side projects" : "← Back to work";

  return (
    <>
      <Nav />
      <main className="max-w-3xl mx-auto px-6 pt-32 pb-24">
        <Link
          href={backHref}
          className="text-sm font-medium text-[#6E736B] hover:text-[#1F4332] transition-colors mb-8 inline-flex items-center gap-2"
        >
          {backLabel}
        </Link>

        <div className="mt-6 mb-4 flex flex-wrap gap-2.5 items-center">
          <span className="text-xs font-medium text-[#1F4332] bg-[#E6EFEA] px-3 py-1 rounded-full">
            {project.company ?? project.status ?? "Side Project"}
          </span>
          {project.timeline && (
            <span className="text-xs text-[#6E736B]">{project.timeline}</span>
          )}
          {project.role && (
            <span className="text-xs text-[#6E736B]">· {project.role}</span>
          )}
        </div>

        <h1 className="font-serif text-4xl md:text-5xl font-semibold text-[#1A1D1A] tracking-[-0.02em] mb-4">
          {project.title}
        </h1>
        <p className="text-lg sm:text-xl text-[#4A4F49] leading-relaxed mb-8">
          {project.tagline}
        </p>

        <div className="flex flex-wrap gap-2 mb-12">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs text-[#6E736B] bg-white border border-[#E2DCD0] px-3 py-1 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="space-y-10">
          <section>
            <h2 className="font-serif text-2xl font-semibold text-[#1A1D1A] mb-3">
              Overview
            </h2>
            <p className="text-[#4A4F49] leading-relaxed text-base sm:text-lg">
              {project.summary}
            </p>
          </section>

          <div className="border-t border-[#E2DCD0]" />

          <section>
            <h2 className="font-serif text-2xl font-semibold text-[#1A1D1A] mb-3">
              The Problem
            </h2>
            <p className="text-[#4A4F49] leading-relaxed text-base sm:text-lg">
              {project.problem}
            </p>
          </section>

          <div className="border-t border-[#E2DCD0]" />

          <section>
            <h2 className="font-serif text-2xl font-semibold text-[#1A1D1A] mb-3">
              My Approach
            </h2>
            <p className="text-[#4A4F49] leading-relaxed text-base sm:text-lg">
              {project.approach}
            </p>
          </section>

          <div className="border-t border-[#E2DCD0]" />

          <section>
            <h2 className="font-serif text-2xl font-semibold text-[#1A1D1A] mb-4">
              What We Built
            </h2>
            <ul className="space-y-3">
              {project.built.map((item, i) => (
                <li
                  key={i}
                  className="flex gap-3 text-[#4A4F49] leading-relaxed text-base sm:text-lg"
                >
                  <span className="text-[#1F4332] mt-0.5 shrink-0">→</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <div className="border-t border-[#E2DCD0]" />

          <section>
            <h2 className="font-serif text-2xl font-semibold text-[#1A1D1A] mb-3">
              Outcome
            </h2>
            <p className="text-[#4A4F49] leading-relaxed text-base sm:text-lg">
              {project.outcome}
            </p>
          </section>

          {project.links && project.links.length > 0 && (
            <>
              <div className="border-t border-[#E2DCD0]" />
              <section>
                <h2 className="font-serif text-2xl font-semibold text-[#1A1D1A] mb-4">
                  Links
                </h2>
                <div className="flex flex-wrap gap-3">
                  {project.links.map((link) => (
                    <TrackedLink
                      key={link.url}
                      event="project_reference_link_clicked"
                      properties={{
                        project_slug: project.slug,
                        link_label: link.label,
                        link_location: "case_study",
                      }}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium px-5 py-2.5 bg-white border border-[#D8D0C0] rounded-full text-[#1A1D1A] hover:border-[#1F4332] hover:text-[#1F4332] transition-colors"
                    >
                      {link.label} ↗
                    </TrackedLink>
                  ))}
                </div>
              </section>
            </>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
