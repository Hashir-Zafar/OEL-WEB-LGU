import { ArrowUp } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-panel text-ink border-t border-line">
      <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-1">
          <p className="font-display text-base font-bold text-ink">
            Department of Computer Science, Lahore Garrison University
          </p>
          <p className="text-xs text-ink-muted">
            &copy; 2026 LGU CS Open Day · Sector C, Phase VI, DHA, Lahore ·{' '}
            <a
              href="mailto:cs.openday@lgu.edu.pk"
              className="text-accent hover:underline underline-offset-4"
            >
              cs.openday@lgu.edu.pk
            </a>
          </p>
          <p className="text-xs text-ink-muted font-mono tabular-nums">
            Roll No. 233
          </p>
        </div>

        <div className="flex items-center gap-6 text-xs font-semibold text-ink-muted">
          <a href="#speakers" className="hover:text-ink transition-colors">
            Speakers
          </a>
          <a href="#programme" className="hover:text-ink transition-colors">
            Schedule
          </a>
          <a href="#about" className="hover:text-ink transition-colors">
            Department
          </a>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 text-ink hover:text-accent transition-colors whitespace-nowrap shrink-0"
          >
            Back to top
            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
