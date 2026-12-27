"use client";

import Link from "next/link";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent,
} from "react";

import { RECALIBRATE_EVENT } from "@/lib/events/recalibrate";

interface Ripple {
  id: number;
  x: number;
  y: number;
  size: number;
}

/**
 * beUI-inspired primary pill button: solid fill, spring press scale and a
 * pointer-origin ripple, with no arrow ornament.
 */
export function RecalibrateSummitCta() {
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const nextId = useRef(0);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const pending = timers.current;
    return () => {
      pending.forEach((timer) => window.clearTimeout(timer));
    };
  }, []);

  const handlePointerDown = useCallback(
    (event: PointerEvent<HTMLAnchorElement>) => {
      const rect = event.currentTarget.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height) * 2;
      const id = nextId.current++;
      setRipples((prev) => [
        ...prev,
        { id, x: event.clientX - rect.left, y: event.clientY - rect.top, size },
      ]);

      const timer = window.setTimeout(() => {
        setRipples((prev) => prev.filter((ripple) => ripple.id !== id));
        timers.current = timers.current.filter((entry) => entry !== timer);
      }, 650);
      timers.current.push(timer);
    },
    [],
  );

  return (
    <Link
      href={RECALIBRATE_EVENT.href}
      className="rls-hero__cta"
      onPointerDown={handlePointerDown}
    >
      <span className="rls-hero__cta-ripples" aria-hidden="true">
        {ripples.map((ripple) => (
          <span
            key={ripple.id}
            className="rls-hero__cta-ripple"
            style={{
              left: ripple.x,
              top: ripple.y,
              width: ripple.size,
              height: ripple.size,
            }}
          />
        ))}
      </span>
      Explore the summit
    </Link>
  );
}
