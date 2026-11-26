// Konfigurasi bundler Vite untuk proyek React.
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  // Plugin React untuk kompilasi JSX dan Fast Refresh
  plugins: [react()],
})

