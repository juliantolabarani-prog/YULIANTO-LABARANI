import { 
  LayoutDashboard, 
  Users, 
  ClipboardCheck, 
  FileText, 
  Palette, 
  GraduationCap,
  CloudLightning,
  RefreshCw,
  Sparkles,
  MessageSquare,
  BookOpen
} from 'lucide-react';

export type SidebarTab = 'overview' | 'students' | 'checklist' | 'anecdotal' | 'portfolio' | 'rapor' | 'communication' | 'hafalan';

interface SidebarProps {
  activeTab: SidebarTab;
  setActiveTab: (tab: SidebarTab) => void;
  syncStatus: 'synced' | 'syncing' | 'offline';
  onSyncManual: () => void;
}

export default function Sidebar({ activeTab, setActiveTab, syncStatus, onSyncManual }: SidebarProps) {
  const menuItems = [
    { id: 'overview' as SidebarTab, label: 'Ikhtisar Sekolah', icon: LayoutDashboard, desc: 'Daftar rekap capaian PAUD' },
    { id: 'students' as SidebarTab, label: 'Siswa / Anak Didik', icon: Users, desc: 'Atur data & kelompok usia' },
    { id: 'checklist' as SidebarTab, label: 'Ceklis Harian', icon: ClipboardCheck, desc: 'Capaian perkembangan ril' },
    { id: 'anecdotal' as SidebarTab, label: 'Catatan Anekdot', icon: FileText, desc: 'Perilaku khusus teramati' },
    { id: 'portfolio' as SidebarTab, label: 'Hasil Karya Seni', icon: Palette, desc: 'Portofolio kriya & STEAM' },
    { id: 'rapor' as SidebarTab, label: 'Rapor Kurikulum', icon: GraduationCap, desc: 'Narasi draf akhir Rapor AI' },
    { id: 'communication' as SidebarTab, label: 'Hub Komunikasi', icon: MessageSquare, desc: 'Update, Chat & Kalender Wali' },
    { id: 'hafalan' as SidebarTab, label: 'Buku Hafalan', icon: BookOpen, desc: 'Kontrol surah, doa & hadits' },
  ];

  return (
    <aside className="w-80 bg-white text-[#2D2D2D] flex flex-col h-screen border-r-3 border-[#2D3436] shrink-0 select-none">
      {/* Brand Header with Artistic Flair styling */}
      <div className="p-6 border-b-3 border-[#2D3436] bg-[#F7F4EF]">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 bg-[#4ECDC4] rounded-xl text-[#2D3436] flex items-center justify-center border-2 border-[#2D3436] shadow-[3px_3px_0px_#2D3436]">
            <Sparkles className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <h1 className="font-serif font-bold italic text-2xl tracking-tight leading-none text-[#2D2D2D]">
              SAPA PAUD
            </h1>
            <span className="text-[10px] text-[#FF6B6B] font-mono tracking-widest uppercase mt-1 block font-bold">
              Digital Assessment
            </span>
          </div>
        </div>

        {/* Kurikulum Badge */}
        <div className="mt-4 py-1.5 px-3 bg-white rounded-xl border-2 border-[#2D3436] shadow-[2px_2px_0px_#2D3436] flex items-center justify-between">
          <div className="text-left">
            <span className="text-[9px] uppercase text-[#666] font-mono tracking-wider block font-medium">Kurikulum Aktif</span>
            <span className="text-xs font-bold text-[#2D2D2D]">Merdeka PAUD 2026</span>
          </div>
          <span className="px-2 py-0.5 text-[9px] bg-[#FFE66D] text-[#2D2D2D] rounded-full font-bold border-2 border-[#2D3436]">
            Terbaru
          </span>
        </div>
      </div>

      {/* Nav Menu Items */}
      <nav className="flex-1 overflow-y-auto px-4 py-6 space-y-3">
        <span className="px-3 text-[10px] font-mono tracking-widest text-slate-500 uppercase block mb-1 font-bold">
          Instrumen Penilaian
        </span>
        
        {menuItems.map((item) => {
          const isActive = activeTab === item.id;
          const IconComponent = item.icon;
          
          return (
            <button
              key={item.id}
              id={`nav-btn-${item.id}`}
              onClick={() => setActiveTab(item.id)}
              className={`w-full group rounded-xl p-3 flex items-center space-x-3 text-left transition-all duration-150 ${
                isActive 
                  ? 'bg-[#FFE66D] text-[#2D2D2D] border-2 border-[#2D3436] shadow-[4px_4px_0px_#2D3436] font-bold scale-[1.01]' 
                  : 'text-slate-600 hover:text-[#2D3436] hover:bg-[#F7F4EF] hover:border hover:border-[#2D3436]/40 hover:scale-[1.005]'
              }`}
            >
              <div className={`p-1.5 rounded-lg transition-colors border-2 ${
                isActive 
                  ? 'bg-white text-[#2D3436] border-[#2D3436]' 
                  : 'bg-slate-100 text-[#2D3436] border-transparent group-hover:bg-[#4ECDC4]/20 group-hover:border-[#2D3436]/40'
              }`}>
                <IconComponent className="w-5 h-5 shrink-0" />
              </div>
              <div className="flex-1 truncate">
                <span className="text-sm block font-semibold">{item.label}</span>
                <span className={`text-[10px] block truncate transition-colors ${
                  isActive ? 'text-[#FF6B6B] font-semibold' : 'text-slate-500'
                }`}>
                  {item.desc}
                </span>
              </div>
            </button>
          );
        })}
      </nav>

      {/* Real-time sync & session banner */}
      <div className="p-4 border-t-3 border-[#2D3436] bg-[#F7F4EF]">
        <div className="bg-white border-2 border-[#2D3436] shadow-[3px_3px_0px_#2D3436] p-3 rounded-xl flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="relative">
              <CloudLightning className={`w-5 h-5 ${
                syncStatus === 'synced' ? 'text-[#4ECDC4]' : syncStatus === 'syncing' ? 'text-[#FFE66D] animate-spin' : 'text-slate-400'
              }`} />
              <span className={`absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full border-2 border-[#2D3436] ${
                syncStatus === 'synced' ? 'bg-[#4ECDC4]' : syncStatus === 'syncing' ? 'bg-[#FFE66D] animate-pulse' : 'bg-[#FF6B6B]'
              }`} />
            </div>
            <div>
              <span className="text-[10px] text-slate-500 block leading-none font-mono font-bold">STATUS SYNC</span>
              <span className="text-xs font-bold text-[#2D2D2D]">
                {syncStatus === 'synced' ? 'Sinkron Real-time' : syncStatus === 'syncing' ? 'Sinkronisasi...' : 'Lokal Offline'}
              </span>
            </div>
          </div>
          <button 
            onClick={onSyncManual}
            disabled={syncStatus === 'syncing'}
            className="p-1.5 hover:bg-slate-100 text-slate-500 hover:text-slate-800 rounded-lg border border-transparent hover:border-[#2D3436] transition-colors cursor-pointer disabled:opacity-50"
            title="Sinc manual dengan Server Sekolah"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${syncStatus === 'syncing' ? 'animate-spin' : ''}`} />
          </button>
        </div>
        
        <p className="text-[10px] text-slate-500 text-center mt-3 font-mono font-bold">
          V1.2.0 • SAPA PAUD Digital © 2026
        </p>
      </div>
    </aside>
  );
}
