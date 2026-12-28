import { Radio } from 'lucide-react';
import { useCountdown } from '../hooks/useCountdown';

function pad(num) {
  return String(num).padStart(2, '0');
}

export default function CountdownTimer({
  startISO,
  endISO,
  compact = false,
  isTBA = false,
  placeholder,
}) {
  const { phase, days, hours, minutes, seconds } = useCountdown(startISO, endISO);

  if (!isTBA && phase === 'ended') {
    return (
      <div className="glass-panel-red clip-corner mx-auto max-w-xl px-6 py-5 text-center">
        <div className="font-mono text-xs uppercase tracking-[0.25em] text-crimson-glow">
          [STATUS // CONCLUDED]
        </div>
        <p className="mt-2 font-display text-xl font-bold uppercase text-white sm:text-2xl">
          Event Has Concluded
        </p>
        <p className="mt-1 text-sm text-muted">
          Thank you to all participants, mentors, and partners. Stay tuned for the next edition.
        </p>
      </div>
    );
  }

  const units = isTBA
    ? [
        { label: 'Days', value: placeholder?.days ?? '??' },
        { label: 'Hours', value: placeholder?.hours ?? '??' },
        { label: 'Minutes', value: placeholder?.minutes ?? '??' },
        { label: 'Seconds', value: placeholder?.seconds ?? '??' },
      ]
    : [
        { label: 'Days', value: pad(days) },
        { label: 'Hours', value: pad(hours) },
        { label: 'Minutes', value: pad(minutes) },
        { label: 'Seconds', value: pad(seconds) },
      ];

  const statusText = isTBA
    ? 'COUNTDOWN TO KICKOFF'
    : phase === 'live'
      ? 'HACKATHON IS LIVE: TIME REMAINING'
      : 'COUNTDOWN TO KICKOFF';

  return (
    <div className="w-full" aria-live="polite" aria-label={statusText}>
      <div className="mb-3 flex items-center justify-center gap-2 font-mono text-[11px] uppercase tracking-[0.24em] text-muted">
        <Radio
          className={`h-3.5 w-3.5 text-crimson-neon ${!isTBA && phase === 'live' ? 'animate-pulse' : ''}`}
        />
        <span>{statusText}</span>
      </div>

      <div
        className={`mx-auto grid grid-cols-4 ${
          compact ? 'max-w-md gap-2.5' : 'max-w-2xl gap-2.5 sm:gap-4'
        }`}
      >
        {units.map((unit) => (
          <div
            key={unit.label}
            className="glass-panel-red clip-corner-sm group relative overflow-hidden px-2 py-3 text-center transition-colors hover:border-crimson-neon/60 sm:px-4 sm:py-5"
          >
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-crimson-neon/80 to-transparent"
              aria-hidden="true"
            />
            <div
              className={`font-display font-extrabold tabular-nums text-white neon-text-subtle ${
                compact ? 'text-xl sm:text-2xl' : 'text-2xl sm:text-4xl md:text-5xl'
              }`}
            >
              {unit.value}
            </div>
            <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-muted sm:text-xs">
              {unit.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
