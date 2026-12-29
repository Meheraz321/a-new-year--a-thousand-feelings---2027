import { useEffect, useState } from 'react';

export interface CountdownState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isNewYear: boolean;
  dhakaClockLabel: string;
  dhakaDateLabel: string;
}

// January 1, 2027 00:00:00 in Asia/Dhaka (UTC+06:00, no DST)
const getTargetTimestamp = (year: number): number => {
  return Date.parse(`${year}-01-01T00:00:00+06:00`);
};

const formatDhakaClock = (date: Date, timezone: string): { clock: string; dateStr: string } => {
  try {
    const clock = new Intl.DateTimeFormat('en-GB', {
      timeZone: timezone,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    }).format(date);

    const dateStr = new Intl.DateTimeFormat('en-GB', {
      timeZone: timezone,
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(date);

    return { clock: clock.toUpperCase(), dateStr };
  } catch {
    return { clock: '12:00:00 AM', dateStr: 'Asia/Dhaka' };
  }
};

const computeState = (targetYear: number, timezone: string): CountdownState => {
  const now = new Date();
  const target = getTargetTimestamp(targetYear);
  const diff = target - now.getTime();
  const { clock, dateStr } = formatDhakaClock(now, timezone);

  if (diff <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isNewYear: true,
      dhakaClockLabel: clock,
      dhakaDateLabel: dateStr,
    };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    days,
    hours,
    minutes,
    seconds,
    isNewYear: false,
    dhakaClockLabel: clock,
    dhakaDateLabel: dateStr,
  };
};

export function useDhakaCountdown(targetYear = 2027, timezone = 'Asia/Dhaka'): CountdownState {
  const [state, setState] = useState<CountdownState>(() => computeState(targetYear, timezone));

  useEffect(() => {
    setState(computeState(targetYear, timezone));
    const timer = window.setInterval(() => {
      setState(computeState(targetYear, timezone));
    }, 1000);

    return () => window.clearInterval(timer);
  }, [targetYear, timezone]);

  return state;
}

export const padTwo = (value: number): string => String(value).padStart(2, '0');
