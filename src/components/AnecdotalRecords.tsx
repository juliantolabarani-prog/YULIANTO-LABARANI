import React, { useState } from 'react';
import { Student, AnecdotalEntry, CapaianElement } from '../types';
import { ELEMENTS_DETAILS } from '../data/kurikulum2026';
import { 
  FileText, 
  Plus, 
  Trash2, 
  Sparkles, 
  Loader2, 
  Calendar, 
  Clock, 
  MapPin, 
  HelpCircle,
  AlertTriangle
} from 'lucide-react';

interface AnecdotalRecordsProps {
  students: Student[];
  anecdotals: AnecdotalEntry[];
  setAnecdotals: React.Dispatch<React.SetStateAction<AnecdotalEntry[]>>;
}

export default function AnecdotalRecords({ students, anecdotals, setAnecdotals }: AnecdotalRecordsProps) {
  const [filterStudentId, setFilterStudentId] = useState<string>('ALL');
  const [showAddForm, setShowAddForm] = useState(false);

  // Form states
  const [studentId, setStudentId] = useState(students[0]?.id || '');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [timeOfIncident, setTimeOfIncident] = useState('09:30 WIB');
  const [location, setLocation] = useState('Ruang Kelas');
  const [activityContext, setActivityContext] = useState('');
  const [factualBehaviour, setFactualBehaviour] = useState('');
  const [teacherAnalysis, setTeacherAnalysis] = useState('');
  const [element, setElement] = useState<CapaianElement>('JD');
  const [actionTaken, setActionTaken] = useState('');

  // AI loading state
  const [isAiAnalyzing, setIsAiAnalyzing] = useState(false);
  const [aiError, setAiError] = useState('');

  // Handle AI analysis helper securely via backend proxy API
  const handleAiAutoAnalyze = async () => {
    if (!activityContext.trim() || !factualBehaviour.trim()) {
      alert("Mohon isi dahulu 'Konteks Peristiwa' dan 'Perilaku Faktual Teramati' anak agar AI memiliki konteks deskripsi yang cukup.");
      return;
    }

    setIsAiAnalyzing(true);
    setAiError('');

    try {
      const response = await fetch("/api/ai/analyze-anecdotal", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          activityContext,
          factualBehaviour,
          selectedElement: element
        })
      });

      if (!response.ok) {
        const errObj = await response.json();
        throw new Error(errObj.error || "Gagal mendapatkan analisis AI");
      }

      const parsedResult = await response.json();

      // Populate form fields from AI response
      if (parsedResult.recommendedElement) {
        setElement(parsedResult.recommendedElement);
      }
      if (parsedResult.pedagogicalAnalysis) {
        setTeacherAnalysis(`${parsedResult.subElement ? `[Sub-elemen: ${parsedResult.subElement}] ` : ''}${parsedResult.pedagogicalAnalysis}`);
      }
      if (parsedResult.recommendedAction) {
        setActionTaken(parsedResult.recommendedAction);
      }
    } catch (err: any) {
      console.error(err);
      setAiError(err.message || "Pastikan GEMINI_API_KEY terpasang di rahasia Anda.");
    } finally {
      setIsAiAnalyzing(false);
    }
  };

  const handleCreateAnecdotal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!factualBehaviour.trim() || !activityContext.trim() || !teacherAnalysis.trim()) {
      alert("Mohon isi seluruh bidang penting atau gunakan tombol bantuan AI.");
      return;
    }

    const newEntry: AnecdotalEntry = {
      id: `anec_${Date.now()}`,
      studentId,
      date,
      timeOfIncident,
      location,
      activityContext,
      factualBehaviour,
      teacherAnalysis,
      element,
      actionTaken
    };

    setAnecdotals(prev => [newEntry, ...prev]);
    setShowAddForm(false);

    // Reset fields
    setActivityContext('');
    setFactualBehaviour('');
    setTeacherAnalysis('');
    setActionTaken('');
  };

  const handleDeleteAnecdotal = (id: string) => {
    if (window.confirm("Apakah Anda yakin ingin menghapus catatan anekdot ini?")) {
      setAnecdotals(prev => prev.filter(a => a.id !== id));
    }
  };

  // Filter listings
  const filteredAnecdotals = anecdotals.filter(anec => {
    if (filterStudentId === 'ALL') return true;
    return anec.studentId === filterStudentId;
  });

  return (
    <div className="flex-1 overflow-y-auto p-8 bg-[#F7F4EF] font-sans">
      
      {/* Header section */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 pb-6 border-b-3 border-[#2D3436]">
        <div>
          <h2 className="font-serif font-bold italic text-4xl text-[#2D2D2D] tracking-tight">
            Catatan Anekdot (Penilaian Khusus)
          </h2>
          <p className="text-sm font-bold text-slate-500 mt-2">
            Mencatat peristiwa autentik luar biasa, tanggapan spontan, kematangan empati, dan motorik anak didik secara runut.
          </p>
        </div>

        <button
          onClick={() => {
            setShowAddForm(!showAddForm);
            setAiError('');
          }}
          className="mt-4 md:mt-0 px-5 py-3 bg-[#4ECDC4] text-[#2D3436] border-2 border-[#2D3436] rounded-xl font-bold flex items-center space-x-2 shadow-[4px_4px_0px_#2D3436] hover:-translate-y-0.5 active:translate-y-0 cursor-pointer transition-transform"
        >
          <Plus className="w-5 h-5" />
          <span>{showAddForm ? 'Tutup Formulir' : 'Catat Anekdot Baru'}</span>
        </button>
      </div>

      {/* Form block */}
      {showAddForm && (
        <div className="bg-white border-3 border-[#2D3436] rounded-3xl p-6 shadow-[6px_6px_0px_#2D3436] mb-8">
          <div className="flex items-center space-x-2 mb-4">
            <Sparkles className="w-5 h-5 text-[#FF6B6B]" />
            <h3 className="font-serif font-bold italic text-2xl text-[#2D2D2D]">Formulir Catatan Peristiwa</h3>
          </div>

          <form onSubmit={handleCreateAnecdotal} className="space-y-4">
            
            {/* Pupil selector */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#2D3436] mb-1">Nama Siswa *</label>
                <select
                  value={studentId}
                  onChange={(e) => setStudentId(e.target.value)}
                  className="w-full px-3.5 py-2 bg-[#F7F4EF] border-2 border-[#2D3436] text-slate-800 rounded-xl font-bold outline-none"
                >
                  {students.map(s => (
                    <option key={s.id} value={s.id}>{s.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#2D3436] mb-1">Tanggal Kejadian *</label>
                <input
                  type="date"
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full px-3.5 py-2 bg-[#F7F4EF] border-2 border-[#2D3436] text-slate-800 rounded-xl font-bold outline-none font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#2D3436] mb-1">Waktu / Jam Kejadian</label>
                <input
                  type="text"
                  value={timeOfIncident}
                  onChange={(e) => setTimeOfIncident(e.target.value)}
                  placeholder="Contoh: 10:15 WIB"
                  className="w-full px-3.5 py-2 bg-[#F7F4EF] border-2 border-[#2D3436] text-slate-800 rounded-xl font-bold outline-none font-sans"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#2D3436] mb-1">Lokasi Peristiwa *</label>
                <input
                  type="text"
                  required
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Contoh: Taman Bermain, Area Berwudhu, Pojok Baca"
                  className="w-full px-3.5 py-2 bg-[#F7F4EF] border-2 border-[#2D3436] text-slate-800 rounded-xl font-bold outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#2D3436] mb-1">Konteks Kegiatan / Aktivitas Saat Itu *</label>
                <input
                  type="text"
                  required
                  value={activityContext}
                  onChange={(e) => setActivityContext(e.target.value)}
                  placeholder="Contoh: Bermain balok berkelompok, Istirahat makan siang"
                  className="w-full px-3.5 py-2 bg-[#F7F4EF] border-2 border-[#2D3436] text-slate-800 rounded-xl font-bold outline-none"
                />
              </div>
            </div>

            {/* Factual Behavior - CORE input */}
            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="block text-xs font-bold text-[#2D3436]">Perilaku Faktual Teramati (Data Otentik) *</label>
                <span className="text-[10px] text-slate-500 font-bold font-mono">HINDARI OPINI GURU</span>
              </div>
              <textarea
                rows={3}
                required
                value={factualBehaviour}
                onChange={(e) => setFactualBehaviour(e.target.value)}
                placeholder="Deskripsikan dengan detail: Apa yang diucapkan anak secara harfiah & tindakan tubuhnya. Contoh: Fatih melihat Kevin jatuh, membantunya berdiri lalu memberi biskuitnya..."
                className="w-full p-3 bg-[#F7F4EF] border-2 border-[#2D3436] text-slate-800 rounded-2xl font-bold outline-none text-xs leading-relaxed"
              />
            </div>

            {/* AI Assistant Generator Bar */}
            <div className="bg-[#FFE66D]/40 p-4 rounded-2xl border-2 border-dashed border-[#2D3436] shadow-[2px_2px_0_#2D3436] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <h5 className="text-xs font-extrabold text-[#2D2D2D] flex items-center">
                  <Sparkles className="w-4 h-4 text-[#FF6B6B] mr-1.5 animate-pulse" />
                  Asisten Guru Digital PAUD AI
                </h5>
                <p className="text-[10px] text-slate-600 font-semibold mt-0.5">
                  Isi teks peristiwa di atas, lalu minta Gemini AI merumuskan analisis pedagogis & rencana stimulasi tindak lanjut secara otomatis sesuai Kurikulum Merdeka 2026.
                </p>
              </div>

              <button
                type="button"
                onClick={handleAiAutoAnalyze}
                disabled={isAiAnalyzing}
                className="px-4 py-2 bg-[#FFE66D] hover:bg-[#FFE66D]/95 text-[#2D3436] border-2 border-[#2D3436] rounded-xl font-bold text-xs shadow-[2px_2px_0_#2D3436] hover:translate-y-[-1px] transition-transform flex items-center justify-center space-x-1 cursor-pointer disabled:opacity-50"
              >
                {isAiAnalyzing ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin mr-1" />
                    <span>Menganalisis...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5 mr-1" />
                    <span>Analisis Cepat AI</span>
                  </>
                )}
              </button>
            </div>

            {aiError && (
              <div className="p-3 bg-rose-50 border border-rose-300 text-rose-700 rounded-xl text-xs font-semibold flex items-center space-x-2">
                <AlertTriangle className="w-4 h-4 shrink-0 text-rose-500" />
                <span>Error AI: {aiError}</span>
              </div>
            )}

            {/* Teacher elements analysis and action taken */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="md:col-span-1">
                <label className="block text-xs font-bold text-[#2D3436] mb-1 font-mono">FOKUS ELEMEN CP *</label>
                <select
                  value={element}
                  onChange={(e) => setElement(e.target.value as CapaianElement)}
                  className="w-full px-3.5 py-2 bg-[#F7F4EF] border-2 border-[#2D3436] text-slate-800 rounded-xl font-bold outline-none"
                >
                  <option value="NABP">Nilai Agama & Budi Pekerti (NABP)</option>
                  <option value="JD">Jati Diri (JD)</option>
                  <option value="STEAM">Literasi & STEAM</option>
                </select>
              </div>

              <div className="md:col-span-2">
                <label className="block text-xs font-bold text-[#2D3436] mb-1">Analisis Guru / Hubungan dengan Capaian Pembelajaran *</label>
                <input
                  type="text"
                  required
                  value={teacherAnalysis}
                  onChange={(e) => setTeacherAnalysis(e.target.value)}
                  placeholder="Analisis capaian tumbuh kembang anak dari peristiwa di atas..."
                  className="w-full px-3.5 py-2 bg-[#F7F4EF] border-2 border-[#2D3436] text-slate-800 rounded-xl font-bold outline-none text-xs"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#2D3436] mb-1">Tindak Lanjut / Stimulasi yang Direkomendasikan Guru</label>
              <input
                type="text"
                value={actionTaken}
                onChange={(e) => setActionTaken(e.target.value)}
                placeholder="Misal: Memberi apresiasi, mengulang tantangan motorik halus esok hari..."
                className="w-full px-3.5 py-2 bg-[#F7F4EF] border-2 border-[#2D3436] text-slate-800 rounded-xl font-bold outline-none text-xs"
              />
            </div>

            <div className="pt-2 border-t-2 border-dashed border-slate-100 flex justify-end space-x-2">
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="px-4 py-2 bg-slate-50 border-2 border-slate-200 hover:border-[#2D3436] text-slate-600 rounded-xl text-xs font-bold transition-colors cursor-pointer"
              >
                Batal
              </button>
              <button
                type="submit"
                className="px-5 py-2 bg-[#FF6B6B] text-white border-2 border-[#2D3436] shadow-[3px_3px_0px_#2D3436] rounded-xl text-xs font-bold hover:translate-y-[-1px] transition-transform cursor-pointer"
              >
                Simpan Catatan
              </button>
            </div>

          </form>
        </div>
      )}

      {/* Filter Roster List */}
      <div className="bg-white px-5 py-3.5 rounded-2xl border-3 border-[#2D3436] shadow-[4px_4px_0_#2D3436] mb-8 flex items-center space-x-3 overflow-x-auto text-xs font-bold">
        <span className="text-slate-500 font-mono shrink-0">LIHAT CATATAN ANAK:</span>
        <button
          onClick={() => setFilterStudentId('ALL')}
          className={`px-3 py-1.5 rounded-full border-2 border-[#2D3436] transition-colors cursor-pointer shrink-0 ${
            filterStudentId === 'ALL' ? 'bg-[#FFE66D] text-[#2D3436] shadow-[1px_1px_0_#2D3436]' : 'bg-[#F7F4EF]'
          }`}
        >
          Semua Anak Didik
        </button>

        {students.map(s => (
          <button
            key={s.id}
            onClick={() => setFilterStudentId(s.id)}
            className={`px-3 py-1.5 rounded-full border-2 border-[#2D3436] transition-colors cursor-pointer shrink-0 ${
              filterStudentId === s.id ? 'bg-[#4ECDC4] text-[#2D3436] shadow-[1px_1px_0_#2D3436]' : 'bg-[#F7F4EF]'
            }`}
          >
            {s.name}
          </button>
        ))}
      </div>

      {/* Record Listings */}
      {filteredAnecdotals.length === 0 ? (
        <div className="bg-white border-2 border-[#2D3436] rounded-2xl p-12 text-center shadow-[4px_4px_0_#2D3436]">
          <FileText className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <p className="text-slate-500 font-bold">Belum ada entri catatan anekdot terdata untuk kelompok ini.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {filteredAnecdotals.map((entry) => {
            const student = students.find(s => s.id === entry.studentId);
            const elementDetail = ELEMENTS_DETAILS[entry.element];
            const badgeTone = entry.element === 'NABP' ? 'bg-[#4ECDC4]' : entry.element === 'JD' ? 'bg-[#FF6B6B] text-white' : 'bg-[#FFE66D]';
            
            return (
              <div 
                key={entry.id}
                className="bg-white border-3 border-[#2D3436] rounded-3xl p-6 shadow-[6px_6px_0px_#2D3436] hover:translate-x-0.5 transition-transform relative"
              >
                
                {/* Trash icon */}
                <button
                  onClick={() => handleDeleteAnecdotal(entry.id)}
                  className="absolute top-5 right-5 p-1.5 text-rose-600 hover:text-white hover:bg-rose-500 border border-transparent hover:border-[#2D3436] rounded-lg transition-colors cursor-pointer"
                  title="Hapus Anekdot"
                >
                  <Trash2 className="w-4 h-4" />
                </button>

                {/* Grid header: pupil bio & badge */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b-2 border-dashed border-slate-100 mb-4 pr-10">
                  <div className="flex items-center space-x-3">
                    <img 
                      src={student?.avatar} 
                      alt={student?.name}
                      className="w-12 h-12 rounded-full border-2 border-[#2D3436] object-cover bg-slate-100" 
                    />
                    <div>
                      <h4 className="font-serif font-bold text-lg text-[#2D2D2D]">{student?.name}</h4>
                      <p className="text-xs text-[#666] font-bold">{student?.groupName}</p>
                    </div>
                  </div>

                  <span className={`px-3 py-1 text-xs font-bold font-mono uppercase tracking-wider rounded-lg border-2 border-[#2D3436] shadow-[2px_2px_0_#2D3436] ${badgeTone}`}>
                    CP: {entry.element}
                  </span>
                </div>

                {/* Grid incident metadata */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4 bg-[#F7F4EF] p-3 rounded-2xl border-2 border-[#2D3436]/60 text-xs font-bold text-[#2D3436]">
                  <div className="flex items-center space-x-1.5">
                    <Calendar className="w-4 h-4 text-slate-500 shrink-0" />
                    <span>Tgl: {entry.date}</span>
                  </div>
                  <div className="flex items-center space-x-1.5">
                    <Clock className="w-4 h-4 text-slate-500 shrink-0" />
                    <span>Jam: {entry.timeOfIncident || 'N/A'}</span>
                  </div>
                  <div className="flex items-center space-x-1.5">
                    <MapPin className="w-4 h-4 text-slate-500 shrink-0" />
                    <span className="truncate">Lokasi: {entry.location}</span>
                  </div>
                </div>

                {/* Core Text Areas */}
                <div className="space-y-4 text-xs">
                  
                  <div>
                    <h5 className="font-mono font-bold uppercase text-slate-400 mb-1">Aktivitas / Konteks Terjadi:</h5>
                    <p className="font-bold text-[#2D2D2D] bg-slate-50 p-2 rounded-xl border border-slate-200">{entry.activityContext}</p>
                  </div>

                  <div>
                    <h5 className="font-mono font-bold uppercase text-slate-400 mb-1">Perilaku Faktual Teramati (Apa yang dikerjakan & diucapkan):</h5>
                    <p className="font-bold text-slate-700 bg-white p-3.5 rounded-2xl border-2 border-dashed border-slate-300 italic leading-relaxed">
                      "{entry.factualBehaviour}"
                    </p>
                  </div>

                  <div className="bg-[#4ECDC4]/5 p-4 rounded-2xl border-2 border-dashed border-[#4ECDC4]/60">
                    <h5 className="font-mono font-bold uppercase text-[#4ECDC4] mb-1 flex items-center">
                      <Sparkles className="w-3.5 h-3.5 mr-1" /> Analisis Guru & Hubungan Capaian Pembelajaran:
                    </h5>
                    <p className="font-bold text-[#2D2D2D] leading-relaxed">{entry.teacherAnalysis}</p>
                  </div>

                  {entry.actionTaken && (
                    <div className="bg-[#FF6B6B]/5 p-4 rounded-2xl border-2 border-dashed border-[#FF6B6B]/60">
                      <h5 className="font-mono font-bold uppercase text-[#FF6B6B] mb-1">
                        Rekomendasi Tindak Lanjut / Stimulasi:
                      </h5>
                      <p className="font-bold text-slate-700 leading-relaxed">{entry.actionTaken}</p>
                    </div>
                  )}

                </div>

              </div>
            );
          })}
        </div>
      )}

    </div>
  );
}
