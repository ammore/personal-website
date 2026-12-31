import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { projects } from "@/data/projects";

const caseStudies = projects.filter((p) => p.type === "case-study");

export default function WorkPage() {
  return (
    <>
      <Nav />
      <main className="max-w-5xl mx-auto px-6 pt-32 pb-24">
        <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#8C5332] mb-3">
          Work
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#1A1D1A] tracking-[-0.02em] mb-5">
          Products &amp; platforms I&apos;ve led.
        </h1>
        <p className="text-[#4A4F49] text-lg max-w-2xl leading-relaxed mb-14">
          Case studies from over a decade leading data infrastructure, developer
          tools, and enterprise software.
        </p>

        <div className="grid md:grid-cols-2 gap-5">
          {caseStudies.map((project) => (
            <Link
              key={project.slug}
              href={`/work/${project.slug}`}
              className="group flex flex-col justify-between bg-white border border-[#E2DCD0] rounded-2xl p-7 hover:border-[#1F4332]/45 hover:shadow-sm transition-all"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-4">
                  <span className="text-xs font-medium text-[#1F4332] bg-[#E6EFEA] px-3 py-1 rounded-full">
                    {project.company}
                  </span>
                  <span className="text-[#6E736B] group-hover:text-[#1F4332] group-hover:translate-x-1 transition-all text-base">
                    →
                  </span>
                </div>
                <h2 className="font-serif text-2xl font-semibold text-[#1A1D1A] mb-2.5 group-hover:text-[#1F4332] transition-colors">
                  {project.title}
                </h2>
                <p className="text-sm text-[#4A4F49] leading-relaxed mb-5">
                  {project.tagline}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs text-[#6E736B] bg-[#F7F4EE] border border-[#E2DCD0] px-2.5 py-0.5 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
