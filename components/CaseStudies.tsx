import { CASE_STUDIES } from '@/lib/content';
import { Diagram } from './Diagram';

export function CaseStudies() {
  return (
    <section id="work" aria-labelledby="work-heading" className="border-t border-line">
      <div className="container-x py-20 sm:py-24">
        <header className="max-w-2xl">
          <p className="kicker">Case studies</p>
          <h2
            id="work-heading"
            className="mt-4 text-[clamp(1.9rem,4vw,2.6rem)] font-semibold leading-tight tracking-[-0.02em] text-white"
          >
            Three decisions, one per layer
          </h2>
          <p className="body-copy mt-4">
            Each project below picks one layer of the stack and explains the choice that took the
            most thought. Problem, diagram, trade-off, result, links.
          </p>
        </header>

        <div className="mt-16 space-y-20 sm:space-y-24">
          {CASE_STUDIES.map((study) => (
            <article
              key={study.id}
              id={study.id}
              aria-labelledby={`${study.id}-heading`}
              className="scroll-mt-24 border-t border-line pt-10"
            >
              <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-14">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-muted">
                    <span aria-hidden="true" className="mr-3 text-cyan">
                      {study.index}
                    </span>
                    {study.diagram === 'pm' ? 'API layer' : study.diagram === 'chat' ? 'Service layer' : 'Data layer'}
                  </p>

                  <h3
                    id={`${study.id}-heading`}
                    className="mt-3 text-[clamp(1.5rem,3vw,2rem)] font-semibold leading-tight tracking-[-0.01em] text-white"
                  >
                    {study.title}
                  </h3>

                  <p className="body-copy mt-4">{study.summary}</p>

                  {study.stack.length > 0 && (
                    <ul className="mt-6 flex flex-wrap gap-2">
                      {study.stack.map((item) => (
                        <li key={item} className="chip">
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}

                  <dl className="mt-8 space-y-6">
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-[0.26em] text-cyan">
                        Problem
                      </dt>
                      <dd className="mt-2 text-[14.5px] leading-relaxed text-muted">
                        {study.problem}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-[0.26em] text-amber">
                        Trade-off
                      </dt>
                      <dd className="mt-2 text-[14.5px] leading-relaxed text-muted">
                        {study.tradeoff}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-[0.26em] text-cyan">
                        Result
                      </dt>
                      <dd className="mt-2 border-l border-line pl-4 text-[14.5px] leading-relaxed text-ink">
                        {study.result}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="card p-5 sm:p-7">
                  <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-muted">
                    Request path
                  </p>
                  <Diagram variant={study.diagram} alt={study.diagramAlt} />

                  {study.links.length > 0 && (
                    <ul className="mt-6 flex flex-wrap gap-3 border-t border-line pt-5">
                      {study.links.map((link) => (
                        <li key={link.href}>
                          <a
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 border border-line px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-ink transition hover:border-cyan hover:text-cyan"
                          >
                            {link.label}
                            <span aria-hidden="true">↗</span>
                            <span className="sr-only">(opens in a new tab)</span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
