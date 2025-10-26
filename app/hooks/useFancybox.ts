import { useEffect, useRef } from 'react';
import { Fancybox } from '@fancyapps/ui';
import '@fancyapps/ui/dist/fancybox/fancybox.css';

/**
 * Custom React hook for Fancybox lightbox integration
 *
 * @param options - Fancybox configuration options
 * @returns A ref to attach to the container element
 *
 * @example
 * ```tsx
 * const fancyboxRef = useFancybox();
 *
 * return (
 *   <div ref={fancyboxRef}>
 *     <a data-fancybox="gallery" href="image1.jpg">
 *       <img src="thumb1.jpg" alt="Image 1" />
 *     </a>
 *   </div>
 * );
 * ```
 */
export function useFancybox(options: Record<string, unknown> = {}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const optionsRef = useRef(options);

  // Update options ref when options change
  useEffect(() => {
    optionsRef.current = options;
  }, [options]);

  useEffect(() => {
    const container = containerRef.current;

    if (container) {
      Fancybox.bind(container, '[data-fancybox]', optionsRef.current);

      return () => {
        Fancybox.unbind(container);
        Fancybox.close();
      };
    }
  }, []); // Empty dependency array - only runs on mount/unmount

  return containerRef;
}
