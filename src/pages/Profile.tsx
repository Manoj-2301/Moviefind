import React, { useState, useMemo, useEffect, useRef } from 'react';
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
  Move,
  Camera,
  X,
  CheckCircle2,
  Coffee,
  Trophy,
  Plus
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import MovieCard from '../components/MovieCard';
import { db } from '../lib/firebase';
import { doc, getDoc, setDoc, onSnapshot } from 'firebase/firestore';
import { updateProfile } from 'firebase/auth';
import { 
  Radar, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  ResponsiveContainer,
  Tooltip,
} from 'recharts';

export default function Profile() {
  const { user, logout } = useAuth();
  const { watchlist } = useWatchlist();
  const { userRatings } = useRatings();
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Persistence State
  const [profileData, setProfileData] = useState({
    bio: "Exploring the infinite multiverse of cinema, one frame at a time. High-key addicted to neo-noirs.",
    publicProfile: true,
    notifications: { releases: true, platformExpiry: true },
    frameId: 'none',
    displayName: user?.displayName || "",
    photoURL: user?.photoURL || "",
    favoriteGenres: ['Neo-Noir', 'Cyberpunk', 'Post-Apocalyptic', 'Synthwave']
  });

  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  // Fetch Profile from Firestore
  useEffect(() => {
    if (!user) return;

    const docRef = doc(db, 'users', user.uid);
    const unsubscribe = onSnapshot(docRef, (docSnap) => {
      if (docSnap.exists()) {
        setProfileData(prev => ({ ...prev, ...docSnap.data() }));
      }
      setIsLoading(false);
    });

    return () => unsubscribe();
  }, [user]);

  const handleSaveProfile = async (newData: Partial<typeof profileData>) => {
    if (!user) return;
    
    // Update local state immediately for snappy UI
    setProfileData(prev => ({ ...prev, ...newData }));
    setIsSaving(true);

    try {
      const docRef = doc(db, 'users', user.uid);
      // Only save the changed fields to Firestore
      await setDoc(docRef, newData, { merge: true });
      
      // If display name or photo changed, update Firebase Auth too
      // Note: Firebase Auth's photoURL usually expects a URL. Large base64 strings might fail.
      if (newData.displayName || newData.photoURL) {
        try {
          await updateProfile(user, {
            displayName: newData.displayName || profileData.displayName || user.displayName || "",
            photoURL: newData.photoURL || profileData.photoURL || user.photoURL || ""
          });
        } catch (authError) {
          console.warn("Auth profile update skipped/failed (likely base64 too large), but Firestore was updated:", authError);
        }
      }
      return true;
    } catch (error) {
      console.error("Error saving profile to Firestore:", error);
      return false;
    } finally {
      setIsSaving(false);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        handleSaveProfile({ photoURL: base64String });
      };
      reader.readAsDataURL(file);
    }
  };

  const genreData = [
    { genre: 'Sci-Fi', A: 120 },
    { genre: 'Action', A: 98 },
    { genre: 'Drama', A: 86 },
    { genre: 'Thriller', A: 99 },
    { genre: 'Comedy', A: 50 },
    { genre: 'Horror', A: 40 },
  ];

  const frames = [
    { id: 'none', name: 'Original', class: 'border-white/10' },
    { id: 'neon', name: 'Cyber Neon', class: 'border-brand shadow-[0_0_30px_rgba(255,40,78,0.4)] ring-4 ring-brand/20' },
    { id: 'gold', name: 'Gold Leaf', class: 'border-yellow-500 shadow-[0_0_30px_rgba(234,179,8,0.4)] ring-4 ring-yellow-500/20' },
    { id: 'ghost', name: 'Ghost Frame', class: 'border-blue-400 shadow-[0_0_30px_rgba(96,165,250,0.4)] ring-4 ring-blue-400/20 shadow-inner' }
  ];

  const currentFrame = frames.find(f => f.id === profileData.frameId) || frames[0];

  const badges = [
    { icon: Coffee, title: "Early Bird", desc: "Watched 5+ movies before 8 AM", unlocked: true, color: "text-orange-400" },
    { icon: Trophy, title: "Genre Master", desc: "Full Genre Radar coverage", unlocked: false, color: "text-brand" },
    { icon: Clock, title: "Night Owl", desc: "Watched 3 movies after midnight", unlocked: true, color: "text-purple-400" },
    { icon: Zap, title: "Speed Demon", desc: "Rated 10 movies in one hour", unlocked: true, color: "text-cyan-400" }
  ];

  // Mock data for features
  const watchStats = { totalHours: 124, discovered: 89, streak: 14 };
  
  const watchHistory = [
    { id: 1, title: "Interstellar", time: "2 hours ago", action: "Watched" },
    { id: 2, title: "The Bear", time: "Yesterday", action: "Searched" },
    { id: 3, title: "Dune: Part Two", time: "2 days ago", action: "Rated 5/5" },
  ];

  const topTen = watchlist.slice(0, 5);

  const [subscriptions, setSubscriptions] = useState([
    { id: 'netflix', name: "Netflix", logo: "N", active: true, color: "bg-red-600" },
    { id: 'disney', name: "Disney+", logo: "D", active: true, color: "bg-blue-600" },
    { id: 'prime', name: "Prime", logo: "P", active: false, color: "bg-cyan-500" },
    { id: 'hbo', name: "HBO Max", logo: "H", active: true, color: "bg-purple-600" },
  ]);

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

  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [copySuccess, setCopySuccess] = useState(false);

  const profileUrl = `${window.location.origin}/profile/${user.uid}`;

  const handleShare = async (platform?: string) => {
    const shareData = {
      title: `${profileData.displayName}'s Cinematic Profile`,
      text: `Check out my movie taste and watchlist on StreamFind!`,
      url: profileUrl,
    };

    if (platform === 'twitter') {
      window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareData.text)}&url=${encodeURIComponent(profileUrl)}`, '_blank');
    } else if (platform === 'whatsapp') {
      window.open(`https://wa.me/?text=${encodeURIComponent(shareData.text + ' ' + profileUrl)}`, '_blank');
    } else if (platform === 'copy') {
      await navigator.clipboard.writeText(profileUrl);
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    } else if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        console.log('Share error:', err);
      }
    } else {
      setIsShareModalOpen(true);
    }
  };

  if (!user || isLoading) {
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
                <div className={`w-36 h-36 md:w-56 md:h-56 rounded-[48px] overflow-hidden border-[6px] transition-all p-1 bg-surface ${currentFrame.class}`}>
                  <img 
                    src={profileData.photoURL || user.photoURL || ""} 
                    className="w-full h-full rounded-[40px] object-cover"
                    alt={profileData.displayName || user.displayName || ""} 
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div 
                  className="absolute bottom-0 right-0 w-12 h-12 bg-surface border border-white/10 rounded-2xl flex items-center justify-center shadow-xl cursor-pointer hover:bg-brand hover:border-brand transition-all group/cam"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <Camera className="w-5 h-5 text-white/40 group-hover/cam:text-white" />
                  <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleImageUpload} />
                </div>
              </motion.div>

              <div className="flex-1 space-y-4">
                <div className="flex items-center gap-3">
                  <span className="text-brand font-black text-[10px] tracking-[0.2em] uppercase bg-brand/10 px-3 py-1 rounded-full">
                    {profileData.frameId !== 'none' ? `${currentFrame.name} Member` : 'Standard Member'}
                  </span>
                  <div className="flex items-center gap-1 text-white/40 text-[10px] font-black uppercase tracking-widest">
                    <Zap className="w-3 h-3 text-brand" /> {watchStats.streak} Day Streak
                  </div>
                </div>

                <div>
                  <h1 className="text-5xl md:text-8xl font-black tracking-tighter uppercase italic leading-[0.8] mb-4">
                    {profileData.displayName || user.displayName}
                  </h1>
                  
                  {/* Bio & Glowing Tags */}
                  <div className="max-w-2xl">
                    <p className="text-white/60 font-medium text-lg leading-relaxed">
                      {profileData.bio}
                    </p>

                    <div className="flex flex-wrap gap-2 mt-6">
                      {profileData.favoriteGenres.map((tag) => (
                        <span key={tag} className="px-4 py-2 rounded-full bg-surface/20 border border-white/10 text-[10px] font-black uppercase tracking-tight text-white/40 hover:text-brand hover:border-brand/40 hover:shadow-[0_0_15px_rgba(var(--color-brand),0.2)] transition-all cursor-default">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex md:flex-col gap-3 shrink-0">
                <button 
                  onClick={() => setIsEditModalOpen(true)}
                  className="bg-white text-black px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-brand hover:text-white transition-all shadow-xl"
                >
                  Edit Profile
                </button>
                <div className="flex gap-2">
                   <button 
                     onClick={() => handleSaveProfile({ publicProfile: !profileData.publicProfile })}
                     className={`flex-1 p-4 rounded-2xl border transition-all flex items-center justify-center gap-2 ${profileData.publicProfile ? 'bg-brand/10 border-brand/20 text-brand' : 'bg-surface/20 border-white/5 text-white/40'}`}
                   >
                     {profileData.publicProfile ? <Globe className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
                     <span className="text-[10px] font-black uppercase">{profileData.publicProfile ? 'Public' : 'Private'}</span>
                   </button>
                   <button 
                     onClick={() => handleShare()}
                     className="p-4 bg-surface/20 border border-white/5 rounded-2xl text-white/40 hover:text-brand hover:border-brand/20 transition-all"
                   >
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
                    { key: 'releases', label: "New Release in Genre", desc: "Get alerted when a favorite genre epic drops." },
                    { key: 'platformExpiry', label: "Leaving Platform", desc: "Don't miss movies exiting your subs." }
                  ].map((item) => (
                    <div key={item.key} className="flex gap-4 items-center justify-between">
                       <div>
                         <p className="text-xs font-black text-white uppercase">{item.label}</p>
                         <p className="text-[10px] text-white/40 mt-1">{item.desc}</p>
                       </div>
                       <button 
                        onClick={() => handleSaveProfile({ notifications: { ...profileData.notifications, [item.key]: !profileData.notifications[item.key as keyof typeof profileData.notifications] } })}
                        className={`w-10 h-5 rounded-full relative transition-all ${profileData.notifications[item.key as keyof typeof profileData.notifications] ? 'bg-brand' : 'bg-white/10'}`}
                       >
                          <div className={`absolute top-1 w-3 h-3 bg-white rounded-full transition-all ${profileData.notifications[item.key as keyof typeof profileData.notifications] ? 'left-6' : 'left-1'}`} />
                       </button>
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

            {/* Binge Badges / Achievements */}
            <div className="p-8 bg-surface/30 border border-white/5 rounded-[40px] shadow-2xl">
               <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xs font-black uppercase tracking-widest">Binge Badges</h3>
                  <span className="text-[10px] font-black text-white/20 uppercase tracking-widest">3 / 4 Unlocked</span>
               </div>
               <div className="space-y-4">
                  {badges.map((badge) => (
                    <div key={badge.title} className={`p-4 rounded-2xl border flex items-center justify-between group transition-all ${badge.unlocked ? 'bg-surface/50 border-white/10' : 'bg-black/20 border-dashed border-white/5 opacity-40 grayscale'}`}>
                       <div className="flex items-center gap-4">
                          <div className={`p-3 rounded-xl bg-surface border border-white/5 group-hover:scale-110 transition-transform ${badge.color}`}>
                             <badge.icon className="w-5 h-5" />
                          </div>
                          <div>
                             <p className="text-xs font-black text-white uppercase">{badge.title}</p>
                             <p className="text-[10px] text-white/30 font-medium">{badge.desc}</p>
                          </div>
                       </div>
                       {badge.unlocked && <CheckCircle2 className="w-4 h-4 text-brand" />}
                    </div>
                  ))}
               </div>
            </div>
          </div>
        </div>

        {/* Edit Profile Modal */}
        <AnimatePresence>
          {isEditModalOpen && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 sm:p-12">
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsEditModalOpen(false)}
                className="absolute inset-0 bg-black/80 backdrop-blur-md"
              />
              <motion.div 
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="bg-surface border border-white/10 rounded-[40px] w-full max-w-2xl relative z-10 overflow-hidden shadow-2xl"
              >
                <div className="p-8 md:p-12 space-y-8">
                  <div className="flex items-center justify-between">
                     <h2 className="text-3xl font-black uppercase italic tracking-tight">Edit <span className="text-brand">Identity</span></h2>
                     <button onClick={() => setIsEditModalOpen(false)} className="p-3 bg-white/5 rounded-2xl hover:bg-white/10">
                        <X className="w-5 h-5" />
                     </button>
                  </div>

                  <div className="space-y-6">
                    <div className="space-y-2">
                       <label className="text-[10px] font-black uppercase text-white/40 px-2 tracking-widest">Display Name</label>
                       <input 
                         type="text" 
                         value={profileData.displayName}
                         onChange={(e) => setProfileData({...profileData, displayName: e.target.value})}
                         className="w-full bg-black/40 border border-white/10 rounded-2xl p-4 text-white font-bold focus:border-brand outline-none transition-all"
                       />
                    </div>

                    <div className="space-y-2">
                       <label className="text-[10px] font-black uppercase text-white/40 px-2 tracking-widest">Cinematic Bio</label>
                       <textarea 
                         value={profileData.bio}
                         onChange={(e) => setProfileData({...profileData, bio: e.target.value})}
                         className="w-full bg-black/40 border border-white/10 rounded-2xl p-4 text-white/80 h-32 outline-none focus:border-brand resize-none font-medium"
                       />
                    </div>

                    <div className="space-y-4">
                       <label className="text-[10px] font-black uppercase text-white/40 px-2 tracking-widest">Avatar Frame</label>
                       <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                          {frames.map((f) => (
                            <button 
                              key={f.id}
                              onClick={() => setProfileData({...profileData, frameId: f.id})}
                              className={`p-4 rounded-2xl border text-[10px] font-black uppercase tracking-tight transition-all ${profileData.frameId === f.id ? 'bg-brand border-brand text-white shadow-lg shadow-brand/20' : 'bg-black/20 border-white/5 text-white/40 hover:border-white/20'}`}
                            >
                              {f.name}
                            </button>
                          ))}
                       </div>
                    </div>
                  </div>

                  <div className="pt-4 flex gap-4">
                    <button 
                      onClick={async () => {
                        const success = await handleSaveProfile(profileData);
                        if (success) setIsEditModalOpen(false);
                      }}
                      disabled={isSaving}
                      className="flex-1 bg-white text-black py-5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-brand hover:text-white transition-all disabled:opacity-50"
                    >
                      {isSaving ? 'Synchronizing...' : 'Save Changes'}
                    </button>
                    <button 
                      onClick={() => setIsEditModalOpen(false)}
                      className="px-8 bg-white/5 text-white py-5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-white/10 transition-all"
                    >
                       Cancel
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Share Profile Modal */}
        <AnimatePresence>
          {isShareModalOpen && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsShareModalOpen(false)}
                className="absolute inset-0 bg-black/80 backdrop-blur-md"
              />
              <motion.div 
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="bg-surface border border-white/10 rounded-[40px] w-full max-w-sm relative z-10 overflow-hidden shadow-2xl"
              >
                <div className="p-8 space-y-8">
                  <div className="flex items-center justify-between">
                     <h2 className="text-xl font-black uppercase italic tracking-tight">Share <span className="text-brand">Profile</span></h2>
                     <button onClick={() => setIsShareModalOpen(false)} className="p-2 bg-white/5 rounded-xl hover:bg-white/10">
                        <X className="w-4 h-4" />
                     </button>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <button 
                      onClick={() => handleShare('twitter')}
                      className="p-6 rounded-3xl bg-black/40 border border-white/5 flex flex-col items-center gap-3 hover:border-blue-400 group transition-all"
                    >
                      <div className="w-10 h-10 rounded-full bg-blue-400/10 flex items-center justify-center text-blue-400 group-hover:scale-110 transition-transform">
                        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm1.161 17.52h1.833L7.045 4.126H5.078z"/></svg>
                      </div>
                      <span className="text-[10px] font-black uppercase tracking-widest text-white/40">Twitter</span>
                    </button>
                    <button 
                      onClick={() => handleShare('whatsapp')}
                      className="p-6 rounded-3xl bg-black/40 border border-white/5 flex flex-col items-center gap-3 hover:border-green-400 group transition-all"
                    >
                      <div className="w-10 h-10 rounded-full bg-green-400/10 flex items-center justify-center text-green-400 group-hover:scale-110 transition-transform">
                        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.025 3.129l-.694 2.482 2.541-.692c.8.463 1.943.802 3.023.802l.003-.001c3.182 0 5.767-2.587 5.768-5.766 0-3.181-2.586-5.72-5.901-5.72zm3.376 8.263c-.191.538-.946 1.077-1.303 1.135-.357.058-.788.106-2.541-.541-1.752-.647-2.912-2.482-2.999-2.599-.088-.116-.694-.926-.694-1.768 0-.841.439-1.254.597-1.428.157-.174.341-.219.455-.219.113 0 .226.002.325.006.1.004.234-.038.366.273.132.311.454 1.104.494 1.186.04.081.066.177.013.283-.053.106-.08.172-.159.264l-.239.278c-.08.094-.162.196-.069.355.093.159.412.67.882 1.085.607.533 1.116.697 1.275.776.159.079.253.066.347-.042.093-.109.4-.463.506-.621.107-.159.213-.133.359-.079.145.054.918.431 1.076.51.157.079.262.117.299.183.038.066.038.384-.153.922z"/></svg>
                      </div>
                      <span className="text-[10px] font-black uppercase tracking-widest text-white/40">WhatsApp</span>
                    </button>
                  </div>

                  <div className="space-y-4">
                    <div className="relative">
                      <input 
                        type="text" 
                        readOnly 
                        value={profileUrl}
                        className="w-full bg-black/40 border border-white/10 rounded-2xl p-4 text-[10px] font-mono text-white/40 pr-32 outline-none"
                      />
                      <button 
                        onClick={() => handleShare('copy')}
                        className={`absolute right-2 top-2 bottom-2 px-4 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all ${copySuccess ? 'bg-green-500 text-white' : 'bg-brand text-white hover:scale-105'}`}
                      >
                        {copySuccess ? 'Copied!' : 'Copy Link'}
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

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

