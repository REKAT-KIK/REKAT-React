// Inisialisasi client Supabase untuk koneksi dan operasi database.
import { createClient } from '@supabase/supabase-js';

// Konfigurasi koneksi database menggunakan URL dan API key dari environment variables
export const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY
);
