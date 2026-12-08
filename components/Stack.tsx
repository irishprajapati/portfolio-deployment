import { STACK_GROUPS } from '@/lib/content';

export function Stack() {
  return (
    <section id="stack" aria-labelledby="stack-heading" className="border-t border-line">
      <div className="container-x py-16 sm:py-20">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="kicker">Stack</p>
            <h2
              id="stack-heading"
              className="mt-3 text-[clamp(1.4rem,3vw,1.9rem)] font-semibold tracking-[-0.01em] text-white"
            >
              What I work in
            </h2>
          </div>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
            Python · Java · PostgreSQL
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          {STACK_GROUPS.map((group) => (
            <div key={group.title} className="card p-6">
              <h3 className="font-mono text-[10px] uppercase tracking-[0.26em] text-muted">
                {group.title}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li key={item} className="chip text-ink/90">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
