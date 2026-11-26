// Komponen wrapper untuk memicu animasi transisi reveal saat elemen masuk ke viewport.
import { useInView } from '../hooks/useInView';

function Reveal({ children, delay = 0, className = '' }) {
  // Hook pendeteksi keterlihatan elemen di layar
  const [ref, inView] = useInView();

  return (
    <div
      ref={ref}
      className={`reveal ${inView ? 'reveal--visible' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

export default Reveal;
