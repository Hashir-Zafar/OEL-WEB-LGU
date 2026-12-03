import { CalendarCheck, Check, Plus } from 'lucide-react';
import { PROGRAMME_SESSIONS, type ProgrammeSession } from '../data/openDayData';

export type BlockFilter = 'All' | 'Morning' | 'Afternoon';

interface ProgrammeSectionProps {
  activeFilter: BlockFilter;
  onFilterChange: (filter: BlockFilter) => void;
  highlightedSessionId: string | null;
  selectedSessionIds: string[];
  onToggleSession: (sessionId: string) => void;
  onReserveSelected: () => void;
}

const FILTERS: { id: BlockFilter; label: string }[] = [
  { id: 'All', label: 'All Sessions' },
  { id: 'Morning', label: 'Morning Block' },
  { id: 'Afternoon', label: 'Afternoon Block' },
];

export function ProgrammeSection({
  activeFilter,
  onFilterChange,
  highlightedSessionId,
  selectedSessionIds,
  onToggleSession,
  onReserveSelected,
}: ProgrammeSectionProps) {
  const filteredSessions = PROGRAMME_SESSIONS.filter((session) => {
    if (activeFilter === 'All') return true;
    return session.block === activeFilter || session.block === 'Break';
  });

  const morningSessions = filteredSessions.filter((s) => s.block === 'Morning');
  const breakSession = filteredSessions.find((s) => s.block === 'Break');
  const afternoonSessions = filteredSessions.filter((s) => s.block === 'Afternoon');

  const itineraryCount = selectedSessionIds.length;

  const renderSessionCard = (session: ProgrammeSession) => {
    const isHighlighted = highlightedSessionId === session.id;
    const isInItinerary = selectedSessionIds.includes(session.id);

    return (
      <article
        key={session.id}
        id={`session-${session.id}`}
        className={`p-5 rounded-xl border transition-colors duration-150 flex flex-col justify-between gap-4 ${
          isHighlighted
            ? 'bg-accent/[0.04] border-accent'
            : 'bg-canvas border-line hover:border-ink/30'
        }`}
      >
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <div className="flex items-center gap-2 text-xs">
              <span className="font-mono font-bold text-ink text-sm tabular-nums">
                {session.time}
              </span>
              <span className="text-ink-muted" aria-hidden="true">
                ·
              </span>
              <span className="font-mono text-ink-muted tabular-nums">{session.duration}</span>
              <span className="text-ink-muted" aria-hidden="true">
                ·
              </span>
              <span className="font-medium text-ink">{session.room}</span>
            </div>

            {isHighlighted && (
              <span className="text-xs font-semibold text-accent">
                Selected speaker
              </span>
            )}
          </div>

          <h3 className="font-display text-lg font-bold text-ink">{session.title}</h3>
          {session.speakerName && (
            <p className="text-xs font-semibold text-accent mt-1">
              Presented by {session.speakerName}
            </p>
          )}
          <p className="text-sm text-ink-muted mt-2 leading-relaxed">{session.description}</p>
        </div>

        <div className="pt-3 border-t border-line flex items-center justify-between gap-3">
          <span className="text-xs text-ink-muted">{session.block} Block</span>
          <button
            type="button"
            onClick={() => onToggleSession(session.id)}
            aria-pressed={isInItinerary}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg border transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-accent ${
              isInItinerary
                ? 'bg-ink text-white border-ink'
                : 'bg-panel text-ink border-line hover:border-ink'
            }`}
          >
            {isInItinerary ? (
              <>
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                In itinerary
              </>
            ) : (
              <>
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                Add to pass
              </>
            )}
          </button>
        </div>
      </article>
    );
  };

  return (
    <section id="programme" className="border-b border-line bg-canvas">
      <div className="max-w-6xl mx-auto px-6 py-16 lg:py-20">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent mb-2">
              02. Open Day Schedule
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink tracking-tight">
              15 December Programme
            </h2>
            <p className="text-sm text-ink-muted mt-2 max-w-xl">
              Select the talks and workshops you plan to attend — your chosen sessions automatically
              sync to your entry pass.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div
              role="tablist"
              aria-label="Filter sessions by time block"
              className="inline-flex items-center gap-1 p-1 bg-panel border border-line rounded-lg"
            >
              {FILTERS.map((tab) => {
                const isSelected = activeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => onFilterChange(tab.id)}
                    className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-accent ${
                      isSelected
                        ? 'bg-canvas text-ink shadow-xs border border-line'
                        : 'text-ink-muted hover:text-ink border border-transparent'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={onReserveSelected}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-accent hover:bg-accent-dark rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-accent"
            >
              <CalendarCheck className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="tabular-nums">Sync to pass ({itineraryCount})</span>
            </button>
          </div>
        </div>

        {/* 2-Column Morning & Afternoon Block Cards */}
        <div className="space-y-8">
          {morningSessions.length > 0 && (
            <div>
              <div className="flex items-center justify-between gap-4 pb-3 border-b border-line mb-4">
                <h3 className="font-display text-lg font-bold text-ink">Morning Block</h3>
                <span className="font-mono text-xs text-ink-muted tabular-nums">
                  09:00 – 12:30 PKT
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {morningSessions.map(renderSessionCard)}
              </div>
            </div>
          )}

          {breakSession && (
            <div className="px-5 py-4 rounded-xl bg-panel border border-line flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="font-mono text-sm font-bold text-ink tabular-nums">
                  {breakSession.time}
                </span>
                <span className="text-ink-muted" aria-hidden="true">
                  ·
                </span>
                <span className="text-sm font-semibold text-ink">{breakSession.title}</span>
              </div>
              <span className="text-xs text-ink-muted">
                {breakSession.duration} · {breakSession.room}
              </span>
            </div>
          )}

          {afternoonSessions.length > 0 && (
            <div>
              <div className="flex items-center justify-between gap-4 pb-3 border-b border-line mb-4">
                <h3 className="font-display text-lg font-bold text-ink">Afternoon Block</h3>
                <span className="font-mono text-xs text-ink-muted tabular-nums">
                  13:30 – 16:00 PKT
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {afternoonSessions.map(renderSessionCard)}
              </div>
            </div>
          )}
        </div>

        <div className="mt-8 pt-4 border-t border-line flex flex-wrap items-center justify-between gap-4 text-xs text-ink-muted">
          <span className="tabular-nums">Total: 2 blocks · 5 sessions · CS Block</span>
          <span className="font-mono font-semibold text-accent tabular-nums">
            {itineraryCount} session{itineraryCount === 1 ? '' : 's'} in your itinerary
          </span>
        </div>
      </div>
    </section>
  );
}
