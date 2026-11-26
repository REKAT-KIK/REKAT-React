// Komponen utilitas navigasi untuk mengarahkan scroll ke elemen hash atau ke puncak halaman saat rute berubah.
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

function ScrollToHash() {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    // Jika terdapat hash pada URL, scroll ke elemen target
    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView();
        return;
      }
    }
    // Jika rute baru tanpa hash, kembalikan scroll ke posisi teratas
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash, key]);

  return null;
}

export default ScrollToHash;
