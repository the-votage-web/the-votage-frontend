"use client";

import { useEffect, useState } from "react";

interface CountdownValue {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
}

function pad(value: number) {
  return String(value).padStart(2, "0");
}

function diffToValue(target: number, now: number): CountdownValue {
  const diff = Math.max(0, target - now);
  return {
    days: String(Math.floor(diff / 86_400_000)),
    hours: pad(Math.floor((diff % 86_400_000) / 3_600_000)),
    minutes: pad(Math.floor((diff % 3_600_000) / 60_000)),
    seconds: pad(Math.floor((diff % 60_000) / 1000)),
  };
}

export function RecalibrateCountdown({ targetIso }: { targetIso: string }) {
  const [value, setValue] = useState<CountdownValue | null>(null);

  useEffect(() => {
    const target = new Date(targetIso).getTime();
    const tick = () => setValue(diffToValue(target, Date.now()));
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [targetIso]);

  const units: Array<{ label: string; text: string }> = [
    { label: "Days", text: value?.days ?? "--" },
    { label: "Hrs", text: value?.hours ?? "--" },
    { label: "Min", text: value?.minutes ?? "--" },
    { label: "Sec", text: value?.seconds ?? "--" },
  ];

  return (
    <div
      className="rll-countdown"
      role="timer"
      aria-label="Countdown to Recalibrate Leadership Summit 2027"
    >
      {units.map((unit) => (
        <div className="rll-countdown__unit" key={unit.label}>
          <span className="rll-countdown__num">{unit.text}</span>
          <span className="rll-countdown__label">{unit.label}</span>
        </div>
      ))}
    </div>
  );
}
