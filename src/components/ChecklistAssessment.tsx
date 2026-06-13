import React, { useState } from 'react';
import { Student, ChecklistEntry, Indicator } from '../types';
import { INDICATORS, ELEMENTS_DETAILS, REKAP_SCALES } from '../data/kurikulum2026';
import { 
  ClipboardCheck, 
  ChevronRight, 
  Calendar, 
  Baby, 
  Save, 
  CheckCircle,
  HelpCircle,
  Sparkles
} from 'lucide-react';

interface ChecklistAssessmentProps {
  students: Student[];
  checklists: ChecklistEntry[];
  setChecklists: React.Dispatch<React.SetStateAction<ChecklistEntry[]>>;
}

export default function ChecklistAssessment({ students, checklists, setChecklists }: ChecklistAssessmentProps) {
  // Select state
  const [selectedStudentId, setSelectedStudentId] = useState(students[0]?.id || '');
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedElementFilter, setSelectedElementFilter] = useState<'ALL' | 'NABP' | 'JD' | 'STEAM'>('ALL');

  // Interactive notes/scales buffers
  const [tempScales, setTempScales] = useState<Record<string, 'BM' | 'MM' | 'BSH' | 'BSB'>>({});
  const [tempNotes, setTempNotes] = useState<Record<string, string>>({});
  const [feedbackMsg, setFeedbackMsg] = useState('');

  // When selected student or date changes, load current entries
  const currentStudent = students.find(s => s.id === selectedStudentId);

  // Sync state from existing checklists
  React.useEffect(() => {
    if (!selectedStudentId) return;
    
    const activeEntries = checklists.filter(
      chk => chk.studentId === selectedStudentId && chk.date === selectedDate
    );

    const initialScales: Record<string, 'BM' | 'MM' | 'BSH' | 'BSB'> = {};
    const initialNotes: Record<string, string> = {};

    INDICATORS.forEach(ind => {
      const match = activeEntries.find(ent => ent.indicatorId === ind.id);
      if (match) {
        // Map BSSB if exist to BSB
        initialScales[ind.id] = (match.scale as any) === 'BSSB' ? 'BSB' : (match.scale as any);
        initialNotes[ind.id] = match.notes || '';
      } else {
        initialScales[ind.id] = 'BM'; // default init
        initialNotes[ind.id] = '';
      }
    });

    setTempScales(initialScales);
    setTempNotes(initialNotes);
    setFeedbackMsg('');
  }, [selectedStudentId, selectedDate, checklists]);

  // Handle single indicator click
  const handleScaleSelect = (indicatorId: string, scale: 'BM' | 'MM' | 'BSH' | 'BSB') => {
    setTempScales(prev => ({
      ...prev,
      [indicatorId]: scale
    }));
  };

  // Handle single note change
  const handleNoteChange = (indicatorId: string, text: string) => {
    setTempNotes(prev => ({
      ...prev,
      [indicatorId]: text
    }));
  };

  // Save changes
  const handleSaveChecklist = () => {
    if (!selectedStudentId) {
      alert("Silakan pilih anak didik terlebih dahulu.");
      return;
    }

    // Filter out existing checklists for this student & date
    const remainingChecklists = checklists.filter(
      chk => !(chk.studentId === selectedStudentId && chk.date === selectedDate)
    );

    // Form new checklist records
    const newEntries: ChecklistEntry[] = INDICATORS.map(ind => ({
      id: `chk_${selectedStudentId}_${ind.id}_${selectedDate}`,
      studentId: selectedStudentId,
      date: selectedDate,
      indicatorId: ind.id,
      scale: tempScales[ind.id] || 'BM',
      notes: tempNotes[ind.id] || ''
    }));

    setChecklists([...remainingChecklists, ...newEntries]);
    setFeedbackMsg("Berhasil menyimpan ceklis perkembangan harian anak secara real-time!");
    setTimeout(() => setFeedbackMsg(''), 4000);
  };

  // Filter indicators
  const displayedIndicators = INDICATORS.filter(ind => {
    if (selectedElementFilter === 'ALL') return true;
    return ind.element === selectedElementFilter;
  });

  return (
    <div className="flex-1 overflow-y-auto p-8 bg-[#F7F4EF] font-sans">
      
      {/* Header Element */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 pb-6 border-b-3 border-[#2D3436]">
        <div>
          <h2 className="font-serif font-bold italic text-4xl text-[#2D2D2D] tracking-tight">
            Instrumen Ceklis Harian
          </h2>
          <p className="text-sm font-bold text-slate-500 mt-2">
            Metode observasi cepat mikro, memberi penilaian perkembangan berdasarkan bukti log sains & motorik.
          </p>
        </div>
      </div>

      {/* Target pupil and date parameters block */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        
        {/* Pupil Selector card */}
        <div className="bg-white p-5 rounded-2xl border-3 border-[#2D3436] shadow-[4px_4px_0_#2D3436]">
          <label className="block text-xs font-bold text-slate-500 font-mono uppercase mb-2 flex items-center">
            <Baby className="w-4 h-4 mr-1 text-[#FF6B6B]" /> Pilih Anak Didik
          </label>
          <select
            value={selectedStudentId}
            onChange={(e) => setSelectedStudentId(e.target.value)}
            className="w-full px-3.5 py-2.5 bg-[#F7F4EF] border-2 border-[#2D3436] text-slate-800 rounded-xl font-bold outline-none"
          >
            {students.map(s => (
              <option key={s.id} value={s.id}>
                {s.name} ({s.groupName.includes('Kelompok A') ? 'Kelompok A' : 'Kelompok B'})
              </option>
            ))}
          </select>
          
          {currentStudent && (
            <div className="mt-4 flex items-center space-x-3 p-3 bg-slate-50 rounded-xl border border-slate-200">
              <img 
                src={currentStudent.avatar} 
                alt={currentStudent.name}
                className="w-10 h-10 rounded-full border border-slate-300 object-cover" 
              />
              <div className="text-left">
                <p className="text-xs font-bold text-slate-800">{currentStudent.name}</p>
                <p className="text-[10px] text-slate-500">Ortu: {currentStudent.parentName} | NISN: {currentStudent.nisn}</p>
              </div>
            </div>
          )}
        </div>

        {/* Date Selector Card */}
        <div className="bg-white p-5 rounded-2xl border-3 border-[#2D3436] shadow-[4px_4px_0_#2D3436]">
          <label className="block text-xs font-bold text-slate-500 font-mono uppercase mb-2 flex items-center">
            <Calendar className="w-4 h-4 mr-1 text-[#4ECDC4]" /> Tanggal Observasi
          </label>
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="w-full px-3.5 py-2.5 bg-[#F7F4EF] border-2 border-[#2D3436] text-slate-800 font-bold rounded-xl outline-none"
          />
          <span className="text-[10px] text-slate-400 font-mono block mt-3 font-semibold">
            * Sebaiknya dicatat di akhir jam belajar sekolah.
          </span>
        </div>

        {/* Action Button & Status feedback */}
        <div className="bg-white p-5 rounded-2xl border-3 border-[#2D3436] shadow-[4px_4px_0_#2D3436] flex flex-col justify-between">
          <div>
            <span className="text-xs font-bold font-mono text-[#FF6B6B] block uppercase">PENINJAUAN & SIMPAN</span>
            <p className="text-xs text-slate-600 mt-1 font-medium">Klik simpan untuk merekam perubahan observasi siswa dalam cloud database.</p>
          </div>

          <button
            onClick={handleSaveChecklist}
            className="w-full py-2.5 bg-[#4ECDC4] hover:bg-[#4ECDC4]/90 text-[#2D3436] border-2 border-[#2D3436] rounded-xl font-bold shadow-[2px_2px_0_#2D3436] hover:translate-y-[-1px] transition-transform flex items-center justify-center space-x-2 cursor-pointer mt-4"
          >
            <Save className="w-4 h-4 font-extrabold" />
            <span>Simpan Log Ceklis</span>
          </button>
        </div>

      </div>

      {feedbackMsg && (
        <div className="mb-6 p-4 bg-emerald-50 text-emerald-800 border-2 border-emerald-300 rounded-xl flex items-center space-x-3 shadow-sm animate-bounce">
          <CheckCircle className="w-5 h-5 text-emerald-600" />
          <span className="text-xs font-bold">{feedbackMsg}</span>
        </div>
      )}

      {/* Rapor Elemen filter toolbar */}
      <div className="bg-white rounded-2xl border-3 border-[#2D3436] shadow-[4px_4px_0_#2D3436] p-4 mb-6 flex items-center space-x-2 overflow-x-auto text-xs font-bold">
        <span className="text-xs font-mono text-[#2D3436] shrink-0">FILTER ELEMEN CP:</span>
        {[
          { id: 'ALL', label: 'Semua Elemen' },
          { id: 'NABP', label: 'Amanah & Budi Pekerti (NABP)' },
          { id: 'JD', label: 'Jati Diri & Motorik (JD)' },
          { id: 'STEAM', label: 'STEAM & Literasi' }
        ].map((btn) => (
          <button
            key={btn.id}
            onClick={() => setSelectedElementFilter(btn.id as any)}
            className={`px-3 py-1.5 rounded-full border-2 border-[#2D3436] transition-colors whitespace-nowrap cursor-pointer ${
              selectedElementFilter === btn.id 
                ? 'bg-[#FFE66D] text-[#2D2D2D] shadow-[1px_1px_0px_#2D3436]' 
                : 'bg-[#F7F4EF] hover:bg-slate-100'
            }`}
          >
            {btn.label}
          </button>
        ))}
      </div>

      {/* List of indicator ratings cards */}
      <div className="space-y-6">
        {displayedIndicators.map((ind, index) => {
          const detail = ELEMENTS_DETAILS[ind.element];
          const activeScale = tempScales[ind.id] || 'BM';
          const activeNote = tempNotes[ind.id] || '';

          return (
            <div 
              key={ind.id}
              className="bg-white rounded-3xl border-3 border-[#2D3436] shadow-[5px_5px_0_#2D3436] p-5 hover:translate-x-0.5 transition-transform"
            >
              
              {/* Card Meta Indicator */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between pb-3 border-b-2 border-dashed border-slate-100 gap-2 mb-4">
                <div className="flex items-center space-x-2">
                  <span className="w-7 h-7 bg-slate-900 text-white rounded-full border-2 border-[#2D3436] flex items-center justify-center font-bold font-mono text-xs shadow-[1px_1px_0_#2D3436]">
                    {index + 1}
                  </span>
                  <div>
                    <span className="text-xs font-extrabold text-[#FF6B6B] font-mono tracking-wider">{detail.title}</span>
                    <h4 className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">{ind.subElement}</h4>
                  </div>
                </div>

                {/* Ind Indicator Badge */}
                <span className="self-start text-[10px] bg-slate-100 text-slate-700 font-mono font-bold px-2.5 py-1 rounded-full border border-slate-300">
                  ID: {ind.id}
                </span>
              </div>

              {/* Description */}
              <p className="text-sm font-bold text-slate-800 mb-5 leading-relaxed bg-[#F7F4EF] p-3 rounded-xl border border-dashed border-slate-300">
                {ind.description}
              </p>

              {/* Assessment options and feedback notes input */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-2">
                
                {/* Scales choice buttons grid */}
                <div>
                  <label className="block text-[10px] font-mono font-bold text-slate-400 uppercase mb-2">
                    Skala Capaian Anak Didik
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { code: 'BM', label: 'Belum Muncul', bg: 'bg-rose-100 text-rose-800 border-rose-400' },
                      { code: 'MM', label: 'Mulai Muncul', bg: 'bg-amber-100 text-amber-800 border-amber-400' },
                      { code: 'BSH', label: 'Berkembang Sesuai Harapan (BSH)', bg: 'bg-teal-100 text-teal-800 border-teal-400' },
                      { code: 'BSB', label: 'Berkembang Sangat Baik (BSB)', bg: 'bg-indigo-100 text-indigo-800 border-indigo-400' }
                    ].map((scaleOpt) => {
                      const isChosen = activeScale === scaleOpt.code;
                      return (
                        <button
                          key={scaleOpt.code}
                          type="button"
                          onClick={() => handleScaleSelect(ind.id, scaleOpt.code as any)}
                          className={`p-2.5 text-xs text-left rounded-xl border-2 transition-all cursor-pointer ${
                            isChosen 
                              ? `${scaleOpt.bg} shadow-[3px_3px_0px_#2D3436] font-extrabold scale-[1.02] border-[#2D3436]` 
                              : 'bg-white hover:bg-slate-50 border-slate-300 text-slate-600 font-semibold'
                          }`}
                        >
                          <div className="flex items-center space-x-1.5">
                            <span className="px-1.5 py-0.5 bg-white border border-[#2D3436]/60 rounded text-[9px] font-mono font-bold">
                              {scaleOpt.code}
                            </span>
                            <span className="truncate block">{scaleOpt.label}</span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Teacher's specific proof/notes log input */}
                <div>
                  <label className="block text-[10px] font-mono font-bold text-slate-400 uppercase mb-2">
                    Catatan Bukti Khusus / Konteks Terjadi (Opsional)
                  </label>
                  <textarea
                    rows={2}
                    value={activeNote}
                    onChange={(e) => handleNoteChange(ind.id, e.target.value)}
                    placeholder="Contoh: Fatih sudah mandiri merapikan mainan balok ke laci..."
                    className="w-full p-2.5 bg-[#F7F4EF] text-slate-800 font-semibold border-2 border-slate-300 hover:border-slate-800 focus:border-[#2D3436] rounded-xl outline-none text-xs leading-relaxed"
                  />
                </div>

              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
}
