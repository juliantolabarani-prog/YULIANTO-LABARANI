import { Student, Indicator, ChecklistEntry, AnecdotalEntry, PortfolioEntry, RaporReport } from '../types';

export const ELEMENTS_DETAILS = {
  NABP: {
    title: 'Nilai Agama dan Budi Pekerti (NABP)',
    color: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    badgeColor: 'bg-emerald-100 text-emerald-800',
    iconColor: 'text-emerald-600',
    description: 'Mengenal tuhan, melakukan ritual ibadah, berperilaku mulia, menyayangi ciptaan Tuhan, serta melestarikan alam.'
  },
  JD: {
    title: 'Jati Diri (JD)',
    color: 'bg-sky-50 text-sky-700 border-sky-200',
    badgeColor: 'bg-sky-100 text-sky-800',
    iconColor: 'text-sky-600',
    description: 'Mengenali emosi diri dan orang lain, mengendalikan diri, memiliki rasa bangga sebagai anak Indonesia, menjaga kebersihan, kesehatan, fisik, motorik kasar dan halus.'
  },
  STEAM: {
    title: 'Dasar-dasar Literasi, Matematika, Sains, Teknologi, Rekayasa, dan Seni (STEAM)',
    color: 'bg-amber-50 text-amber-700 border-amber-200',
    badgeColor: 'bg-amber-100 text-amber-800',
    iconColor: 'text-amber-600',
    description: 'Mampu berkomunikasi efektif, menalar secara kritis, memecahkan masalah matematis/sains sederhana, melek teknologi dasar, merancang konstruksi, dan mengekspresikan diri lewat seni.'
  }
};

export const REKAP_SCALES = {
  BM: { label: 'Belum Muncul', abbreviation: 'BM', color: 'bg-rose-100 text-rose-800 border-rose-300' },
  MM: { label: 'Mulai Muncul', abbreviation: 'MM', color: 'bg-amber-100 text-amber-800 border-amber-300' },
  BSH: { label: 'Berkembang Sesuai Harapan', abbreviation: 'BSH', color: 'bg-teal-100 text-teal-800 border-teal-300' },
  BSB: { label: 'Berkembang Sangat Baik', abbreviation: 'BSB', color: 'bg-indigo-100 text-indigo-800 border-indigo-300' }
};

export const INDICATORS: Indicator[] = [
  // NABP
  { id: 'ind_01', element: 'NABP', subElement: 'Kepercayaan dan Ibadah', description: 'Mengenal dan mempraktikkan doa harian sebelum dan sesudah kegiatan.' },
  { id: 'ind_02', element: 'NABP', subElement: 'Kepercayaan dan Ibadah', description: 'Mengenal gerakan ritual ibadah agama masing-masing secara sederhana.' },
  { id: 'ind_03', element: 'NABP', subElement: 'Perilaku Mulia/Akhlak', description: 'Mengucapkan kata tolong, maaf, terima kasih, berpakaian rapi, dan tersenyum ramah.' },
  { id: 'ind_04', element: 'NABP', subElement: 'Menjaga Lingkungan', description: 'Membuang sampah pada tempatnya dan menyiram tanaman kelas secara mandiri.' },
  { id: 'ind_05', element: 'NABP', subElement: 'Menghargai Toleransi', description: 'Menghormati teman yang melakukan ritual ibadah/berbeda latar belakang.' },

  // Jati Diri (JD)
  { id: 'ind_06', element: 'JD', subElement: 'Pengenalan dan Pengelolaan Emosi', description: 'Mampu menenangkan diri dengan bantuan guru saat merasa kecewa atau marah.' },
  { id: 'ind_07', element: 'JD', subElement: 'Sosial Emosional', description: 'Mau mengantre dan berbagi mainan bersama teman sekelas.' },
  { id: 'ind_08', element: 'JD', subElement: 'Motorik Kasar', description: 'Berjalan seimbang di atas papan titian, melompat dengan koordinasi kaki.' },
  { id: 'ind_09', element: 'JD', subElement: 'Motorik Halus', description: 'Memegang gunting dengan benar, meremas, memilin plastisin, atau memegang krayon dengan mantap.' },
  { id: 'ind_10', element: 'JD', subElement: 'Identitas Diri & Bangsa', description: 'Menyebutkan nama diri, umur, jenis kelamin, serta menyukai lagu kebangsaan atau bendera Indonesia.' },

  // STEAM
  { id: 'ind_11', element: 'STEAM', subElement: 'Komunikasi & Bahasa', description: 'Menceritakan kembali cerita pendek yang didengar dengan kalimat utuh.' },
  { id: 'ind_12', element: 'STEAM', subElement: 'Keaksaraan Awal', description: 'Mengenal bentuk huruf vokal/konsonan nama sendiri dan mencobanya dalam coretan.' },
  { id: 'ind_13', element: 'STEAM', subElement: 'Matematika Awal', description: 'Menghitung benda 1-10 secara beruntun dan mengelompokkan benda berdasarkan ukuran.' },
  { id: 'ind_14', element: 'STEAM', subElement: 'Sains & Eksplorasi', description: 'Melakukan eksperimen percampuran zat warna atau perubahan zat air-es.' },
  { id: 'ind_15', element: 'STEAM', subElement: 'Ekspresi Seni', description: 'Bernyanyi mengikuti ketukan/nada, menggunakan bahan alam untuk membuat proyek seni.' }
];

