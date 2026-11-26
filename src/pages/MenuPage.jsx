// Halaman menu katalog lengkap dengan fitur filter kategori dan pengambilan data dari backend.
import { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import CategoryFilter from '../components/CategoryFilter';
import ProductCard from '../components/ProductCard';
import Reveal from '../components/Reveals';
import { useProducts } from '../hooks/useProducts';
import SkeletonLoading from '../components/SkeletonLoading';

// Daftar opsi kategori produk
const categories = ['All Items', 'Tiramisu', 'Cheesecake', 'Other'];

function MenuPage() {
  // Pengambilan data produk dari backend melalui custom hook
  const { products, loading, error } = useProducts();
  const [activeCategory, setActiveCategory] = useState('All Items');

  // Logika penyaringan produk berdasarkan kategori yang dipilih
  const filteredProducts = activeCategory === 'All Items'
  ? products
  : activeCategory === 'Other'
    ? products.filter((p) => {
        const cat = (p.category || '').toLowerCase();
        return cat !== 'tiramisu' && cat !== 'cheesecake';
      })
    : products.filter((p) => (p.category || '').toLowerCase() === activeCategory.toLowerCase());

  return (
    <>
      <Navbar />
      <main>
        <section className="menu-hero">
          <div className="container">
            <h1>Our Menu</h1>
            <p>
              Discover our handcrafted selection of premium tiramisu and
              cheesecakes, baked fresh daily with love and the finest
              ingredients.
            </p>
          </div>
        </section>

        <section className="menu-list">
          <div className="container">
            {/* Filter kategori menu */}
            <CategoryFilter
              categories={categories}
              active={activeCategory}
              onSelect={setActiveCategory}
            />

            {/* Tampilan skeleton saat loading dan pesan error saat fetch backend gagal */}
            {loading && <SkeletonLoading count={5} />}
            {error && <p className="status">Gagal memuat menu ({error}). Coba lagi nanti.</p>}

            {/* Render grid produk hasil filter */}
            {!loading && !error && (
              <div className="bakes__grid" key={activeCategory}>
                {filteredProducts.map((product, index) => (
                  <Reveal key={product.id} delay={(index % 3) * 100}>
                    <ProductCard {...product} />
                  </Reveal>
                ))}
              </div>
            )}
          </div>
        </section>

        <section className="menu-banner">
          <p>Baked with Love</p>
        </section>
      </main>
      <Footer />
    </>
  );
}

export default MenuPage;
