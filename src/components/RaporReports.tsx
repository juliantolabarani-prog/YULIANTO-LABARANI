import React, { useState, useEffect } from 'react';
import { Student, ChecklistEntry, AnecdotalEntry, PortfolioEntry, RaporReport } from '../types';
import { REKAP_SCALES } from '../data/kurikulum2026';
import { 
  GraduationCap, 
  Sparkles, 
  Loader2, 
  Save, 
  Printer, 
  Award,
  CheckCircle,
  FileEdit,
  Smile,
  AlertCircle
} from 'lucide-react';

interface RaporReportsProps {
  students: Student[];
  checklists: ChecklistEntry[];
  anecdotals: AnecdotalEntry[];
  portfolios: PortfolioEntry[];
  rapors: RaporReport[];
  setRapors: React.Dispatch<React.SetStateAction<RaporReport[]>>;
}

export default function RaporReports({ 
  students, 
  checklists, 
  anecdotals, 
  portfolios, 
  rapors, 
  setRapors 
}: RaporReportsProps) {
  
  const [selectedStudentId, setSelectedStudentId] = useState(students[0]?.id || '');
  const [semester, setSemester] = useState<'Semester I' | 'Semester II'>('Semester II');
  const [academicYear, setAcademicYear] = useState('2025/2026');

  // Live editable fields
  const [nabpNarrative, setNabpNarrative] = useState('');
  const [jatiDiriNarrative, setJatiDiriNarrative] = useState('');
  const [steamNarrative, setSteamNarrative] = useState('');
  const [reflection, setReflection] = useState('');

  // Attendance
  const [sick, setSick] = useState(0);
  const [excused, setExcused] = useState(0);
  const [unexcused, setUnexcused] = useState(0);

  // States
  const [isGenerating, setIsGenerating] = useState(false);
  const [feedbackMsg, setFeedbackMsg] = useState('');
  const [isFinalized, setIsFinalized] = useState(false);
  const [aiError, setAiError] = useState('');
  const [showPrintMode, setShowPrintMode] = useState(false);

  const student = students.find(s => s.id === selectedStudentId);

  // Load existing report whenever student or semester changes
  useEffect(() => {
    if (!selectedStudentId) return;

    const existingRapor = rapors.find(
      r => r.studentId === selectedStudentId && r.semester === semester && r.academicYear === academicYear
    );

    if (existingRapor) {
      setNabpNarrative(existingRapor.nabpNarrative);
      setJatiDiriNarrative(existingRapor.jatiDiriNarrative);
      setSteamNarrative(existingRapor.steamNarrative);
      setReflection(existingRapor.reflection);
      setSick(existingRapor.attendance?.sick || 0);
      setExcused(existingRapor.attendance?.excused || 0);
      setUnexcused(existingRapor.attendance?.unexcused || 0);
      setIsFinalized(existingRapor.isFinalized);
    } else {
      // Clear or populate default templates
      setNabpNarrative('');
      setJatiDiriNarrative('');
      setSteamNarrative('');
      setReflection('');
      setSick(0);
      setExcused(0);
      setUnexcused(0);
      setIsFinalized(false);
    }
    setFeedbackMsg('');
    setAiError('');
  }, [selectedStudentId, semester, academicYear, rapors]);

  // Handle generation via secure Gemini AI proxy
  const handleGenerateRaporWithAI = async () => {
    if (!student) {
      alert("Pilih siswa terlebih dahulu.");
      return;
    }

    setIsGenerating(true);
    setAiError('');
    setFeedbackMsg('');

    // Fetch related logs to supply evidence to AI
    const studentAnecdotals = anecdotesForStudent.map(a => ({
      date: a.date,
      factualBehaviour: a.factualBehaviour,
      analysis: a.teacherAnalysis,
      element: a.element
    }));

    const studentPortfolios = portfoliosForStudent.map(p => ({
      title: p.title,
      description: p.factualDescription,
      analysis: p.teacherAnalysis,
      element: p.element
    }));

    // Count statistics
    const breakdown = { BM: 0, MM: 0, BSH: 0, BSB: 0 };
    checklistsForStudent.forEach(c => {
      const code = c.scale as any === 'BSSB' ? 'BSB' : c.scale;
      if (breakdown[code as keyof typeof breakdown] !== undefined) {
        breakdown[code as keyof typeof breakdown]++;
      }
    });

    try {
      const response = await fetch("/api/ai/generate-rapor-narrative", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          studentName: student.name,
          groupName: student.groupName,
          anecdotes: studentAnecdotals,
          portfolioList: studentPortfolios,
          checklistSummary: breakdown
        })
      });

      if (!response.ok) {
        const errObj = await response.json();
        throw new Error(errObj.error || "Gagal menghubungi modul AI");
      }

      const result = await response.json();

      setNabpNarrative(result.nabpNarrative || '');
      setJatiDiriNarrative(result.jatiDiriNarrative || '');
      setSteamNarrative(result.steamNarrative || '');
      setReflection(result.teacherReflection || '');

      setFeedbackMsg("AI berhasil merangkum seluruh bukti observasi harian menjadi draf narasi rapor!");
    } catch (err: any) {
      console.error(err);
      setAiError(err.message || "Tolong verifikasi panel Secrets Anda untuk GEMINI_API_KEY.");
    } finally {
      setIsGenerating(false);
    }
  };

  // Save report
  const handleSaveRapor = () => {
    if (!selectedStudentId) return;

    const remainingRapors = rapors.filter(
      r => !(r.studentId === selectedStudentId && r.semester === semester && r.academicYear === academicYear)
    );

    const updatedRapor: RaporReport = {
      id: `rap_${selectedStudentId}_${semester.replace(' ', '')}_${Date.now()}`,
      studentId: selectedStudentId,
      semester,
      academicYear,
      nabpNarrative,
      jatiDiriNarrative,
      steamNarrative,
      reflection,
      attendance: { sick, excused, unexcused },
      isFinalized,
      updatedAt: new Date().toISOString()
    };

    setRapors([...remainingRapors, updatedRapor]);
    setFeedbackMsg("Berhasil menyimpan Laporan Perkembangan (Rapor) Anak!");
    setTimeout(() => setFeedbackMsg(''), 4000);
  };

  // Print function
  const handlePrintRapor = () => {
    window.print();
  };

  // Student specific subsets
  const checklistsForStudent = checklists.filter(c => c.studentId === selectedStudentId);
  const anecdotesForStudent = anecdotals.filter(a => a.studentId === selectedStudentId);
  const portfoliosForStudent = portfolios.filter(p => p.studentId === selectedStudentId);

  return (
    <div className="flex-1 overflow-y-auto p-8 bg-[#F7F4EF] font-sans">
      
      {/* Upper header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 pb-6 border-b-3 border-[#2D3436] no-print">
        <div>
          <h2 className="font-serif font-bold italic text-4xl text-[#2D2D2D] tracking-tight">
            Laporan Hasil Rapor AI
          </h2>
          <p className="text-sm font-bold text-slate-500 mt-2">
            Meringkas draf akhir rapor sumatif secara deskriptif bernada positif & kaya bukti pendukung sesuai regulasi Merdeka 2026.
          </p>
        </div>

        <div className="flex items-center space-x-3 mt-4 md:mt-0">
          <button
            onClick={() => setShowPrintMode(!showPrintMode)}
            className="px-4 py-2 bg-white text-[#2D2D2D] border-2 border-[#2D3436] rounded-xl font-bold text-xs shadow-[2px_2px_0px_#2D3436] hover:translate-y-[-1px] transition-transform flex items-center space-x-1.5 cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>{showPrintMode ? 'Mode Edit Rapor' : 'Pratinjau Cetak Rapor'}</span>
          </button>
        </div>
      </div>

      {showPrintMode ? (
        /* Printable Report View */
        <div className="bg-white border-3 border-[#2D3436] rounded-3xl p-10 max-w-4xl mx-auto shadow-md">
          {/* School Header */}
          <div className="text-center pb-6 border-b-4 border-double border-[#2D3436] mb-8">
            <h1 className="text-2xl font-serif font-extrabold uppercase text-[#2D2D2D]">LAPORAN DESKRIPTIF PERKEMBANGAN ANAK</h1>
            <h2 className="text-lg font-serif italic text-slate-700 font-bold">TK TUNAS BANGSA JAKARTA</h2>
            <p className="text-xs text-slate-500 font-bold tracking-wider mt-1 font-mono">Izin Operasional No: 421.1/8274-PAUD/2026</p>
          </div>

          {/* Student details details bar */}
          <div className="grid grid-cols-2 gap-6 text-sm font-bold text-[#2D2D2D] mb-8 bg-[#F7F4EF] p-5 rounded-2xl border-2 border-[#2D3436]">
            <div className="space-y-1.5">
              <p>Nama Lengkap Anak: <span className="font-extrabold text-[#FF6B6B]">{student?.name || 'N/A'}</span></p>
              <p>Nomor NISN: <span className="font-mono font-extrabold">{student?.nisn || 'N/A'}</span></p>
              <p>Kelompok Usia: <span className="font-semibold">{student?.groupName || 'N/A'}</span></p>
            </div>
            <div className="space-y-1.5 text-right">
              <p>Semester / Ajaran: <span className="font-extrabold">{semester} / T.A {academicYear}</span></p>
              <p>Wali Murid: <span className="font-semibold">{student?.parentName || 'N/A'}</span></p>
              <p>Tanggal Cetak: <span className="font-mono">12 Juni 2026</span></p>
            </div>
          </div>

          {/* Narratives report core */}
          <div className="space-y-8 text-sm leading-relaxed text-[#2D2D2D]">
            
            {/* NABP Section */}
            <div className="space-y-2">
              <h3 className="text-base font-serif font-extrabold text-[#2D2D2D] border-b-2 border-[#2D3436] pb-1 uppercase flex items-center justify-between">
                <span>I. Elemen Nilai Agama dan Budi Pekerti (NABP)</span>
                <span className="text-xs font-mono font-medium text-slate-500">Mencintai Tuhan & Ciptaan-Nya</span>
              </h3>
              <p className="font-bold text-slate-700 italic pl-3 border-l-3 border-[#4ECDC4]">
                {nabpNarrative || 'Narasi belum disusun. Tutup Pratinjau lalu klik tombol "Ramu Rapor dengan AI" untuk mulai menyusun otomatis.'}
              </p>
            </div>

            {/* Jati Diri */}
            <div className="space-y-2">
              <h3 className="text-base font-serif font-extrabold text-[#2D2D2D] border-b-2 border-[#2D3436] pb-1 uppercase flex items-center justify-between">
                <span>II. Elemen Jati Diri (JD)</span>
                <span className="text-xs font-mono font-medium text-slate-500">Kematangan Emosi, Sosial & Motorik</span>
              </h3>
              <p className="font-bold text-slate-700 italic pl-3 border-l-3 border-[#FF6B6B]">
                {jatiDiriNarrative || 'Narasi belum disusun. Tutup Pratinjau lalu klik tombol "Ramu Rapor dengan AI" untuk mulai menyusun otomatis.'}
              </p>
            </div>

            {/* Literasi & STEAM */}
            <div className="space-y-2">
              <h3 className="text-base font-serif font-extrabold text-[#2D2D2D] border-b-2 border-[#2D3436] pb-1 uppercase flex items-center justify-between">
                <span>III. Elemen Literasi, Matematika, Sains, Rekayasa & Seni (STEAM)</span>
                <span className="text-xs font-mono font-medium text-slate-500">Nalar Kritis & Cipta Karya</span>
              </h3>
              <p className="font-bold text-slate-700 italic pl-3 border-l-3 border-[#FFE66D]">
                {steamNarrative || 'Narasi belum disusun. Tutup Pratinjau lalu klik tombol "Ramu Rapor dengan AI" untuk mulai menyusun otomatis.'}
              </p>
            </div>

            {/* Teacher Reflection and recommendation */}
            <div className="space-y-2">
              <h3 className="text-base font-serif font-extrabold text-[#2D2D2D] border-b-2 border-[#2D3436] pb-1 uppercase">
                IV. Refleksi Guru & Catatan Kolaborasi Rumah-Sekolah
              </h3>
              <div className="bg-[#F7F4EF] p-4 rounded-xl border-2 border-dashed border-[#2D3436]">
                <p className="font-bold text-slate-700">{reflection || 'E.g. Menyarnakan orang tua melanjutkan latihan membaca di rumah...'}</p>
              </div>
            </div>

            {/* Attendance tracking */}
            <div className="pt-6 border-t-2 border-dashed border-slate-200">
              <h4 className="font-serif font-extrabold uppercase mb-3">V. Ketidakhadiran (Absensi)</h4>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-300">
                  <span className="block text-xs uppercase font-mono text-slate-400 font-bold">Sakit</span>
                  <span className="text-lg font-extrabold text-[#2D2D2D]">{sick} Hari</span>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-300">
                  <span className="block text-xs uppercase font-mono text-slate-400 font-bold">Izin</span>
                  <span className="text-lg font-extrabold text-[#2D2D2D]">{excused} Hari</span>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-300">
                  <span className="block text-xs uppercase font-mono text-slate-400 font-bold">Tanpa Keterangan</span>
                  <span className="text-lg font-extrabold text-[#2D2D2D]">{unexcused} Hari</span>
                </div>
              </div>
            </div>

          </div>

          {/* Signatures */}
          <div className="grid grid-cols-3 gap-6 text-center text-xs font-bold text-[#2D2D2D] mt-12 pt-8 border-t-2 border-[#2D3436]">
            <div>
              <p className="text-slate-400 uppercase font-mono mb-12">Mengetahui, Orang Tua</p>
              <div className="border-b border-slate-800 w-32 mx-auto" />
              <p className="mt-1.5">({student?.parentName || '..............................'})</p>
            </div>
            <div>
              <p className="text-slate-400 uppercase font-mono mb-12">Kepala TK Tunas Bangsa</p>
              <div className="border-b border-slate-800 w-32 mx-auto" />
              <p className="mt-1.5">Sri Mulyani, S.Pd.</p>
            </div>
            <div>
              <p className="text-slate-400 uppercase font-mono mb-12">Guru Kelas Pendamping</p>
              <div className="border-b border-slate-800 w-32 mx-auto" />
              <p className="mt-1.5">Yulianto L., S.S.</p>
            </div>
          </div>

          {/* Action trigger row for physically printing */}
          <div className="flex justify-center mt-12 no-print">
            <button
              onClick={handlePrintRapor}
              className="px-6 py-3 bg-[#4ECDC4] text-[#2D3436] border-2 border-[#2D3436] shadow-[4px_4px_0_#2D3436] font-bold text-sm hover:-translate-y-0.5 rounded-xl cursor-pointer"
            >
              <Printer className="w-5 h-5 inline mr-1.5" /> Cetak Lembar Rapor Wali Murid
            </button>
          </div>

        </div>
      ) : (
        /* Edit Mode form */
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          
          {/* Controls column */}
          <div className="space-y-6">
            
            {/* Roster picker */}
            <div className="bg-white border-3 border-[#2D3436] rounded-3xl p-5 shadow-[4px_4px_0_#2D3436]">
              <h3 className="font-serif font-bold italic text-xl border-b border-slate-100 pb-2 mb-4 text-[#2D2D2D]">Definisikan Penerima Rapor</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-[#2D3436] mb-1">Nama Siswa *</label>
                  <select
                    value={selectedStudentId}
                    onChange={(e) => setSelectedStudentId(e.target.value)}
                    className="w-full px-3 py-2 bg-[#F7F4EF] border-2 border-[#2D3436] text-slate-800 rounded-xl font-bold outline-none"
                  >
                    {students.map(s => (
                      <option key={s.id} value={s.id}>{s.name}</option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-[#2D3436] mb-1 font-mono">SEMESTER *</label>
                    <select
                      value={semester}
                      onChange={(e: any) => setSemester(e.target.value)}
                      className="w-full px-2 py-2 bg-[#F7F4EF] border-2 border-[#2D3436] text-slate-800 rounded-xl font-bold outline-none text-xs"
                    >
                      <option value="Semester I">Semester I</option>
                      <option value="Semester II">Semester II</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#2D3436] mb-1 font-mono">TAHUN AJARAN *</label>
                    <select
                      value={academicYear}
                      onChange={(e) => setAcademicYear(e.target.value)}
                      className="w-full px-2 py-2 bg-[#F7F4EF] border-2 border-[#2D3436] text-slate-800 rounded-xl font-bold outline-none text-xs"
                    >
                      <option value="2025/2026">2025/2026</option>
                      <option value="2026/2027">2026/2027</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            {/* Evidence summary collector box */}
            <div className="bg-white border-3 border-[#2D3436] rounded-3xl p-5 shadow-[4px_4px_0_#2D3436]">
              <h3 className="font-serif font-bold italic text-xl border-b border-slate-100 pb-2 mb-3 text-[#2D2D2D]">Ringkasan Bukti Autentik</h3>
              <p className="text-xs text-slate-500 font-bold mb-4">Total pencatatan siswa selama 1 tahun:</p>

              <div className="space-y-2.5 text-xs font-bold">
                <div className="flex justify-between p-2.5 bg-slate-50 rounded-xl border border-slate-200">
                  <span className="text-slate-500">Ceklis Harian:</span>
                  <span className="text-emerald-700">{checklistsForStudent.length} Nilai</span>
                </div>

                <div className="flex justify-between p-2.5 bg-slate-50 rounded-xl border border-slate-200">
                  <span className="text-slate-500">Anekdot Khusus:</span>
                  <span className="text-purple-700">{anecdotesForStudent.length} Kejadian</span>
                </div>

                <div className="flex justify-between p-2.5 bg-slate-50 rounded-xl border border-slate-200">
                  <span className="text-slate-500">Portofolio Seni:</span>
                  <span className="text-blue-700">{portfoliosForStudent.length} Karya</span>
                </div>
              </div>
            </div>

            {/* Smart compiler with AI button */}
            <div className="bg-[#FFE66D]/20 border-3 border-[#2D3436] rounded-3xl p-5 shadow-[4px_4px_0_#2D3436]">
              <div className="flex items-center space-x-2 mb-2">
                <Sparkles className="w-5 h-5 text-[#FF6B6B]" />
                <h4 className="font-serif font-bold italic text-xl text-[#2D2D2D]">Penyusun Rapor AI</h4>
              </div>
              <p className="text-xs text-slate-600 font-bold leading-relaxed mb-4">
                Pencet tombol di bawah untuk menyuruh asisten AI meramu draf narasi rapor harian ke-3 elemen capaian berdasarkan seluruh rekam jejak amatan murid di atas.
              </p>

              <button
                type="button"
                onClick={handleGenerateRaporWithAI}
                disabled={isGenerating}
                className="w-full py-3 bg-[#FFE66D] hover:bg-[#FFE66D]/95 text-[#2D3436] border-2 border-[#2D3436] rounded-xl font-bold text-xs shadow-[3px_3px_0_#2D3436] hover:translate-y-[-1px] transition-transform flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-50"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin mr-1 text-[#2D3436]" />
                    <span>Mengekstrak Bukti & Meramu Rapor...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 text-[#FF6B6B] mr-1" />
                    <span>Ramu Rapor dengan AI</span>
                  </>
                )}
              </button>

              {aiError && (
                <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 rounded-xl text-xs font-semibold flex items-center space-x-2 mt-3">
                  <AlertCircle className="w-4 h-4 shrink-0 text-rose-500" />
                  <span>Kesalahan: {aiError}</span>
                </div>
              )}
            </div>

          </div>

          {/* Core draft areas column */}
          <div className="xl:col-span-2 space-y-6">
            
            {feedbackMsg && (
              <div className="p-4 bg-emerald-50 text-emerald-800 border-2 border-emerald-300 rounded-xl flex items-center space-x-3 shadow-sm font-semibold text-xs">
                <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
                <span>{feedbackMsg}</span>
              </div>
            )}

            <div className="bg-white border-3 border-[#2D3436] rounded-3xl p-6 shadow-[5px_5px_0px_#2D3436]">
              <div className="flex items-center justify-between border-b-2 border-slate-100 pb-3 mb-6">
                <div>
                  <h3 className="font-serif font-bold italic text-2xl text-[#2D2D2D]">Draf Narasi Elemen Kurikulum 2026</h3>
                  <p className="text-xs text-slate-500 font-bold mt-1">Ubah atau edit hasil ramuan AI di bawah sewaktu-waktu.</p>
                </div>
                
                <span className="px-3 py-1 bg-emerald-100 text-emerald-800 border-2 border-emerald-400 rounded-full font-bold text-[10px] uppercase font-mono shadow-[1px_1px_0_#2D3436]">
                DIEDIT LANGSUNG
              </span>
              </div>

              <div className="space-y-6">
                
                {/* NABP Area */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-extrabold text-[#4ECDC4] font-mono tracking-wider uppercase">
                    1. Nilai Agama & Budi Pekerti (NABP)
                  </label>
                  <textarea
                    rows={4}
                    value={nabpNarrative}
                    onChange={(e) => setNabpNarrative(e.target.value)}
                    placeholder="Tulis amatan perkembangan moral anak di sini..."
                    className="w-full p-3 bg-[#F7F4EF] border-2 border-slate-300 hover:border-[#2D3436] text-slate-800 rounded-2xl font-bold outline-none text-xs leading-relaxed"
                  />
                </div>

                {/* Jati Diri */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-extrabold text-[#FF6B6B] font-mono tracking-wider uppercase">
                    2. Jati Diri (JD) - Emosi & Motorik
                  </label>
                  <textarea
                    rows={4}
                    value={jatiDiriNarrative}
                    onChange={(e) => setJatiDiriNarrative(e.target.value)}
                    placeholder="Tulis amatan stabilitas emosional, kemandirian bersosial-emosi, kebugaran fisik, kekuatan motorik di sini..."
                    className="w-full p-3 bg-[#F7F4EF] border-2 border-slate-300 hover:border-[#2D3436] text-slate-800 rounded-2xl font-bold outline-none text-xs leading-relaxed"
                  />
                </div>

                {/* Literasi & STEAM */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-extrabold text-[#FF6B6B] font-mono tracking-wider uppercase">
                    3. Literasi, Matematika & STEAM
                  </label>
                  <textarea
                    rows={4}
                    value={steamNarrative}
                    onChange={(e) => setSteamNarrative(e.target.value)}
                    placeholder="Tulis amatan komunikasi bahasa, keaksaraan awal, pemecahan masalah matematika/sains di sini..."
                    className="w-full p-3 bg-[#F7F4EF] border-2 border-slate-300 hover:border-[#2D3436] text-slate-800 rounded-2xl font-bold outline-none text-xs leading-relaxed"
                  />
                </div>

                {/* Reflection and advice */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-mono font-bold text-slate-400 uppercase">
                    4. Refleksi Guru & Saran Kolaborasi Orangtua
                  </label>
                  <textarea
                    rows={3}
                    value={reflection}
                    onChange={(e) => setReflection(e.target.value)}
                    placeholder="Tulis refleksi serta rekomendasi aktivitas stimulasi di rumah..."
                    className="w-full p-2.5 bg-[#F7F4EF] border-2 border-slate-300 hover:border-[#2D3436] text-slate-800 rounded-xl font-semibold outline-none text-xs leading-relaxed"
                  />
                </div>

                {/* Attendance settings */}
                <div className="pt-4 border-t-2 border-dashed border-slate-100">
                  <h4 className="text-xs font-bold font-mono text-[#2D2D2D] uppercase mb-3">5. Input Absensi Akhir Semester</h4>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <label className="block text-[10px] uppercase font-mono font-bold text-slate-400 mb-1">Sakit (Hari)</label>
                      <input
                        type="number"
                        min={0}
                        value={sick}
                        onChange={(e) => setSick(Math.max(0, parseInt(e.target.value) || 0))}
                        className="w-full px-3 py-1.5 bg-[#F7F4EF] text-slate-800 border-2 border-slate-300 rounded-xl font-bold text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase font-mono font-bold text-slate-400 mb-1">Izin (Hari)</label>
                      <input
                        type="number"
                        min={0}
                        value={excused}
                        onChange={(e) => setExcused(Math.max(0, parseInt(e.target.value) || 0))}
                        className="w-full px-3 py-1.5 bg-[#F7F4EF] text-slate-800 border-2 border-slate-300 rounded-xl font-bold text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase font-mono font-bold text-slate-400 mb-1">Alpa (Hari)</label>
                      <input
                        type="number"
                        min={0}
                        value={unexcused}
                        onChange={(e) => setUnexcused(Math.max(0, parseInt(e.target.value) || 0))}
                        className="w-full px-3 py-1.5 bg-[#F7F4EF] text-slate-800 border-2 border-slate-300 rounded-xl font-bold text-xs"
                      />
                    </div>
                  </div>
                </div>

                {/* Finalization validation */}
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <div className="flex items-center space-x-2.5">
                    <input
                      type="checkbox"
                      id="finalize-chk"
                      checked={isFinalized}
                      onChange={(e) => setIsFinalized(e.target.checked)}
                      className="w-4.5 h-4.5 border-2 border-[#2D3436] rounded text-[#4ECDC4] outline-none"
                    />
                    <label htmlFor="finalize-chk" className="text-xs font-bold text-slate-700 cursor-pointer select-none">
                      Nyatakan Rapor Selesai (Finalisasi draf & izinkan cetak resmi)
                    </label>
                  </div>

                  <button
                    type="button"
                    onClick={handleSaveRapor}
                    className="px-5 py-2.5 bg-[#4ECDC4] hover:bg-[#4ECDC4]/90 text-[#2D3436] border-2 border-[#2D3436] shadow-[3px_3px_0px_#2D3436] rounded-xl text-xs font-bold transition-transform cursor-pointer"
                  >
                    <Save className="w-4 h-4 inline mr-1" /> Simpan Rapor
                  </button>
                </div>

              </div>

            </div>

          </div>

        </div>
      )}

    </div>
  );
}
