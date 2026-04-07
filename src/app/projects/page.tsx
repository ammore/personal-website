import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { projects } from "@/data/projects";

const personalProjects = projects.filter((p) => p.type === "personal");

export default function ProjectsPage() {
  return (
    <>
      <Nav />
      <main className="max-w-5xl mx-auto px-6 pt-32 pb-24">
        <p className="text-[#a3a3a3] text-sm font-medium tracking-widest uppercase mb-4">
          Personal Projects
        </p>
        <h1 className="font-serif text-5xl md:text-6xl font-semibold text-white mb-6">
          Things I&apos;m building.
        </h1>
        <p className="text-[#a3a3a3] text-lg max-w-2xl leading-relaxed mb-20">
          Side projects I&apos;m working on outside of my day job — all built with AI as a core part of the development process.
        </p>

        <div className="grid md:grid-cols-3 gap-6">
          {personalProjects.map((project) => (
            <div key={project.slug} className="bg-[#111111] rounded-2xl p-7 flex flex-col">
              <div className="mb-4">
                <span className="text-xs text-[#a3a3a3] font-medium bg-[#000000] px-3 py-1 rounded-full">
                  {project.url?.replace("https://", "")}
                </span>
              </div>
              <h2 className="font-serif text-2xl font-semibold text-white mb-3">
                {project.title}
              </h2>
              <p className="text-sm text-[#a3a3a3] leading-relaxed mb-6 flex-1">
                {project.tagline}
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs text-[#a3a3a3] border border-[#262626] px-2 py-0.5 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              {project.url && (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm px-4 py-2 border border-[#262626] rounded-full text-[#a3a3a3] hover:border-white hover:text-white transition-colors text-center"
                >
                  Visit {project.url.replace("https://", "")} ↗
                </a>
              )}
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
