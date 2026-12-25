import { useEffect, useState } from 'react';

function calculateTimeState(startISO, endISO) {
  const now = Date.now();
  const start = new Date(startISO).getTime();
  const end = new Date(endISO).getTime();

  if (Number.isNaN(start)) {
    return {
      phase: 'invalid',
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    };
  }

  if (now >= start) {
    if (!Number.isNaN(end) && now < end) {
      const remaining = Math.max(0, end - now);
      return {
        phase: 'live',
        days: Math.floor(remaining / (1000 * 60 * 60 * 24)),
        hours: Math.floor((remaining / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((remaining / (1000 * 60)) % 60),
        seconds: Math.floor((remaining / 1000) % 60),
      };
    }
    return {
      phase: 'ended',
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    };
  }

  const diff = Math.max(0, start - now);
  return {
    phase: 'upcoming',
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export function useCountdown(startISO, endISO) {
  const [timeState, setTimeState] = useState(() => calculateTimeState(startISO, endISO));

  useEffect(() => {
    setTimeState(calculateTimeState(startISO, endISO));
    const interval = setInterval(() => {
      setTimeState(calculateTimeState(startISO, endISO));
    }, 1000);

    return () => clearInterval(interval);
  }, [startISO, endISO]);

  return timeState;
}
