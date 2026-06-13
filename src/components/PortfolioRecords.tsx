import React, { useState } from 'react';
import { Student, PortfolioEntry, CapaianElement } from '../types';
import { ELEMENTS_DETAILS } from '../data/kurikulum2026';
import { 
  Plus, 
  Trash2, 
  Sparkles, 
  Image as ImageIcon, 
  Loader2, 
  Save, 
  HelpCircle,
  AlertTriangle,
  FolderHeart
} from 'lucide-react';

interface PortfolioRecordsProps {
  students: Student[];
  portfolios: PortfolioEntry[];
  setPortfolios: React.Dispatch<React.SetStateAction<PortfolioEntry[]>>;
}

const SAMPLE_ART_IMAGES = [
  { name: 'Klip Proyek Jembatan Stik', url: 'https://images.unsplash.com/photo-1513258496099-48168024aec0?w=400&auto=format&fit=crop&q=80' },
  { name: 'Mewarnai & Kolase Biji', url: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400&auto=format&fit=crop&q=80' },
  { name: 'Konstruksi Plastisin Liar', url: 'https://images.unsplash.com/photo-1560421683-6856ea585c78?w=400&auto=format&fit=crop&q=80' },
  { name: 'Gambar Rumah Pelangi Saya', url: 'https://images.unsplash.com/photo-1541123437800-1bb1317badc2?w=400&auto=format&fit=crop&q=80' }
];

export default function PortfolioRecords({ students, portfolios, setPortfolios }: PortfolioRecordsProps) {
  const [filterStudentId, setFilterStudentId] = useState('ALL');
  const [showAddForm, setShowAddForm] = useState(false);

  // Form states
  const [studentId, setStudentId] = useState(students[0]?.id || '');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [title, setTitle] = useState('');
  const [imageUrl, setImageUrl] = useState(SAMPLE_ART_IMAGES[1].url);
  const [activityContext, setActivityContext] = useState('');
  const [factualDescription, setFactualDescription] = useState('');
  const [teacherAnalysis, setTeacherAnalysis] = useState('');
  const [element, setElement] = useState<CapaianElement>('STEAM');
  const [actionTaken, setActionTaken] = useState('');

  // AI loading state
  const [isAiAnalyzing, setIsAiAnalyzing] = useState(false);
  const [aiError, setAiError] = useState('');

  // Handle AI analysis helper securely via server proxy
  const handleAiAutoAnalyze = async () => {
    if (!activityContext.trim() || !factualDescription.trim()) {
      alert("Mohon isi dahulu 'Konteks Kegiatan' dan 'Deskripsi Karya Aktual' anak agar AI memiliki konteks deskripsi yang cukup.");
      return;
    }

    setIsAiAnalyzing(true);
    setAiError('');

    try {
      const response = await fetch("/api/ai/analyze-portfolio", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          activityContext,
          factualDescription,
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
      
      const combinedAnalysis = `
[Goresan & Teknis]: ${parsedResult.artisticDescription}
[Milestones Tumbuh Kembang]: ${parsedResult.developmentalMilestones}
[Refleksi Pedagogis]: ${parsedResult.pedagogicalReflections}
      `.trim();

      setTeacherAnalysis(combinedAnalysis);
      
      if (parsedResult.nextStepStimulation) {
        setActionTaken(parsedResult.nextStepStimulation);
      }
    } catch (err: any) {
      console.error(err);
      setAiError(err.message || "Gagal melakukan asisten digital. Periksa GEMINI_API_KEY.");
    } finally {
      setIsAiAnalyzing(false);
    }
  };

  const handleCreatePortfolio = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !factualDescription.trim() || !activityContext.trim() || !teacherAnalysis.trim()) {
      alert("Mohon isi seluruh bidang utama atau gunakan tombol asisten analisis AI.");
      return;
    }

    const newEntry: PortfolioEntry = {
      id: `port_${Date.now()}`,
      studentId,
      date,
      title,
      imageUrl,
      activityContext,
      factualDescription,
      teacherAnalysis,
      element,
      actionTaken
    };

    setPortfolios(prev => [newEntry, ...prev]);
    setShowAddForm(false);

    // Reset fields
    setTitle('');
    setActivityContext('');
    setFactualDescription('');
    setTeacherAnalysis('');
    setActionTaken('');
  };

  const handleDeletePortfolio = (id: string) => {
    if (window.confirm("Apakah Anda yakin ingin menghapus hasil karya portofolio ini? Ketetapan ini tidak dapat dikembalikan.")) {
      setPortfolios(prev => prev.filter(p => p.id !== id));
    }
  };

  // Filter listings
  const filteredPortfolios = portfolios.filter(p => {
    if (filterStudentId === 'ALL') return true;
    return p.studentId === filterStudentId;
  });

  return (
    <div className="flex-1 overflow-y-auto p-8 bg-[#F7F4EF] font-sans">
      
      {/* Header section */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 pb-6 border-b-3 border-[#2D3436]">
        <div>
          <h2 className="font-serif font-bold italic text-4xl text-[#2D2D2D] tracking-tight">
            Hasil Karya & Portofolio Seni
          </h2>
          <p className="text-sm font-bold text-slate-500 mt-2">
            Merekam rupa gambar tangan, patung liat, kerajinan stik, dan celoteh anak tentang kriya kreasinya (Asesmen Fisik & STEAM).
          </p>
        </div>

        <button
          onClick={() => {
            setShowAddForm(!showAddForm);
            setAiError('');
          }}
          className="mt-4 md:mt-0 px-5 py-3 bg-[#FF6B6B] text-white border-2 border-[#2D3436] rounded-xl font-bold flex items-center space-x-2 shadow-[4px_4px_0px_#2D3436] hover:-translate-y-0.5 active:translate-y-0 cursor-pointer transition-transform"
        >
          <Plus className="w-4 h-4" />
          <span>{showAddForm ? 'Tutup Input' : 'Catat Portofolio Baru'}</span>
        </button>
      </div>

      {/* Form block */}
      {showAddForm && (
        <div className="bg-white border-3 border-[#2D3436] rounded-3xl p-6 shadow-[6px_6px_0px_#2D3436] mb-8">
          <div className="flex items-center space-x-2 mb-4">
            <ImageIcon className="w-5 h-5 text-[#4ECDC4]" />
            <h3 className="font-serif font-bold italic text-2xl text-[#2D2D2D]">Dokumentasi Hasil Karya Baru</h3>
          </div>

          <form onSubmit={handleCreatePortfolio} className="space-y-4">
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#2D3436] mb-1">Anak Pembuat Karya *</label>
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
                <label className="block text-xs font-bold text-[#2D3436] mb-1">Tanggal Penyajian *</label>
                <input
                  type="date"
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full px-3.5 py-2 bg-[#F7F4EF] border-2 border-[#2D3436] text-slate-800 rounded-xl font-bold outline-none font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#2D3436] mb-1">Judul / Nama Karya *</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Contoh: Menara Lilin Pelangi"
                  className="w-full px-3.5 py-2 bg-[#F7F4EF] border-2 border-[#2D3436] text-slate-800 rounded-xl font-bold outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              {/* Photo template selector */}
              <div>
                <label className="block text-xs font-bold text-[#2D3436] mb-2">Pilih Sampel Foto Dokumen Karya</label>
                <div className="grid grid-cols-2 gap-2">
                  {SAMPLE_ART_IMAGES.map((img, i) => {
                    const isSelected = imageUrl === img.url;
                    return (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setImageUrl(img.url)}
                        className={`p-1 bg-slate-50 border-2 rounded-xl transition-all cursor-pointer relative overflow-hidden text-left ${
                          isSelected ? 'border-[#FF6B6B] bg-[#FF6B6B]/5 shadow-sm' : 'border-slate-200 hover:border-slate-400'
                        }`}
                      >
                        <img src={img.url} className="w-full h-16 object-cover rounded-lg" alt={img.name} />
                        <span className="text-[9px] block font-bold text-slate-700 truncate mt-1 px-1">{img.name}</span>
                        {isSelected && (
                          <span className="absolute top-1 right-1 px-1 py-0.5 bg-[#FF6B6B] text-white text-[8px] rounded font-bold">Terpilih</span>
                        )}
                      </button>
                    );
                  })}
                </div>
                
                {/* Manual input */}
                <input
                  type="text"
                  placeholder="Atau tempel URL foto karya milik kustom Anda..."
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  className="w-full px-3.5 py-2 mt-2 bg-[#F7F4EF] border-2 border-slate-300 rounded-xl font-bold text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#2D3436] mb-1">Konteks Kegiatan / Proyek Pembelajaran *</label>
                <input
                  type="text"
                  required
                  value={activityContext}
                  onChange={(e) => setActivityContext(e.target.value)}
                  placeholder="Contoh: Proyek Rekayasa STEAM Tematik Negaraku"
                  className="w-full px-3.5 py-2 bg-[#F7F4EF] border-2 border-[#2D3436] text-slate-800 rounded-xl font-bold outline-none"
                />

                <div className="mt-4">
                  <label className="block text-xs font-bold text-[#2D3436] mb-1">FOKUS ELEMEN UTAMA *</label>
                  <select
                    value={element}
                    onChange={(e) => setElement(e.target.value as CapaianElement)}
                    className="w-full px-3.5 py-2 bg-[#F7F4EF] border-2 border-[#2D3436] text-slate-800 rounded-xl font-bold outline-none"
                  >
                    <option value="STEAM">Literasi & STEAM (Sains, Seni & Matematika)</option>
                    <option value="JD">Jati Diri (JD) - Motorik & Emosi</option>
                    <option value="NABP">Nilai Agama & Budi Pekerti (NABP)</option>
                  </select>
                </div>
              </div>

            </div>

            {/* Factual Description / What the kid said */}
            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="block text-xs font-bold text-[#2D3436]">Deskripsi Hasil Karya & Transkrip Celoteh Anak tentang karyanya *</label>
                <span className="text-[10px] text-[#FF6B6B] font-extrabold font-mono">TULIS UCAPAN HARFIAH ANAK</span>
              </div>
              <textarea
                rows={3}
                required
                value={factualDescription}
                onChange={(e) => setFactualDescription(e.target.value)}
                placeholder='Contoh: Fatih menempel 12 jagung membentuk bulatan. Dia berkata: "Ini sarang semut nakal, mereka berkumpul biar tidak dingin kehujanan di halaman sekolah..."'
                className="w-full p-3 bg-[#F7F4EF] border-2 border-[#2D3436] text-slate-800 rounded-2xl font-bold outline-none text-xs leading-relaxed"
              />
            </div>

            {/* AI Analyzer Bar */}
            <div className="bg-[#4ECDC4]/10 p-4 rounded-2xl border-2 border-dashed border-[#2D3436] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 shadow-[2px_2px_0_#2D3436]">
              <div>
                <h5 className="text-xs font-extrabold text-[#2D2D2D] flex items-center">
                  <Sparkles className="w-4 h-4 text-[#FF6B6B] mr-1.5 animate-pulse" />
                  Analisis Karya Bersensor Reggio Emilia AI
                </h5>
                <p className="text-[10px] text-slate-600 font-semibold mt-0.5">
                  Gunakan Gemini AI untuk membedah karya anak secara ilmiah: menguji penguasaan motorik halus anak, analisis spasial geometris, dan saran peningkatan.
                </p>
              </div>

              <button
                type="button"
                onClick={handleAiAutoAnalyze}
                disabled={isAiAnalyzing}
                className="px-4 py-2 bg-[#4ECDC4] hover:bg-[#4ECDC4]/90 text-[#2D3436] border-2 border-[#2D3436] rounded-xl font-bold text-xs shadow-[2px_2px_0_#2D3436] hover:translate-y-[-1px] transition-transform flex items-center justify-center space-x-1 cursor-pointer disabled:opacity-50"
              >
                {isAiAnalyzing ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin mr-1" />
                    <span>Mengevaluasi...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5 mr-1" />
                    <span>Bedah Karya AI</span>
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

            <div>
              <label className="block text-xs font-bold text-[#2D3436] mb-1">Analisis Pencapaian Pembelajaran (Guru / AI Generasi) *</label>
              <textarea
                rows={3}
                required
                value={teacherAnalysis}
                onChange={(e) => setTeacherAnalysis(e.target.value)}
                placeholder="Pembahasan kemajuan pemahaman anak didik..."
                className="w-full p-2.5 bg-[#F7F4EF] border-2 border-[#2D3436] text-[#2D3436] rounded-xl font-semibold outline-none text-xs leading-relaxed"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#2D3436] mb-1">Saran Stimulasi / Tindak Lanjut Berkelanjutan</label>
              <input
                type="text"
                value={actionTaken}
                onChange={(e) => setActionTaken(e.target.value)}
                placeholder="Bagaimana guru/orang tua mendorong ide ini lebih lanjut?"
                className="w-full px-3.5 py-2 bg-[#F7F4EF] border-2 border-[#2D3436] text-slate-800 rounded-xl font-semibold outline-none text-xs"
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
                Simpan Portofolio
              </button>
            </div>

          </form>
        </div>
      )}

      {/* Roster tab filters */}
      <div className="bg-white px-5 py-3.5 rounded-2xl border-3 border-[#2D3436] shadow-[4px_4px_0_#2D3436] mb-8 flex items-center space-x-3 overflow-x-auto text-xs font-bold">
        <span className="text-slate-500 font-mono shrink-0">FILTER ANAK:</span>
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

      {/* Grid of portfolio artworks */}
      {filteredPortfolios.length === 0 ? (
        <div className="bg-white border-2 border-[#2D3436] rounded-2xl p-12 text-center shadow-[4px_4px_0_#2D3436]">
          <ImageIcon className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <p className="text-slate-500 font-bold">Belum ada portofolio hasil karya murid terdokumentasikan.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
          {filteredPortfolios.map((port) => {
            const student = students.find(s => s.id === port.studentId);
            const badgeBg = port.element === 'NABP' ? 'bg-[#4ECDC4]' : port.element === 'JD' ? 'bg-[#FF6B6B] text-white' : 'bg-[#FFE66D] text-[#2D3436]';
            
            return (
              <div 
                key={port.id}
                className="bg-white border-3 border-[#2D3436] rounded-3xl p-6 shadow-[6px_6px_0px_#2D3436] flex flex-col md:flex-row gap-6 relative hover:translate-x-0.5 transition-transform"
              >
                
                {/* Trash delete button */}
                <button
                  onClick={() => handleDeletePortfolio(port.id)}
                  className="absolute top-4 right-4 p-1.5 text-rose-600 hover:text-white hover:bg-rose-500 border border-transparent hover:border-[#2D3436] rounded-lg transition-colors cursor-pointer"
                  title="Hapus Karya"
                >
                  <Trash2 className="w-4 h-4" />
                </button>

                {/* Left side: artwork representation */}
                <div className="w-full md:w-48 flex-shrink-0">
                  <div className="border-2 border-[#2D3436] rounded-2xl overflow-hidden shadow-[2px_2px_0px_#2D3436] h-44 bg-slate-100">
                    <img src={port.imageUrl} alt={port.title} className="w-full h-full object-cover" />
                  </div>
                  
                  {student && (
                    <div className="mt-3 flex items-center space-x-2">
                      <img src={student.avatar} alt={student.name} className="w-7 h-7 rounded-full border border-slate-300 object-cover" />
                      <span className="text-xs font-bold text-slate-700 truncate block">{student.name}</span>
                    </div>
                  )}

                  <p className="text-[10px] text-slate-400 font-mono font-bold mt-2">DIBUAT: {port.date}</p>
                </div>

                {/* Right side details */}
                <div className="flex-grow flex flex-col justify-between min-w-0">
                  <div>
                    <span className={`px-2 py-0.5 rounded text-[9px] font-mono border border-[#2D3436] uppercase font-bold tracking-wider ${badgeBg}`}>
                      {port.element}
                    </span>
                    <h4 className="font-serif font-bold text-xl text-[#2D2D2D] leading-tight mt-1.5 truncate pr-8">{port.title}</h4>
                    <p className="text-[10px] text-slate-500 font-bold mt-0.5 uppercase tracking-wide">Konteks: {port.activityContext}</p>
                    
                    <div className="mt-3 space-y-2.5 text-xs">
                      <div>
                        <span className="text-[10px] text-slate-400 font-bold uppercase font-mono block">Celoteh Anak tentang karyanya:</span>
                        <p className="text-[#2D2D2D] italic font-bold">"{port.factualDescription}"</p>
                      </div>

                      <div className="bg-[#FFE66D]/15 p-3 rounded-xl border border-[#2D3436]/40">
                        <span className="text-[10px] text-slate-400 font-bold uppercase font-mono block">Analisis Pedagogis:</span>
                        <p className="text-slate-700 font-semibold line-clamp-3 leading-relaxed mt-0.5">{port.teacherAnalysis}</p>
                      </div>
                    </div>
                  </div>

                  {port.actionTaken && (
                    <div className="mt-3 pt-3 border-t border-dashed border-slate-200 text-xs font-bold text-[#FF6B6B]">
                      <span>Stimulasi: </span>
                      <span className="text-slate-600 font-semibold">{port.actionTaken}</span>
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
