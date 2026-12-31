import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import TrackedLink from "@/components/TrackedLink";
import { projects } from "@/data/projects";

const personalProjects = projects.filter((p) => p.type === "personal");

export default function ProjectsPage() {
  return (
    <>
      <Nav />
      <main className="max-w-5xl mx-auto px-6 pt-32 pb-24">
        <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#1F4332] mb-3">
          Side Projects
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#1A1D1A] tracking-[-0.02em] mb-5">
          Things I&apos;m building.
        </h1>
        <p className="text-[#4A4F49] text-lg max-w-2xl leading-relaxed mb-14">
          Consumer apps I design, code, and ship myself using Claude, Next.js,
          Expo, and AWS. They started as tools for everyday family headaches and
          keep me building with AI firsthand.
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          {personalProjects.map((project) => (
            <article
              key={project.slug}
              className="bg-white border border-[#E2DCD0] rounded-2xl p-8 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-5">
                  <span className="text-xs font-medium text-[#1F4332] bg-[#E6EFEA] px-3 py-1 rounded-full">
                    {project.status ?? "Live"}
                  </span>
                  {project.url && (
                    <span className="text-xs text-[#6E736B]">
                      {project.url.replace("https://", "")}
                    </span>
                  )}
                </div>

                <h2 className="font-serif text-3xl font-semibold text-[#1A1D1A] mb-3">
                  {project.title}
                </h2>
                <p className="text-sm sm:text-base text-[#4A4F49] leading-relaxed mb-6">
                  {project.summary}
                </p>

                <ul className="space-y-2.5 mb-7">
                  {project.built.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex gap-2.5 text-sm text-[#4A4F49] leading-relaxed"
                    >
                      <span className="text-[#1F4332] shrink-0">→</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#E2DCD0]/80">
                {project.url && (
                  <TrackedLink
                    event="project_site_visited"
                    properties={{ project_slug: project.slug, link_location: "projects" }}
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 bg-[#1F4332] text-[#F7F4EE] rounded-full text-sm font-medium hover:bg-[#163225] transition-colors"
                  >
                    Visit {project.url.replace("https://", "")} ↗
                  </TrackedLink>
                )}
                <Link
                  href={`/work/${project.slug}`}
                  className="px-5 py-2.5 border border-[#D8D0C0] bg-[#F7F4EE] text-[#1A1D1A] rounded-full text-sm font-medium hover:border-[#1F4332] hover:text-[#1F4332] transition-colors"
                >
                  Full story →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
