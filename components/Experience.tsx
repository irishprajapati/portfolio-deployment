import { EXPERIENCE } from '@/lib/content';

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="border-t border-line">
      <div className="container-x py-16 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
          <div>
            <p className="kicker">Experience</p>
            <h2
              id="experience-heading"
              className="mt-3 text-[clamp(1.4rem,3vw,1.9rem)] font-semibold tracking-[-0.01em] text-white"
            >
              Internship
            </h2>
            <p className="body-copy mt-4 max-w-sm">{EXPERIENCE.summary}</p>
          </div>

          <div className="card p-6 sm:p-8">
            <div className="flex flex-col gap-2 border-b border-line pb-5 sm:flex-row sm:items-baseline sm:justify-between">
              <div>
                <h3 className="text-[17px] font-medium text-white">{EXPERIENCE.role}</h3>
                <p className="mt-1 text-[14px] text-muted">{EXPERIENCE.company}</p>
              </div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-amber">
                {EXPERIENCE.period}
              </p>
            </div>

            <ul className="mt-5 space-y-3">
              {EXPERIENCE.points.map((point) => (
                <li key={point} className="flex gap-3 text-[14px] leading-relaxed text-muted">
                  <span aria-hidden="true" className="mt-[9px] h-px w-4 shrink-0 bg-cyan/70" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
