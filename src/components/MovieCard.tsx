import { motion } from 'motion/react';
import { Star, Play, Bookmark } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Movie } from '../types';
import React from 'react';
import { useWatchlist } from '../context/WatchlistContext';

interface MovieCardProps {
  movie: Movie;
  key?: React.Key;
}

export default function MovieCard({ movie }: MovieCardProps) {
  const { isInWatchlist, addToWatchlist, removeFromWatchlist } = useWatchlist();
  const saved = isInWatchlist(movie.id);

  const toggleWatchlist = (e: React.MouseEvent) => {
    e.preventDefault();
    if (saved) {
      removeFromWatchlist(movie.id);
    } else {
      addToWatchlist(movie);
    }
  };

  return (
    <Link to={`/movie/${movie.id}`}>
      <motion.div
        whileHover={{ scale: 1.05 }}
        className="relative group min-w-[160px] md:min-w-[240px] aspect-[2/3] rounded-xl overflow-hidden glass border-white/10"
      >
        <img
          src={movie.posterUrl}
          alt={movie.title}
          className="w-full h-full object-cover transition-transform duration-500"
          referrerPolicy="no-referrer"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
          <button 
            onClick={toggleWatchlist}
            className={`absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center transition-all ${saved ? 'bg-brand text-white shadow-[0_0_10px_rgba(229,9,20,0.5)]' : 'bg-black/40 text-white/60 hover:text-white hover:bg-black/60'}`}
          >
            <Bookmark className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
          </button>

          <p className="text-xs font-bold text-white uppercase tracking-tight line-clamp-1 mb-0.5">{movie.title}</p>
          <div className="flex items-center gap-2 mb-2">
            <p className="text-[10px] text-white/60">{movie.year}</p>
            <div className="flex items-center gap-0.5 text-yellow-400">
              <Star className="w-2.5 h-2.5 fill-current" />
              <span className="text-[10px] font-bold">{movie.rating}</span>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-1 mb-3">
            {(movie.platforms || []).sort((a, b) => (b.isSponsored ? 1 : 0) - (a.isSponsored ? 1 : 0)).map((p, i) => (
              <div 
                key={i} 
                className={`text-[8px] md:text-[10px] px-2 py-0.5 rounded border flex items-center gap-1 transition-colors ${p.isSponsored ? 'border-brand bg-brand/20 text-white font-black' : 'border-white/20 bg-black/60 text-white/80'}`} 
                title={p.name}
              >
                {p.isSponsored && <span className="w-1 h-1 bg-white rounded-full animate-pulse" />}
                {p.name}
              </div>
            ))}
          </div>

          <button className="w-full bg-brand text-white text-[10px] font-bold py-2 rounded glow-hover transition-all">
            VIEW DETAILS
          </button>
        </div>
      </motion.div>
    </Link>
  );
}