export const INITIAL_STUDENTS: Student[] = [
  {
    id: 'stud_01',
    name: 'Muhammad Al-Fatih',
    nisn: '318274011',
    groupName: 'Kelompok B (5-6 Tahun)',
    birthDate: '2020-04-12',
    gender: 'Laki-laki',
    parentName: 'Ahmad Muzakir',
    avatar: 'https://images.unsplash.com/photo-1544717305-2782549b5136?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'stud_02',
    name: 'Aisyah Putri Rahayu',
    nisn: '320954112',
    groupName: 'Kelompok B (5-6 Tahun)',
    birthDate: '2020-09-24',
    gender: 'Perempuan',
    parentName: 'Hendrawan Rahayu',
    avatar: 'https://images.unsplash.com/photo-1596464716127-f2a82984de30?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'stud_03',
    name: 'Kevin Jonathan',
    nisn: '321045781',
    groupName: 'Kelompok A (4-5 Tahun)',
    birthDate: '2021-02-05',
    gender: 'Laki-laki',
    parentName: 'Budi Jonathan',
    avatar: 'https://images.unsplash.com/photo-1503919545889-aef636e10ad4?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'stud_04',
    name: 'Khansa Naura Humaira',
    nisn: '321087422',
    groupName: 'Kelompok A (4-5 Tahun)',
    birthDate: '2021-07-16',
    gender: 'Perempuan',
    parentName: 'Rita Humaira',
    avatar: 'https://images.unsplash.com/photo-1519457431-44ccd64a579b?w=150&auto=format&fit=crop&q=80'
  }
];

export const INITIAL_CHECKLISTS: ChecklistEntry[] = [
  // Fatih Ceklis
  { id: 'chk_01', studentId: 'stud_01', date: '2026-06-10', indicatorId: 'ind_01', scale: 'BSB', notes: 'Fatih memimpin doa makan dengan percaya diri di depan kelas.' },
  { id: 'chk_02', studentId: 'stud_01', date: '2026-06-10', indicatorId: 'ind_03', scale: 'BSH', notes: 'Mengucapkan maaf saat tidak sengaja menabrak laci.' },
  { id: 'chk_03', studentId: 'stud_01', date: '2026-06-10', indicatorId: 'ind_08', scale: 'BSB', notes: 'Mampu berlari seimbang melompati rintangan busa.' },
  { id: 'chk_04', studentId: 'stud_01', date: '2026-06-11', indicatorId: 'ind_11', scale: 'BSH', notes: 'Menceritakan dongeng semut dengan urutan yang runut.' },
  { id: 'chk_05', studentId: 'stud_01', date: '2026-06-11', indicatorId: 'ind_13', scale: 'BSH', notes: 'Mampu menghitung kancing baju genap sampai 10.' },

  // Aisyah Ceklis
  { id: 'chk_06', studentId: 'stud_02', date: '2026-06-10', indicatorId: 'ind_01', scale: 'BSH', notes: 'Mengikuti doa bersama dengan tertib.' },
  { id: 'chk_07', studentId: 'stud_02', date: '2026-06-10', indicatorId: 'ind_07', scale: 'BSB', notes: 'Berbagi puzle dengan Kevin tanpa diperebutkan.' },
  { id: 'chk_08', studentId: 'stud_02', date: '2026-06-10', indicatorId: 'ind_09', scale: 'BSH', notes: 'Menggunting pola lingkaran dengan pinggiran rapi.' },
  { id: 'chk_09', studentId: 'stud_02', date: '2026-06-11', indicatorId: 'ind_12', scale: 'BSB', notes: 'Mengeja kata A-I-S-Y-A-H dan menuliskannya di papan tulis.' },
  { id: 'chk_10', studentId: 'stud_02', date: '2026-06-11', indicatorId: 'ind_15', scale: 'BSB', notes: 'Menggambar pelangi lalu mewarnai gradasi dengan krayon.' }
];

