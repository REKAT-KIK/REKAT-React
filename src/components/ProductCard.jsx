// Komponen kartu produk untuk menampilkan detail menu, badge, harga, gambar fallback, dan efek 3D tilt.
import { memo } from "react";
import { useTilt } from "../hooks/useTilt";

// Gambar fallback jika URL gambar produk tidak ditemukan atau gagal dimuat
const FALLBACK_IMAGE = "/images/tiramisu.jpg";

// Normalisasi URL gambar dari berbagai kemungkinan properti backend/lokal
function resolveImageUrl(props) {
  let image = props.image || props.img || props.foto_produk || FALLBACK_IMAGE;
  if (image && !image.startsWith("http") && !image.startsWith("/")) {
    image = `/images/${image}`;
  }
  return image;
}

const ProductCard = memo(function ProductCard(props) {
  // Hook interaktif efek kemiringan kartu (3D tilt) saat kursor mouse bergerak
  const tilt = useTilt();

  // Ekstraksi data produk dari props
  const name = props.name || props.nama || props.nama_produk || "Menu";
  const desc = props.desc || props.description || props.deskripsi;
  const rawPrice = props.price ?? props.harga ?? 0;
  const numPrice = Number(rawPrice);
  const badge = props.badge;
  const image = resolveImageUrl(props);

  return (
    <article
      className="card"
      ref={tilt.ref}
      onMouseMove={tilt.onMouseMove}
      onMouseLeave={tilt.onMouseLeave}
    >
      {/* Media gambar produk dan badge status */}
      <div className="card__media">
        {badge && <span className="card__badge">{badge}</span>}
        <img
          src={image}
          alt={name}
          loading="lazy"
          decoding="async"
          onError={(e) => {
            // Fallback otomatis saat gambar gagal dimuat
            console.warn(`[ProductCard] Gambar gagal dimuat untuk "${name}":`, image);
            e.currentTarget.onerror = null;
            e.currentTarget.src = FALLBACK_IMAGE;
          }}
        />
      </div>

      {/* Informasi teks nama, harga, dan deskripsi */}
      <div className="card__body">
        <div className="card__row">
          <h3>{name}</h3>
          <span className="card__price">
            {!isNaN(numPrice) && numPrice > 0 ? `${numPrice / 1000}k` : "-"}
          </span>
        </div>
        {desc && <p>{desc}</p>}
      </div>
    </article>
  );
});

export default ProductCard;
