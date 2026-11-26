// Komponen katalog makanan yang mengambil dan menampilkan produk langsung dari endpoint backend.
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import ProductCard from './ProductCard';

export default function KatalogMakanan() {
    // State penyimpanan daftar produk dan status loading
    const [produk, setProduk] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Request HTTP GET ke backend Laravel untuk mengambil data produk
        axios.get('http://127.0.0.1:8000/api/produk')
            .then(response => {
                setProduk(response.data.data);
                setLoading(false);
            })
            .catch(error => {
                console.error('Gagal mengambil data:', error);
                setLoading(false);
            });
    }, []);

    // Indikator loading saat data masih diproses
    if (loading) return <p>Memuat katalog makanan...</p>;

    return (
        <div className="catalog-section" style={{ padding: '24px' }}>
            <h2>Katalog Makanan</h2>
            
            {/* Grid display untuk me-render setiap item produk */}
            <div className="catalog-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px', marginTop: '16px' }}>
                {produk.map(item => (
                    <ProductCard 
                        key={item.id}
                        name={item.nama}
                        desc={item.deskripsi}
                        price={item.harga}
                        badge={item.badge || 'Terlaris'}
                        image={item.image}
                    />
                ))}
            </div>
        </div>
    );
}
