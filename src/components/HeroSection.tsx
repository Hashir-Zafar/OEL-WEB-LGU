import { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, Building2 } from 'lucide-react';
import { motion } from 'motion/react';
import { DISCIPLINE_TRACKS, CAMPUS_PHOTO } from '../data/openDayData';

interface HeroSectionProps {
  onRegisterClick: () => void;
  onSelectTrack: (trackId: string) => void;
}

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  started: boolean;
}

const EVENT_TARGET_MS = new Date('2026-12-15T09:00:00+05:00').getTime();

function computeTimeRemaining(): TimeRemaining {
  const diff = EVENT_TARGET_MS - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, started: true };
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    started: false,
  };
}

export function HeroSection({ onRegisterClick, onSelectTrack }: HeroSectionProps) {
  const [imgError, setImgError] = useState(false);
  const [countdown, setCountdown] = useState<TimeRemaining>(() => computeTimeRemaining());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCountdown(computeTimeRemaining());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <section className="swiss-dot-bg border-b border-line bg-canvas">
      <div className="max-w-6xl mx-auto px-6 pt-12 pb-14 lg:pt-16 lg:pb-20">
        {/* Top Monumental Header Band */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-line"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent mb-3">
              Lahore Garrison University · 15 December 2026
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold leading-[1.06] tracking-tight text-ink mb-4">
              Meet the department. Meet your future.
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-ink-muted">
              Experience practical computing at LGU Computer Science Open Day — faculty keynotes,
              hands-on workshops, live cyber security demos, and guided campus tours.
            </p>
          </div>

          <div className="flex flex-col sm:items-end gap-4 shrink-0">
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onRegisterClick}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-accent hover:bg-accent-dark rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                Book your entry pass
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <a
                href="#programme"
                className="px-4 py-3 text-sm font-semibold text-ink hover:text-accent transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                View schedule
              </a>
            </div>

            <div className="flex items-center gap-3 text-xs text-ink-muted">
              <span className="uppercase tracking-wider font-medium">Opening in</span>
              <span className="font-mono font-semibold text-ink tabular-nums">
                {countdown.started
                  ? 'Event Open'
                  : `${pad(countdown.days)}d : ${pad(countdown.hours)}h : ${pad(countdown.minutes)}m : ${pad(countdown.seconds)}s`}
              </span>
            </div>
          </div>
        </motion.div>

        {/* Balanced Bento Showcase Grid */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
        >
          {/* Native-scale 3:2 LGU Campus Photo (547x365 fits 6-col width with zero upscaling blur) */}
          <figure className="lg:col-span-6 flex flex-col justify-between bg-panel border border-line rounded-xl overflow-hidden">
            <div className="relative aspect-[3/2] w-full overflow-hidden bg-panel-alt">
              {!imgError ? (
                <img
                  src={CAMPUS_PHOTO.src}
                  alt={CAMPUS_PHOTO.alt}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-ink-muted">
                  <Building2 className="w-8 h-8 mb-2 opacity-60" aria-hidden="true" />
                  <p className="text-sm font-medium text-ink">Lahore Garrison University</p>
                </div>
              )}
            </div>
            <figcaption className="px-5 py-3.5 flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted border-t border-line bg-canvas">
              <span>{CAMPUS_PHOTO.caption}</span>
              <span className="font-mono font-medium text-ink tabular-nums">
                CS Block · 09:00 AM
              </span>
            </figcaption>
          </figure>

          {/* Right Bento Panel: Quick Facts & Track Jump */}
          <div className="lg:col-span-6 flex flex-col justify-between bg-panel border border-line rounded-xl p-6">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-ink-muted mb-4">
                Event Overview
              </p>

              <dl className="divide-y divide-line text-sm mb-6">
                <div className="py-2.5 flex items-baseline justify-between gap-3">
                  <dt className="text-ink-muted">Date</dt>
                  <dd className="font-semibold text-ink tabular-nums">15 December 2026</dd>
                </div>
                <div className="py-2.5 flex items-baseline justify-between gap-3">
                  <dt className="text-ink-muted">Hours</dt>
                  <dd className="font-mono font-semibold text-ink tabular-nums">09:00 – 16:00</dd>
                </div>
                <div className="py-2.5 flex items-baseline justify-between gap-3">
                  <dt className="text-ink-muted">Location</dt>
                  <dd className="font-semibold text-ink text-right">Sector C, Phase VI, DHA</dd>
                </div>
                <div className="py-2.5 flex items-baseline justify-between gap-3">
                  <dt className="text-ink-muted">Format</dt>
                  <dd className="font-semibold text-ink tabular-nums">2 Blocks · 5 Sessions</dd>
                </div>
              </dl>
            </div>

            <div className="pt-4 border-t border-line">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-ink-muted mb-3">
                Explore Computing Tracks
              </p>
              <div className="space-y-1.5">
                {DISCIPLINE_TRACKS.map((track) => (
                  <button
                    key={track.id}
                    type="button"
                    onClick={() => onSelectTrack(track.id)}
                    className="w-full flex items-center justify-between gap-2 px-3 py-2 text-left text-xs font-medium text-ink bg-canvas border border-line hover:border-accent hover:text-accent rounded-lg transition-colors duration-150 cursor-pointer"
                  >
                    <span className="flex items-center gap-2 truncate">
                      <span className="font-mono text-accent tabular-nums">{track.code}.</span>
                      <span className="truncate">{track.name}</span>
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0 opacity-60" aria-hidden="true" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
