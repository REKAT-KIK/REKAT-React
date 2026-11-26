// Custom hook untuk mendeteksi apakah posisi scroll window telah melebihi batas threshold tertentu.
import { useEffect, useState } from 'react';

export function useScrolled(threshold = 10) {
  // State penanda apakah scroll telah melewati batas threshold
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > threshold);
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [threshold]);

  return scrolled;
}
