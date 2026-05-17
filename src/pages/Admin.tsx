import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import { 
  Users, 
  Heart, 
  Shield, 
  BarChart3, 
  Settings, 
  Star, 
  AlertCircle, 
  CheckCircle2, 
  Trash2, 
  Plus, 
  Search, 
  Flag,
  Globe,
  Bell,
  Cpu,
  Trophy,
  History,
  LayoutDashboard,
  Zap,
  MoreVertical,
  Activity,
  Award
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area,
  BarChart,
  Bar,
  Cell
} from 'recharts';

// Mock Data for Analytics
const engagementData = [
  { name: 'Mon', active: 4000, new: 2400 },
  { name: 'Tue', active: 3000, new: 1398 },
  { name: 'Wed', active: 2000, new: 9800 },
  { name: 'Thu', active: 2780, new: 3908 },
  { name: 'Fri', active: 1890, new: 4800 },
  { name: 'Sat', active: 2390, new: 3800 },
  { name: 'Sun', active: 3490, new: 4300 },
];

const genreTrends = [
  { genre: 'Sci-Fi', score: 120, trend: '+40%' },
  { genre: 'Horror', score: 98, trend: '+15%' },
  { genre: 'Action', score: 86, trend: '-5%' },
  { genre: 'Drama', score: 99, trend: '+2%' },
];

export default function Admin() {
  const { user, isLoading } = useAuth();
  const [activeTab, setActiveTab] = useState('analytics');

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-brand border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!user || user.email !== 'mt398401@gmail.com') {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 text-center">
        <div className="w-24 h-24 bg-red-500/10 rounded-[40px] flex items-center justify-center mb-8 text-red-500">
          <Shield className="w-12 h-12" />
        </div>
        <h1 className="text-4xl font-black uppercase italic tracking-tighter mb-4">Access <span className="text-red-500">Denied</span></h1>
        <p className="text-white/40 max-w-md mb-8 font-medium">This sector is restricted to administrators only. Your credentials do not grant access to this hub.</p>
        <Link to="/" className="px-8 py-4 bg-white text-black rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-brand hover:text-white transition-all">
          Return to Mission Control
        </Link>
      </div>
    );
  }

  const tabs = [
    { id: 'analytics', label: 'Analytics', icon: LayoutDashboard },
    { id: 'users', label: 'Users', icon: Users },
    { id: 'content', label: 'Content', icon: Star },
    { id: 'system', label: 'System', icon: Cpu },
  ];

  return (
    <div className="min-h-screen bg-background text-white selection:bg-brand/30">
      {/* 1. Subtle Glass Header */}
      <div className="sticky top-0 z-[100] bg-background/80 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-[1600px] mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-brand rounded-xl flex items-center justify-center shadow-lg shadow-brand/20">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-black uppercase italic tracking-tighter">Director&apos;s <span className="text-brand">Hub</span></h1>
              <p className="text-[10px] font-black text-white/40 uppercase tracking-[0.2em]">Platform Administration v2.4.0</p>
            </div>
          </div>

          <div className="flex gap-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 h-12 rounded-2xl flex items-center gap-3 text-[10px] font-black uppercase tracking-widest transition-all ${
                  activeTab === tab.id 
                    ? 'bg-brand text-white shadow-lg shadow-brand/20' 
                    : 'text-white/40 hover:text-white hover:bg-white/5'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                <span className="hidden md:inline">{tab.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <main className="max-w-[1600px] mx-auto px-6 py-12">
        <AnimatePresence mode="wait">
          {activeTab === 'analytics' && <AnalyticsView key="analytics" />}
          {activeTab === 'users' && <UsersView key="users" />}
          {activeTab === 'content' && <ContentView key="content" />}
          {activeTab === 'system' && <SystemView key="system" />}
        </AnimatePresence>
      </main>
    </div>
  );
}

