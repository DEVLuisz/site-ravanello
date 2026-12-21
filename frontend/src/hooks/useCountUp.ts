import { useEffect, useRef, useState } from "react";

interface Options {
  end: number;
  duration?: number;
  decimals?: number;
  start?: number;
}

/**
 * Animates a number from `start` to `end` once the element enters the viewport.
 * Returns [ref, value] — attach ref to the element you want to observe.
 */
export function useCountUp({ end, duration = 1800, decimals = 0, start = 0 }: Options) {
  const ref = useRef<HTMLElement | null>(null);
  const [value, setValue] = useState(start);
  const hasRun = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasRun.current) {
            hasRun.current = true;
            const startTime = performance.now();
            const tick = (now: number) => {
              const progress = Math.min((now - startTime) / duration, 1);
              // easeOutCubic
              const eased = 1 - Math.pow(1 - progress, 3);
              const current = start + (end - start) * eased;
              setValue(current);
              if (progress < 1) requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
          }
        });
      },
      { threshold: 0.4 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [end, duration, start]);

  const display = decimals > 0 ? value.toFixed(decimals) : Math.round(value).toString();

  return [ref, display] as const;
}
