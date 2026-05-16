import { motion, AnimatePresence } from 'motion/react';
import FilterBar from '../components/FilterBar';
import SearchBar from '../components/SearchBar';
import MovieCard from '../components/MovieCard';
import SEO from '../components/SEO';
import { useState, useEffect, useMemo } from 'react';
import { ChevronLeft, ChevronRight, Loader2 } from 'lucide-react';
import ErrorMessage from '../components/ErrorMessage';
import { Movie } from '../types';
import { searchMovies, getTrendingMovies, getMoviesByGenre } from '../services/tmdbService';

const ITEMS_PER_PAGE = 20;

const GENRE_MAP: Record<string, number> = {
  "Action": 28,
  "Adventure": 12,
  "Animation": 16,
  "Comedy": 35,
  "Crime": 80,
  "Documentary": 99,
  "Drama": 18,
  "Family": 10751,
  "Fantasy": 14,
  "History": 36,
  "Horror": 27,
  "Music": 10402,
  "Mystery": 9648,
  "Romance": 10749,
  "Sci-Fi": 878,
  "TV Movie": 10770,
  "Thriller": 53,
  "War": 10752,
  "Western": 37
};

export default function Browse() {
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [genre, setGenre] = useState("All");
  const [rating, setRating] = useState<number | null>(null);
  const [yearRange, setYearRange] = useState<[number, number] | null>(null);
  const [platforms, setPlatforms] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState("popularity");
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(false);
  const [movies, setMovies] = useState<Movie[]>([]);

  useEffect(() => {
    const loadMovies = async () => {
      setIsLoading(true);
      setError(false);
      try {
        let results: Movie[] = [];
        if (search) {
          results = await searchMovies(search);
        } else if (genre !== "All" && GENRE_MAP[genre]) {
          results = await getMoviesByGenre(GENRE_MAP[genre]);
        } else {
          results = await getTrendingMovies();
        }

        let filtered = results.filter(m => {
          const matchRating = !rating || m.rating >= rating;
          const matchYear = !yearRange || (m.year >= yearRange[0] && m.year <= yearRange[1]);
          const matchPlatform = platforms.length === 0 || 
                               m.platforms?.some(p => platforms.includes(p.name));
          return matchRating && matchYear && matchPlatform;
        });

        // Apply Sorting
        filtered = filtered.sort((a, b) => {
          let valA: any = a[sortBy as keyof Movie] || 0;
          let valB: any = b[sortBy as keyof Movie] || 0;
          
          if (sortBy === 'popularity') {
            // Popularity isn't directly in the types, but we'll assume trending order for now
            // or just use rating as proxy if popularity not present.
            // Actually mapTmdbMovie doesn't include popularity but trending results are sorted by it.
            return 0; 
          }

          if (valA < valB) return sortOrder === 'asc' ? -1 : 1;
          if (valA > valB) return sortOrder === 'asc' ? 1 : -1;
          return 0;
        });

        setMovies(filtered);
        setCurrentPage(1);
      } catch (err) {
        console.error('Error loading browse movies:', err);
        setError(true);
      } finally {
        setIsLoading(false);
      }
    };

    const timer = setTimeout(loadMovies, 500);
    return () => clearTimeout(timer);
  }, [search, genre, rating, yearRange, platforms, sortBy, sortOrder]);

  const totalPages = Math.ceil(movies.length / ITEMS_PER_PAGE);
  const currentMovies = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return movies.slice(start, start + ITEMS_PER_PAGE);
  }, [movies, currentPage]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const retry = () => {
    setError(false);
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 800);
  };

  if (error) return <div className="pt-20"><ErrorMessage onRetry={retry} /></div>;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="container mx-auto px-6 lg:px-12 max-w-7xl py-12"
    >
      <SEO 
        title="Browse Movies - StreamFind Library"
        description="Explore hundreds of movies in our library. Filter by genre, rating, and year to find exactly what you want to watch next."
      />
      <div className="flex flex-col gap-12 mb-16">
        <div>
          <h1 className="text-4xl md:text-7xl font-black text-white mb-4 uppercase tracking-tighter">Browse Library</h1>
          <p className="text-white/40 max-w-xl text-base md:text-lg">Discover your next obsession. Filter through our curated collection of cinematic masterpieces.</p>
        </div>

        <div className="flex flex-col gap-8 bg-surface/30 p-8 rounded-3xl border border-white/5 backdrop-blur-sm">
           <SearchBar 
             value={search} 
             onChange={(val) => { setSearch(val); setCurrentPage(1); }} 
             placeholder="Filter by title or genre..." 
             className="max-w-xl" 
           />
           <FilterBar 
             onGenreChange={(g) => { setGenre(g); setCurrentPage(1); }}
             onRatingChange={(r) => { setRating(r); setCurrentPage(1); }}
             onYearChange={(y) => { setYearRange(y); setCurrentPage(1); }}
             onPlatformChange={(p) => { setPlatforms(p); setCurrentPage(1); }}
             onSortChange={(s, o) => { setSortBy(s); setSortOrder(o); setCurrentPage(1); }}
             activeGenre={genre}
             activeRating={rating}
             activeYearRange={yearRange}
             selectedPlatforms={platforms}
             sortBy={sortBy}
             sortOrder={sortOrder}
             totalResults={movies.length}
           />
        </div>
      </div>

      {isLoading ? (
        <div className="flex flex-col items-center justify-center py-40 gap-4">
          <Loader2 className="w-12 h-12 text-brand animate-spin" />
          <p className="text-white/40 font-black uppercase tracking-widest text-xs">Curating Library...</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8">
           <AnimatePresence>
             {currentMovies.map(movie => (
               <MovieCard key={movie.id} movie={movie} />
             ))}
           </AnimatePresence>
           
           {movies.length === 0 && (
             <div className="col-span-full py-20 text-center">
               <div className="text-brand text-6xl mb-6 font-display font-black">404</div>
               <h3 className="text-2xl font-bold text-white mb-2 uppercase">No Movies Found</h3>
               <p className="text-white/40 max-w-sm mx-auto">Try adjusting your search or filters. We couldn't find any matches for your current selection.</p>
               <button 
                 onClick={() => {
                   setSearch("");
                   setGenre("All");
                   setRating(null);
                   setYearRange(null);
                   setPlatforms([]);
                 }}
                 className="mt-8 text-brand font-black text-xs uppercase tracking-widest hover:underline"
               >
                 Reset All Filters
               </button>
             </div>
           )}
        </div>
      )}

      {/* Pagination Controls */}
      {!isLoading && totalPages > 1 && (
        <div className="mt-20 flex flex-col md:flex-row items-center justify-between gap-8 py-8 border-t border-white/5">
          <div className="text-sm font-bold text-white/40 uppercase tracking-widest">
            Showing {(currentPage - 1) * ITEMS_PER_PAGE + 1} to {Math.min(currentPage * ITEMS_PER_PAGE, movies.length)} of {movies.length} movies
          </div>
          
          <div className="flex items-center gap-4">
            <button
              disabled={currentPage === 1}
              onClick={() => handlePageChange(currentPage - 1)}
              className="w-12 h-12 rounded-xl glass flex items-center justify-center disabled:opacity-30 disabled:cursor-not-allowed hover:bg-white/10 transition-all border border-white/5"
            >
              <ChevronLeft className="w-6 h-6 text-white" />
            </button>
            
            <div className="flex items-center gap-2">
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                // Show a window of pages around current page
                let pageNum = currentPage;
                if (currentPage <= 3) pageNum = i + 1;
                else if (currentPage >= totalPages - 2) pageNum = totalPages - 4 + i;
                else pageNum = currentPage - 2 + i;
                
                if (pageNum < 1 || pageNum > totalPages) return null;

                return (
                  <button
                    key={pageNum}
                    onClick={() => handlePageChange(pageNum)}
                    className={`w-12 h-12 rounded-xl font-bold text-sm transition-all ${currentPage === pageNum ? 'bg-brand text-white shadow-lg shadow-brand/20' : 'bg-white/5 text-white/40 hover:bg-white/10'}`}
                  >
                    {pageNum}
                  </button>
                );
              })}
            </div>

            <button
              disabled={currentPage === totalPages}
              onClick={() => handlePageChange(currentPage + 1)}
              className="w-12 h-12 rounded-xl glass flex items-center justify-center disabled:opacity-30 disabled:cursor-not-allowed hover:bg-white/10 transition-all border border-white/5"
            >
              <ChevronRight className="w-6 h-6 text-white" />
            </button>
          </div>
        </div>
      )}
    </motion.div>
  );
}
