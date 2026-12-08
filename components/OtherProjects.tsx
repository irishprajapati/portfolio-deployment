import { OTHER_PROJECTS } from '@/lib/content';

export function OtherProjects() {
  return (
    <section aria-labelledby="other-heading" className="border-t border-line">
      <div className="container-x py-16 sm:py-20">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="kicker">Also built</p>
            <h2
              id="other-heading"
              className="mt-3 text-[clamp(1.4rem,3vw,1.9rem)] font-semibold tracking-[-0.01em] text-white"
            >
              Other projects
            </h2>
          </div>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
            {OTHER_PROJECTS.length} more APIs
          </p>
        </div>

        <ul className="mt-8 divide-y divide-line border-y border-line">
          {OTHER_PROJECTS.map((project) => (
            <li key={project.title} className="group py-6">
              <div className="grid gap-3 sm:grid-cols-[minmax(0,220px)_minmax(0,1fr)_auto] sm:items-baseline sm:gap-8">
                <h3 className="text-[15px] font-medium text-ink">{project.title}</h3>
                <p className="text-[13.5px] leading-relaxed text-muted">{project.note}</p>
                <div className="flex flex-wrap items-center gap-4">
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted/80">
                    {project.stack}
                  </span>
                  {project.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-ink underline decoration-line underline-offset-4 transition hover:decoration-cyan"
                    >
                      {link.label}
                      <span className="sr-only"> — {project.title} (opens in a new tab)</span>
                    </a>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
