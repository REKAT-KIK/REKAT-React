import React, { useEffect, useState } from 'react';
import axios from 'axios';
import ProductCard from './ProductCard';

export default function KatalogMakanan() {
    const [produk, setProduk] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Mengambil data dari API Laravel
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

    if (loading) return <p>Memuat katalog makanan...</p>;

    return (
        <div className="catalog-section" style={{ padding: '24px' }}>
            <h2>Katalog Makanan</h2>
            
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