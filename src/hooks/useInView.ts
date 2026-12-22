import { useState, useEffect, type RefObject } from 'react';

interface InViewOptions {
  rootMargin?: string;
  threshold?: number;
}

export function useInView(
  elementRef: RefObject<Element>,
  { rootMargin, threshold = 0 }: InViewOptions = {}
): boolean {
  const [isInView, setIsInView] = useState(false);

  // Depends on the option values, not the options object, so callers can pass
  // an inline literal without reconnecting the observer on every render
  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { rootMargin, threshold }
    );
    observer.observe(element);

    return () => observer.disconnect();
  }, [elementRef, rootMargin, threshold]);

  return isInView;
}

// Slide-up reveal shared by the cards that fade in as their section scrolls in
export function revealClasses(isVisible: boolean): string {
  return `transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`;
}