export const INITIAL_ANECDOTALS: AnecdotalEntry[] = [
  {
    id: 'anec_01',
    studentId: 'stud_01',
    date: '2026-06-11',
    timeOfIncident: '10:15 WIB',
    location: 'Taman Bermain Sekolah',
    activityContext: 'Waktu Istirahat Bebas',
    factualBehaviour: 'Al-Fatih melihat Kevin menangis karena tergelincir dari ayunan. Al-Fatih merangkul bahu Kevin, lalu mengulurkan es krim susunya untuk berbagi seraya berkata, "Kevin jangan sedih ya, kita makan es krim dingin biar kakinya tidak sakit." Lalu Fatih membantu Kevin berdiri bersama guru pendamping.',
    teacherAnalysis: 'Analisis menunjukkan Al-Fatih memiliki kedewasaan empati sosial yang berkembang sangat luar biasa (Jati Diri). Ia tidak hanya menunjukkan kepedulian afektif tetapi juga mengambil aksi solusi nyata secara asertif untuk menghibur temannya yang terluka.',
    element: 'JD',
    actionTaken: 'Mendokumentasikan peristiwa ini, memberikan apresiasi pelukan hangat pada Fatih, dan memuji kematangannya bersosialisasi di hadapan wali murid.'
  },
  {
    id: 'anec_02',
    studentId: 'stud_03',
    date: '2026-06-10',
    timeOfIncident: '08:45 WIB',
    location: 'Area Pojok Eksplorasi',
    activityContext: 'Eksperimen Mengalirkan Air',
    factualBehaviour: 'Kevin mencoba mengalirkan air lewat bambu kecil. Air meluap ke lantai beralaskan ubin. Kevin terdiam lalu berjongkok mengambil spons pembersih. Kevin bekerja keras menyerap air dari ubin lantai lalu meremasnya ke ember plastik kecil tanpa disuruh guru.',
    teacherAnalysis: 'Refleksi atas tanggung jawab memelihara alam dan lingkungan kelas (NABP) serta inisiatif pemecahan masalah teknis sederhana (STEAM). Kevin menunjukkan kepedulian yang baik terhadap kebersihan lantai ubin kelas dan gigih dalam membersihkan.',
    element: 'NABP',
    actionTaken: 'Mengucapkan apresiasi "Terima kasih Kevin sudah menjaga kelas kita tetap kering dan aman dari genangan air agar teman-teman tidak jatuh selayaknya anjuran kebersihan."'
  }
];

