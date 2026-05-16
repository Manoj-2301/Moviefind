import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useRef, KeyboardEvent } from 'react';
import MovieCard from './MovieCard';
import { Movie } from '../types';

interface ScrollableRowProps {
  title: string;
  movies: Movie[];
  className?: string;
}

export default function ScrollableRow({ title, movies, className = "" }: ScrollableRowProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth : scrollLeft + clientWidth;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      scroll('left');
    }
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      scroll('right');
    }
  };

  return (
    <div 
      className={`py-8 group focus-within:ring-2 focus-within:ring-brand/20 outline-none ${className}`}
      onKeyDown={handleKeyDown}
      tabIndex={0}
    >
      {title && (
        <div className="flex items-center justify-between mb-6 md:mb-8 px-6 lg:px-12">
          <h2 className="text-lg md:text-xl font-bold text-white uppercase tracking-tighter flex items-center gap-3">
            <span className="w-1.5 h-5 md:h-6 bg-brand block"></span>
            {title}
          </h2>
          <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <button 
              onClick={() => scroll('left')}
              className="p-2 rounded-full glass hover:bg-brand hover:text-black transition-all"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button 
              onClick={() => scroll('right')}
              className="p-2 rounded-full glass hover:bg-brand hover:text-black transition-all"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      <div 
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto px-6 lg:px-12 hide-scrollbar pb-4 scroll-smooth"
      >
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
}
