import { ClassUpdate, Announcement, DirectMessage, CalendarEvent, ParentConsent } from '../types';

export const INITIAL_UPDATES: ClassUpdate[] = [
  {
    id: 'upd_01',
    type: 'Harian',
    title: 'Eksperimen Mencampur Warna Primer (Sentra Sains)',
    date: '2026-06-12',
    content: 'Hari ini anak-anak di Kelompok A belajar memadukan warna primer (merah, kuning, biru) menggunakan pewarna makanan dan tabung reaksi plastik. Mereka sangat takjub saat warna merah dicampur kuning berubah menjadi jingga! Kegiatan ini melatih kemampuan observasi ilmiah awal dan motorik halus saat menuangkan air.',
    mediaUrl: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=800',
    mediaType: 'image',
    taggedStudentIds: ['stud_01', 'stud_02', 'stud_03'],
    requirePrivacyConsent: true,
    teacherName: 'Ibu Rahma, S.Pd.'
  },
  {
    id: 'upd_02',
    type: 'Mingguan',
    title: 'Rangkuman Kegiatan Sentra Kriya & Proyek STEAM Pekan Ini',
    date: '2026-06-08',
    content: 'Sepanjang pekan ini, Kelompok B menyelesaikan proyek miniatur sekolah dari kotak kardus bekas. Anak-anak bekerjasama merancang gerbang, ruang kelas, dan taman bermain. Mereka belajar mengenali bentuk geometri (persegi, tabung, balok) dan memecahkan tantangan konstruksi sederhana agar bangunannya berdiri tegak.',
    mediaUrl: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&q=80&w=800',
    mediaType: 'image',
    taggedStudentIds: ['stud_04', 'stud_05'],
    requirePrivacyConsent: true,
    teacherName: 'Ibu Dwi, S.Pd.'
  }
];

export const INITIAL_ANNOUNCEMENTS: Announcement[] = [
  {
    id: 'ann_01',
    category: 'Kegiatan',
    title: 'Rencana Kunjungan Edukasi Ke Kebun Raya (Field Trip)',
    date: '2026-06-11',
    content: 'Diberitahukan kepada seluruh orang tua siswa Kelompok A & B bahwa pada hari Kamis depan tanggal 18 Juni 2026, kami akan mengadakan kunjungan edukasi ke Kebun Raya. Anak-anak akan belajar mengenal ragam tanaman obat dan piknik bersama. Surat persetujuan cetak dan detail perlengkapan yang wajib dibawa telah ditaruh di dalam tas anak masing-masing hari ini.',
    author: 'Kepala Sekolah (Ibu Endang, M.Pd.)',
    isPinned: true
  },
  {
    id: 'ann_02',
    category: 'Pemberitahuan',
    title: 'Jadwal Imunisasi Tambahan (Puskesmas Keliling)',
    date: '2026-06-05',
    content: 'Kementerian Kesehatan melalui Puskesmas kecamatan akan mengadakan imunisasi campak dan polio gratis di aula sekolah pada hari Selasa, 16 Juni 2026 pagi mulai pukul 08:30 WIB. Bagi orang tua yang mengizinkan anaknya diimunisasi, mohon mengisi form izin digital di bawah atau mengembalikan form cetak sebelum hari Senin.',
    author: 'Tata Usaha / Poliklinik',
    isPinned: false
  }
];