export const INITIAL_PORTFOLIOS: PortfolioEntry[] = [
  {
    id: 'port_01',
    studentId: 'stud_01',
    date: '2026-06-08',
    title: 'Model Jembatan Bambu Kota Aman',
    imageUrl: 'https://images.unsplash.com/photo-1513258496099-48168024aec0?w=300&auto=format&fit=crop&q=80', // Mock representation of STEM project
    activityContext: 'Proyek Kelompok Merancang Arsitektur Nusantara',
    factualDescription: 'Fatih merekatkan 12 sedotan plastik menggunakan malam malam (liat) membentuk struktur segitiga. Dia meletakkan mobil-mobilan kayu di atasnya seraya berseru: "Lihat Bu Guru! Jembatanku tidak roboh meskipun mobilnya berat sekali karena jembatanku ada segitiganya di bawah!"',
    teacherAnalysis: 'Aspek STEAM berkembang optimal. Fatih menyadari secara intuitif prinsip kestabilan fisika struktural (penguatan segitiga) dan mendesain bangun ruang yang kokoh. Kemampuan kebahasaan logis-matematisteruji saat menjelaskan pemikirannya secara verbal.',
    element: 'STEAM',
    actionTaken: 'Meningkatkan kompleksitas dengan mengajaknya membuat simulasi beban dengan bahan kayu stik es krim.'
  },
  {
    id: 'port_02',
    studentId: 'stud_02',
    date: '2026-06-09',
    title: 'Melukis Burung Garuda Pancasila',
    imageUrl: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=300&auto=format&fit=crop&q=80', // Painting / Art representation
    activityContext: 'Seni Kreatif Tematik Kebangsaan Nusantara',
    factualDescription: 'Aisyah menempelkan kolase jagung kering pada bagian sayap burung garuda lukisannya yang diberi warna merah dan putih di latar belakang. "Ini burung yang perkasa dan berani membawa makanan kita dari perkebunan Indonesia," ujarnya bangga.',
    teacherAnalysis: 'Analisis elemen Jati Diri (JD) tentang kebanggaan kebangsaan mencintai lambang negara Indonesia, serta penguasaan gerak motorik halus mumpuni untuk menjepret bijian jagung kecil satu persatu menggunakan perekat lem kayu kental.',
    element: 'JD',
    actionTaken: 'Memajang hasil lukisan Aisyah di mading depan sekolah (Pameran Jati Diri) untuk mendongkrak rasa percaya dirinya.'
  }
];

export const INITIAL_RAPOR: RaporReport[] = [
  {
    id: 'rap_01',
    studentId: 'stud_01',
    semester: 'Semester II',
    academicYear: '2025/2026',
    nabpNarrative: 'Ananda Muhammad Al-Fatih menunjukkan perkembangan pemahaman Nilai Agama dan Budi Pekerti (NABP) yang sangat matang. Ia mampu mandiri mendoakan guru, orang tua, dan teman, memimpin ritual ibadah bersama, serta menunjukkan kepedulian tulus menjaga kebersihan lingkungan dengan selalu membuang sampah pada tempatnya. Kedisplinannya mencerminkan pemahaman yang melampaui usianya.',
    jatiDiriNarrative: 'Dalam aspek Jati Diri, Al-Fatih berkembang dengan sangat baik (BSB). Ia memiliki tingkat empati sosial yang matang, tercermin dari tindakannya yang asertif menghibur teman sekelas yang menangis seperti terdokumentasikan pada catatan anekdot sekolah. Selain itu, keterampilan motorik kasarnya seperti meniti papan titian keseimbangan dan motorik halus menunjukkam kemajuan prima.',
    steamNarrative: 'Pada perkembangan STEAM, Al-Fatih menunjukkan gairah yang kuat dalam menyusun bangun-bangun teknik sipil sederhana (seperti mendesain model jembatan sedotan). Penalaran logis-matematisnya terekspresi maksimal lewat kemampuan membeberkan argumentasi teknis konstruksi yang kuat kepada teman. Ia juga lancar mengenal lambang tulisan huruf vokal dan mengekspresikan seninya melalui musik tradisional.',
    reflection: 'Al-Fatih tumbuh menjadi anak yang cerdas berkarakter kuat, penuh kasih sayang, serta mandiri. Guru menyarankan untuk terus memelihara inisiatif eksplorasinya dengan memberikan buku cerita yang lebih beragam di rumah.',
    attendance: {
      sick: 1,
      excused: 2,
      unexcused: 0
    },
    isFinalized: true,
    updatedAt: '2026-06-12T10:00:00Z'
  }
];
