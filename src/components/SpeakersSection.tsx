import { useState } from 'react';
import { ArrowUpRight, User } from 'lucide-react';
import { SPEAKERS, type Speaker } from '../data/openDayData';

interface SpeakersSectionProps {
  onSelectSpeakerSession: (sessionId: string) => void;
}

function ThumbnailAvatar({ speaker }: { speaker: Speaker }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="w-16 h-20 rounded-lg overflow-hidden border border-line bg-panel-alt shrink-0">
      {!imgError ? (
        <img
          src={speaker.image}
          alt={speaker.alt}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover object-top"
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center text-ink-muted">
          <User className="w-5 h-5" aria-hidden="true" />
        </div>
      )}
    </div>
  );
}

function StagePortrait({ speaker }: { speaker: Speaker }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="aspect-[3/4] w-full max-w-[260px] mx-auto sm:mx-0 rounded-xl overflow-hidden border border-line bg-panel-alt shrink-0">
      {!imgError ? (
        <img
          src={speaker.image}
          alt={speaker.alt}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover object-top"
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center text-ink-muted">
          <User className="w-8 h-8 mb-2" aria-hidden="true" />
          <span className="text-xs font-medium text-ink">{speaker.name}</span>
        </div>
      )}
    </div>
  );
}

export function SpeakersSection({ onSelectSpeakerSession }: SpeakersSectionProps) {
  const [selectedSpeakerId, setSelectedSpeakerId] = useState<string>(SPEAKERS[0].id);
  const selectedSpeaker =
    SPEAKERS.find((item) => item.id === selectedSpeakerId) ?? SPEAKERS[0];

  return (
    <section id="speakers" className="border-b border-line bg-panel">
      <div className="max-w-6xl mx-auto px-6 py-16 lg:py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent mb-2">
              01. Faculty &amp; Keynotes
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink tracking-tight">
              Open Day Speakers
            </h2>
          </div>
          <p className="text-sm text-ink-muted max-w-md">
            Select a faculty speaker from the directory to explore their session abstract, key
            topics, and scheduled hall.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Speaker Selector Directory */}
          <div className="lg:col-span-5 space-y-3" role="tablist" aria-label="Open Day Speakers">
            {SPEAKERS.map((speaker, idx) => {
              const isSelected = speaker.id === selectedSpeaker.id;
              return (
                <button
                  key={speaker.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedSpeakerId(speaker.id)}
                  className={`w-full text-left p-4 rounded-xl border transition-colors duration-150 flex items-center gap-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-accent ${
                    isSelected
                      ? 'bg-canvas border-accent shadow-xs'
                      : 'bg-canvas/70 border-line hover:bg-canvas hover:border-ink/30'
                  }`}
                >
                  <ThumbnailAvatar speaker={speaker} />

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 text-[11px] text-ink-muted mb-1">
                      <span className="font-mono font-semibold text-accent tabular-nums">
                        0{idx + 1}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate">
                        {speaker.featured ? 'Keynote · ' : ''}
                        {speaker.discipline}
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-bold text-ink truncate">
                      {speaker.name}
                    </h3>
                    <p className="text-xs text-ink-muted truncate mt-0.5">{speaker.role}</p>
                    <p className="font-mono text-[11px] font-medium text-ink mt-1.5 tabular-nums">
                      {speaker.sessionSummary}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Active Speaker Stage */}
          <div
            role="tabpanel"
            className="lg:col-span-7 bg-canvas border border-line rounded-xl p-6 sm:p-8"
          >
            <div className="flex flex-col sm:flex-row gap-7 items-start">
              <StagePortrait speaker={selectedSpeaker} />

              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-xs text-ink-muted mb-2">
                  {selectedSpeaker.featured && (
                    <>
                      <span className="font-semibold text-accent">Keynote Speaker</span>
                      <span aria-hidden="true">·</span>
                    </>
                  )}
                  <span>{selectedSpeaker.discipline}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono font-medium text-ink tabular-nums">
                    {selectedSpeaker.sessionSummary}
                  </span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-bold text-ink">
                  {selectedSpeaker.name}
                </h3>
                <p className="text-sm font-medium text-ink-muted mt-1 mb-4">
                  {selectedSpeaker.role}
                </p>

                <p className="text-sm text-ink leading-relaxed mb-4">
                  {selectedSpeaker.bio}
                </p>

                <p className="text-sm text-ink-muted leading-relaxed pb-5 border-b border-line">
                  {selectedSpeaker.abstract}
                </p>

                {selectedSpeaker.talks && selectedSpeaker.talks.length > 0 && (
                  <div className="py-4 border-b border-line">
                    <p className="text-[11px] font-semibold uppercase tracking-widest text-ink-muted mb-2.5">
                      Session Topics
                    </p>
                    <ul className="space-y-1.5 text-sm text-ink">
                      {selectedSpeaker.talks.map((talk, index) => (
                        <li key={talk} className="flex items-baseline gap-2.5">
                          <span className="font-mono text-xs font-semibold text-accent tabular-nums">
                            0{index + 1}.
                          </span>
                          <span>{talk}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="pt-5">
                  <button
                    type="button"
                    onClick={() => onSelectSpeakerSession(selectedSpeaker.sessionId)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-accent hover:bg-accent-dark rounded-lg transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    Add session &amp; view in schedule
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
