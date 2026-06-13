import React, { useState } from 'react';
import { 
  Student, 
  HafalanEntry, 
  HafalanCategory, 
  HafalanStatus 
} from '../types';
import { 
  BookOpen, 
  Plus, 
  Check, 
  Trash2, 
  Flame, 
  CheckCircle2, 
  Smile, 
  AlertCircle,
  Award,
  BookMarked,
  User, 
  MessageSquare,
  HelpCircle,
  X,
  PlusCircle,
  CheckCircle,
  ThumbsUp,
  RotateCcw
} from 'lucide-react';

interface HafalanControlProps {
  students: Student[];
  hafalanEntries: HafalanEntry[];
  setHafalanEntries: React.Dispatch<React.SetStateAction<HafalanEntry[]>>;
}

// Preset selections to help teachers select quickly
const PRESET_SURAH = [
  'Surah Al-Fatihah', 'Surah An-Nas', 'Surah Al-Falaq', 'Surah Al-Ikhlas', 
  'Surah Al-Lahab', 'Surah An-Nasr', 'Surah Al-Kafirun', 'Surah Al-Kautsar', 
  'Surah Al-Ma\'un', 'Surah Quraisy', 'Surah Al-Fil', 'Surah Al-Humazah'
];

const PRESET_DOA = [
  'Doa Sebelum Makan', 'Doa Sesudah Makan', 'Doa Sebelum Tidur', 'Doa Bangun Tidur', 
  'Doa Kedua Orang Tua', 'Doa Masuk Masjid', 'Doa Keluar Masjid', 'Doa Masuk Kamar Mandi', 
  'Doa Keluar Kamar Mandi', 'Doa Sebelum Belajar', 'Doa Kebaikan Dunia Akhirat'
];

const PRESET_HADITS = [
  'Hadits Kasih Sayang (Man La Yarham)', 'Hadits Menjaga Kebersihan (At-Thahuru Syathrul Iman)',
  'Hadits Senyum adalah Sedekah', 'Hadits Menahan Marah (La Taghdob)',
  'Hadits Keutamaan Belajar Al-Quran', 'Hadits Berkata Baik atau Diam'
];

