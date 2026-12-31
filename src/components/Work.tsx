import Link from "next/link";
import TrackedLink from "@/components/TrackedLink";
import { projects } from "@/data/projects";

const caseStudies = projects.filter((p) => p.type === "case-study");
const personalProjects = projects.filter((p) => p.type === "personal");

export default function Work() {
  return (
    <section id="work" className="scroll-mt-20 py-16 md:py-24 px-6 border-t border-[#E2DCD0]/80">
      <div className="max-w-5xl mx-auto">
        {/* Selected Product Work */}
        <div className="mb-10">
          <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#8C5332] mb-3">
            Selected Work
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1A1D1A] tracking-[-0.02em]">
            Products &amp; platforms I&apos;ve led.
          </h2>
        </div>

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
                <h3 className="font-serif text-2xl font-semibold text-[#1A1D1A] mb-2.5 group-hover:text-[#1F4332] transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-[#4A4F49] leading-relaxed mb-5">
                  {project.tagline}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {project.tags.slice(0, 3).map((tag) => (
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

        {/* Hands-on Side Projects */}
        <div className="mt-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#1F4332] mb-3">
                Side Projects
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1A1D1A] tracking-[-0.02em]">
                Apps I&apos;m building on the side.
              </h2>
            </div>
            <Link
              href="/projects"
              className="text-sm font-medium text-[#1F4332] hover:underline underline-offset-4 shrink-0"
            >
              Project details →
            </Link>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            {personalProjects.map((project) => (
              <div
                key={project.slug}
                className="bg-[#EFEAE0]/70 border border-[#E2DCD0] rounded-2xl p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="text-xs font-medium text-[#8C5332] bg-[#F7F4EE] border border-[#E2DCD0] px-3 py-1 rounded-full">
                      {project.status ?? "Live"}
                    </span>
                    {project.url && (
                      <span className="text-xs text-[#6E736B]">
                        {project.url.replace("https://", "")}
                      </span>
                    )}
                  </div>
                  <h3 className="font-serif text-2xl font-semibold text-[#1A1D1A] mb-2.5">
                    {project.title}
                  </h3>
                  <p className="text-sm text-[#4A4F49] leading-relaxed mb-5">
                    {project.tagline}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  {project.url && (
                    <TrackedLink
                      event="project_site_visited"
                      properties={{ project_slug: project.slug, link_location: "home" }}
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-[#1F4332] hover:underline underline-offset-4"
                    >
                      Visit {project.url.replace("https://", "")} ↗
                    </TrackedLink>
                  )}
                  <Link
                    href={`/work/${project.slug}`}
                    className="text-sm text-[#6E736B] hover:text-[#1A1D1A] transition-colors"
                  >
                    Read more →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
