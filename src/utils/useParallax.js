import { useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

/**
 * useParallax — provides a parallax Y transform for a referenced element
 * @param {number} offset — pixel offset range (default 60)
 * @returns {{ ref, y }} — ref to attach to element, y motion value
 */
export function useParallax(offset = 60) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);
  return { ref, y };
}

/**
 * useParallaxWindow — global scroll parallax (not tied to a specific element)
 * @param {number[]} inputRange — scrollY range [start, end]
 * @param {number[]} outputRange — y transform output
 */
export function useParallaxWindow(inputRange = [0, 500], outputRange = [0, -80]) {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, inputRange, outputRange);
  return { y };
}
