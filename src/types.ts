/**
 * TYPES DEFINITION FOR TK/PAUD ASSESSMENT MANAGEMENT SYSTEM (KURIKULUM MERDEKA 2026)
 */

export type CapaianElement = 'NABP' | 'JD' | 'STEAM';

// NABP: Nilai Agama dan Budi Pekerti
// JD: Jati Diri
// STEAM: Dasar-dasar Literasi, Matematika, Sains, Teknologi, Rekayasa, dan Seni

export type AssessmentScale = 'BM' | 'MM' | 'BSH' | 'BSB';
// BM: Belum Muncul
// MM: Mulai Muncul
// BSH: Berkembang Sesuai Harapan
// BSB: Berkembang Sangat Baik

export interface Student {
  id: string;
  name: string;
  nisn: string;
  groupName: 'Kelompok A (4-5 Tahun)' | 'Kelompok B (5-6 Tahun)';
  birthDate: string;
  gender: 'Laki-laki' | 'Perempuan';
  parentName: string;
  avatar?: string;
}

export interface Indicator {
  id: string;
  element: CapaianElement;
  subElement: string;
  description: string;
}

export interface ChecklistEntry {
  id: string;
  studentId: string;
  date: string; // ISO date YYYY-MM-DD
  indicatorId: string;
  scale: AssessmentScale;
  notes?: string;
}

export interface AnecdotalEntry {
  id: string;
  studentId: string;
  date: string; // ISO date YYYY-MM-DD
  timeOfIncident: string;
  location: string;
  activityContext: string; // Peristiwa/Kegiatan
  factualBehaviour: string; // Perilaku Teramati (Faktual)
  teacherAnalysis: string; // Analisis Guru / Capaian Pembelajaran
  element: CapaianElement;
  actionTaken: string; // Tindak Lanjut
}

export interface PortfolioEntry {
  id: string;
  studentId: string;
  date: string;
  title: string;
  imageUrl: string; // Base64 or sample standard URL
  activityContext: string; // Deskripsi Kegiatan / Hasil Karya
  factualDescription: string; // Deskripsi karya anak (apa yang dia katakan/buat)
  teacherAnalysis: string; // Analisis capaian (NABP/JD/STEAM)
  element: CapaianElement;
  actionTaken?: string;
}

export interface RaporReport {
  id: string;
  studentId: string;
  semester: 'Semester I' | 'Semester II';
  academicYear: string; // e.g., "2025/2026"
  nabpNarrative: string;
  jatiDiriNarrative: string;
  steamNarrative: string;
  reflection: string; // Refleksi Orang Tua / Catatan Guru
  attendance: {
    sick: number;
    excused: number; // Izin
    unexcused: number; // Tanpa Keterangan
  };
  isFinalized: boolean;
  updatedAt: string;
}

// ==========================================
// TYPES FOR BIDIRECTIONAL COMMUNICATION
// ==========================================

export type UpdateType = 'Harian' | 'Mingguan';
export type AnnouncementCategory = 'Pemberitahuan' | 'Akademik' | 'Kegiatan' | 'Urgen';

export interface ClassUpdate {
  id: string;
  type: UpdateType;
  title: string;
  date: string; // YYYY-MM-DD
  content: string;
  mediaUrl?: string; // Optional image/video URL placeholder
  mediaType?: 'image' | 'video';
  taggedStudentIds: string[]; // Students involved
  requirePrivacyConsent: boolean; // True if sharing photo requires consent
  teacherName: string;
}

export interface Announcement {
  id: string;
  category: AnnouncementCategory;
  title: string;
  date: string; // YYYY-MM-DD
  content: string;
  author: string;
  isPinned: boolean;
}

export interface DirectMessage {
  id: string;
  studentId: string; // Thread belongs to a specific student/parent
  senderRole: 'guru' | 'orangtua';
  senderName: string;
  timestamp: string; // ISO DateTime
  message: string;
  hasAttachment?: boolean;
}

export interface CalendarEvent {
  id: string;
  title: string;
  date: string; // YYYY-MM-DD
  time: string; // e.g., "08:00 - 10:00"
  description: string;
  location: string;
  category: 'Kunjungan' | 'Akademik' | 'Rapat' | 'Pentas';
  rsvpStudentIds: string[]; // List of students whose parents acknowledged/RSVP'd
}

export interface ParentConsent {
  studentId: string;
  allowPhotoSharing: boolean; // User privacy setting
}

// ==========================================
// TYPES FOR MEMORIZATION (HAFALAN) CONTROL
// ==========================================

export type HafalanCategory = 'Surah' | 'Doa' | 'Hadits';
export type HafalanStatus = 'Belum Mulai' | 'Sedang Menghafal' | 'Lancar' | 'Mutqin';

export interface HafalanEntry {
  id: string;
  studentId: string;
  category: HafalanCategory;
  title: string;           // e.g. "Surah Al-Falaq"
  targetVerse?: string;    // e.g. "Ayat 1-5" or "Lengkap"
  status: HafalanStatus;
  lastTested: string;      // YYYY-MM-DD
  teacherNotes?: string;   // Notes from teacher
  teacherName: string;
  isHomeAcknowledge?: boolean; // True if parent has reviewed/listened at home
  parentNotes?: string;    // Feedback/notes from parent
}