function AnalyticsView() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-8"
    >
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: "Total Cinemaphiles", value: "124.5K", trend: "+12%", icon: Users, color: "text-blue-400" },
          { label: "Active Today", value: "48.2K", trend: "+5%", icon: Activity, color: "text-brand" },
          { label: "Hours Watched", value: "1.2M", trend: "+24%", icon: BarChart3, color: "text-yellow-400" },
          { label: "Global Rating Avg", value: "4.8", trend: "+0.2", icon: Star, color: "text-purple-400" },
        ].map((stat) => (
          <div key={stat.label} className="p-8 rounded-[32px] bg-surface/30 border border-white/5 hover:border-brand/20 transition-all group">
            <stat.icon className={`w-8 h-8 ${stat.color} mb-6`} />
            <div className="flex items-baseline gap-3">
              <span className="text-4xl font-black italic tracking-tighter uppercase">{stat.value}</span>
              <span className="text-[10px] font-black text-brand uppercase">{stat.trend}</span>
            </div>
            <p className="text-[10px] font-black text-white/30 uppercase tracking-widest mt-2">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 p-10 bg-surface/30 border border-white/5 rounded-[40px]">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-black uppercase italic tracking-tight">Growth <span className="text-brand">Analytics</span></h3>
            <div className="flex gap-2">
              <button className="px-4 py-2 bg-brand/10 border border-brand/20 rounded-xl text-[10px] text-brand font-black">REAL-TIME</button>
            </div>
          </div>
          <div className="h-[400px]">
             <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={engagementData}>
                  <defs>
                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#FF284E" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#FF284E" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" />
                  <XAxis dataKey="name" stroke="#ffffff20" tick={{fontSize: 10, fontWeight: 800}} />
                  <YAxis stroke="#ffffff20" tick={{fontSize: 10, fontWeight: 800}} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #ffffff10', borderRadius: '16px' }}
                    itemStyle={{ color: '#fff', fontSize: '10px', textTransform: 'uppercase', fontWeight: 800 }}
                  />
                  <Area type="monotone" dataKey="active" stroke="#FF284E" fillOpacity={1} fill="url(#colorValue)" strokeWidth={4} />
                </AreaChart>
             </ResponsiveContainer>
          </div>
        </div>

        <div className="p-10 bg-surface/30 border border-white/5 rounded-[40px] space-y-8">
           <h3 className="text-xl font-black uppercase italic tracking-tight">Trending <span className="text-brand">Radar</span></h3>
           <div className="space-y-6">
              {genreTrends.map((trend) => (
                <div key={trend.genre} className="p-6 rounded-3xl bg-black/20 border border-white/5 flex items-center justify-between group hover:border-brand/30 transition-all">
                   <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-brand/10 flex items-center justify-center text-brand">
                         <Zap className="w-5 h-5 flex-shrink-0" />
                      </div>
                      <div>
                         <p className="text-xs font-black uppercase tracking-widest">{trend.genre}</p>
                         <p className="text-[10px] text-white/30 font-medium">{trend.score}pt activity</p>
                      </div>
                   </div>
                   <span className="text-[10px] font-black text-brand bg-brand/10 px-3 py-1 rounded-full">{trend.trend}</span>
                </div>
              ))}
           </div>
           
           <div className="pt-8 border-t border-white/5">
              <div className="flex items-center justify-between mb-4">
                 <p className="text-[10px] font-black uppercase tracking-widest text-white/30">API Health</p>
                 <span className="text-[10px] font-black uppercase text-green-400">Stable</span>
              </div>
              <div className="flex gap-1">
                 {[1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1].map((h, i) => (
                   <div key={i} className={`h-8 flex-1 rounded-sm ${h ? 'bg-green-400/20' : 'bg-red-400/20'}`} />
                 ))}
              </div>
           </div>
        </div>
      </div>
    </motion.div>
  );
}