export const INITIAL_MESSAGES: DirectMessage[] = [
  {
    id: 'msg_01',
    studentId: 'stud_01', // Al-Fatih
    senderRole: 'orangtua',
    senderName: 'Bpk. Ridwan (Ayah Al-Fatih)',
    timestamp: '2026-06-12T08:00:00Z',
    message: 'Selamat pagi Ibu Rahma, hari ini Al-Fatih tampak agak pilek dari semalam. Tadi sudah saya bawakan obat sirup penurun pilek di tasnya. Mohon bantuannya untuk membimbing Al-Fatih meminum obatnya sehabis makan siang nggih Bu. Terima kasih.'
  },
  {
    id: 'msg_02',
    studentId: 'stud_01', // Al-Fatih
    senderRole: 'guru',
    senderName: 'Ibu Rahma, S.Pd.',
    timestamp: '2026-06-12T12:45:00Z',
    message: 'Selamat siang Pak Ridwan, baik pak pilek ringannya terpantau tidak menghalangi Al-Fatih bermain balok tadi. Obat sirupnya sudah diminumkan jam 12:15 WIB tadi setelah makan siangnya habis 1 porsi penuh. Al-Fatih sekarang sedang istirahat tidur siang dengan tenang.'
  },
  {
    id: 'msg_03',
    studentId: 'stud_01', // Al-Fatih
    senderRole: 'orangtua',
    senderName: 'Bpk. Ridwan (Ayah Al-Fatih)',
    timestamp: '2026-06-12T13:00:00Z',
    message: 'Alhamdulillah, terima kasih banyak atas kesabaran Ibu Rahma merawat anak kami. Nanti sore Al-Fatih akan dijemput oleh kakaknya.'
  },
  {
    id: 'msg_04',
    studentId: 'stud_02', // Sarah Amelia
    senderRole: 'orangtua',
    senderName: 'Ibu Rina (Ibu Sarah)',
    timestamp: '2026-06-11T14:30:00Z',
    message: 'Sore Bu Rahma, saya mau tanya apakah Sarah tadi di sekolah ada tantrum? Di rumah dia bercerita kalau krayonnya sempat patah saat menggambar di kelas.'
  },
  {
    id: 'msg_05',
    studentId: 'stud_02', // Sarah Amelia
    senderRole: 'guru',
    senderName: 'Ibu Rahma, S.Pd.',
    timestamp: '2026-06-11T16:00:00Z',
    message: 'Sore Ibu Rina. Oh iya betul bu, krayon merah Sarah tadi tidak sengaja tertekan terlalu kuat lalu patah. Sarah sempat menangis sekitar 2 menit, namun setelah ditenangkan dan diajari cara memegang krayon yang lembut, dia sudah tersenyum lagi dan melanjutkan gambarnya dengan baik sekali.'
  }
];

export const INITIAL_EVENTS: CalendarEvent[] = [
  {
    id: 'evt_01',
    title: 'Kunjungan Edukatif Kebun Raya',
    date: '2026-06-18',
    time: '07:30 - 12:00',
    description: 'Petualangan mengamati tanaman obat, belajar persemaian benih, dan outbond ceria.',
    location: 'Kebun Raya Purwodadi',
    category: 'Kunjungan',
    rsvpStudentIds: ['stud_01', 'stud_02']
  },
  {
    id: 'evt_02',
    title: 'Gelar Seni Kreativitas Anak PAUD',
    date: '2026-06-25',
    time: '08:00 - 11:30',
    description: 'Pentas tari tradisional, paduan suara anak, dan pameran instalasi produk kriya daur ulang siswa.',
    location: 'Aula Serbaguna TK SAPA PAUD',
    category: 'Pentas',
    rsvpStudentIds: ['stud_01', 'stud_03', 'stud_04']
  },
  {
    id: 'evt_03',
    title: 'Semiloka Parenting: Memahami Emosional Anak',
    date: '2026-06-20',
    time: '09:00 - 11:00',
    description: 'Pemberian edukasi bagi orang tua untuk mendampingi regulasi emosi anak di rumah tanpa marah.',
    location: 'Ruang Pertemuan Lt. 2',
    category: 'Rapat',
    rsvpStudentIds: []
  }
];

export const INITIAL_CONSENTS: ParentConsent[] = [
  { studentId: 'stud_01', allowPhotoSharing: true },  // Muhammad Al-Fatih
  { studentId: 'stud_02', allowPhotoSharing: true },  // Sarah Amelia
  { studentId: 'stud_03', allowPhotoSharing: false }, // Budi Santoso (Example of privacy-strict child)
  { studentId: 'stud_04', allowPhotoSharing: true },  // Keysha Salsabila
  { studentId: 'stud_05', allowPhotoSharing: false }  // Randy Wijaya (Example of privacy-strict child)
];
