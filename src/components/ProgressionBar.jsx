// Komponen indikator progres scroll halaman yang tampil di bagian atas layar.
import { useEffect, useState } from "react";


function ScrollProgressBar() {
    // State persentase scroll (0 - 100)
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        // Kalkulasi persentase posisi scroll terhadap total tinggi dokumen
        function onScroll() {
            const scrollTop = window.scrollY;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            setProgress(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0);
        }
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll);
        return () => {
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onScroll);
        };
    }, []);

    return (
        <div className="scroll-progress" aria-hidden="true">
            {/* Lebar progress bar diperbarui dinamis sesuai scroll */}
            <div className="scroll-progress__bar" style={{ width: `${progress}%` }} />
        </div>
    );
}

export default ScrollProgressBar;