function UsersView() {
  const users = [
    { name: "NeonViper", email: "neon@example.com", type: "Sci-Fi Junkie", status: "Active", level: 45 },
    { name: "CineQueen", email: "queen@example.com", type: "Drama Lover", status: "Active", level: 82 },
    { name: "Gorehound88", email: "gore@example.com", type: "Horror Fanatic", status: "Flagged", level: 12 },
    { name: "IndieKid", email: "indie@example.com", type: "Auteurist", status: "Active", level: 34 },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-8"
    >
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        <h2 className="text-3xl font-black uppercase italic tracking-tighter">User <span className="text-brand">Directory</span></h2>
        <div className="flex-1 max-w-xl relative w-full">
           <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-white/20" />
           <input 
             type="text" 
             placeholder="Search by Alias, Email or Cinematic Type..."
             className="w-full bg-surface/50 border border-white/10 rounded-[32px] pl-16 pr-8 py-5 outline-none focus:border-brand transition-all font-bold text-sm"
           />
        </div>
      </div>

      <div className="bg-surface/30 border border-white/5 rounded-[40px] overflow-hidden shadow-2xl overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[800px]">
          <thead>
            <tr className="bg-white/5">
              <th className="px-10 py-6 text-[10px] font-black text-white/30 uppercase tracking-[0.2em]">Cinemaphile</th>
              <th className="px-10 py-6 text-[10px] font-black text-white/30 uppercase tracking-[0.2em]">Cinematic Type</th>
              <th className="px-10 py-6 text-[10px] font-black text-white/30 uppercase tracking-[0.2em]">Status</th>
              <th className="px-10 py-6 text-[10px] font-black text-white/30 uppercase tracking-[0.2em]">Hub Level</th>
              <th className="px-10 py-6 text-[10px] font-black text-white/30 uppercase tracking-[0.2em]">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {users.map((user) => (
              <tr key={user.name} className="hover:bg-white/[0.02] transition-colors group">
                <td className="px-10 py-8">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-brand/10 border border-brand/20 flex items-center justify-center font-black text-brand italic">
                      {user.name[0]}
                    </div>
                    <div>
                      <p className="text-sm font-black text-white uppercase tracking-tight">{user.name}</p>
                      <p className="text-[10px] font-medium text-white/30">{user.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-10 py-8">
                  <span className="px-4 py-2 rounded-xl bg-surface/50 border border-white/10 text-[10px] font-black uppercase text-white/60">
                    {user.type}
                  </span>
                </td>
                <td className="px-10 py-8">
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${user.status === 'Active' ? 'bg-green-400' : 'bg-red-400'}`} />
                    <span className={`text-[10px] font-black uppercase tracking-widest ${user.status === 'Active' ? 'text-green-400' : 'text-red-400'}`}>
                      {user.status}
                    </span>
                  </div>
                </td>
                <td className="px-10 py-8">
                   <div className="flex items-center gap-3">
                      <div className="flex-1 bg-white/5 rounded-full h-1.5 min-w-[60px]">
                         <div className="bg-brand h-full rounded-full" style={{ width: `${(user.level/100)*100}%` }} />
                      </div>
                      <span className="text-[10px] font-black uppercase text-white/40">LVL {user.level}</span>
                   </div>
                </td>
                <td className="px-10 py-8">
                   <div className="flex gap-2">
                      <button className="p-3 bg-white/5 rounded-xl hover:bg-brand/10 hover:text-brand transition-all"><Settings className="w-4 h-4" /></button>
                      <button className="p-3 bg-white/5 rounded-xl hover:bg-red-500/10 hover:text-red-500 transition-all"><Trash2 className="w-4 h-4" /></button>
                   </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}

function ContentView() {
  const reviews = [
    { user: 'NeonViper', movie: 'Inception', text: 'Literally blew my mind. Nolan is a god.', date: '2h ago', status: 'Pending' },
    { user: 'CineQueen', movie: 'Poor Things', text: 'Brilliant performance by Emma Stone.', date: '5h ago', status: 'Approved' },
    { user: 'Gorehound88', movie: 'Saw X', text: 'Too much blood, not enough plot.', date: '1d ago', status: 'Flagged' },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-12"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Moderation Hub */}
        <div className="space-y-8">
           <div className="flex items-center justify-between">
              <h3 className="text-2xl font-black uppercase italic tracking-tighter">Moderation <span className="text-brand">Wall</span></h3>
              <button className="text-[10px] font-black text-brand uppercase tracking-widest hover:underline">Batch Process</button>
           </div>
           
           <div className="space-y-4">
              {reviews.map((review, i) => (
                <div key={i} className="p-8 bg-surface/30 border border-white/5 rounded-[32px] group">
                   <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-xl bg-surface border border-white/5 flex items-center justify-center text-[10px] font-black text-white/40">POV</div>
                        <div>
                           <p className="text-xs font-black uppercase text-white/80">{review.user} <span className="text-brand/50 px-2 italic">on</span> {review.movie}</p>
                           <p className="text-[10px] font-medium text-white/20 uppercase tracking-widest mt-0.5">{review.date}</p>
                        </div>
                      </div>
                      <div className={`px-3 py-1 rounded-lg text-[8px] font-black uppercase tracking-widest ${
                        review.status === 'Approved' ? 'bg-green-500/10 text-green-500' : 
                        review.status === 'Flagged' ? 'bg-red-500/10 text-red-500' : 'bg-brand/10 text-brand'
                      }`}>
                        {review.status}
                      </div>
                   </div>
                   <p className="text-sm font-medium text-white/60 leading-relaxed italic">&quot;{review.text}&quot;</p>
                   <div className="mt-8 pt-6 border-t border-white/5 flex gap-4 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="flex-1 bg-brand text-white py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2">
                        <CheckCircle2 className="w-4 h-4" /> Approve
                      </button>
                      <button className="flex-1 bg-white/5 text-white/40 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-red-500/10 hover:text-red-500">
                        <Trash2 className="w-4 h-4" /> Remove
                      </button>
                   </div>
                </div>
              ))}
           </div>
        </div>

        {/* Featured Collections Editor */}
        <div className="space-y-8">
           <div className="flex items-center justify-between">
              <h3 className="text-2xl font-black uppercase italic tracking-tighter">Featured <span className="text-brand">Curations</span></h3>
              <button className="w-10 h-10 bg-brand rounded-2xl flex items-center justify-center text-white shadow-lg"><Plus className="w-5 h-5" /></button>
           </div>

           <div className="p-10 bg-brand/5 border border-brand/20 rounded-[40px] space-y-8">
              <div className="flex items-center gap-6">
                 <div className="w-24 h-36 bg-surface border border-white/10 rounded-2xl overflow-hidden relative group">
                    <img src="https://image.tmdb.org/t/p/w200/gEU2QniE6E77NI6vCU677iS7Z3P.jpg" className="w-full h-full object-cover" alt="Inception" />
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center">
                       <Plus className="w-6 h-6" />
                    </div>
                 </div>
                 <div>
                    <span className="text-[10px] font-black uppercase text-brand tracking-[0.2em]">Movies of the Month</span>
                    <h4 className="text-2xl font-black uppercase italic tracking-tighter mt-1">Neon Noir <span className="text-brand">Spring</span></h4>
                    <p className="text-xs font-medium text-white/40 mt-2 max-w-sm">Curated selection of aesthetic thrillers for late-night viewing.</p>
                 </div>
              </div>

              <div className="space-y-4">
                 {[
                   { title: "Staff Pick: Blade Runner", slot: "Slot 01" },
                   { title: "Genre Focus: Japanese Horror", slot: "Slot 02" }
                 ].map((pick) => (
                   <div key={pick.slot} className="p-6 rounded-3xl bg-surface/50 border border-white/5 flex items-center justify-between group">
                      <div className="flex items-center gap-4">
                        <div className="text-[8px] font-black text-brand uppercase tracking-widest">{pick.slot}</div>
                        <p className="text-xs font-black uppercase tracking-tight">{pick.title}</p>
                      </div>
                      <MoreVertical className="w-4 h-4 text-white/20 group-hover:text-white transition-colors cursor-pointer" />
                   </div>
                 ))}
              </div>

              <button className="w-full py-4 bg-white text-black rounded-[24px] font-black text-[10px] uppercase tracking-widest hover:bg-brand hover:text-white transition-all shadow-xl">
                 Update Feed Globally
              </button>
           </div>
        </div>
      </div>
    </motion.div>
  );
}

function SystemView() {
  const [maintenance, setMaintenance] = useState(false);
  const [flags, setFlags] = useState({ share: true, analytics: true, realTime: false });

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="max-w-4xl mx-auto space-y-12"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Maintenance Toggle */}
        <div className="p-10 bg-surface/30 border border-white/5 rounded-[40px] space-y-8">
           <div className="flex items-center gap-4">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-colors ${maintenance ? 'bg-red-500/20 text-red-500' : 'bg-green-500/20 text-green-500'}`}>
                 <AlertCircle className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-black uppercase italic text-white/80">Maintenance Mode</h3>
           </div>
           
           <p className="text-xs font-medium text-white/40 leading-relaxed">
             Enable this to show a landing page for all users except admins. Useful for database migrations or large updates.
           </p>

           <div className="flex items-center justify-between p-6 bg-black/20 rounded-3xl">
              <span className="text-[10px] font-black uppercase tracking-widest text-white/40">Status: {maintenance ? 'ACTIVE' : 'OFFLINE'}</span>
              <button 
                onClick={() => setMaintenance(!maintenance)}
                className={`w-14 h-8 rounded-full relative transition-all ${maintenance ? 'bg-red-500' : 'bg-white/10'}`}
              >
                <div className={`absolute top-1 w-6 h-6 bg-white rounded-full transition-all ${maintenance ? 'left-7' : 'left-1'}`} />
              </button>
           </div>
        </div>

        {/* API Health Monitor */}
        <div className="p-10 bg-surface/30 border border-white/5 rounded-[40px] space-y-8">
           <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-brand/20 text-brand flex items-center justify-center">
                 <Cpu className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-black uppercase italic text-white/80">Achievement Logic</h3>
           </div>
           
           <div className="space-y-4">
              {[
                { label: "Early Bird Req.", val: "5 Movies", icon: Trophy },
                { label: "Streak Multiplier", val: "1.5x", icon: Zap },
                { label: "Elite Frame Unlock", val: "Lvl 50", icon: Award }
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between group">
                   <div className="flex items-center gap-3">
                      <item.icon className="w-4 h-4 text-white/20 group-hover:text-brand transition-colors" />
                      <span className="text-xs font-bold text-white/60">{item.label}</span>
                   </div>
                   <span className="text-[10px] font-black uppercase text-white/40 px-3 py-1 bg-white/5 rounded-lg border border-white/5">{item.val}</span>
                </div>
              ))}
           </div>
           
           <button className="w-full py-4 border border-white/10 rounded-2xl text-[10px] font-black uppercase tracking-widest text-white/40 hover:bg-white/5 transition-all">
              Manage Rule Sets
           </button>
        </div>
      </div>

      {/* Feature Flags */}
      <div className="p-10 bg-surface/30 border border-white/5 rounded-[40px] space-y-10">
         <div className="flex items-center justify-between">
            <h3 className="text-2xl font-black uppercase italic tracking-tighter">Feature <span className="text-brand">Flags</span></h3>
            <span className="text-[10px] font-black text-white/20 uppercase tracking-[0.2em]">Global Configuration</span>
         </div>

         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { id: 'share', label: "Public Sharing", desc: "Allows profile URL sharing", icon: Globe },
              { id: 'analytics', label: "Smart Analytics", desc: "Advanced usage tracking", icon: History },
              { id: 'realTime', label: "Real-time Hub", desc: "Multiplayer watch hooks", icon: Zap }
            ].map((f) => (
              <div key={f.id} className="p-8 rounded-[32px] bg-black/20 border border-white/5 space-y-6">
                 <div className="flex items-center justify-between">
                    <f.icon className="w-6 h-6 text-brand" />
                    <button 
                      onClick={() => setFlags({...flags, [f.id]: !flags[f.id as keyof typeof flags]})}
                      className={`w-10 h-5 rounded-full relative transition-all ${flags[f.id as keyof typeof flags] ? 'bg-brand' : 'bg-white/10'}`}
                    >
                      <div className={`absolute top-1 w-3 h-3 bg-white rounded-full transition-all ${flags[f.id as keyof typeof flags] ? 'left-6' : 'left-1'}`} />
                    </button>
                 </div>
                 <div>
                    <p className="text-xs font-black uppercase text-white/80">{f.label}</p>
                    <p className="text-[10px] text-white/40 font-medium mt-1">{f.desc}</p>
                 </div>
              </div>
            ))}
         </div>
      </div>
    </motion.div>
  );
}
