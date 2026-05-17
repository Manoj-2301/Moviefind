import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from '../context/AuthContext';
import { useWatchlist } from '../context/WatchlistContext';
import { useRatings } from '../context/RatingContext';
import { 
  User as UserIcon, 
  Settings, 
  Heart, 
  Clock, 
  Star, 
  Film, 
  Tv, 
  Award,
  ChevronRight,
  LogOut,
  Calendar,
  Zap,
  Activity,
  History,
  Shield,
  Bell,
  Lock,
  Globe,
  Share2,
  Trash2,
  Move
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import MovieCard from '../components/MovieCard';
import { 
  Radar, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  Tooltip,
  Cell
} from 'recharts';

export default function Profile() {
  const { user, logout } = useAuth();
  const { watchlist } = useWatchlist();
  const { userRatings } = useRatings();
  const navigate = useNavigate();

  // Local State for interactive features
  const [bio, setBio] = useState("Exploring the infinite multiverse of cinema, one frame at a time. High-key addicted to neo-noirs.");
  const [isEditingBio, setIsEditingBio] = useState(false);
  const [publicProfile, setPublicProfile] = useState(true);
  const [notifs, setNotifs] = useState({ releases: true, platformExpiry: true });
  const [subscriptions, setSubscriptions] = useState([
    { id: 'netflix', name: "Netflix", logo: "N", active: true, color: "bg-red-600" },
    { id: 'disney', name: "Disney+", logo: "D", active: true, color: "bg-blue-600" },
    { id: 'prime', name: "Prime", logo: "P", active: false, color: "bg-cyan-500" },
    { id: 'hbo', name: "HBO Max", logo: "H", active: true, color: "bg-purple-600" },
  ]);

  // Mock data for new features
  const watchStats = { totalHours: 124, discovered: 89, streak: 14 };
  
  const genreData = [
    { genre: 'Sci-Fi', A: 120, fullMark: 150 },
    { genre: 'Action', A: 98, fullMark: 150 },
    { genre: 'Drama', A: 86, fullMark: 150 },
    { genre: 'Thriller', A: 99, fullMark: 150 },
    { genre: 'Comedy', A: 50, fullMark: 150 },
    { genre: 'Horror', A: 40, fullMark: 150 },
  ];

  const watchHistory = [
    { id: 1, title: "Interstellar", time: "2 hours ago", action: "Watched" },
    { id: 2, title: "The Bear", time: "Yesterday", action: "Searched" },
    { id: 3, title: "Dune: Part Two", time: "2 days ago", action: "Rated 5/5" },
  ];

  const topTen = watchlist.slice(0, 5); // Just using watchlist for demo

  // Dynamic Aura Backdrop Color logic
  const topGenre = 'Sci-Fi'; // Mocked derivation
  const getAuraColor = (genre: string) => {
    switch (genre) {
      case 'Sci-Fi': return 'from-purple-900/40 to-background';
      case 'Action': return 'from-red-900/40 to-background';
      case 'Drama': return 'from-orange-900/40 to-background';
      default: return 'from-brand/20 to-background';
    }
  };

  const getAvatarFrame = (level: number) => {
    if (level > 10) return "border-brand shadow-[0_0_30px_rgba(var(--color-brand),0.4)] ring-4 ring-brand/20";
    return "border-white/20";
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 text-center">
        <motion.div
           initial={{ opacity: 0, scale: 0.9 }}
           animate={{ opacity: 1, scale: 1 }}
           className="bg-surface/30 p-12 rounded-[40px] border border-white/5 max-w-md w-full"
        >
          <div className="w-20 h-20 bg-brand/10 rounded-full flex items-center justify-center mx-auto mb-8">
            <UserIcon className="w-10 h-10 text-brand" />
          </div>
          <h1 className="text-3xl font-black text-white mb-4 uppercase tracking-tight italic">Member Access Required</h1>
          <p className="text-white/40 mb-8 font-medium">Join the StreamFind community to track your cinematic journey, save favorites, and get personalized picks.</p>
          <button 
            onClick={() => navigate('/')}
            className="w-full bg-brand text-white py-4 rounded-2xl font-black text-xs tracking-widest uppercase hover:scale-105 transition-all shadow-lg shadow-brand/20"
          >
            Back to Home
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-white selection:bg-brand/30">
      {/* 1. Identity & Visuals: Aura Header */}
      <div className={`h-[55vh] relative overflow-hidden transition-colors duration-1000 bg-gradient-to-b ${getAuraColor(topGenre)}`}>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10" />
        
        <div className="absolute inset-0 overflow-hidden">
           <motion.div 
             animate={{ scale: [1, 1.1, 1] }}
             transition={{ duration: 20, repeat: Infinity }}
             className="w-full h-full opacity-40 blur-3xl bg-brand/10 absolute -top-1/2 -left-1/4 rounded-full" 
           />
        </div>

        <div className="absolute bottom-0 left-0 right-0 z-20 px-6 md:px-12 pb-20">
          <div className="container mx-auto max-w-7xl">
            <div className="flex flex-col md:flex-row items-end gap-8 md:gap-12">
              {/* Avatar with dynamic frame */}
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="relative group shrink-0"
              >
                <div className={`w-36 h-36 md:w-56 md:h-56 rounded-[48px] overflow-hidden border-[6px] transition-all p-1 bg-surface ${getAvatarFrame(12)}`}>
                  <img 
                    src={user.photoURL || ""} 
                    className="w-full h-full rounded-[40px] object-cover"
                    alt={user.displayName || ""} 
                    referrerPolicy="no-referrer"
                  />
                </div>
                <motion.div 
                  whileHover={{ scale: 1.1 }}
                  className="absolute -bottom-4 -right-4 w-12 h-12 bg-brand rounded-2xl flex items-center justify-center shadow-xl cursor-help"
                  title="Level 12: Film Legend"
                >
                  <Award className="w-6 h-6 text-white" />
                </motion.div>
              </motion.div>

              <div className="flex-1 space-y-4">
                <div className="flex items-center gap-3">
                  <span className="text-brand font-black text-[10px] tracking-[0.2em] uppercase bg-brand/10 px-3 py-1 rounded-full">
                    Platinum Member
                  </span>
                  <div className="flex items-center gap-1 text-white/40 text-[10px] font-black uppercase tracking-widest">
                    <Zap className="w-3 h-3 text-brand" /> {watchStats.streak} Day Streak
                  </div>
                </div>

                <div>
                  <h1 className="text-5xl md:text-8xl font-black tracking-tighter uppercase italic leading-[0.8] mb-4">
                    {user.displayName}
                  </h1>
                  
                  {/* Bio & Glowing Tags */}
                  <div className="max-w-2xl">
                    {isEditingBio ? (
                      <textarea 
                        autoFocus
                        onBlur={() => setIsEditingBio(false)}
                        value={bio}
                        onChange={(e) => setBio(e.target.value)}
                        className="w-full bg-black/40 border border-brand/50 rounded-xl p-3 text-sm text-white/80 outline-none h-24 ring-4 ring-brand/5"
                      />
                    ) : (
                      <p 
                        onClick={() => setIsEditingBio(true)}
                        className="text-white/60 font-medium text-lg leading-relaxed hover:text-white transition-colors cursor-text group"
                      >
                        {bio} <Settings className="w-3 h-3 inline opacity-0 group-hover:opacity-100 mb-1" />
                      </p>
                    )}

                    <div className="flex flex-wrap gap-2 mt-6">
                      {['Neo-Noir', 'Cyberpunk', 'Post-Apocalyptic', 'Synthwave'].map((tag) => (
                        <span key={tag} className="px-4 py-2 rounded-full bg-surface/20 border border-white/10 text-[10px] font-black uppercase tracking-tight text-white/40 hover:text-brand hover:border-brand/40 hover:shadow-[0_0_15px_rgba(var(--color-brand),0.2)] transition-all cursor-default">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex md:flex-col gap-3 shrink-0">
                <button className="bg-white text-black px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-brand hover:text-white transition-all shadow-xl">
                  Edit Layout
                </button>
                <div className="flex gap-2">
                   <button 
                     onClick={() => setPublicProfile(!publicProfile)}
                     className={`flex-1 p-4 rounded-2xl border transition-all flex items-center justify-center gap-2 ${publicProfile ? 'bg-brand/10 border-brand/20 text-brand' : 'bg-surface/20 border-white/5 text-white/40'}`}
                   >
                     {publicProfile ? <Globe className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
                     <span className="text-[10px] font-black uppercase">{publicProfile ? 'Public' : 'Private'}</span>
                   </button>
                   <button className="p-4 bg-surface/20 border border-white/5 rounded-2xl text-white/40 hover:text-brand hover:border-brand/20 transition-all">
                      <Share2 className="w-4 h-4" />
                   </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Stats & Analytics Grid */}
      <div className="container mx-auto max-w-7xl px-6 md:px-12 py-12 relative z-30 -mt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* 2. Stats & Analytics ("The Reel") */}
          <div className="lg:col-span-8 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { icon: Film, label: "Hours Watched", value: watchStats.totalHours, unit: "HR", color: "text-blue-400" },
                { icon: Activity, label: "Cinetype Rank", value: "A+", unit: "S2", color: "text-brand" },
                { icon: Star, label: "Avg Rating", value: "4.2", unit: "/5", color: "text-yellow-400" }
              ].map((stat) => (
                <motion.div 
                  whileHover={{ y: -5 }}
                  key={stat.label} 
                  className="p-8 rounded-[32px] bg-surface/30 border border-white/5 relative overflow-hidden group shadow-2xl backdrop-blur-xl"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-brand/5 rounded-full -mr-16 -mt-16 group-hover:scale-110 transition-transform" />
                  <stat.icon className={`w-8 h-8 ${stat.color} mb-6`} />
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-black tracking-tighter uppercase italic">{stat.value}</span>
                    <span className="text-[10px] font-black text-white/20 uppercase tracking-widest">{stat.unit}</span>
                  </div>
                  <p className="text-[10px] font-black text-white/40 uppercase tracking-[0.2em] mt-2">{stat.label}</p>
                </motion.div>
              ))}
            </div>

            {/* Genre Radar Chart */}
            <div className="bg-surface/30 border border-white/5 rounded-[40px] p-8 md:p-12 overflow-hidden shadow-2xl">
              <div className="flex items-center justify-between mb-10">
                <div>
                  <h3 className="text-2xl font-black uppercase italic tracking-tight">Genre <span className="text-brand">Radar</span></h3>
                  <p className="text-white/40 text-xs font-medium mt-1">Your cinematic taste distribution</p>
                </div>
                <div className="px-4 py-2 bg-brand/10 rounded-xl border border-brand/20 text-[10px] text-brand font-black uppercase">
                  Updated Today
                </div>
              </div>
              
              <div className="h-[350px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="80%" data={genreData}>
                    <PolarGrid stroke="#ffffff10" />
                    <PolarAngleAxis dataKey="genre" tick={{ fill: '#ffffff40', fontSize: 10, fontWeight: 800 }} />
                    <Radar
                      name="Your Stats"
                      dataKey="A"
                      stroke="#FF284E"
                      fill="#FF284E"
                      fillOpacity={0.6}
                    />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #ffffff10', borderRadius: '12px' }}
                      itemStyle={{ color: '#fff', fontSize: '10px', textTransform: 'uppercase', fontWeight: 800 }}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* 3. Content Curation: Personal Top 10 */}
            <div className="space-y-8 pt-8">
              <div className="flex items-center justify-between">
                <h3 className="text-2xl font-black uppercase italic tracking-tight">The <span className="text-brand">Pinnacle</span> <span className="text-white/20 text-sm ml-2">MY TOP 5</span></h3>
                <button className="text-[10px] font-black text-brand uppercase tracking-widest hover:underline px-4 py-2 bg-brand/10 rounded-full">Manage Slot</button>
              </div>
              
              <div className="flex gap-6 overflow-x-auto pb-6 snap-x no-scrollbar">
                {topTen.map((movie, idx) => (
                  <motion.div 
                    key={movie.id}
                    whileHover={{ scale: 1.05 }}
                    className="relative shrink-0 w-48 aspect-[2/3] rounded-3xl overflow-hidden shadow-2xl snap-center group border border-white/5"
                  >
                    <div className="absolute top-3 left-3 w-8 h-8 bg-brand rounded-xl flex items-center justify-center text-xs font-black z-10 shadow-lg border border-white/20">
                      {idx + 1}
                    </div>
                    <img src={movie.posterUrl} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt={movie.title} />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4">
                       <p className="text-[10px] font-bold text-white line-clamp-1">{movie.title}</p>
                    </div>
                  </motion.div>
                ))}
                
                {/* Empty Slot */}
                <div className="shrink-0 w-48 aspect-[2/3] rounded-3xl border-2 border-dashed border-white/10 flex flex-col items-center justify-center text-center p-6 gap-3 group hover:border-brand/30 transition-colors cursor-pointer">
                   <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center group-hover:bg-brand/10">
                     <PlusIcon className="w-6 h-6 text-white/20 group-hover:text-brand" />
                   </div>
                   <p className="text-[10px] font-bold text-white/20 uppercase tracking-widest">Add Masterpiece</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Cards & History */}
          <div className="lg:col-span-4 space-y-8">
            
            {/* 4. Integration & Subscription Manager */}
            <div className="bg-surface/30 border border-white/5 rounded-[40px] p-8 shadow-2xl backdrop-blur-md">
               <div className="flex items-center gap-3 mb-8">
                  <Shield className="w-5 h-5 text-brand" />
                  <h3 className="text-sm font-black uppercase tracking-widest">Subscription DNA</h3>
               </div>
               
               <div className="space-y-4">
                  {subscriptions.map((sub) => (
                    <div key={sub.id} className="flex items-center justify-between group">
                       <div className="flex items-center gap-4">
                          <div className={`w-10 h-10 ${sub.color} rounded-xl flex items-center justify-center font-black text-lg transition-transform group-hover:scale-110`}>
                            {sub.logo}
                          </div>
                          <span className="text-sm font-bold text-white/70 group-hover:text-white transition-colors">{sub.name}</span>
                       </div>
                       <button 
                        onClick={() => {
                          setSubscriptions(subscriptions.map(s => s.id === sub.id ? { ...s, active: !s.active } : s));
                        }}
                        className={`w-12 h-6 rounded-full relative transition-all ${sub.active ? 'bg-brand' : 'bg-white/10'}`}
                       >
                          <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${sub.active ? 'left-7' : 'left-1'}`} />
                       </button>
                    </div>
                  ))}
               </div>
               
               <div className="mt-8 pt-8 border-t border-white/5 space-y-4">
                  <div className="flex items-center justify-between text-[10px] font-black uppercase text-white/30 tracking-widest">
                     <span>Global Preferences</span>
                     <Settings className="w-3 h-3" />
                  </div>
                  <div className="flex items-center justify-between text-xs font-bold text-white/70">
                     <span>Auto-filter by my subs</span>
                     <button className="w-10 h-5 bg-brand rounded-full relative">
                        <div className="absolute top-1 left-5 w-3 h-3 bg-white rounded-full" />
                     </button>
                  </div>
               </div>
            </div>

            {/* Notification Center */}
            <div className="bg-brand/5 border border-brand/20 rounded-[40px] p-8 shadow-2xl">
               <div className="flex items-center gap-3 mb-6">
                 <Bell className="w-5 h-5 text-brand" />
                 <h3 className="text-sm font-black uppercase tracking-widest text-brand">Vigilance Hub</h3>
               </div>
               <div className="space-y-6">
                  {[
                    { key: 'releases', label: "New in Genre", desc: "Get alerted when a Sci-Fi epic drops." },
                    { key: 'platformExpiry', label: "Leaving Platform", desc: "Don't miss movies exiting your subs." }
                  ].map((item) => (
                    <div key={item.key} className="flex gap-4 items-start">
                       <input 
                         type="checkbox" 
                         checked={notifs[item.key as keyof typeof notifs]} 
                         onChange={() => setNotifs({...notifs, [item.key]: !notifs[item.key as keyof typeof notifs]})}
                         className="mt-1 accent-brand h-4 w-4" 
                       />
                       <div>
                         <p className="text-xs font-black text-white uppercase">{item.label}</p>
                         <p className="text-[10px] text-white/40 mt-1">{item.desc}</p>
                       </div>
                    </div>
                  ))}
               </div>
            </div>

            {/* 3. Watch History Timeline */}
            <div className="bg-surface/30 border border-white/5 rounded-[40px] p-8 shadow-2xl">
               <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-3">
                    <History className="w-5 h-5 text-white/30" />
                    <h3 className="text-xs font-black uppercase tracking-widest">Timeline</h3>
                  </div>
                  <button className="text-[10px] font-black text-white/20 hover:text-white transition-colors">Clear All</button>
               </div>
               
               <div className="space-y-8 relative">
                  <div className="absolute left-2.5 top-0 bottom-4 w-px bg-white/5" />
                  {watchHistory.map((item) => (
                    <div key={item.id} className="relative pl-10 group">
                       <div className="absolute left-0 top-1 w-5 h-5 rounded-full bg-surface border border-white/10 flex items-center justify-center z-10 transition-colors group-hover:border-brand">
                          <div className="w-1.5 h-1.5 bg-white/20 rounded-full group-hover:bg-brand" />
                       </div>
                       <p className="text-[10px] font-black text-brand uppercase tracking-tight">{item.action}</p>
                       <p className="text-sm font-bold text-white/80 mt-1">{item.title}</p>
                       <p className="text-[10px] text-white/30 mt-1 font-medium">{item.time}</p>
                    </div>
                  ))}
               </div>
               
               <button className="w-full mt-8 py-3 bg-white/5 hover:bg-brand/10 hover:text-brand rounded-2xl text-[10px] font-black uppercase tracking-widest text-white/20 transition-all">
                  Show Remote Activity
               </button>
            </div>

            {/* Achievements/Badges */}
            <div className="p-8 bg-surface/30 border border-white/5 rounded-[40px] shadow-2xl">
               <h3 className="text-xs font-black uppercase tracking-widest mb-6">Hall of Fame</h3>
               <div className="grid grid-cols-4 gap-4">
                  {[
                    { icon: Clock, color: "bg-orange-500", label: "Night Owl" },
                    { icon: Star, color: "bg-yellow-400", label: "Critic" },
                    { icon: Film, color: "bg-blue-400", label: "Collector" },
                    { icon: Zap, color: "bg-brand", label: "Loyal" }
                  ].map((badge) => (
                    <motion.div 
                      key={badge.label}
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className="aspect-square rounded-2xl bg-white/5 flex flex-col items-center justify-center gap-2 group cursor-help border border-white/0 hover:border-white/10"
                      title={badge.label}
                    >
                      <badge.icon className={`w-5 h-5 ${badge.color.replace('bg-', 'text-')}`} />
                    </motion.div>
                  ))}
               </div>
            </div>
          </div>
        </div>

        {/* 5. Social: Personal Reviews/Feed */}
        <div className="mt-20 space-y-12">
           <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center">
                 <Star className="w-6 h-6 text-brand" />
              </div>
              <h2 className="text-4xl font-black uppercase italic tracking-tighter">Director&apos;s <span className="text-brand">Notes</span></h2>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[1, 2].map((review) => (
                <div key={review} className="p-8 bg-surface/30 border border-white/5 rounded-[32px] hover:bg-surface/40 transition-colors group">
                   <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center gap-4">
                         <div className="w-12 h-16 bg-white/5 rounded-xl overflow-hidden">
                            <img src="https://image.tmdb.org/t/p/w200/gEU2QniE6E77NI6vCU677iS7Z3P.jpg" className="w-full h-full object-cover" alt="Movie" />
                         </div>
                         <div>
                            <p className="text-sm font-black uppercase text-white/80">Inception</p>
                            <div className="flex gap-1 mt-1">
                               {[1, 2, 3, 4, 5].map((s) => <Star key={s} className="w-3 h-3 text-brand fill-brand" />)}
                            </div>
                         </div>
                      </div>
                      <p className="text-[10px] font-black text-white/20 uppercase">March 12, 2026</p>
                   </div>
                   <p className="text-white/60 text-sm leading-relaxed font-medium italic">
                     &quot;The sound design alone is worth a re-watch. Nolan manages to make exposition feel like an action sequence. Truly a masterpiece of psychological thrillers.&quot;
                   </p>
                   <div className="mt-6 pt-6 border-t border-white/5 flex items-center gap-8">
                      <button className="flex items-center gap-2 text-[10px] font-black uppercase text-white/20 hover:text-white transition-colors">
                        <Heart className="w-4 h-4" /> 1.2K Likes
                      </button>
                      <button className="flex items-center gap-2 text-[10px] font-black uppercase text-white/20 hover:text-white transition-colors">
                        <Share2 className="w-4 h-4" /> Share Note
                      </button>
                   </div>
                </div>
              ))}
           </div>
        </div>
      </div>
    </div>
  );
}

function PlusIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <line x1="12" y1="5" x2="12" y2="19"></line>
      <line x1="5" y1="12" x2="19" y2="12"></line>
    </svg>
  );
}

