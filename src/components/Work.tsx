import Link from "next/link";
import { projects } from "@/data/projects";

const featured = projects.slice(0, 4);

export default function Work() {
  return (
    <section id="work" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <p className="text-[#b5714f] text-sm font-medium tracking-widest uppercase mb-4">
          Work
        </p>
        <div className="flex items-end justify-between mb-12">
          <h2 className="font-serif text-4xl md:text-5xl font-semibold text-[#2d2926]">
            Things I&apos;ve built.
          </h2>
          <Link
            href="/work"
            className="text-sm text-[#8a7d72] hover:text-[#b5714f] transition-colors hidden md:block"
          >
            View all work →
          </Link>
        </div>

        <div className="grid md:grid-cols-2 gap-5 mb-8">
          {featured.map((project) => (
            <Link
              key={project.slug}
              href={`/work/${project.slug}`}
              className="group block bg-[#f2ede7] rounded-2xl p-7 hover:bg-[#ede6dd] transition-colors"
            >
              <div className="flex items-start justify-between gap-4 mb-3">
                <span className="text-xs text-[#b5714f] font-medium bg-[#faf8f5] px-3 py-1 rounded-full">
                  {project.company ?? "Personal"}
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
                {project.tags.slice(0, 3).map((tag) => (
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

        <Link
          href="/work"
          className="text-sm text-[#8a7d72] hover:text-[#b5714f] transition-colors md:hidden"
        >
          View all work →
        </Link>
      </div>
    </section>
  );
}
