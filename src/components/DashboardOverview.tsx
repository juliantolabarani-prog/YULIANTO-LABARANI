import { Student, ChecklistEntry, AnecdotalEntry, PortfolioEntry, RaporReport } from '../types';
import { ELEMENTS_DETAILS, REKAP_SCALES } from '../data/kurikulum2026';
import { 
  Users, 
  ClipboardCheck, 
  FileText, 
  Palette, 
  ArrowRight, 
  TrendingUp, 
  Award,
  Sparkles
} from 'lucide-react';

interface DashboardOverviewProps {
  students: Student[];
  checklists: ChecklistEntry[];
  anecdotals: AnecdotalEntry[];
  portfolios: PortfolioEntry[];
  rapors: RaporReport[];
  onNavigate: (tab: 'students' | 'checklist' | 'anecdotal' | 'portfolio' | 'rapor') => void;
}

export default function DashboardOverview({ 
  students, 
  checklists, 
  anecdotals, 
  portfolios, 
  rapors,
  onNavigate 
}: DashboardOverviewProps) {
  
  // Computations
  const totalStudents = students.length;
  const countGroupA = students.filter(s => s.groupName.includes('Kelompok A')).length;
  const countGroupB = students.filter(s => s.groupName.includes('Kelompok B')).length;
  
  const totalChecklists = checklists.length;
  const totalAnecdotals = anecdotals.length;
  const totalPortfolios = portfolios.length;
  const finalizedRaporsVal = rapors.filter(r => r.isFinalized).length;

  // Let's compute indicator distribution for chart representation
  // This helps visualize real-time achievements in NABP, JD, STEAM elements
  const elementsBreakdown = {
    NABP: { BM: 0, MM: 0, BSH: 0, BSB: 0, total: 0 },
    JD: { BM: 0, MM: 0, BSH: 0, BSB: 0, total: 0 },
    STEAM: { BM: 0, MM: 0, BSH: 0, BSB: 0, total: 0 }
  };

  // Populate from checklists
  checklists.forEach(chk => {
    // ind_01 to 05 is NABP, 06 to 10 JD, 11 to 15 STEAM
    const idNum = parseInt(chk.indicatorId.replace('ind_', ''));
    let element: 'NABP' | 'JD' | 'STEAM' = 'NABP';
    if (idNum >= 6 && idNum <= 10) element = 'JD';
    else if (idNum >= 11) element = 'STEAM';
    
    const scale = chk.scale as keyof typeof REKAP_SCALES;
    // Handle typo correction from 'BSSB' to 'BSB' if exists in database
    const mappedScale = scale === 'BSSB' as any ? 'BSB' : scale;
    
    if (elementsBreakdown[element] && elementsBreakdown[element][mappedScale] !== undefined) {
      elementsBreakdown[element][mappedScale]++;
      elementsBreakdown[element].total++;
    }
  });

  // Calculate percentage average score assuming BM=1, MM=2, BSH=3, BSB=4
  const calcAverageScore = (breakdown: typeof elementsBreakdown.NABP) => {
    if (breakdown.total === 0) return 0;
    const totalPoints = (breakdown.BM * 1) + (breakdown.MM * 2) + (breakdown.BSH * 3) + (breakdown.BSB * 4);
    const maxPoints = breakdown.total * 4;
    return Math.round((totalPoints / maxPoints) * 100);
  };

  const scoreNABP = calcAverageScore(elementsBreakdown.NABP) || 75; // fallback defaults if blank/new
  const scoreJD = calcAverageScore(elementsBreakdown.JD) || 84;
  const scoreSTEAM = calcAverageScore(elementsBreakdown.STEAM) || 68;

  // Latest activity stream
  const activities = [
    ...anecdotals.map(a => ({
      type: 'Anekdot',
      studentName: students.find(s => s.id === a.studentId)?.name || 'Siswa',
      date: a.date,
      desc: a.factualBehaviour,
      tag: a.element,
      elementInfo: ELEMENTS_DETAILS[a.element],
      bgTone: a.element === 'NABP' ? 'bg-[#4ECDC4]/10 text-[#2D3436]' : a.element === 'JD' ? 'bg-[#FF6B6B]/10 text-[#2D3436]' : 'bg-[#FFE66D]/20 text-[#2D3436]'
    })),
    ...portfolios.map(p => ({
      type: 'Hasil Karya',
      studentName: students.find(s => s.id === p.studentId)?.name || 'Siswa',
      date: p.date,
      desc: p.title,
      tag: p.element,
      elementInfo: ELEMENTS_DETAILS[p.element],
      bgTone: p.element === 'NABP' ? 'bg-[#4ECDC4]/10 text-[#2D3436]' : p.element === 'JD' ? 'bg-[#FF6B6B]/10 text-[#2D3436]' : 'bg-[#FFE66D]/20 text-[#2D3436]'
    }))
  ].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, 4);

  return (
    <div className="flex-1 overflow-y-auto p-8 bg-[#F7F4EF] font-sans">
      
      {/* Upper Welcome Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 pb-6 border-b-3 border-[#2D3436]">
        <div>
          <h2 className="font-serif font-bold italic text-4xl text-[#2D2D2D] tracking-tight relative">
            Portal SAPA PAUD
          </h2>
          <p className="text-sm font-bold text-[#2D3436] mt-2">
            TK TUNAS BANGSA • KELAS B1 (MATAHARI) • <span className="text-[#FF6B6B]">Live Assessment Active</span>
          </p>
        </div>
        
        <div className="mt-4 md:mt-0 px-4 py-3 bg-[#FFE66D] rounded-xl shadow-[4px_4px_0px_#2D3436] border-2 border-[#2D3436] flex items-center space-x-3">
          <Award className="w-5 h-5 text-[#2D3436] shrink-0" />
          <div className="text-left select-none">
            <span className="text-[10px] text-[#2D3436]/70 font-mono uppercase block font-bold">Kurikulum Merdeka 2026</span>
            <span className="text-xs font-bold text-[#2D3436]">Integrasi Real-time</span>
          </div>
        </div>
      </div>

      {/* KPI Stats Grid - Neobrutalist Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        
        {/* KPI 1 - Students */}
        <div className="bg-white p-5 rounded-2xl border-3 border-[#2D3436] shadow-[5px_5px_0px_#2D3436] flex items-center justify-between hover:translate-y-[-2px] transition-transform">
          <div>
            <span className="text-xs font-mono font-bold tracking-wider text-slate-500 uppercase">Siswa Terdaftar</span>
            <h3 className="text-3xl font-extrabold text-[#2D2D2D] mt-1">{totalStudents} Anak</h3>
            <p className="text-xs font-bold text-slate-500 mt-1">
              A: {countGroupA} anak | B: {countGroupB} anak
            </p>
          </div>
          <div className="p-3 bg-[#FFE66D]/70 text-[#2D3436] rounded-xl border-2 border-[#2D3436]">
            <Users className="w-6 h-6" />
          </div>
        </div>

        {/* KPI 2 - Checklist */}
        <div className="bg-white p-5 rounded-2xl border-3 border-[#2D3436] shadow-[5px_5px_0px_#2D3436] flex items-center justify-between hover:translate-y-[-2px] transition-transform">
          <div>
            <span className="text-xs font-mono font-bold tracking-wider text-slate-500 uppercase">Input Ceklis</span>
            <h3 className="text-3xl font-extrabold text-[#2D2D2D] mt-1">{totalChecklists} Entri</h3>
            <p className="text-xs text-[#4ECDC4] font-bold flex items-center mt-1">
              <TrendingUp className="w-3.5 h-3.5 mr-1" /> Terkoneksi Lancar
            </p>
          </div>
          <div className="p-3 bg-[#4ECDC4]/70 text-white rounded-xl border-2 border-[#2D3436]">
            <ClipboardCheck className="w-6 h-6" />
          </div>
        </div>

        {/* KPI 3 - Anecdotal */}
        <div className="bg-white p-5 rounded-2xl border-3 border-[#2D3436] shadow-[5px_5px_0px_#2D3436] flex items-center justify-between hover:translate-y-[-2px] transition-transform">
          <div>
            <span className="text-xs font-mono font-bold tracking-wider text-slate-500 uppercase">Anekdot Khusus</span>
            <h3 className="text-3xl font-extrabold text-[#2D2D2D] mt-1">{totalAnecdotals} Kejadian</h3>
            <p className="text-xs font-bold text-slate-500 mt-1">Evaluasi empati afektif</p>
          </div>
          <div className="p-3 bg-[#FF6B6B]/75 text-white rounded-xl border-2 border-[#2D3436]">
            <FileText className="w-6 h-6" />
          </div>
        </div>

        {/* KPI 4 - Art Portfolios */}
        <div className="bg-white p-5 rounded-2xl border-3 border-[#2D3436] shadow-[5px_5px_0px_#2D3436] flex items-center justify-between hover:translate-y-[-2px] transition-transform">
          <div>
            <span className="text-xs font-mono font-bold tracking-wider text-slate-500 uppercase">Karya Portofolio</span>
            <h3 className="text-3xl font-extrabold text-[#2D2D2D] mt-1">{totalPortfolios} Hasil</h3>
            <p className="text-xs font-bold text-slate-500 mt-1">Eksplorasi STEAM seru</p>
          </div>
          <div className="p-3 bg-[#4ECDC4] text-[#2D3436] rounded-xl border-2 border-[#2D3436]">
            <Palette className="w-6 h-6" />
          </div>
        </div>

      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Real-time Curriculum Chart Score card */}
        <div className="lg:col-span-2 bg-white rounded-3xl border-3 border-[#2D3436] shadow-[7px_7px_0px_#2D3436] p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h4 className="font-serif font-bold italic text-2xl text-[#2D2D2D]">Capaian Pembelajaran Kolektif</h4>
                <p className="text-xs text-slate-500 font-medium">Metrik penilaian kumulatif berdasarkan Kurikulum Merdeka 2026</p>
              </div>
              <span className="text-[9px] font-mono tracking-wider text-[#2D3436] bg-[#FFE66D] border-2 border-[#2D3436] py-1 px-3 rounded-full font-bold">
                PONDASI EMAS
              </span>
            </div>

            {/* Element 1: NABP */}
            <div className="mb-6">
              <div className="flex items-center justify-between text-xs font-bold text-[#2D2D2D] mb-1.5">
                <span className="flex items-center">
                  <span className="w-3.5 h-3.5 rounded-full bg-[#4ECDC4] border-2 border-[#2D3436] mr-2" />
                  Keagamaan, Akhlak & Lingkungan Terpelihara (NABP)
                </span>
                <span className="text-[#4ECDC4] font-extrabold">{scoreNABP}%</span>
              </div>
              <div className="w-full bg-slate-100 h-4 rounded-full overflow-hidden border-2 border-[#2D3436]">
                <div 
                  className="bg-[#4ECDC4] h-full rounded-full transition-all duration-1000 border-r-2 border-[#2D3436]" 
                  style={{ width: `${scoreNABP}%` }}
                />
              </div>
              <div className="flex justify-between items-center text-[10px] text-slate-500 mt-1.5 font-bold">
                <span>Belum Muncul: {elementsBreakdown.NABP.BM}</span>
                <span>Mulai Muncul: {elementsBreakdown.NABP.MM}</span>
                <span>Asertif Mapan: {elementsBreakdown.NABP.BSH + elementsBreakdown.NABP.BSB}</span>
              </div>
            </div>

            {/* Element 2: JD */}
            <div className="mb-6">
              <div className="flex items-center justify-between text-xs font-bold text-[#2D2D2D] mb-1.5">
                <span className="flex items-center">
                  <span className="w-3.5 h-3.5 rounded-full bg-[#FF6B6B] border-2 border-[#2D3436] mr-2" />
                  Jati Diri, Emosi & Motorik Sehat (JD)
                </span>
                <span className="text-[#FF6B6B] font-extrabold">{scoreJD}%</span>
              </div>
              <div className="w-full bg-slate-100 h-4 rounded-full overflow-hidden border-2 border-[#2D3436]">
                <div 
                  className="bg-[#FF6B6B] h-full rounded-full transition-all duration-1000 border-r-2 border-[#2D3436]" 
                  style={{ width: `${scoreJD}%` }}
                />
              </div>
              <div className="flex justify-between items-center text-[10px] text-slate-500 mt-1.5 font-bold">
                <span>Belum Muncul: {elementsBreakdown.JD.BM}</span>
                <span>Mulai Muncul: {elementsBreakdown.JD.MM}</span>
                <span>Asertif Mapan: {elementsBreakdown.JD.BSH + elementsBreakdown.JD.BSB}</span>
              </div>
            </div>

            {/* Element 3: STEAM */}
            <div className="mb-4">
              <div className="flex items-center justify-between text-xs font-bold text-[#2D2D2D] mb-1.5">
                <span className="flex items-center">
                  <span className="w-3.5 h-3.5 rounded-full bg-[#FFE66D] border-2 border-[#2D3436] mr-2" />
                  Literasi Komunikasi & Kreativitas Eksploratif (STEAM)
                </span>
                <span className="text-[#FF6B6B] font-extrabold">{scoreSTEAM}%</span>
              </div>
              <div className="w-full bg-slate-100 h-4 rounded-full overflow-hidden border-2 border-[#2D3436]">
                <div 
                  className="bg-[#FFE66D] h-full rounded-full transition-all duration-1000 border-r-2 border-[#2D3436]" 
                  style={{ width: `${scoreSTEAM}%` }}
                />
              </div>
              <div className="flex justify-between items-center text-[10px] text-slate-500 mt-1.5 font-bold">
                <span>Belum Muncul: {elementsBreakdown.STEAM.BM}</span>
                <span>Mulai Muncul: {elementsBreakdown.STEAM.MM}</span>
                <span>Asertif Mapan: {elementsBreakdown.STEAM.BSH + elementsBreakdown.STEAM.BSB}</span>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-5 border-t border-slate-200 bg-[#F7F4EF] p-4 rounded-2xl border-2 border-[#2D3436] flex flex-col sm:flex-row items-center justify-between gap-3 shadow-[2px_2px_0px_#2D3436]">
            <div className="flex items-center space-x-2.5">
              <Sparkles className="w-5 h-5 text-[#FF6B6B] shrink-0 animate-bounce" />
              <p className="text-xs text-slate-600 font-bold">
                Evaluasi dinamis dari pengamatan ruang belajar pagi ini.
              </p>
            </div>
            <button 
              onClick={() => onNavigate('checklist')}
              className="text-xs font-bold text-[#2D2D2D] bg-[#FFE66D] border-2 border-[#2D3436] py-1.5 px-3.5 rounded-xl hover:-translate-y-0.5 transition-transform flex items-center space-x-1 cursor-pointer shadow-[2px_2px_0px_#2D3436] active:translate-y-0"
            >
              <span>Isi Ceklis Harian</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* 2026 Kurikulum Merdeka Guide card */}
        <div className="bg-white border-3 border-[#2D3436] shadow-[7px_7px_0px_#2D3436] text-[#2D2D2D] rounded-3xl p-6 flex flex-col justify-between">
          <div>
            <h4 className="font-serif font-bold italic text-2xl text-[#2D2D2D] border-b-2 border-slate-200 pb-2 mb-4">Metodologi PAUD 2026</h4>
            <p className="text-xs text-[#FF6B6B] font-bold">Inklusi & Merdeka Bermain-Belajar</p>

            <div className="space-y-4 mt-4">
              
              <div className="flex items-start space-x-2.5">
                <div className="w-6 h-6 rounded-lg bg-[#4ECDC4] text-[#2D3436] border-2 border-[#2D3436] flex items-center justify-center shrink-0 font-extrabold text-xs shadow-[1px_1px_0_#2D3436]">
                  A
                </div>
                <div>
                  <h5 className="text-xs font-extrabold text-[#2D2D2D]">Konstruksi Berbasis Fakta</h5>
                  <p className="text-[11px] text-slate-600 font-medium">Bebas prasangka guru. Catatan didasarkan pada ucapan verbal orisinal dan gerak motorik anak sesungguhnya.</p>
                </div>
              </div>

              <div className="flex items-start space-x-2.5">
                <div className="w-6 h-6 rounded-lg bg-[#FF6B6B] text-white border-2 border-[#2D3436] flex items-center justify-center shrink-0 font-extrabold text-xs shadow-[1px_1px_0_#2D3436]">
                  B
                </div>
                <div>
                  <h5 className="text-xs font-extrabold text-[#2D2D2D]">Stimulasi Berkelanjutan</h5>
                  <p className="text-[11px] text-slate-600 font-medium">Bukan memberi sanksi, melainkan melengkapi lingkungan dengan material kaya agar memantik hasrat eksplorasi.</p>
                </div>
              </div>

              <div className="flex items-start space-x-2.5">
                <div className="w-6 h-6 rounded-lg bg-[#FFE66D] text-[#2D3436] border-2 border-[#2D3436] flex items-center justify-center shrink-0 font-extrabold text-xs shadow-[1px_1px_0_#2D3436]">
                  C
                </div>
                <div>
                  <h5 className="text-xs font-extrabold text-[#2D2D2D]">Kemitraan Hangat Keluarga</h5>
                  <p className="text-[11px] text-slate-600 font-medium">Laporan dibuat bermutu, bebas nilai ranking, dan berfokus pada kolaborasi stimulasi harian di rumah.</p>
                </div>
              </div>

            </div>
          </div>

          <div className="mt-6 pt-4 border-t-2 border-dashed border-slate-200 text-[10px] text-slate-400 font-mono font-bold">
            No Regulasi RI Kemndikbudristek 12/2024.
          </div>
        </div>

      </div>

      {/* Activity Feed and Recent reports finalized */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
        
        {/* Latest observations activity feed */}
        <div className="lg:col-span-2 bg-white rounded-3xl border-3 border-[#2D3436] shadow-[7px_7px_0px_#2D3436] p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h4 className="font-serif font-bold italic text-2xl text-[#2D2D2D]">Umpan Observasi Terkini</h4>
              <p className="text-xs text-slate-500 font-medium">Peristiwa bermakna yang baru dipetakan guru kelas</p>
            </div>
            <button 
              onClick={() => onNavigate('anecdotal')}
              className="px-3 py-1 bg-[#4ECDC4] border-2 border-[#2D3436] rounded-xl text-xs font-bold text-[#2D3436] shadow-[2px_2px_0_#2D3436] hover:-translate-y-0.5 active:translate-y-0 transition-transform cursor-pointer"
            >
              Detail Anekdot
            </button>
          </div>

          {activities.length === 0 ? (
            <div className="p-8 text-center text-slate-400 text-xs">
              Belum ada observasi khusus terdaftar.
            </div>
          ) : (
            <div className="space-y-4">
              {activities.map((act, index) => (
                <div key={index} className="p-4 bg-white rounded-2xl border-2 border-[#2D3436] shadow-[3px_3px_0px_#2D3436] flex items-start space-x-3 hover:translate-x-0.5 transition-transform">
                  <div className={`px-2 py-1 text-[9px] uppercase font-mono rounded-lg border-2 border-[#2D3436] font-extrabold inline-block shrink-0 ${act.bgTone}`}>
                    {act.tag}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-[#2D2D2D]">
                      {act.studentName} — <span className="font-sans font-medium text-slate-500">{act.type}</span>
                    </p>
                    <p className="text-xs text-slate-600 mt-1.5 font-bold line-clamp-2 italic">
                      "{act.desc}"
                    </p>
                  </div>

                  <span className="text-[10px] text-slate-400 font-mono font-bold shrink-0">
                    {act.date}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Finalized report summary */}
        <div className="bg-white rounded-3xl border-3 border-[#2D3436] shadow-[7px_7px_0px_#2D3436] p-6 flex flex-col justify-between">
          <div>
            <h4 className="font-serif font-bold italic text-2xl text-[#2D2D2D] mb-2">Finalisasi Rapor</h4>
            <p className="text-xs text-slate-500 font-medium mb-6">Persiapan publikasi draf sumatif akhir rapor digital</p>
            
            <div className="p-4 bg-[#F7F4EF] rounded-2xl border-2 border-[#2D3436] shadow-[2px_2px_0_#2D3436]">
              <div className="flex justify-between items-center text-xs font-bold mb-3 text-[#2D2D2D]">
                <span>Status Rapor Selesai</span>
                <span className="font-extrabold">{finalizedRaporsVal} dari {totalStudents} Siswa</span>
              </div>
              
              <div className="w-full bg-white h-4 rounded-full overflow-hidden border-2 border-[#2D3436]">
                <div 
                  className="bg-[#4ECDC4] h-full rounded-full transition-all duration-1000 border-r-2 border-[#2D3436]" 
                  style={{ width: `${(finalizedRaporsVal / (totalStudents || 1)) * 100}%` }}
                />
              </div>
            </div>

            <div className="mt-6 p-4 bg-[#FF6B6B]/10 text-[#2D3436] rounded-2xl border-2 border-[#2D3436] text-[11px] leading-relaxed font-bold">
              Melalui asisten bertenaga <strong>Gemini AI</strong>, penyusunan deskripsi perkembangan rapor bermutu tinggi cukup memakan waktu 10 detik per murid!
            </div>
          </div>

          <button
            onClick={() => onNavigate('rapor')}
            className="w-full py-3 mt-6 bg-[#2D2D2D] hover:bg-slate-800 text-white rounded-2xl text-xs font-bold tracking-tight shadow-[4px_4px_0px_#FFE66D] border-2 border-[#2D2D2D] hover:-translate-y-0.5 active:translate-y-0 active:translate-x-0 transition-all flex items-center justify-center space-x-2 cursor-pointer"
          >
            <span>Buka Laporan Rapor AI</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>

    </div>
  );
}
