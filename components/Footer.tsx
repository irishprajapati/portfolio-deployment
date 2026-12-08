import { SITE } from '@/lib/content';

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="container-x flex flex-col gap-3 py-8 font-mono text-[11px] text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {SITE.name} · {SITE.location}
        </p>
        <p className="flex items-center gap-4">
          <a href="#top" className="transition hover:text-ink">
            Back to top
          </a>
          <span aria-hidden="true">/</span>
          <a href={SITE.github} target="_blank" rel="noopener noreferrer" className="transition hover:text-ink">
            GitHub
          </a>
        </p>
      </div>
    </footer>
  );
}
