// Komponen utama aplikasi yang mengatur navigasi rute dan utilitas layout global.
import { Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePages';
import MenuPage from './pages/MenuPage';
import ScrollToHash from './components/ScrollToHash';
import ScrollProgressBar from './components/ProgressionBar';

function App() {
  return (
    <>
      {/* Indikator scroll progres dan navigasi otomatis ke anchor link */}
      <ScrollProgressBar />
      <ScrollToHash />

      {/* Definisi rute halaman aplikasi */}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/menu" element={<MenuPage />} />
      </Routes>
    </>
  );
}

export default App;
