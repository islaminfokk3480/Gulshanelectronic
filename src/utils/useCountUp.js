import { useState, useEffect, useRef } from 'react';

/**
 * useCountUp — animates a number from 0 to target when element enters viewport
 * @param {number} target — the final value
 * @param {number} duration — animation duration in ms (default 2000)
 * @param {boolean} trigger — external trigger (default uses IntersectionObserver)
 */
export function useCountUp(target, duration = 2000, trigger = null) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (trigger !== null) {
      if (trigger) setStarted(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) setStarted(true);
      },
      { threshold: 0.4 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [trigger, started]);

  useEffect(() => {
    if (!started) return;
    let startTime = null;
    const startVal = 0;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      // Ease out expo
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setCount(Math.floor(eased * (target - startVal) + startVal));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [started, target, duration]);

  return { count, ref };
}
