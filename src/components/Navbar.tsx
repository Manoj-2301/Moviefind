import { Link } from 'react-router-dom';
import { Search, Play, Users, Globe, Menu as MenuIcon, X, Bookmark, LogIn, LogOut, User as UserIcon, Shield } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { useWatchlist } from '../context/WatchlistContext';
import { useAuth } from '../context/AuthContext';
import GlobalSearch from './GlobalSearch';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { watchlist } = useWatchlist();
  const { user, loginWithGoogle, logout } = useAuth();
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/5 px-4 md:px-8 py-4 flex items-center justify-between h-16">
      <Link to="/" className="flex items-center gap-2 group">
        <span className="text-xl md:text-2xl font-black tracking-tighter text-brand">
          STREAMFIND
        </span>
      </Link>

      {/* Desktop Links */}
      <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white/70">
        <Link to="/" className="text-white hover:text-brand transition-colors">Home</Link>
        <Link to="/browse" className="hover:text-brand transition-colors">Browse</Link>
        <Link to="/watchlist" className="flex items-center gap-2 hover:text-brand transition-colors">
          Watchlist {watchlist.length > 0 && <span className="text-[10px] bg-brand text-white px-1.5 py-0.5 rounded-full font-black leading-none">{watchlist.length}</span>}
        </Link>
        <Link to="/search" className="flex items-center gap-2 hover:text-brand transition-colors">
          Search
        </Link>
      </div>

      <div className="flex items-center gap-3 md:gap-6">
        <GlobalSearch />
        
        <div className="hidden md:flex items-center gap-4">
          {user ? (
            <div className="relative">
              <button 
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="flex items-center gap-2 border border-white/10 p-1 pr-3 rounded-full hover:bg-white/5 transition-colors"
              >
                <img src={user.photoURL || ''} alt="" className="w-8 h-8 rounded-full border border-white/20" referrerPolicy="no-referrer" />
                <span className="text-xs font-bold text-white/80">{user.displayName?.split(' ')[0]}</span>
              </button>

              <AnimatePresence>
                {showProfileMenu && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute top-full right-0 mt-2 w-48 glass-dark border border-white/10 rounded-lg p-2 shadow-2xl"
                  >
                    <Link 
                      to="/profile"
                      onClick={() => setShowProfileMenu(false)}
                      className="w-full flex items-center gap-2 px-3 py-2 rounded text-sm text-white/70 hover:bg-white/10 hover:text-brand transition-all"
                    >
                      <UserIcon className="w-4 h-4" /> My Profile
                    </Link>
                    {user.email === 'mt398401@gmail.com' && (
                      <Link 
                        to="/admin"
                        onClick={() => setShowProfileMenu(false)}
                        className="w-full flex items-center gap-2 px-3 py-2 rounded text-sm text-white/70 hover:bg-white/10 hover:text-brand transition-all"
                      >
                        <Shield className="w-4 h-4" /> Admin Hub
                      </Link>
                    )}
                    <button 
                      onClick={() => {
                        logout();
                        setShowProfileMenu(false);
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 rounded text-sm text-white/70 hover:bg-white/10 hover:text-brand transition-all"
                    >
                      <LogOut className="w-4 h-4" /> Sign Out
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={loginWithGoogle}
              className="bg-brand text-white px-4 py-2 rounded text-xs font-black flex items-center gap-2"
            >
              <LogIn className="w-4 h-4" /> SIGN IN
            </motion.button>
          )}

          <Link to="/sponsorship">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="border border-white/30 px-3 md:px-4 py-1.5 md:py-2 rounded text-[10px] md:text-xs font-semibold hover:bg-white hover:text-black transition-colors uppercase tracking-widest"
            >
              PARTNER WITH US
            </motion.button>
          </Link>
        </div>
        
        {/* Mobile menu toggle */}
        <button 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden text-white hover:text-brand transition-colors"
        >
          {isMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-16 left-0 right-0 glass-dark border-b border-white/10 p-6 flex flex-col gap-6 md:hidden z-40"
          >
            {user && (
              <div className="flex items-center gap-3 border-b border-white/10 pb-4">
                <img src={user.photoURL || ''} alt="" className="w-10 h-10 rounded-full border border-white/20" referrerPolicy="no-referrer" />
                <div>
                  <p className="text-white font-bold">{user.displayName}</p>
                  <p className="text-white/40 text-xs">{user.email}</p>
                </div>
              </div>
            )}

            <Link 
              to="/profile" 
              onClick={() => setIsMenuOpen(false)}
              className="text-white font-bold text-lg hover:text-brand transition-colors"
            >
              My Profile
            </Link>
            {user?.email === 'mt398401@gmail.com' && (
              <Link 
                to="/admin" 
                onClick={() => setIsMenuOpen(false)}
                className="text-white font-bold text-lg hover:text-brand transition-colors"
              >
                Admin Hub
              </Link>
            )}
            <Link 
              to="/" 
              onClick={() => setIsMenuOpen(false)}
              className="text-white font-bold text-lg hover:text-brand transition-colors"
            >
              Home
            </Link>
            <Link 
              to="/browse" 
              onClick={() => setIsMenuOpen(false)}
              className="text-white font-bold text-lg hover:text-brand transition-colors"
            >
              Browse
            </Link>
            <Link 
              to="/watchlist" 
              onClick={() => setIsMenuOpen(false)}
              className="text-white font-bold text-lg hover:text-brand transition-colors flex items-center justify-between"
            >
              Watchlist
              {watchlist.length > 0 && <span className="bg-brand text-white px-2 py-0.5 rounded-full text-xs font-black">{watchlist.length}</span>}
            </Link>
            <Link 
              to="/search" 
              onClick={() => setIsMenuOpen(false)}
              className="text-white font-bold text-lg hover:text-brand transition-colors"
            >
              Search
            </Link>
            
            <div className="pt-4 border-t border-white/10">
              {user ? (
                <button 
                  onClick={() => {
                    logout();
                    setIsMenuOpen(false);
                  }}
                  className="w-full flex items-center gap-2 font-bold text-white/60 hover:text-brand"
                >
                  <LogOut className="w-5 h-5" /> Sign Out
                </button>
              ) : (
                <button 
                  onClick={() => {
                    loginWithGoogle();
                    setIsMenuOpen(false);
                  }}
                  className="w-full bg-brand p-3 rounded font-black text-white flex items-center justify-center gap-2"
                >
                  <LogIn className="w-5 h-5" /> SIGN IN
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
