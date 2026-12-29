import { ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/site";

export function ProjectsSection() {
  return (
    <section id="projects" className="scroll-mt-8" aria-labelledby="projects-heading">
      <h2
        id="projects-heading"
        className="font-mono text-[0.7rem] tracking-wide text-muted"
      >
        02 / Projects
      </h2>

      <ul className="mt-10 divide-y divide-border border-y border-border">
        {projects.map((project, index) => (
          <li key={project.name} className="py-10 sm:py-12">
            <article>
              <p className="font-mono text-[0.7rem] text-muted">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-3 font-heading text-2xl font-medium tracking-tight text-fg sm:text-[1.75rem]">
                {project.name}
              </h3>
              <p className="mt-1 text-sm text-muted">{project.summary}</p>

              <div className="mt-6 max-w-[38rem] space-y-4 text-[0.975rem] text-fg sm:text-base">
                <p>{project.problem}</p>
                <p className="text-muted">{project.implementation}</p>
              </div>

              <ul className="mt-6 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-sm border border-border px-2 py-1 font-mono text-[0.7rem] text-muted"
                  >
                    {tech}
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-1 text-sm text-accent transition-colors duration-200 hover:text-accent-hover"
                >
                  GitHub
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  <span className="sr-only">
                    {` for ${project.name} (opens in a new tab)`}
                  </span>
                </a>
                {project.links.live && (
                  <a
                    href={project.links.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-1 text-sm text-accent transition-colors duration-200 hover:text-accent-hover"
                  >
                    Live demo
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    <span className="sr-only">
                      {` for ${project.name} (opens in a new tab)`}
                    </span>
                  </a>
                )}
              </div>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}
