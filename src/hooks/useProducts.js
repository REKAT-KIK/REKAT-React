// Custom hook untuk mengambil data produk dari API backend.
import { useEffect, useState } from 'react';
import axios from 'axios';

// Base URL endpoint backend dari environment variable atau fallback localhost
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

export function useProducts() {
  // State manajemen produk, indikator loading, dan error pesan
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Fungsi asynchronous untuk request HTTP GET ke endpoint backend
    const fetchProducts = async () => {
      try {
        setLoading(true);
        
        // Mengambil daftar produk dari backend
        const response = await axios.get(`${API_BASE_URL}/api/products`);

        // Menyimpan data produk ke state
        setProducts(response.data.data || response.data);
      } catch (err) {
        console.error('Error fetching products:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    
    fetchProducts();
  }, []);

  return { products, loading, error };
}
