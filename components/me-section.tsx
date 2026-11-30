import { site } from "@/lib/site";

export function MeSection() {
  return (
    <section id="me" className="scroll-mt-8">
      <p className="font-mono text-[0.7rem] tracking-wide text-muted">01 / Me</p>

      <div className="reveal mt-8">
        <h1 className="font-heading text-[2.35rem] font-medium leading-[1.1] tracking-tight text-fg sm:text-[3.15rem]">
          {site.name}
        </h1>
        <p className="mt-3 font-mono text-[0.78rem] text-muted">{site.location}</p>
      </div>

      <div className="reveal reveal-delay-1 mt-8 max-w-[40rem] space-y-5 text-[0.975rem] text-fg sm:text-base">
        <p>
          Full-stack developer with a strong backend inclination. I build web
          applications with Next.js, TypeScript, Node.js, and PostgreSQL, and I
          spend most of my attention on how those systems are structured
          underneath the interface.
        </p>
        <p>
          I am interested in backend systems, real-time architecture, scalable
          infrastructure, and distributed systems - the parts of a product that
          have to stay correct as they grow.
        </p>
        {/* <p className="text-muted">
          Currently studying {site.education.program} at{" "}
          {site.education.school} ({site.education.years}). CGPA{" "}
          {site.education.cgpa}.
        </p> */}
      </div>

      <div className="reveal reveal-delay-1 mt-10">
        <h2 className="font-mono text-[0.7rem] tracking-wide text-muted">
          Technologies
        </h2>
        <ul className="mt-3 flex flex-wrap gap-2">
          {site.technologies.map((tech) => (
            <li
              key={tech}
              className="tech-tag rounded-sm border border-border bg-surface px-2 py-1 font-mono text-[0.7rem] text-fg"
            >
              {tech}
            </li>
          ))}
        </ul>
      </div>

      <ul className="reveal reveal-delay-2 mt-12 flex flex-wrap gap-x-6 gap-y-3">
        {site.social.map((item) => (
          <li key={item.label}>
            <a
              href={item.href}
              className="inline-flex min-h-11 items-center text-sm text-accent transition-colors duration-200 hover:text-accent-hover"
              {...(item.href.startsWith("http")
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              {...(item.href.startsWith("http")
                ? { "aria-label": `${item.label} (opens in a new tab)` }
                : {})}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
