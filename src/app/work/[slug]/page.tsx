import { notFound } from "next/navigation";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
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

  return (
    <>
      <Nav />
      <main className="max-w-3xl mx-auto px-6 pt-32 pb-24">
        <Link
          href="/work"
          className="text-sm text-[#8a7d72] hover:text-[#b5714f] transition-colors mb-10 inline-flex items-center gap-2"
        >
          ← All work
        </Link>

        <div className="mt-8 mb-4 flex flex-wrap gap-2 items-center">
          {project.company && (
            <span className="text-xs text-[#b5714f] font-medium bg-[#f2ede7] px-3 py-1 rounded-full">
              {project.company}
            </span>
          )}
          {!project.company && (
            <span className="text-xs text-[#8a7d72] font-medium bg-[#f2ede7] px-3 py-1 rounded-full">
              Personal Project
            </span>
          )}
          {project.timeline && (
            <span className="text-xs text-[#8a7d72]">{project.timeline}</span>
          )}
        </div>

        <h1 className="font-serif text-4xl md:text-5xl font-semibold text-[#2d2926] mb-4">
          {project.title}
        </h1>
        <p className="text-lg text-[#8a7d72] leading-relaxed mb-10">
          {project.tagline}
        </p>

        <div className="flex flex-wrap gap-2 mb-12">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs text-[#8a7d72] border border-[#e5ddd5] px-3 py-1 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="space-y-12">
          <section>
            <h2 className="font-serif text-2xl font-semibold text-[#2d2926] mb-4">
              Overview
            </h2>
            <p className="text-[#2d2926] leading-relaxed">{project.summary}</p>
          </section>

          <div className="border-t border-[#e5ddd5]" />

          <section>
            <h2 className="font-serif text-2xl font-semibold text-[#2d2926] mb-4">
              The Problem
            </h2>
            <p className="text-[#2d2926] leading-relaxed">{project.problem}</p>
          </section>

          <div className="border-t border-[#e5ddd5]" />

          <section>
            <h2 className="font-serif text-2xl font-semibold text-[#2d2926] mb-4">
              My Approach
            </h2>
            <p className="text-[#2d2926] leading-relaxed">{project.approach}</p>
          </section>

          <div className="border-t border-[#e5ddd5]" />

          <section>
            <h2 className="font-serif text-2xl font-semibold text-[#2d2926] mb-4">
              What We Built
            </h2>
            <ul className="space-y-3">
              {project.built.map((item, i) => (
                <li key={i} className="flex gap-3 text-[#2d2926] leading-relaxed">
                  <span className="text-[#b5714f] mt-0.5 shrink-0">→</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <div className="border-t border-[#e5ddd5]" />

          <section>
            <h2 className="font-serif text-2xl font-semibold text-[#2d2926] mb-4">
              Outcome
            </h2>
            <p className="text-[#2d2926] leading-relaxed">{project.outcome}</p>
          </section>

          {project.links && project.links.length > 0 && (
            <>
              <div className="border-t border-[#e5ddd5]" />
              <section>
                <h2 className="font-serif text-2xl font-semibold text-[#2d2926] mb-4">
                  Links
                </h2>
                <div className="flex flex-wrap gap-3">
                  {project.links.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm px-4 py-2 border border-[#e5ddd5] rounded-full text-[#2d2926] hover:border-[#b5714f] hover:text-[#b5714f] transition-colors"
                    >
                      {link.label} ↗
                    </a>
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
