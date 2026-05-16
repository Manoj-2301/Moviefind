import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import MovieDetails from './pages/MovieDetails';
import Browse from './pages/Browse';
import CastDetails from './pages/CastDetails';
import SearchPage from './pages/Search';
import WatchlistPage from './pages/Watchlist';
import Sponsorship from './pages/Sponsorship';
import ScrollToTop from './components/ScrollToTop';
import SmoothScroll from './components/SmoothScroll';
import { AnimatePresence } from 'motion/react';
import { WatchlistProvider } from './context/WatchlistContext';
import { RatingProvider } from './context/RatingContext';
import { AuthProvider } from './context/AuthContext';
import { HelmetProvider } from 'react-helmet-async';

export default function App() {
  return (
    <HelmetProvider>
      <AuthProvider>
        <RatingProvider>
          <WatchlistProvider>
          <BrowserRouter>
            <ScrollToTop />
            <SmoothScroll />
            <AnimatePresence mode="wait">
              <Routes>
                <Route path="/" element={<Layout />}>
                  <Route index element={<Home />} />
                  <Route path="movie/:id" element={<MovieDetails />} />
                  <Route path="cast/:id" element={<CastDetails />} />
                  <Route path="browse" element={<Browse />} />
                  <Route path="search" element={<SearchPage />} />
                  <Route path="watchlist" element={<WatchlistPage />} />
                  <Route path="sponsorship" element={<Sponsorship />} />
                </Route>
              </Routes>
            </AnimatePresence>
          </BrowserRouter>
        </WatchlistProvider>
      </RatingProvider>
    </AuthProvider>
  </HelmetProvider>
  );
}
