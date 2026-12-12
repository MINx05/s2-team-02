// Feature: Opening Hours and Sold Out · owner 2413929
// React hook that updates the clock every minute so open/closed badges update live.

import { useEffect, useState } from "react";

export function useLiveClock(intervalMs = 60000) {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setNow(new Date());
    }, intervalMs);

    return () => clearInterval(timer);
  }, [intervalMs]);

  return now;
}
