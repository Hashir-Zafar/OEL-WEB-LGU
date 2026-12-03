import { useState } from 'react';
import { Check, Clock, Copy, ExternalLink, Mail, MapPin } from 'lucide-react';
import { DISCIPLINE_TRACKS } from '../data/openDayData';

interface AboutAndVenueProps {
  activeTrackId: string;
  onSelectTrack: (trackId: string) => void;
  onRegisterClick: () => void;
}

export function AboutAndVenue({
  activeTrackId,
  onSelectTrack,
  onRegisterClick,
}: AboutAndVenueProps) {
  const [copiedAddress, setCopiedAddress] = useState(false);

  const activeTrack =
    DISCIPLINE_TRACKS.find((track) => track.id === activeTrackId) ?? DISCIPLINE_TRACKS[0];

  const handleCopyAddress = async () => {
    const fullAddress =
      'Department of Computer Science, Lahore Garrison University, Sector C, Phase VI, DHA, Lahore';
    try {
      await navigator.clipboard.writeText(fullAddress);
      setCopiedAddress(true);
      window.setTimeout(() => setCopiedAddress(false), 2000);
    } catch {
      setCopiedAddress(true);
      window.setTimeout(() => setCopiedAddress(false), 2000);
    }
  };

  return (
    <section id="about" className="border-b border-line bg-panel">
      <div className="max-w-6xl mx-auto px-6 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 bg-canvas border border-line rounded-xl p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent mb-2">
              03. Department &amp; Curriculum
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink tracking-tight mb-4">
              About the Department
            </h2>

            <p className="text-base leading-relaxed text-ink mb-4">
              The <strong>Department of Computer Science</strong> at{' '}
              <abbr
                title="Lahore Garrison University"
                className="no-underline border-b border-dotted border-ink-muted"
              >
                Lahore Garrison University (LGU)
              </abbr>{' '}
              teaches <em>practical</em> computing — programming, databases, networks, artificial
              intelligence, and web development.
            </p>

            <p className="text-sm leading-relaxed text-ink-muted mb-7">
              Explore the full university profile at{' '}
              <a
                href="https://lgu.edu.pk"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-accent hover:text-accent-dark underline underline-offset-4 inline-flex items-center gap-1"
              >
                lgu.edu.pk
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>{' '}
              or inspect each core computing track below.
            </p>

            <div className="border border-line rounded-xl overflow-hidden bg-panel">
              <div
                role="tablist"
                aria-label="Computer Science curriculum tracks"
                className="grid grid-cols-2 sm:grid-cols-4 border-b border-line bg-panel"
              >
                {DISCIPLINE_TRACKS.map((track) => {
                  const selected = track.id === activeTrack.id;
                  return (
                    <button
                      key={track.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => onSelectTrack(track.id)}
                      className={`px-3.5 py-3 text-left transition-colors duration-150 cursor-pointer border-r last:border-r-0 border-line focus-visible:outline-2 focus-visible:outline-accent ${
                        selected
                          ? 'bg-canvas text-ink'
                          : 'text-ink-muted hover:text-ink hover:bg-canvas/50'
                      }`}
                    >
                      <span className="block font-mono text-[11px] font-semibold text-accent tabular-nums">
                        {track.code}.
                      </span>
                      <span className="block text-xs font-semibold mt-0.5 truncate">
                        {track.name}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div role="tabpanel" className="p-6 bg-canvas">
                <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-line mb-3">
                  <h3 className="font-display text-xl font-bold text-ink">{activeTrack.name}</h3>
                  <span className="font-mono text-xs text-ink-muted tabular-nums">
                    {activeTrack.labRoom}
                  </span>
                </div>

                <p className="text-sm leading-relaxed text-ink-muted mb-4">
                  {activeTrack.summary}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-widest text-ink-muted mb-2">
                      Open Day Highlights
                    </p>
                    <ul className="space-y-1.5 text-sm text-ink">
                      {activeTrack.highlights.map((point, idx) => (
                        <li key={point} className="flex items-baseline gap-2">
                          <span className="font-mono text-xs font-semibold text-accent tabular-nums">
                            0{idx + 1}.
                          </span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="sm:border-l sm:border-line sm:pl-5 flex flex-col justify-between">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-widest text-ink-muted mb-1">
                        Track Coordinator
                      </p>
                      <p className="text-sm font-semibold text-ink">{activeTrack.lead}</p>
                    </div>
                    <a
                      href="#programme"
                      className="mt-4 inline-flex items-center text-xs font-semibold text-accent hover:text-accent-dark underline underline-offset-4"
                    >
                      See on schedule
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <aside
            id="venue"
            aria-labelledby="venue-heading"
            className="lg:col-span-5 bg-ink text-white rounded-xl p-6 sm:p-8"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400 mb-2">
              Visitor Logistics
            </p>
            <h2
              id="venue-heading"
              className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight pb-5 border-b border-slate-800"
            >
              Campus Venue Guide
            </h2>

            <dl className="divide-y divide-slate-800 text-sm">
              <div className="py-5">
                <dt className="flex items-center justify-between gap-2 text-xs uppercase tracking-widest text-slate-400 mb-2">
                  <span className="inline-flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-slate-300" aria-hidden="true" />
                    Campus Address
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    className="inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-200 hover:text-white cursor-pointer"
                  >
                    {copiedAddress ? (
                      <>
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        Copy
                      </>
                    )}
                  </button>
                </dt>
                <dd className="text-slate-200 leading-relaxed">
                  <address className="not-italic">
                    Department of Computer Science
                    <br />
                    Lahore Garrison University
                    <br />
                    Sector C, Phase VI, DHA, Lahore
                  </address>
                </dd>
              </div>

              <div className="py-5">
                <dt className="flex items-center gap-2 text-xs uppercase tracking-widest text-slate-400 mb-2">
                  <Clock className="w-3.5 h-3.5 text-slate-300" aria-hidden="true" />
                  Date &amp; Time
                </dt>
                <dd className="text-white font-semibold tabular-nums">
                  <time dateTime="2026-12-15T09:00">15 December 2026, 9:00 AM</time>
                </dd>
                <dd className="text-xs text-slate-400 mt-1">
                  Reception opens at 08:45 AM in the CS Block foyer.
                </dd>
              </div>

              <div className="py-5">
                <dt className="flex items-center gap-2 text-xs uppercase tracking-widest text-slate-400 mb-2">
                  <Mail className="w-3.5 h-3.5 text-slate-300" aria-hidden="true" />
                  Email Enquiries
                </dt>
                <dd>
                  <a
                    href="mailto:cs.openday@lgu.edu.pk"
                    className="font-medium text-white hover:text-slate-300 underline underline-offset-4"
                  >
                    cs.openday@lgu.edu.pk
                  </a>
                </dd>
              </div>
            </dl>

            <div className="pt-5 border-t border-slate-800">
              <button
                type="button"
                onClick={onRegisterClick}
                className="w-full py-3 px-4 text-sm font-semibold text-ink bg-white hover:bg-panel rounded-lg transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Register to Visit
              </button>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
