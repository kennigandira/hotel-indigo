'use client';

import { useEffect, useRef, useState } from 'react';

interface ParallaxOptions {
  speed?: number;
  direction?: 'up' | 'down';
}

export function useParallax(options: ParallaxOptions = {}) {
  const { speed = 0.15, direction = 'up' } = options;
  const elementRef = useRef<HTMLDivElement>(null);
  const [translateY, setTranslateY] = useState(0);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    let rafId: number;
    let isVisible = false;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isVisible = entry.isIntersecting;
          if (!isVisible) {
            cancelAnimationFrame(rafId);
          }
        });
      },
      { threshold: 0, rootMargin: '100px' }
    );

    const handleScroll = () => {
      if (!isVisible || !element) {
        return;
      }

      const rect = element.getBoundingClientRect();
      const elementTop = rect.top;
      const elementHeight = rect.height;
      const windowHeight = window.innerHeight;

      const elementCenter = elementTop + elementHeight / 2;
      const viewportCenter = windowHeight / 2;
      const distanceFromCenter = elementCenter - viewportCenter;

      const multiplier = direction === 'up' ? -1 : 1;
      const offset = distanceFromCenter * speed * multiplier;

      setTranslateY(offset);

      rafId = requestAnimationFrame(handleScroll);
    };

    observer.observe(element);

    const onScroll = () => {
      if (isVisible) {
        rafId = requestAnimationFrame(handleScroll);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    handleScroll();

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(rafId);
    };
  }, [speed, direction]);

  return {
    ref: elementRef,
    style: {
      transform: `translateY(${translateY}px)`,
    },
  };
}
