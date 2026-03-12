import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { projects } from "@/data/projects";

const caseStudies = projects.filter((p) => p.type === "case-study");
const personalProjects = projects.filter((p) => p.type === "personal");

export default function WorkPage() {
  return (
    <>
      <Nav />
      <main className="max-w-5xl mx-auto px-6 pt-32 pb-24">
        <p className="text-[#b5714f] text-sm font-medium tracking-widest uppercase mb-4">
          Work
        </p>
        <h1 className="font-serif text-5xl md:text-6xl font-semibold text-[#2d2926] mb-6">
          Things I&apos;ve built.
        </h1>
        <p className="text-[#8a7d72] text-lg max-w-2xl leading-relaxed mb-20">
          A mix of product case studies from my career and personal projects I&apos;m working on.
        </p>

        <section className="mb-20">
          <h2 className="font-serif text-2xl font-semibold text-[#2d2926] mb-8">
            Case Studies
          </h2>
          <div className="grid md:grid-cols-2 gap-5">
            {caseStudies.map((project) => (
              <Link
                key={project.slug}
                href={`/work/${project.slug}`}
                className="group block bg-[#f2ede7] rounded-2xl p-7 hover:bg-[#ede6dd] transition-colors"
              >
                <div className="flex items-start justify-between gap-4 mb-3">
                  <span className="text-xs text-[#b5714f] font-medium bg-[#faf8f5] px-3 py-1 rounded-full">
                    {project.company}
                  </span>
                  <span className="text-[#b5714f] text-lg group-hover:translate-x-1 transition-transform">
                    →
                  </span>
                </div>
                <h3 className="font-serif text-xl font-semibold text-[#2d2926] mb-2">
                  {project.title}
                </h3>
                <p className="text-sm text-[#8a7d72] leading-relaxed mb-4">
                  {project.tagline}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs text-[#8a7d72] border border-[#e5ddd5] px-2 py-0.5 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-semibold text-[#2d2926] mb-8">
            Personal Projects
          </h2>
          <div className="grid md:grid-cols-2 gap-5">
            {personalProjects.map((project) => (
              <Link
                key={project.slug}
                href={`/work/${project.slug}`}
                className="group block bg-[#f2ede7] rounded-2xl p-7 hover:bg-[#ede6dd] transition-colors"
              >
                <div className="flex items-start justify-between gap-4 mb-3">
                  <span className="text-xs text-[#8a7d72] font-medium bg-[#faf8f5] px-3 py-1 rounded-full">
                    Personal
                  </span>
                  <span className="text-[#b5714f] text-lg group-hover:translate-x-1 transition-transform">
                    →
                  </span>
                </div>
                <h3 className="font-serif text-xl font-semibold text-[#2d2926] mb-2">
                  {project.title}
                </h3>
                <p className="text-sm text-[#8a7d72] leading-relaxed mb-4">
                  {project.tagline}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs text-[#8a7d72] border border-[#e5ddd5] px-2 py-0.5 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
