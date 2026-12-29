import { useEffect, useRef, useState } from 'react';

interface ReservedSpace {
  height: number;
  releaseAfter: number;
}

// Keep enough document height during collapse to avoid viewport clamping.
export const useScrollPreservation = () => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const [space, setSpace] = useState<ReservedSpace | null>(null);

  useEffect(() => {
    if (!space) return;
    const releaseWhenSafe = () => {
      if (Date.now() < space.releaseAfter || !wrapperRef.current || !cardRef.current) return;
      const extraSpace = Math.max(0, wrapperRef.current.offsetHeight - cardRef.current.offsetHeight);
      const naturalMaxScroll = Math.max(0, document.documentElement.scrollHeight - extraSpace - window.innerHeight);
      if (window.scrollY <= naturalMaxScroll + 1) setSpace(null);
    };
    const timer = window.setTimeout(releaseWhenSafe, Math.max(0, space.releaseAfter - Date.now()) + 20);
    window.addEventListener('scroll', releaseWhenSafe, { passive: true });
    window.addEventListener('resize', releaseWhenSafe);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('scroll', releaseWhenSafe);
      window.removeEventListener('resize', releaseWhenSafe);
    };
  }, [space]);

  const reserveSpace = (durationMs: number) => {
    if (window.scrollY === 0 || !wrapperRef.current) return;
    setSpace({ height: wrapperRef.current.offsetHeight, releaseAfter: Date.now() + durationMs });
  };

  return { wrapperRef, cardRef, reservedHeight: space?.height, reserveSpace };
};
