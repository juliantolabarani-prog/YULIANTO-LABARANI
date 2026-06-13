import React, { useState } from 'react';
import { Student } from '../types';
import { INITIAL_STUDENTS } from '../data/kurikulum2026';
import { 
  Plus, 
  Search, 
  Trash2, 
  UserPlus, 
  X, 
  Baby, 
  Calendar, 
  ShieldAlert,
  FolderHeart
} from 'lucide-react';

interface StudentManagementProps {
  students: Student[];
  setStudents: React.Dispatch<React.SetStateAction<Student[]>>;
}

export default function StudentManagement({ students, setStudents }: StudentManagementProps) {
  const [search, setSearch] = useState('');
  const [filterGroup, setFilterGroup] = useState<'All' | 'Kelompok A' | 'Kelompok B'>('All');
  const [showAddModal, setShowAddModal] = useState(false);

  // Form states
  const [name, setName] = useState('');
  const [nisn, setNisn] = useState('');
  const [groupName, setGroupName] = useState<'Kelompok A (4-5 Tahun)' | 'Kelompok B (5-6 Tahun)'>('Kelompok B (5-6 Tahun)');
  const [birthDate, setBirthDate] = useState('2020-01-01');
  const [gender, setGender] = useState<'Laki-laki' | 'Perempuan'>('Laki-laki');
  const [parentName, setParentName] = useState('');
  const [avatar, setAvatar] = useState('');

  // Filtering
  const filteredStudents = students.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(search.toLowerCase()) || 
                          student.nisn.includes(search) || 
                          student.parentName.toLowerCase().includes(search.toLowerCase());
    
    if (filterGroup === 'All') return matchesSearch;
    return matchesSearch && student.groupName.includes(filterGroup);
  });

  const handleAddStudent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !nisn.trim() || !parentName.trim()) {
      alert("Mohon lengkapi seluruh field wajib anak.");
      return;
    }

    const newStudent: Student = {
      id: `stud_${Date.now()}`,
      name,
      nisn,
      groupName,
      birthDate,
      gender,
      parentName,
      avatar: avatar.trim() || `https://api.dicebear.com/7.x/adventurer/svg?seed=${encodeURIComponent(name)}`
    };

    setStudents(prev => [...prev, newStudent]);
    setShowAddModal(false);
    
    // Reset form
    setName('');
    setNisn('');
    setParentName('');
    setAvatar('');
  };

  const handleDeleteStudent = (id: string, name: string) => {
    if (window.confirm(`Apakah Anda yakin ingin menghapus data perkembangan anak "${name}"? Tindakan ini permanen.`)) {
      setStudents(prev => prev.filter(s => s.id !== id));
    }
  };

  return (
    <div className="flex-1 overflow-y-auto p-8 bg-[#F7F4EF] font-sans">
      
      {/* Header element */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 pb-6 border-b-3 border-[#2D3436]">
        <div>
          <h2 className="font-serif font-bold italic text-4xl text-[#2D2D2D] tracking-tight">
            Manajemen Anak Didik
          </h2>
          <p className="text-sm font-bold text-slate-500 mt-2">
            Kelola data registrasi murid PAUD/TK, pengelompokan usia emas, dan info wali murid.
          </p>
        </div>
        
        <button
          onClick={() => setShowAddModal(true)}
          className="mt-4 md:mt-0 px-5 py-3 bg-[#FF6B6B] text-white border-2 border-[#2D3436] rounded-xl font-bold flex items-center space-x-2 shadow-[4px_4px_0px_#2D3436] hover:-translate-y-0.5 active:translate-y-0 cursor-pointer transition-transform"
        >
          <UserPlus className="w-5 h-5" />
          <span>Tambah Anak Didik Baru</span>
        </button>
      </div>

      {/* Roster Controls Row */}
      <div className="bg-white p-5 rounded-2xl border-3 border-[#2D3436] shadow-[5px_5px_0px_#2D3436] mb-8 flex flex-col md:flex-row gap-4 items-center justify-between">
        
        {/* Search Bar */}
        <div className="relative w-full md:w-96">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
            <Search className="w-5 h-5" />
          </span>
          <input
            type="text"
            placeholder="Cari nama anak, NISN, atau orang tua..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-[#F7F4EF] border-2 border-[#2D3436] text-slate-800 rounded-xl font-semibold outline-none focus:bg-white transition-colors placeholder:text-slate-400"
          />
        </div>

        {/* Filters */}
        <div className="flex items-center space-x-3 w-full md:w-auto overflow-x-auto py-1">
          <span className="text-xs font-bold text-[#2D2D2D] font-mono shrink-0">FILTER KELOMPOK:</span>
          
          <button
            onClick={() => setFilterGroup('All')}
            className={`px-4 py-1.5 text-xs font-bold rounded-full border-2 border-[#2D3436] transition-all cursor-pointer ${
              filterGroup === 'All' 
                ? 'bg-[#FFE66D] text-[#2D3436] shadow-[2px_2px_0px_#2D3436]' 
                : 'bg-white hover:bg-slate-50 text-[#2D3436]'
            }`}
          >
            Semua Kelompok
          </button>
          
          <button
            onClick={() => setFilterGroup('Kelompok A')}
            className={`px-4 py-1.5 text-xs font-bold rounded-full border-2 border-[#2D3436] transition-all cursor-pointer ${
              filterGroup === 'Kelompok A' 
                ? 'bg-[#4ECDC4] text-[#2D3436] shadow-[2px_2px_0px_#2D3436]' 
                : 'bg-white hover:bg-slate-50 text-[#2D3436]'
            }`}
          >
            A (4-5 Tahun)
          </button>

          <button
            onClick={() => setFilterGroup('Kelompok B')}
            className={`px-4 py-1.5 text-xs font-bold rounded-full border-2 border-[#2D3436] transition-all cursor-pointer ${
              filterGroup === 'Kelompok B' 
                ? 'bg-[#FF6B6B] text-white shadow-[2px_2px_0px_#2D3436]' 
                : 'bg-white hover:bg-slate-50 text-[#2D3436]'
            }`}
          >
            B (5-6 Tahun)
          </button>
        </div>

      </div>

      {/* Grid of Pupils */}
      {filteredStudents.length === 0 ? (
        <div className="bg-white border-2 border-[#2D3436] rounded-2xl p-12 text-center shadow-[4px_4px_0_#2D3436]">
          <Baby className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <p className="text-slate-500 font-bold">Tidak menemukan data anak didik dengan kriteria tersebut.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredStudents.map((student) => {
            const isGroupA = student.groupName.includes('Kelompok A');
            const groupBadgeColor = isGroupA ? 'bg-[#4ECDC4]' : 'bg-[#FF6B6B] text-white';
            
            return (
              <div 
                key={student.id} 
                className="bg-white border-3 border-[#2D3436] rounded-3xl p-5 shadow-[5px_5px_0px_#2D3436] flex flex-col justify-between hover:translate-y-[-2px] transition-transform relative"
              >
                
                {/* Delete button (Neobrutalist Trash icon) */}
                <button
                  onClick={() => handleDeleteStudent(student.id, student.name)}
                  className="absolute top-4 right-4 p-1.5 text-rose-600 hover:text-white hover:bg-rose-500 border border-transparent hover:border-[#2D3436] rounded-lg transition-colors cursor-pointer"
                  title="Hapus Anak"
                >
                  <Trash2 className="w-4 h-4" />
                </button>

                <div>
                  {/* Photo & Identity metadata */}
                  <div className="flex items-center space-x-4 mb-4">
                    <img 
                      src={student.avatar} 
                      alt={student.name}
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(student.name)}`;
                      }}
                      className="w-16 h-16 rounded-full border-2 border-[#2D3436] object-cover bg-slate-100" 
                    />
                    <div>
                      <h4 className="font-serif font-bold text-lg text-[#2D2D2D] leading-tight pr-6">{student.name}</h4>
                      <p className="text-xs text-slate-400 font-mono mt-0.5">NISN: {student.nisn}</p>
                    </div>
                  </div>

                  {/* Body information fields */}
                  <div className="space-y-2 py-3 border-t-2 border-dashed border-slate-100 text-xs text-slate-700">
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-slate-400">Kelompok Usia:</span>
                      <span className={`px-2.5 py-0.5 rounded-full border border-[#2D3436] font-extrabold text-[10px] ${groupBadgeColor}`}>
                        {isGroupA ? 'Kelp. A (4-5 Thn)' : 'Kelp. B (5-6 Thn)'}
                      </span>
                    </div>

                    <div className="flex justify-between items-center">
                      <span className="font-bold text-slate-400 flex items-center">
                        <Calendar className="w-3.5 h-3.5 mr-1 text-slate-400" /> Tgl Lahir:
                      </span>
                      <span className="font-bold text-[#2D2D2D]">{student.birthDate}</span>
                    </div>

                    <div className="flex justify-between items-center">
                      <span className="font-bold text-slate-400">Gender / Jenis:</span>
                      <span className="font-bold text-[#2D2D2D]">{student.gender}</span>
                    </div>

                    <div className="flex justify-between items-center">
                      <span className="font-bold text-slate-400">Nama Orang Tua:</span>
                      <span className="font-bold text-[#2D2D2D]">{student.parentName}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-slate-400 font-bold text-[10px]">
                  <span>FOTO RESMI VERIFIKASI</span>
                  <FolderHeart className="w-4 h-4 text-[#FF6B6B]" />
                </div>

              </div>
            );
          })}
        </div>
      )}

      {/* Add Student Modal Frame */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white border-3 border-[#2D3436] rounded-3xl w-full max-w-lg shadow-[8px_8px_0px_rgba(0,0,0,0.15)] overflow-hidden animate-in fade-in zoom-in-95 duration-150">
            
            {/* Modal Title bar */}
            <div className="p-5 bg-[#FFE66D] border-b-3 border-[#2D3436] flex justify-between items-center">
              <h3 className="font-serif font-bold italic text-2xl text-[#2D2D2D]">Pendaftaran Anak Baru</h3>
              <button 
                onClick={() => setShowAddModal(false)}
                className="p-1 rounded-lg border-2 border-[#2D3436] bg-white text-[#2D3436] hover:bg-rose-100 cursor-pointer transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleAddStudent} className="p-6 space-y-4">
              
              <div>
                <label className="block text-xs font-bold text-[#2D3436] mb-1">Nama Lengkap Anak *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Contoh: Muhammad Al-Fatih"
                  className="w-full px-3.5 py-2 bg-[#F7F4EF] border-2 border-[#2D3436] text-slate-800 rounded-xl font-bold outline-none font-sans"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#2D3436] mb-1">Nomor NISN *</label>
                  <input
                    type="text"
                    required
                    value={nisn}
                    onChange={(e) => setNisn(e.target.value)}
                    placeholder="E.g. 318274011"
                    className="w-full px-3.5 py-2 bg-[#F7F4EF] border-2 border-[#2D3436] text-slate-800 rounded-xl font-bold outline-none font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#2D3436] mb-1">Kelompok Usia *</label>
                  <select
                    value={groupName}
                    onChange={(e: any) => setGroupName(e.target.value)}
                    className="w-full px-3.5 py-2 bg-[#F7F4EF] border-2 border-[#2D3436] text-slate-800 rounded-xl font-bold outline-none"
                  >
                    <option value="Kelompok A (4-5 Tahun)">Kelompok A (4-5 Tahun)</option>
                    <option value="Kelompok B (5-6 Tahun)">Kelompok B (5-6 Tahun)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#2D3436] mb-1">Jenis Kelamin *</label>
                  <div className="flex space-x-2">
                    <button
                      type="button"
                      onClick={() => setGender('Laki-laki')}
                      className={`flex-1 py-2 text-xs font-bold rounded-xl border-2 border-[#2D3436] transition-colors ${
                        gender === 'Laki-laki' ? 'bg-[#4ECDC4] text-slate-900 shadow-[2px_2px_0_#2D3436]' : 'bg-white'
                      }`}
                    >
                      Laki-laki
                    </button>
                    <button
                      type="button"
                      onClick={() => setGender('Perempuan')}
                      className={`flex-1 py-2 text-xs font-bold rounded-xl border-2 border-[#2D3436] transition-colors ${
                        gender === 'Perempuan' ? 'bg-[#FF6B6B] text-white shadow-[2px_2px_0_#2D3436]' : 'bg-white text-slate-900'
                      }`}
                    >
                      Perempuan
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#2D3436] mb-1">Tanggal Lahir *</label>
                  <input
                    type="date"
                    required
                    value={birthDate}
                    onChange={(e) => setBirthDate(e.target.value)}
                    className="w-full px-3.5 py-2 bg-[#F7F4EF] border-2 border-[#2D3436] text-slate-800 rounded-xl font-bold outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#2D3436] mb-1">Nama Orang Tua / Wali *</label>
                <input
                  type="text"
                  required
                  value={parentName}
                  onChange={(e) => setParentName(e.target.value)}
                  placeholder="Contoh: Ahmad Muzakir"
                  className="w-full px-3.5 py-2 bg-[#F7F4EF] border-2 border-[#2D3436] text-slate-800 rounded-xl font-bold outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#2D3436] mb-1">URL Foto Profil Anak (Opsional)</label>
                <input
                  type="text"
                  value={avatar}
                  onChange={(e) => setAvatar(e.target.value)}
                  placeholder="Gunakan tautan eksternal atau kosongkan untuk avatar orisinal"
                  className="w-full px-3.5 py-2 bg-[#F7F4EF] border-2 border-[#2D3436] text-slate-800 rounded-xl font-bold outline-none text-xs"
                />
              </div>

              <div className="pt-4 border-t-2 border-dashed border-slate-100 flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 bg-slate-100 border-2 border-slate-300 hover:border-slate-800 text-slate-700 rounded-xl text-xs font-bold transition-transform cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#4ECDC4] hover:bg-[#4ECDC4]/90 text-[#2D3436] border-2 border-[#2D3436] shadow-[3px_3px_0px_#2D3436] rounded-xl text-xs font-bold transition-transform cursor-pointer"
                >
                  Simpan Registrasi
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

    </div>
  );
}