export default function HafalanControl({
  students,
  hafalanEntries,
  setHafalanEntries
}: HafalanControlProps) {
  // Role switcher
  const [currentUserRole, setCurrentUserRole] = useState<'guru' | 'orangtua'>('guru');
  
  // Parental persona selection
  const [selectedStudentId, setSelectedStudentId] = useState<string>(students[0]?.id || '');
  
  // Active filter category ('Semua' | 'Surah' | 'Doa' | 'Hadits')
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<HafalanCategory | 'Semua'>('Semua');

  // Teacher sidebar interactive selection for active student assessment
  const [activeTeacherStudentId, setActiveTeacherStudentId] = useState<string>(students[0]?.id || '');

  // Modal / Form triggers
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState<HafalanEntry | null>(null);

  // Form creation state
  const [newCategory, setNewCategory] = useState<HafalanCategory>('Surah');
  const [newTitle, setNewTitle] = useState('');
  const [newTargetVerse, setNewTargetVerse] = useState('Lengkap');
  const [newStatus, setNewStatus] = useState<HafalanStatus>('Sedang Menghafal');
  const [newTeacherNotes, setNewTeacherNotes] = useState('');

  // Parent feedback state per card
  const [parentNotesText, setParentNotesText] = useState<{ [key: string]: string }>({});
  const [showParentNoteInput, setShowParentNoteInput] = useState<string | null>(null);

  const currentStudent = students.find(s => s.id === (currentUserRole === 'guru' ? activeTeacherStudentId : selectedStudentId)) || students[0];

  // Helper colors for status
  const getStatusBadge = (status: HafalanStatus) => {
    switch (status) {
      case 'Mutqin':
        return {
          label: 'Mutqin (Ahli)',
          color: 'bg-emerald-100 text-emerald-800 border-emerald-500',
          bg: 'bg-emerald-500',
          text: 'text-emerald-700'
        };
      case 'Lancar':
        return {
          label: 'Lancar',
          color: 'bg-teal-100 text-teal-800 border-teal-500',
          bg: 'bg-[#4ECDC4]',
          text: 'text-teal-700'
        };
      case 'Sedang Menghafal':
        return {
          label: 'Sedang Menghafal',
          color: 'bg-amber-100 text-amber-800 border-amber-500',
          bg: 'bg-[#FFE66D]',
          text: 'text-amber-700'
        };
      case 'Belum Mulai':
        return {
          label: 'Belum Mulai',
          color: 'bg-slate-100 text-slate-800 border-slate-400',
          bg: 'bg-slate-400',
          text: 'text-slate-500'
        };
    }
  };

  // Add Target
  const handleAddHafalan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle) return;

    const newEntry: HafalanEntry = {
      id: `haf_${Date.now()}`,
      studentId: activeTeacherStudentId,
      category: newCategory,
      title: newTitle,
      targetVerse: newTargetVerse || undefined,
      status: newStatus,
      lastTested: new Date().toISOString().split('T')[0],
      teacherNotes: newTeacherNotes,
      teacherName: 'Ibu Rahma, S.Pd.',
      isHomeAcknowledge: false
    };

    setHafalanEntries([newEntry, ...hafalanEntries]);
    
    // Reset form
    setNewTitle('');
    setNewTargetVerse('Lengkap');
    setNewStatus('Sedang Menghafal');
    setNewTeacherNotes('');
    setShowAddModal(false);
  };

  // Save Edit Hafalan
  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!showEditModal) return;

    setHafalanEntries(prev => prev.map(entry => 
      entry.id === showEditModal.id ? showEditModal : entry
    ));
    setShowEditModal(null);
  };

  // Delete Progress
  const handleDeleteHafalan = (id: string) => {
    if (confirm('Apakah Anda yakin ingin menghapus catatan kemajuan hafalan ini?')) {
      setHafalanEntries(prev => prev.filter(entry => entry.id !== id));
    }
  };

  // Parent Home Acknowledge / Muraja'ah checklist
  const handleToggleHomeAcknowledge = (id: string) => {
    setHafalanEntries(prev => prev.map(entry => {
      if (entry.id === id) {
        return {
          ...entry,
          isHomeAcknowledge: !entry.isHomeAcknowledge
        };
      }
      return entry;
    }));
  };

  // Parent submits feedback note
  const handleSaveParentNote = (id: string) => {
    const text = parentNotesText[id] || '';
    setHafalanEntries(prev => prev.map(entry => {
      if (entry.id === id) {
        return {
          ...entry,
          parentNotes: text || undefined
        };
      }
      return entry;
    }));
    setShowParentNoteInput(null);
  };

  // Filter entries to show
  const filteredEntries = hafalanEntries.filter(entry => {
    const belongsToStudent = entry.studentId === currentStudent?.id;
    const matchesCategory = activeCategoryFilter === 'Semua' || entry.category === activeCategoryFilter;
    return belongsToStudent && matchesCategory;
  });

  // Calculate statistics for the current selected student
  const studentTotalEntries = hafalanEntries.filter(e => e.studentId === currentStudent?.id);
  const mutqinCount = studentTotalEntries.filter(e => e.status === 'Mutqin').length;
  const lancarCount = studentTotalEntries.filter(e => e.status === 'Lancar').length;
  const menghafalCount = studentTotalEntries.filter(e => e.status === 'Sedang Menghafal').length;
  
  const totalHafalanCalculatedScore = studentTotalEntries.length > 0
    ? Math.round(
        ((mutqinCount * 100 + lancarCount * 75 + menghafalCount * 40) / (studentTotalEntries.length * 100)) * 100
      )
    : 0;

  return (
    <div id="hafalan-module-container" className="flex-1 flex flex-col h-screen overflow-hidden bg-[#F7F4EF]">
      {/* Neobrutalist Header */}
      <header className="p-4 px-6 bg-white border-b-3 border-[#2D3436] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 shrink-0 shadow-[2px_2px_0px_#2D3436]">
        <div>
          <div className="flex items-center space-x-2">
            <h2 className="text-xl font-serif font-bold italic text-[#2D2D2D] flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-[#4ECDC4]" />
              Buku Penghubung & Kontrol Hafalan
            </h2>
            <span className="text-[10px] px-2 py-0.5 bg-[#4ECDC4]/20 text-[#2D3436] rounded-full font-mono font-bold border-2 border-[#2D3436]">
              Dual-Arah
            </span>
          </div>
          <p className="text-xs text-slate-500 font-medium">
            Pemantauan hafalan surah pendek, doa harian, dan hadits moral akhlak anak didik
          </p>
        </div>

        {/* Role Switcher */}
        <div className="flex items-center space-x-3 bg-slate-100 p-1.5 rounded-xl border-2 border-[#2D3436] shadow-[2px_2px_0px_#2D3436]">
          <button 
            onClick={() => {
              setCurrentUserRole('guru');
            }}
            className={`px-3 py-1 text-xs font-bold rounded-lg cursor-pointer transition-colors ${
              currentUserRole === 'guru' 
                ? 'bg-[#FFE66D] border-2 border-[#2D3436] text-[#2D2D2D]' 
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            🧑‍🏫 Sebagai Guru
          </button>
          
          <button 
            onClick={() => {
              setCurrentUserRole('orangtua');
            }}
            className={`px-3 py-1 text-xs font-bold rounded-lg cursor-pointer transition-colors ${
              currentUserRole === 'orangtua' 
                ? 'bg-[#FF6B6B] text-white border-2 border-[#2D3436]' 
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            👪 Sebagai Wali Murid
          </button>
        </div>
      </header>

      {/* Parent select banner */}
      {currentUserRole === 'orangtua' && (
        <section className="bg-[#FFE66D]/15 p-4 px-6 border-b-2 border-[#2D3436] flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shrink-0 transition-all">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-[#4ECDC4] border-2 border-[#2D3436] flex items-center justify-center font-bold text-white shadow-[2px_2px_0px_#2D3436]">
              {currentStudent?.name.substring(0,2).toUpperCase()}
            </div>
            <div>
              <span className="text-[10px] text-slate-500 block font-mono font-bold">WALI DARI ANAK:</span>
              <select 
                value={selectedStudentId} 
                onChange={(e) => setSelectedStudentId(e.target.value)}
                className="font-bold text-sm bg-white border-2 border-[#2D3436] rounded-lg px-2 py-0.5 shadow-[1px_1px_0px_#2D3436] outline-none cursor-pointer"
              >
                {students.map(s => (
                  <option key={s.id} value={s.id}>{s.name} ({s.groupName})</option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex items-center space-x-2 text-xs font-bold text-slate-700 bg-white p-2.5 rounded-xl border-2 border-[#2D3436] shadow-[2px_2px_0px_#2D3436]">
            <Smile className="w-4 h-4 text-amber-500" />
            <span>Pendampingan hafalan harian di rumah memperkuat ikatan emosional anak.</span>
          </div>
        </section>
      )}

      {/* Main Body */}
      <div className="flex-1 flex overflow-hidden">
        
        {/* Left column: Student list (Only in Guru Mode) */}
        {currentUserRole === 'guru' && (
          <aside className="w-72 border-r-3 border-[#2D3436] bg-white flex flex-col h-full shrink-0">
            <div className="p-4 border-b-2 border-[#2D3436] bg-[#F7F4EF]/50">
              <span className="text-[10px] font-mono tracking-widest text-[#FF6B6B] block font-bold uppercase">Target Setoran Siswa</span>
              <h4 className="font-serif font-bold text-slate-850 text-xs mt-0.5">Pilih Anak Didik untuk Menilai</h4>
            </div>

            <div className="flex-1 overflow-y-auto p-2 space-y-1">
              {students.map((stud) => {
                const isSelected = stud.id === activeTeacherStudentId;
                const totalHaf = hafalanEntries.filter(e => e.studentId === stud.id).length;
                const finishedHaf = hafalanEntries.filter(e => e.studentId === stud.id && (e.status === 'Lancar' || e.status === 'Mutqin')).length;

                return (
                  <button
                    key={stud.id}
                    onClick={() => setActiveTeacherStudentId(stud.id)}
                    className={`w-full p-3 rounded-xl text-left border-2 flex items-center space-x-3 transition-all cursor-pointer ${
                      isSelected 
                        ? 'bg-[#FFE66D] border-2 border-[#2D3436] shadow-[2px_2px_0px_#2D3436] font-bold' 
                        : 'border-transparent hover:bg-slate-50 hover:border-[#2D3436]/20'
                    }`}
                  >
                    <div className="w-9 h-9 rounded-lg bg-[#4ECDC4] border-2 border-[#2D3436] flex items-center justify-center font-serif text-white shrink-0 text-xs font-bold shadow-[1px_1px_0px_#2D3436]">
                      {stud.name.substring(0,2).toUpperCase()}
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="text-xs font-bold text-slate-800 block leading-tight">{stud.name}</span>
                      <span className="text-[9px] text-[#FF6B6B] block font-mono font-bold">{stud.groupName}</span>
                      
                      <div className="flex items-center space-x-1.5 mt-1">
                        <span className="text-[9px] font-bold text-slate-500 bg-slate-100 px-1 border border-slate-200 rounded">
                          {finishedHaf}/{totalHaf} Hafal
                        </span>
                        {totalHaf > 0 && finishedHaf === totalHaf && (
                          <span className="text-[9px] font-bold text-emerald-600 bg-emerald-50 px-1 border border-emerald-200 rounded animate-bounce">
                            Lengkap
                          </span>
                        )}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </aside>
        )}

        {/* Right Section: Progress & Stats */}
        <div className="flex-1 flex flex-col h-full overflow-hidden">
          
          {/* Header Stats card of selected student */}
          <section className="p-6 pb-4 bg-white border-b-2 border-[#2D3436] shrink-0">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div className="flex items-center space-x-3.5">
                <div className="w-14 h-14 rounded-2xl bg-[#FFE66D] border-3 border-[#2D3436] shadow-[3px_3px_0px_#2D3436] flex items-center justify-center font-serif text-lg font-bold">
                  {currentStudent?.name.substring(0,2).toUpperCase()}
                </div>
                <div>
                  <h3 className="text-lg font-serif font-bold italic text-slate-800 leading-tight">
                    {currentStudent?.name}
                  </h3>
                  <div className="flex flex-wrap items-center gap-2 mt-1">
                    <span className="text-xs px-2.5 py-0.5 bg-slate-100 border-2 border-[#2D3436] rounded-full font-bold">
                      {currentStudent?.groupName}
                    </span>
                    <span className="text-xs text-slate-500 font-medium">
                      Wali: <strong className="text-slate-700">{currentStudent?.parentName}</strong>
                    </span>
                  </div>
                </div>
              </div>

              {/* Progress and mini widgets */}
              <div className="w-full md:w-auto flex items-center space-x-4">
                <div className="bg-white p-3 px-4 rounded-xl border-2 border-[#2D3436] shadow-[3px_3px_0px_#2D3436] text-center min-w-[130px]">
                  <span className="text-[9px] text-slate-500 font-mono block font-bold uppercase">Estimasi Capaian</span>
                  <div className="flex items-center justify-center space-x-1.5 mt-1">
                    <Award className="w-5 h-5 text-amber-500 shrink-0" />
                    <span className="text-xl font-mono font-bold text-slate-850">{totalHafalanCalculatedScore}%</span>
                  </div>
                </div>

                <div className="flex-1 md:w-48">
                  <div className="flex justify-between text-[10px] font-bold text-slate-500 mb-1">
                    <span>Kemajuan Hafalan</span>
                    <span>{mutqinCount + lancarCount} dari {studentTotalEntries.length} Selesai</span>
                  </div>
                  <div className="h-3 bg-slate-100 rounded-full border-2 border-[#2D3436] overflow-hidden shadow-sm">
                    <div 
                      className="h-full bg-emerald-400 transition-all duration-500"
                      style={{ width: `${totalHafalanCalculatedScore}%` }}
                    />
                  </div>
                </div>
                
                {currentUserRole === 'guru' && (
                  <button
                    onClick={() => setShowAddModal(true)}
                    className="px-4 py-2 bg-[#4ECDC4] text-white rounded-xl border-2 border-[#2D3436] font-bold text-xs flex items-center space-x-1.5 hover:-translate-y-0.5 hover:shadow-[3px_3px_0px_#2D3436] active:translate-y-px transition-all cursor-pointer shadow-[2px_2px_0px_#2D3436]"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Beri Target Baru</span>
                  </button>
                )}
              </div>
            </div>

            {/* Sub Filter Category Navigation */}
            <div className="flex items-center space-x-2 mt-6 overflow-x-auto whitespace-nowrap">
              <span className="text-[10px] font-mono font-bold tracking-wider text-slate-500 uppercase mr-1">Filter Kategori:</span>
              {(['Semua', 'Surah', 'Doa', 'Hadits'] as const).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategoryFilter(cat)}
                  className={`px-3.5 py-1 rounded-lg text-xs font-bold border-2 cursor-pointer transition-all ${
                    activeCategoryFilter === cat 
                      ? 'bg-[#FFE66D] border-[#2D3436] text-[#2D2D2D] shadow-[2px_2px_0px_#2D3436] scale-[1.03]' 
                      : 'border-transparent text-slate-600 hover:bg-[#F7F4EF]/70 hover:border-[#2D3436]/30'
                  }`}
                >
                  {cat === 'Semua' ? '🔥 Semua Hafalan' : cat === 'Surah' ? '📖 Surah Pendek' : cat === 'Doa' ? '🤲 Doa Sehari-hari' : '💬 Hadits Pilihan'}
                </button>
              ))}
            </div>
          </section>

          {/* Core Content Grid list of assessment items */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {filteredEntries.length === 0 ? (
              <div className="p-12 text-center bg-white border-3 border-[#2D3436] shadow-[4px_4px_0px_#2D3436] rounded-2xl max-w-xl mx-auto mt-8">
                <BookMarked className="w-12 h-12 text-[#FF6B6B] mx-auto mb-3.5" />
                <h4 className="font-serif font-bold text-slate-800 text-base">Belum ada target hafalan terdaftar</h4>
                <p className="text-xs text-slate-500 mt-1.5 max-w-sm mx-auto">
                  {currentUserRole === 'guru' 
                    ? 'Klik tombol "Beri Target Baru" untuk mendaftarkan hapalan Surah, Doa, atau Hadits bagi siswa ini.' 
                    : 'Masukan hafalan belum didaftarkan guru. Silahkan tanyakan lewat Hub Chat Komunikasi.'}
                </p>
                {currentUserRole === 'guru' && (
                  <button
                    onClick={() => setShowAddModal(true)}
                    className="mt-4 px-4 py-1.5 bg-[#FFE66D] border-2 border-[#2D3436] text-xs font-bold rounded-lg shadow-[2px_2px_0px_#2D3436]"
                  >
                    Mulai Daftarkan Hafalan
                  </button>
                )}
              </div>
            ) : (
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 max-w-6xl mx-auto">
                {filteredEntries.map((entry) => {
                  const statusDetails = getStatusBadge(entry.status);

                  return (
                    <article 
                      key={entry.id}
                      className="bg-white border-3 border-[#2D3436] shadow-[4px_4px_0px_#2D3436] rounded-2xl p-5 flex flex-col justify-between transition-all"
                    >
                      {/* Top Row: category badge + edit buttons */}
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center space-x-2">
                          <span className={`px-2.5 py-0.5 rounded-full font-mono text-[9px] font-bold border-2 border-[#2D3436] ${
                            entry.category === 'Surah' 
                              ? 'bg-[#4ECDC4] text-white' 
                              : entry.category === 'Doa' 
                                ? 'bg-[#FFE66D] text-[#2D2D2D]' 
                                : 'bg-[#FF6B6B] text-white'
                          }`}>
                            {entry.category}
                          </span>
                          
                          <span className={`px-2 py-0.5 text-[9px] font-bold rounded border ${statusDetails.color}`}>
                            {statusDetails.label}
                          </span>
                        </div>

                        {/* Actions for teacher */}
                        {currentUserRole === 'guru' && (
                          <div className="flex items-center space-x-1.5">
                            <button
                              onClick={() => setShowEditModal(entry)}
                              className="p-1 px-1.5 text-xs font-mono font-bold hover:bg-slate-100 rounded border border-slate-300 transition-all cursor-pointer"
                              title="Sunting kemajuan"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => handleDeleteHafalan(entry.id)}
                              className="p-1 px-1.5 text-xs text-rose-500 hover:text-white hover:bg-rose-500 border border-transparent hover:border-[#2D3436] rounded transition-all cursor-pointer font-bold"
                              title="Hapus"
                            >
                              Hapus
                            </button>
                          </div>
                        )}
                      </div>

                      {/* Content Section */}
                      <div className="mb-4">
                        <div className="flex items-center space-x-1.5 mb-1 bg-slate-50/50 p-1.5 rounded-lg border border-slate-100">
                          <h4 className="font-serif font-bold text-[#2D2D2D] text-base">
                            {entry.title}
                          </h4>
                          {entry.targetVerse && (
                            <span className="text-[11px] font-mono text-slate-500 font-bold bg-white px-1.5 border border-slate-200 rounded">
                              ({entry.targetVerse})
                            </span>
                          )}
                        </div>

                        <div className="mt-3.5 space-y-2.5">
                          {/* Teacher Notes */}
                          <div className="bg-[#F7F4EF]/30 p-3 rounded-xl border border-dashed border-[#2D3436]/20">
                            <div className="flex items-center justify-between text-[9px] font-mono font-bold text-slate-400 mb-1">
                              <span>CATATAN GURU • {entry.lastTested}</span>
                              <span className="text-slate-600">{entry.teacherName}</span>
                            </div>
                            <p className="text-slate-650 text-xs leading-relaxed italic">
                              {entry.teacherNotes || 'Materi sedang berlangsung dipandu guru kelas.'}
                            </p>
                          </div>

                          {/* Parental Home-Review Check (The interactive Two-Way bridge) */}
                          <div className={`p-3 rounded-xl border-2 transition-all flex flex-col justify-between gap-2 ${
                            entry.isHomeAcknowledge 
                              ? 'bg-emerald-50 border-emerald-500/80 shadow-[1px_1px_0px_emerald-500]' 
                              : 'bg-slate-50 border-slate-200'
                          }`}>
                            <div className="flex items-start justify-between gap-4">
                              <div className="flex items-start space-x-2">
                                <div className={`p-1 rounded-lg shrink-0 ${entry.isHomeAcknowledge ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-200 text-slate-400'}`}>
                                  <CheckCircle className="w-4 h-4" />
                                </div>
                                <div>
                                  <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                                    Simakan Rumah (Muraja'ah Wali)
                                    {entry.isHomeAcknowledge && (
                                      <span className="text-[9px] bg-emerald-100 text-emerald-800 font-mono font-bold px-1.5 rounded uppercase">Sudah</span>
                                    )}
                                  </span>
                                  <p className="text-[10px] text-slate-500">Orang tua ikut mendengarkan setoran hafalan anak di rumah</p>
                                </div>
                              </div>

                              {currentUserRole === 'orangtua' && (
                                <button
                                  onClick={() => handleToggleHomeAcknowledge(entry.id)}
                                  className={`px-3 py-1 text-[10px] font-mono font-bold rounded-lg border-2 shadow-[1px_1px_0px_#2D3436] active:translate-y-px transition-all cursor-pointer ${
                                    entry.isHomeAcknowledge 
                                      ? 'bg-amber-300 border-[#2D3436] text-amber-900' 
                                      : 'bg-[#4ECDC4] border-[#2D3436] text-white'
                                  }`}
                                >
                                  {entry.isHomeAcknowledge ? 'Batal Simak' : 'Setel Selesai'}
                                </button>
                              )}
                            </div>

                            {/* Parent feedback notes details representation */}
                            {entry.parentNotes ? (
                              <div className="mt-1 bg-white p-2 rounded-lg border border-emerald-200/60 flex items-start gap-2">
                                <MessageSquare className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                                <div className="text-[11px] leading-tight text-slate-650">
                                  <strong className="text-emerald-700 block">Keluarga:</strong>
                                  <p className="italic">"{entry.parentNotes}"</p>
                                </div>
                              </div>
                            ) : (
                              currentUserRole === 'orangtua' && showParentNoteInput !== entry.id && (
                                <button
                                  onClick={() => setShowParentNoteInput(entry.id)}
                                  className="text-[10px] text-[#4ECDC4] hover:underline font-bold text-left self-start mt-1 flex items-center space-x-1"
                                >
                                  <span>+ Beri catatan balasan ke Guru</span>
                                </button>
                              )
                            )}

                            {/* Parent feedback inline input form inside the card */}
                            {currentUserRole === 'orangtua' && showParentNoteInput === entry.id && (
                              <div className="mt-2 text-right bg-white p-2 rounded-lg border border-[#2D3436]">
                                <textarea
                                  value={parentNotesText[entry.id] || ''}
                                  onChange={(e) => setParentNotesText({ ...parentNotesText, [entry.id]: e.target.value })}
                                  placeholder="Tulis laporan murojaah: e.g. Ananda bisa, cuma suka keliru di lafadz..."
                                  className="w-full text-xs bg-slate-50 p-1.5 rounded border focus:outline-none"
                                  rows={2}
                                />
                                <div className="flex justify-end space-x-1.5 mt-1.5">
                                  <button
                                    onClick={() => setShowParentNoteInput(null)}
                                    className="px-2 py-0.5 bg-slate-100 text-[10px] rounded border"
                                  >
                                    Batal
                                  </button>
                                  <button
                                    onClick={() => handleSaveParentNote(entry.id)}
                                    className="px-2 py-0.5 bg-emerald-500 text-white text-[10px] rounded font-bold"
                                  >
                                    Kirim
                                  </button>
                                </div>
                              </div>
                            )}

                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>

        </div>

      </div>

      {/* ========================================== */}
      {/* MODALS / POPUPS */}
      {/* ========================================== */}
      
      {/* Modal Add Target Hafalan (Guru View) */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-xs">
          <div className="bg-white border-3 border-[#2D3436] shadow-[6px_6px_0px_#2D3436] rounded-2xl max-w-md w-full p-6 relative">
            <button 
              onClick={() => setShowAddModal(false)}
              className="absolute top-4 right-4 p-1 hover:bg-slate-100 rounded-lg border-2 border-transparent hover:border-[#2D3436] transition-all"
            >
              <X className="w-4 h-4 text-slate-500" />
            </button>

            <h4 className="font-serif font-bold text-lg text-slate-800 mb-1 flex items-center gap-2">
              <PlusCircle className="w-5 h-5 text-[#4ECDC4]" />
              Tambah Target Hafalan
            </h4>
            <p className="text-xs text-slate-500 mb-4">Laporkan kemajuan serta tentukan target hafalan materi harian siswa didikan.</p>

            <form onSubmit={handleAddHafalan} className="space-y-4">
              <div>
                <label className="text-[10px] font-bold font-mono text-slate-500 uppercase block mb-1">Kategori Pelajaran</label>
                <div className="grid grid-cols-3 gap-2">
                  {(['Surah', 'Doa', 'Hadits'] as const).map(cat => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => {
                        setNewCategory(cat);
                        setNewTitle('');
                      }}
                      className={`py-1.5 text-xs font-bold rounded-lg border-2 transition-all ${
                        newCategory === cat 
                          ? 'bg-[#FFE66D] border-[#2D3436] text-[#2D2D2D] shadow-[1px_1px_0px_#2D3436]' 
                          : 'bg-white border-slate-300 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-[10px] font-bold font-mono text-slate-500 uppercase block mb-1">Pilih Hafalan (Preset atau Tulis Bebas)</label>
                <div className="flex gap-1.5 mb-1.5 overflow-x-auto pb-1 max-w-full">
                  {(newCategory === 'Surah' ? PRESET_SURAH : newCategory === 'Doa' ? PRESET_DOA : PRESET_HADITS).map(preset => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setNewTitle(preset)}
                      className="px-2.5 py-1 bg-slate-100 hover:bg-[#4ECDC4]/20 border border-slate-300 text-[10px] font-bold rounded-full whitespace-nowrap"
                    >
                      {preset.split(' (')[0]}
                    </button>
                  ))}
                </div>
                <input 
                  type="text" 
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="Ketik nama hafalan..."
                  className="w-full bg-slate-50 border-2 border-[#2D3436] p-2 text-xs rounded-xl"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] font-bold font-mono text-slate-500 uppercase block mb-1">Batas Target Ayat</label>
                  <input 
                    type="text" 
                    value={newTargetVerse} 
                    onChange={(e) => setNewTargetVerse(e.target.value)}
                    placeholder="e.g. Lengkap atau Ayat 1-5"
                    className="w-full bg-slate-50 border-2 border-[#2D3436] p-2 text-xs rounded-xl"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-bold font-mono text-slate-500 uppercase block mb-1">Status Penilaian</label>
                  <select
                    value={newStatus}
                    onChange={(e) => setNewStatus(e.target.value as HafalanStatus)}
                    className="w-full bg-slate-50 border-2 border-[#2D3436] p-2 text-xs rounded-xl outline-none"
                  >
                    <option value="Belum Mulai">Belum Mulai</option>
                    <option value="Sedang Menghafal">Sedang Menghafal</option>
                    <option value="Lancar">Lancar</option>
                    <option value="Mutqin">Mutqin (Sangat Lancar)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-[10px] font-bold font-mono text-slate-500 uppercase block mb-1">Catatan Evaluasi Guru (Makhraj/Tadabbur/Kelancaran)</label>
                <textarea
                  value={newTeacherNotes}
                  onChange={(e) => setNewTeacherNotes(e.target.value)}
                  placeholder="e.g. Bacaannya berirama merdu sekali, perhatikan panjang mad thabi'i..."
                  rows={3}
                  className="w-full bg-slate-50 border-2 border-[#2D3436] p-2 text-xs rounded-xl"
                />
              </div>

              <div className="flex justify-end space-x-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 text-xs font-bold border-2 border-[#2D3436] rounded-xl hover:bg-slate-50"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#4ECDC4] text-white font-bold border-2 border-[#2D3436] rounded-xl shadow-[2px_2px_0px_#2D3436] hover:-translate-y-0.5 active:translate-y-px transition-all"
                >
                  Simpan Target
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal Edit Target Hafalan (Guru View) */}
      {showEditModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-xs">
          <div className="bg-white border-3 border-[#2D3436] shadow-[6px_6px_0px_#2D3436] rounded-2xl max-w-md w-full p-6 relative">
            <button 
              onClick={() => setShowEditModal(null)}
              className="absolute top-4 right-4 p-1 hover:bg-slate-100 rounded-lg border-2 border-transparent hover:border-[#2D3436] transition-all"
            >
              <X className="w-4 h-4 text-slate-500" />
            </button>

            <h4 className="font-serif font-bold text-lg text-slate-800 mb-1 flex items-center gap-2">
              <PlusCircle className="w-5 h-5 text-amber-500" />
              Sunting Hafalan / Penilaian
            </h4>
            <p className="text-xs text-slate-500 mb-4">Ubah target atau perbarui status dan catatan muraja'ah.</p>

            <form onSubmit={handleSaveEdit} className="space-y-4">
              <div>
                <label className="text-[10px] font-bold font-mono text-slate-500 uppercase block mb-1">Nama Materi</label>
                <input 
                  type="text" 
                  value={showEditModal.title}
                  onChange={(e) => setShowEditModal({ ...showEditModal, title: e.target.value })}
                  className="w-full bg-slate-50 border-2 border-[#2D3436] p-2.5 text-xs rounded-xl"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] font-bold font-mono text-slate-500 uppercase block mb-1">Target Ayat</label>
                  <input 
                    type="text" 
                    value={showEditModal.targetVerse || ''} 
                    onChange={(e) => setShowEditModal({ ...showEditModal, targetVerse: e.target.value })}
                    placeholder="Lengkap"
                    className="w-full bg-slate-50 border-2 border-[#2D3436] p-2 text-xs rounded-xl"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-bold font-mono text-slate-500 uppercase block mb-1">Status Tingkat Kelancaran</label>
                  <select
                    value={showEditModal.status}
                    onChange={(e) => setShowEditModal({ ...showEditModal, status: e.target.value as HafalanStatus })}
                    className="w-full bg-slate-50 border-2 border-[#2D3436] p-2 text-xs rounded-xl outline-none"
                  >
                    <option value="Belum Mulai">Belum Mulai</option>
                    <option value="Sedang Menghafal">Sedang Menghafal</option>
                    <option value="Lancar">Lancar</option>
                    <option value="Mutqin">Mutqin (Sangat Lancar)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-[10px] font-bold font-mono text-slate-500 uppercase block mb-1">Catatan Evaluasi Guru Terbaru</label>
                <textarea
                  value={showEditModal.teacherNotes || ''}
                  onChange={(e) => setShowEditModal({ ...showEditModal, teacherNotes: e.target.value })}
                  rows={4}
                  className="w-full bg-slate-50 border-2 border-[#2D3436] p-2 text-xs rounded-xl"
                />
              </div>

              <div className="flex justify-end space-x-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setShowEditModal(null)}
                  className="px-4 py-2 text-xs font-bold border-2 border-[#2D3436] rounded-xl hover:bg-slate-50"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-emerald-500 text-white font-bold border-2 border-[#2D3436] rounded-xl shadow-[2px_2px_0px_#2D3436] hover:-translate-y-0.5 active:translate-y-px transition-all"
                >
                  Simpan Perubahan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
