import { useState, useEffect, useCallback } from 'react';
import { Route, Routes } from 'react-router';
import { Toast } from '@heroui/react';
import Home from './pages/Home';
import MovieDetail from './pages/MovieDetail';
import Navbar from './components/Navbar';
import { SearchModal } from './components/SearchModal';

function App() {
  const [searchOpen, setSearchOpen] = useState(false);

  const openSearch = useCallback(() => setSearchOpen(true), []);
  const closeSearch = useCallback(() => setSearchOpen(false), []);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, []);

  return (
    <div className="min-h-screen">
      <Toast.Provider />
      <SearchModal isOpen={searchOpen} onClose={closeSearch} />
      <div className="max-w-7xl mx-auto px-6">
        <Navbar onSearchOpen={openSearch} />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/movies/:imdbId" element={<MovieDetail />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
