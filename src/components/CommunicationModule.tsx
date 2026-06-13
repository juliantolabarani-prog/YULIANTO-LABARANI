import React, { useState } from 'react';
import { 
  Student, 
  ClassUpdate, 
  Announcement, 
  DirectMessage, 
  CalendarEvent, 
  ParentConsent,
  UpdateType,
  AnnouncementCategory
} from '../types';
import { 
  MessageSquare, 
  Calendar, 
  Sparkles, 
  Send, 
  Image as ImageIcon, 
  ShieldAlert, 
  Check, 
  Plus, 
  User, 
  Lock, 
  Pin, 
  MapPin, 
  Clock, 
  Eye, 
  EyeOff,
  Bell,
  CheckCircle2,
  Trash2
} from 'lucide-react';

interface CommunicationModuleProps {
  students: Student[];
  updates: ClassUpdate[];
  setUpdates: React.Dispatch<React.SetStateAction<ClassUpdate[]>>;
  announcements: Announcement[];
  setAnnouncements: React.Dispatch<React.SetStateAction<Announcement[]>>;
  messages: DirectMessage[];
  setMessages: React.Dispatch<React.SetStateAction<DirectMessage[]>>;
  events: CalendarEvent[];
  setEvents: React.Dispatch<React.SetStateAction<CalendarEvent[]>>;
  consents: ParentConsent[];
  setConsents: React.Dispatch<React.SetStateAction<ParentConsent[]>>;
}

// Preset Unsplash images appropriate for preschool activities
const SAMPLE_PRESET_IMAGES = [
  { label: 'Sains & Air', url: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=800' },
  { label: 'Seni Lukis', url: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&q=80&w=800' },
  { label: 'Bermain Balok', url: 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&q=80&w=800' },
  { label: 'Membaca Buku', url: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&q=80&w=800' },
];

export default function CommunicationModule({
  students,
  updates,
  setUpdates,
  announcements,
  setAnnouncements,
  messages,
  setMessages,
  events,
  setEvents,
  consents,
  setConsents
}: CommunicationModuleProps) {
  
  // Role switcher state
  const [currentUserRole, setCurrentUserRole] = useState<'guru' | 'orangtua'>('guru');
  
  // For parent, which student are they representing
  const [selectedStudentId, setSelectedStudentId] = useState<string>(students[0]?.id || '');
  
  // Current active sub-tab inside Communication Module
  const [commTab, setCommTab] = useState<'updates' | 'announcements' | 'chat' | 'calendar'>('updates');

  // Interactive Form States
  // 1. New Activity Update Form
  const [showUpdateModal, setShowUpdateModal] = useState(false);
  const [newUpdateType, setNewUpdateType] = useState<UpdateType>('Harian');
  const [newUpdateTitle, setNewUpdateTitle] = useState('');
  const [newUpdateContent, setNewUpdateContent] = useState('');
  const [newUpdateMediaUrl, setNewUpdateMediaUrl] = useState(SAMPLE_PRESET_IMAGES[0].url);
  const [newUpdateTagged, setNewUpdateTagged] = useState<string[]>([]);
  const [newUpdateRequireConsent, setNewUpdateRequireConsent] = useState(true);

  // 2. New Announcement Form
  const [showAnnModal, setShowAnnModal] = useState(false);
  const [newAnnCategory, setNewAnnCategory] = useState<AnnouncementCategory>('Pemberitahuan');
  const [newAnnTitle, setNewAnnTitle] = useState('');
  const [newAnnContent, setNewAnnContent] = useState('');
  const [newAnnPinned, setNewAnnPinned] = useState(false);

  // 3. New Event Form
  const [showEventModal, setShowEventModal] = useState(false);
  const [newEventTitle, setNewEventTitle] = useState('');
  const [newEventDate, setNewEventDate] = useState('2026-06-18');
  const [newEventTime, setNewEventTime] = useState('08:00 - 10:00');
  const [newEventDesc, setNewEventDesc] = useState('');
  const [newEventLocation, setNewEventLocation] = useState('');
  const [newEventCategory, setNewEventCategory] = useState<'Kunjungan' | 'Akademik' | 'Rapat' | 'Pentas'>('Kunjungan');

  // Chat conversation index (for teacher viewpoint)
  const [activeChatStudentId, setActiveChatStudentId] = useState<string>(students[0]?.id || '');
  const [pendingMessageText, setPendingMessageText] = useState('');

  // Local read acknowledgment tracker
  const [acknowledgedAnnouncements, setAcknowledgedAnnouncements] = useState<string[]>([]);

  // Helpers
  const currentStudent = students.find(s => s.id === selectedStudentId) || students[0];
  const chatStudent = students.find(s => s.id === activeChatStudentId) || students[0];

  const getConsentStatus = (studentId: string): boolean => {
    const parentConsent = consents.find(c => c.studentId === studentId);
    return parentConsent ? parentConsent.allowPhotoSharing : true;
  };

  const handleToggleConsent = (studentId: string) => {
    setConsents(prev => prev.map(c => 
      c.studentId === studentId ? { ...c, allowPhotoSharing: !c.allowPhotoSharing } : c
    ));
  };

  // Submit Handlers
  const handleCreateUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUpdateTitle || !newUpdateContent) return;

    const newUpdate: ClassUpdate = {
      id: `upd_${Date.now()}`,
      type: newUpdateType,
      title: newUpdateTitle,
      date: new Date().toISOString().split('T')[0],
      content: newUpdateContent,
      mediaUrl: newUpdateMediaUrl || undefined,
      mediaType: 'image',
      taggedStudentIds: newUpdateTagged,
      requirePrivacyConsent: newUpdateRequireConsent,
      teacherName: 'Ibu Rahma, S.Pd.'
    };

    setUpdates([newUpdate, ...updates]);
    setNewUpdateTitle('');
    setNewUpdateContent('');
    setNewUpdateTagged([]);
    setShowUpdateModal(false);
  };

  const handleCreateAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAnnTitle || !newAnnContent) return;

    const newAnn: Announcement = {
      id: `ann_${Date.now()}`,
      category: newAnnCategory,
      title: newAnnTitle,
      date: new Date().toISOString().split('T')[0],
      content: newAnnContent,
      author: 'Tata Usaha PAUD',
      isPinned: newAnnPinned
    };

    setAnnouncements([newAnn, ...announcements]);
    setNewAnnTitle('');
    setNewAnnContent('');
    setNewAnnPinned(false);
    setShowAnnModal(false);
  };

  const handleCreateEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEventTitle || !newEventDesc) return;

    const newEvt: CalendarEvent = {
      id: `evt_${Date.now()}`,
      title: newEventTitle,
      date: newEventDate,
      time: newEventTime,
      description: newEventDesc,
      location: newEventLocation,
      category: newEventCategory,
      rsvpStudentIds: []
    };

    setEvents([...events, newEvt]);
    setNewEventTitle('');
    setNewEventDesc('');
    setNewEventLocation('');
    setShowEventModal(false);
  };

  const handleSendMessage = () => {
    if (!pendingMessageText.trim()) return;

    const activeId = currentUserRole === 'guru' ? activeChatStudentId : selectedStudentId;
    const currentStudentObj = students.find(s => s.id === activeId);

    const newMsg: DirectMessage = {
      id: `msg_${Date.now()}`,
      studentId: activeId,
      senderRole: currentUserRole,
      senderName: currentUserRole === 'guru' 
        ? 'Ibu Rahma, S.Pd.' 
        : `Bpk/Ibu ${currentStudentObj?.parentName || 'Orang Tua'}`,
      timestamp: new Date().toISOString(),
      message: pendingMessageText
    };

    setMessages([...messages, newMsg]);
    setPendingMessageText('');
  };

  const handleToggleRSVP = (eventId: string, studentId: string) => {
    setEvents(prev => prev.map(evt => {
      if (evt.id === eventId) {
        const isRsvpd = evt.rsvpStudentIds.includes(studentId);
        return {
          ...evt,
          rsvpStudentIds: isRsvpd 
            ? evt.rsvpStudentIds.filter(id => id !== studentId)
            : [...evt.rsvpStudentIds, studentId]
        };
      }
      return evt;
    }));
  };

  const handleTogglePinAnnouncement = (id: string) => {
    setAnnouncements(prev => prev.map(ann => 
      ann.id === id ? { ...ann, isPinned: !ann.isPinned } : ann
    ));
  };

  const handleDeleteUpdate = (id: string) => {
    setUpdates(prev => prev.filter(upd => upd.id !== id));
  };

  const handleDeleteAnnouncement = (id: string) => {
    setAnnouncements(prev => prev.filter(ann => ann.id !== id));
  };

  const toggleAcknowledgeAnnouncement = (id: string) => {
    if (acknowledgedAnnouncements.includes(id)) {
      setAcknowledgedAnnouncements(prev => prev.filter(annId => annId !== id));
    } else {
      setAcknowledgedAnnouncements(prev => [...prev, id]);
    }
  };

  // Filter updates based on parent persona (only show general or where child is tagged)
  const filteredUpdates = currentUserRole === 'guru' 
    ? updates
    : updates.filter(upd => upd.taggedStudentIds.length === 0 || upd.taggedStudentIds.includes(selectedStudentId));

  // Chat filter
  const currentChatMessages = messages.filter(msg => 
    msg.studentId === (currentUserRole === 'guru' ? activeChatStudentId : selectedStudentId)
  ).sort((a,b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());

  return (
    <div id="comm-container" className="flex-1 flex flex-col h-screen overflow-hidden bg-[#F7F4EF]">
      
      {/* Top Controller Bar - Neobrutalist styling */}
      <header className="p-4 px-6 bg-white border-b-3 border-[#2D3436] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 shrink-0 shadow-[2px_2px_0px_#2D3436]">
        <div>
          <div className="flex items-center space-x-2">
            <h2 className="text-xl font-serif font-bold italic text-[#2D2D2D]">
              Hub Komunikasi Dua Arah
            </h2>
            <span className="text-xs px-2.5 py-0.5 bg-[#4ECDC4]/20 text-[#2D3436] rounded-full font-mono font-bold border-2 border-[#2D3436]">
              Real-time
            </span>
          </div>
          <p className="text-xs text-slate-500 font-medium">
            Penghubung interaksi perkembangan anak antara Sekolah & Wali Murid
          </p>
        </div>

        {/* CONTROLLER ROLE SWITCHER */}
        <div className="flex items-center space-x-3 bg-slate-100 p-1.5 rounded-xl border-2 border-[#2D3436] shadow-[2px_2px_0px_#2D3436]">
          <button 
            onClick={() => {
              setCurrentUserRole('guru');
              setCommTab('updates');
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
              setCommTab('updates');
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

      {/* Parent Mode: Student Picker & quick privacy manager */}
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
                className="font-bold text-sm bg-white border-2 border-[#2D3436] rounded-lg px-2 py-0.5 shadow-[1px_1px_0px_#2D3436] outline-none"
              >
                {students.map(s => (
                  <option key={s.id} value={s.id}>{s.name} ({s.groupName})</option>
                ))}
              </select>
            </div>
          </div>

          {/* Privacy Consent Controller directly editable by parent! */}
          <div className="bg-white p-2 px-3.5 rounded-xl border-2 border-[#2D3436] shadow-[2px_2px_0px_#2D3436] flex items-center space-x-3">
            <div className="shrink-0 p-1 rounded-lg bg-[#FF6B6B]/10 text-[#FF6B6B]">
              <Lock className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="text-xs font-bold text-[#2D2D2D]">Persetujuan Media Sosial & Foto Anak</span>
                <span className="text-[9px] px-1.5 bg-[#FFE66D] rounded text-slate-700 font-bold border border-slate-400 uppercase font-mono">Privasi</span>
              </div>
              <p className="text-[10px] text-slate-500">Izin mempublikasikan foto/video aktivitas kelas anak Anda</p>
            </div>
            <button
              onClick={() => handleToggleConsent(selectedStudentId)}
              className={`px-3 py-1 font-mono text-xs font-bold rounded-lg border-2 border-[#2D3436] cursor-pointer shadow-[2px_2px_0px_#2D3436] transition-transform active:translate-y-px ${
                getConsentStatus(selectedStudentId)
                  ? 'bg-[#4ECDC4] text-white hover:bg-[#3dbbb2]'
                  : 'bg-[#FF6B6B] text-white hover:bg-rose-600'
              }`}
            >
              {getConsentStatus(selectedStudentId) ? 'Diizinkan (Aktif)' : 'Dibatasi (Ketat)'}
            </button>
          </div>
        </section>
      )}

      {/* Navigation Sub-Tabs of Communication Module */}
      <nav className="p-3 bg-white border-b-2 border-[#2D3436] flex items-center space-x-2 shrink-0 overflow-x-auto whitespace-nowrap">
        <button
          onClick={() => setCommTab('updates')}
          className={`px-3.5 py-1.5 rounded-lg font-bold text-xs flex items-center space-x-2 border-2 transition-all cursor-pointer ${
            commTab === 'updates' 
              ? 'bg-[#FFE66D] border-[#2D3436] text-[#2D2D2D] shadow-[2px_2px_0px_#2D3436] scale-[1.02]' 
              : 'border-transparent text-slate-600 hover:bg-[#F7F4EF] hover:border-[#2D3436]/40'
          }`}
        >
          <Sparkles className="w-4 h-4" />
          <span>Pembaruan Kegiatan ({filteredUpdates.length})</span>
        </button>

        <button
          onClick={() => setCommTab('announcements')}
          className={`px-3.5 py-1.5 rounded-lg font-bold text-xs flex items-center space-x-2 border-2 transition-all cursor-pointer ${
            commTab === 'announcements' 
              ? 'bg-[#FFE66D] border-[#2D3436] text-[#2D2D2D] shadow-[2px_2px_0px_#2D3436] scale-[1.02]' 
              : 'border-transparent text-slate-600 hover:bg-[#F7F4EF] hover:border-[#2D3436]/40'
          }`}
        >
          <Bell className="w-4 h-4" />
          <span>Pengumuman Sekolah ({announcements.length})</span>
        </button>

        <button
          onClick={() => setCommTab('chat')}
          className={`px-3.5 py-1.5 rounded-lg font-bold text-xs flex items-center space-x-2 border-2 transition-all cursor-pointer ${
            commTab === 'chat' 
              ? 'bg-[#FFE66D] border-[#2D3436] text-[#2D2D2D] shadow-[2px_2px_0px_#2D3436] scale-[1.02]' 
              : 'border-transparent text-slate-600 hover:bg-[#F7F4EF] hover:border-[#2D3436]/40'
          }`}
        >
          <MessageSquare className="w-4 h-4" />
          <span>Tanya Jawab Chat ({currentUserRole === 'guru' ? 'Direktori' : 'Guru Kelas'})</span>
        </button>

        <button
          onClick={() => setCommTab('calendar')}
          className={`px-3.5 py-1.5 rounded-lg font-bold text-xs flex items-center space-x-2 border-2 transition-all cursor-pointer ${
            commTab === 'calendar' 
              ? 'bg-[#FFE66D] border-[#2D3436] text-[#2D2D2D] shadow-[2px_2px_0px_#2D3436] scale-[1.02]' 
              : 'border-transparent text-slate-600 hover:bg-[#F7F4EF] hover:border-[#2D3436]/40'
          }`}
        >
          <Calendar className="w-4 h-4" />
          <span>Kalender Acara ({events.length})</span>
        </button>
      </nav>

      {/* Main Container Content */}
      <div className="flex-1 overflow-y-auto p-6 md:p-8 bg-[#F7F4EF]">
        
        {/* ========================================== */}
        {/* SUBTAB 1: CLASS UPDATES */}
        {/* ========================================== */}
        {commTab === 'updates' && (
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-serif font-bold italic text-slate-800">
                  {currentUserRole === 'guru' ? 'Pembaruan Kelas & Dokumentasi' : `Aktivitas Kelas Terbaru untuk ${currentStudent?.name}`}
                </h3>
                <p className="text-xs text-slate-500">
                  Pesan perkembangan kurikulum mingguan dan laporan harian sentra
                </p>
              </div>

              {currentUserRole === 'guru' && (
                <button
                  onClick={() => setShowUpdateModal(true)}
                  className="px-4 py-2 bg-[#4ECDC4] text-white rounded-xl border-2 border-[#2D3436] font-bold text-xs flex items-center space-x-1.5 hover:-translate-y-0.5 hover:shadow-[3px_3px_0px_#2D3436] cursor-pointer transition-all"
                >
                  <Plus className="w-4 h-4" />
                  <span>Kirim Update Baru</span>
                </button>
              )}
            </div>

            {/* Updates Feed */}
            <div className="space-y-6">
              {filteredUpdates.length === 0 ? (
                <div className="p-12 text-center bg-white border-2 border-[#2D3436] shadow-[4px_4px_0px_#2D3436] rounded-2xl">
                  <p className="font-bold text-slate-500">Belum ada pembaruan kegiatan terbaru.</p>
                </div>
              ) : (
                filteredUpdates.map((upd) => {
                  // Check privacy warnings
                  const restrictedTaggedStudents = upd.taggedStudentIds.filter(id => !getConsentStatus(id));
                  const isAnyTaggedStudentRestricted = restrictedTaggedStudents.length > 0;
                  const isParentRepresentedStudentRestricted = currentUserRole === 'orangtua' && !getConsentStatus(selectedStudentId) && upd.taggedStudentIds.includes(selectedStudentId);

                  return (
                    <article 
                      key={upd.id} 
                      className="bg-white border-3 border-[#2D3436] shadow-[4px_4px_0px_#2D3436] rounded-2xl overflow-hidden flex flex-col md:flex-row"
                    >
                      {/* Left: media with blur features */}
                      {upd.mediaUrl && (
                        <div className="md:w-80 relative bg-slate-100 border-r-2 border-[#2D3436] shrink-0 min-h-[220px]">
                          <img 
                            src={upd.mediaUrl} 
                            alt={upd.title}
                            referrerPolicy="no-referrer"
                            className={`w-full h-full object-cover transition-all duration-300 ${
                              isParentRepresentedStudentRestricted 
                                ? 'blur-md filter scale-105 saturate-50' 
                                : (currentUserRole === 'guru' && isAnyTaggedStudentRestricted) 
                                  ? 'blur-[2px] filter brightness-90' 
                                  : ''
                            }`}
                          />
                          
                          {/* Photo protection layer */}
                          {isParentRepresentedStudentRestricted && (
                            <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center p-4 text-center text-white backdrop-blur-sm">
                              <Lock className="w-8 h-8 text-[#FF6B6B] mb-2 animate-bounce" />
                              <span className="text-xs font-bold leading-tight">Foto Disamarkan Otomatis</span>
                              <p className="text-[10px] text-slate-200 mt-1">Anda menyetel privasi ketat untuk {currentStudent?.name}</p>
                            </div>
                          )}

                          {currentUserRole === 'guru' && isAnyTaggedStudentRestricted && (
                            <div className="absolute top-2 left-2 right-2 bg-[#FF6B6B] text-white p-2 rounded-lg border-2 border-[#2D3436] text-[10px] leading-tight font-bold flex items-start space-x-1.5 shadow-[2px_2px_0px_#2D3436]">
                              <ShieldAlert className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                              <div>
                                <span>Media Diburamkan Sistem</span>
                                <p className="font-normal font-sans opacity-95">Ada anak didikan bermedia terbatas ({restrictedTaggedStudents.map(id => students.find(s => s.id === id)?.name).join(', ')})</p>
                              </div>
                            </div>
                          )}
                        </div>
                      )}

                      {/* Right: details */}
                      <div className="flex-1 p-6 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center space-x-2">
                              <span className={`px-2.5 py-0.5 rounded-full font-mono text-[10px] font-bold border-2 border-[#2D3436] ${
                                upd.type === 'Harian' ? 'bg-[#4ECDC4] text-white' : 'bg-[#FFE66D] text-[#2D2D2D]'
                              }`}>
                                {upd.type}
                              </span>
                              <span className="text-[11px] font-mono text-slate-500 font-bold">{upd.date}</span>
                            </div>
                            
                            {currentUserRole === 'guru' && (
                              <button 
                                onClick={() => handleDeleteUpdate(upd.id)}
                                className="p-1 px-1.5 text-rose-500 hover:text-white hover:bg-rose-500 border border-transparent hover:border-[#2D3436] rounded transition-all cursor-pointer"
                                title="Hapus update"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>

                          <h4 className="font-serif font-bold text-lg text-slate-800 leading-tight mb-2">
                            {upd.title}
                          </h4>

                          <p className="text-sm text-slate-600 leading-relaxed mb-4">
                            {upd.content}
                          </p>
                        </div>

                        <div className="border-t border-slate-100 pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <span className="text-xs text-slate-500 font-medium">
                            Dipos oleh: <strong className="text-slate-700">{upd.teacherName}</strong>
                          </span>

                          {/* Tagged Children pills */}
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="text-[10px] text-slate-400 font-bold font-mono uppercase mr-1">Anak Didik:</span>
                            {upd.taggedStudentIds.length === 0 ? (
                              <span className="text-[11px] font-bold text-slate-500">Seluruh Kelas (Umum)</span>
                            ) : (
                              upd.taggedStudentIds.map(id => {
                                const sObj = students.find(s => s.id === id);
                                const isAllowed = getConsentStatus(id);
                                return (
                                  <span 
                                    key={id}
                                    className={`px-2 py-0.5 rounded-lg text-[10px] font-bold border flex items-center space-x-1 ${
                                      isAllowed 
                                        ? 'bg-slate-100 border-[#2D3436]/20' 
                                        : 'bg-[#FF6B6B]/15 border-[#FF6B6B]/50 text-rose-700'
                                    }`}
                                    title={isAllowed ? 'Wali mengizinkan publikasi media' : 'Privasi Ketat Anak'}
                                  >
                                    <span>{sObj?.name.split(' ')[0]}</span>
                                    {!isAllowed && <ShieldAlert className="w-3 h-3 text-rose-600" />}
                                  </span>
                                );
                              })
                            )}
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })
              )}
            </div>
          </div>
        )}

        {/* ========================================== */}
        {/* SUBTAB 2: ANNOUNCEMENTS */}
        {/* ========================================== */}
        {commTab === 'announcements' && (
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-serif font-bold italic text-slate-800">
                  Pengumuman & Surat Edaran
                </h3>
                <p className="text-xs text-slate-500">
                  Pemberitahuan krusial, jadwal, dan informasi langsung dari Yayasan/Sekolah
                </p>
              </div>

              {currentUserRole === 'guru' && (
                <button
                  onClick={() => setShowAnnModal(true)}
                  className="px-4 py-2 bg-[#4ECDC4] text-white rounded-xl border-2 border-[#2D3436] font-bold text-xs flex items-center space-x-1.5 hover:-translate-y-0.5 hover:shadow-[3px_3px_0px_#2D3436] cursor-pointer transition-all"
                >
                  <Plus className="w-4 h-4" />
                  <span>Kirim Pengumuman</span>
                </button>
              )}
            </div>

            {/* pinned board */}
            <div className="space-y-4">
              {announcements.map((ann) => {
                const isRead = acknowledgedAnnouncements.includes(ann.id);

                return (
                  <article 
                    key={ann.id} 
                    className={`bg-white border-3 border-[#2D3436] shadow-[4px_4px_0px_#2D3436] rounded-2xl p-6 relative transition-all ${
                      ann.isPinned ? 'border-l-[12px] border-l-[#FFE66D]' : ''
                    }`}
                  >
                    {ann.isPinned && (
                      <span className="absolute top-4 right-4 flex items-center space-x-1 font-mono text-[9px] font-bold bg-[#FFE66D] border-2 border-[#2D3436] p-1 rounded-md">
                        <Pin className="w-3.5 h-3.5" />
                        <span>DISIKSIKAN</span>
                      </span>
                    )}

                    <div className="mb-3 flex items-center space-x-2.5">
                      <span className={`px-2.5 py-0.5 rounded-full font-mono text-[10px] font-bold border-2 border-[#2D3436] ${
                        ann.category === 'Urgen' ? 'bg-[#FF6B6B] text-white' : 'bg-slate-100 text-[#2D2D2D]'
                      }`}>
                        {ann.category}
                      </span>
                      <span className="text-[11px] font-mono text-slate-500 font-bold">{ann.date}</span>
                      
                      {isRead && (
                        <span className="text-emerald-600 flex items-center text-[11px] font-bold space-x-0.5">
                          <Check className="w-3.5 h-3.5" />
                          <span>Sudah Dibaca</span>
                        </span>
                      )}
                    </div>

                    <h4 className="font-serif font-bold text-lg text-slate-800 mb-2">
                      {ann.title}
                    </h4>

                    <p className="text-sm text-slate-600 leading-relaxed mb-5">
                      {ann.content}
                    </p>

                    <div className="border-t border-slate-100 pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <span className="text-xs text-slate-500 font-medium">
                        Penulis: <strong className="text-slate-700">{ann.author}</strong>
                      </span>

                      <div className="flex items-center space-x-2">
                        {currentUserRole === 'guru' ? (
                          <>
                            <button
                              onClick={() => handleTogglePinAnnouncement(ann.id)}
                              className={`px-3 py-1 font-mono text-[10px] font-bold rounded-lg border-2 cursor-pointer transition-all ${
                                ann.isPinned 
                                  ? 'bg-slate-200 border-[#2D3436] text-slate-700' 
                                  : 'bg-[#FFE66D] border-[#2D3436] text-[#2D2D2D]'
                              }`}
                            >
                              {ann.isPinned ? 'Batal Semat' : 'Sematkan Utama'}
                            </button>
                            
                            <button
                              onClick={() => handleDeleteAnnouncement(ann.id)}
                              className="p-1 px-2 text-rose-500 hover:text-white hover:bg-rose-500 border-2 border-[#2D3436] rounded-lg font-mono text-[10px] font-bold transition-all cursor-pointer"
                            >
                              Hapus
                            </button>
                          </>
                        ) : (
                          <button
                            onClick={() => toggleAcknowledgeAnnouncement(ann.id)}
                            className={`px-4 py-1.5 text-xs font-bold rounded-xl border-2 border-[#2D3436] shadow-[2px_2px_0px_#2D3436] hover:-translate-y-px transition-all cursor-pointer flex items-center space-x-1.5 ${
                              isRead 
                                ? 'bg-slate-100 text-slate-500' 
                                : 'bg-[#4ECDC4] text-white hover:bg-[#3dbbb2]'
                            }`}
                          >
                            <Check className="w-4 h-4" />
                            <span>{isRead ? 'Tandai Belum Dibaca' : 'Konfirmasi Sudah Membaca'}</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}

        {/* ========================================== */}
        {/* SUBTAB 3: DIRECT MESSAGING CHAT */}
        {/* ========================================== */}
        {commTab === 'chat' && (
          <div className="max-w-5xl mx-auto bg-white border-3 border-[#2D3436] shadow-[4px_4px_0px_#2D3436] rounded-2xl overflow-hidden flex h-[620px]">
            
            {/* Left Column (Directory list for Guru/Teacher mode, hidden or stylized for Parents) */}
            {currentUserRole === 'guru' && (
              <div className="w-80 border-r-3 border-[#2D3436] flex flex-col h-full bg-[#F7F4EF]/50 shrink-0">
                <div className="p-4 border-b-2 border-[#2D3436] bg-white">
                  <span className="text-[10px] font-mono tracking-widest text-[#FF6B6B] block font-bold">DAFTAR CHAT ORANG TUA</span>
                  <h4 className="font-serif font-bold text-slate-800 text-sm mt-0.5">Siswa Kelompok Didikan</h4>
                </div>
                
                <div className="flex-1 overflow-y-auto p-2 space-y-1 bg-[#F7F4EF]/25">
                  {students.map((stud) => {
                    const isSelected = stud.id === activeChatStudentId;
                    const lastMsg = messages.filter(m => m.studentId === stud.id).slice(-1)[0];

                    return (
                      <button
                        key={stud.id}
                        onClick={() => setActiveChatStudentId(stud.id)}
                        className={`w-full p-3 rounded-xl text-left border-2 transition-all flex items-center space-x-3 cursor-pointer ${
                          isSelected 
                            ? 'bg-[#FFE66D] border-[#2D3436] shadow-[2px_2px_0px_#2D3436] font-bold' 
                            : 'border-transparent hover:bg-white/70 hover:border-[#2D3436]/20'
                        }`}
                      >
                        <div className="w-9 h-9 rounded-lg bg-[#4ECDC4] border-2 border-[#2D3436] flex items-center justify-center font-serif text-white shrink-0 text-sm">
                          {stud.name.substring(0,2).toUpperCase()}
                        </div>
                        <div className="flex-1 min-w-0">
                          <span className="text-xs font-bold text-slate-800 block leading-tight">{stud.name}</span>
                          <span className="text-[9px] text-slate-400 block font-mono">{stud.parentName}</span>
                          {lastMsg && (
                            <p className="text-[10px] text-slate-500 truncate mt-1 leading-none">
                              {lastMsg.senderRole === 'guru' ? 'Anda: ' : ''}{lastMsg.message}
                            </p>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Chat Frame */}
            <div className="flex-1 flex flex-col h-full bg-white">
              
              {/* Chat Header */}
              <div className="p-4 border-b-2 border-[#2D3436] flex items-center justify-between bg-[#F7F4EF]/20 shrink-0">
                <div className="flex items-center space-x-3">
                  <div className="w-9 h-9 rounded-lg bg-[#FF6B6B] border-2 border-[#2D3436] flex items-center justify-center text-white font-serif text-sm">
                    {currentUserRole === 'guru' ? chatStudent?.name.substring(0,2).toUpperCase() : 'GK'}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-800 leading-none">
                      {currentUserRole === 'guru' 
                        ? `Utas Wali: ${chatStudent?.parentName} (Orang Tua ${chatStudent?.name})` 
                        : `Ibu Rahma, S.Pd. (Guru Kelas)`}
                    </h4>
                    <span className="text-[9px] text-slate-400 font-mono tracking-wider mt-1 block">
                      {currentUserRole === 'guru' 
                        ? `${chatStudent?.name} - Kelompok ${chatStudent?.groupName.split(' ')[1]}`
                        : `Konsultasi Perkembangan ${currentStudent?.name}`}
                    </span>
                  </div>
                </div>

                <div className="flex items-center space-x-1.5 font-mono text-[10px] bg-slate-100 p-1 px-2.5 rounded-lg border border-slate-300 font-bold">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>ONLINE</span>
                </div>
              </div>

              {/* Chat Messages */}
              <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4 bg-slate-50">
                {currentChatMessages.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full text-center p-8">
                    <MessageSquare className="w-12 h-12 text-[#4ECDC4] mb-3" />
                    <p className="text-xs font-bold text-slate-500">Mulai kirim konsultasi perkembangan anak.</p>
                    <p className="text-[10px] text-slate-400 mt-1 max-w-sm">
                      Ketik masukan terkait adaptasi belajar, emosi, nafsu makan, atau kecakapan hari ini.
                    </p>
                  </div>
                ) : (
                  currentChatMessages.map((msg) => {
                    const isMe = (currentUserRole === 'guru' && msg.senderRole === 'guru') ||
                                 (currentUserRole === 'orangtua' && msg.senderRole === 'orangtua');

                    return (
                      <div 
                        key={msg.id} 
                        className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}
                      >
                        <div className={`max-w-[75%] rounded-2xl p-3.5 border-2 border-[#2D3436] shadow-[2px_2px_0px_#2D3436] ${
                          isMe 
                            ? 'bg-[#FFE66D] text-[#2D2D2D]' 
                            : 'bg-white text-slate-700'
                        }`}>
                          <div className="flex items-center justify-between gap-4 mb-1">
                            <span className="text-[10px] font-bold opacity-80">{msg.senderName}</span>
                            <span className="text-[8px] font-mono opacity-60">
                              {new Date(msg.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                            </span>
                          </div>
                          
                          <p className="text-xs leading-relaxed break-words font-sans">
                            {msg.message}
                          </p>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              {/* Chat Input */}
              <div className="p-3 border-t-2 border-[#2D3436] bg-white shrink-0">
                <div className="flex items-center space-x-2">
                  <input 
                    type="text" 
                    value={pendingMessageText}
                    onChange={(e) => setPendingMessageText(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                    placeholder={currentUserRole === 'guru' 
                      ? `Ketik balasan untuk wali ${chatStudent?.name}...` 
                      : `Tanyakan aktivitas ${currentStudent?.name} hari ini kepada guru...`
                    }
                    className="flex-1 bg-slate-100 border-2 border-[#2D3436] rounded-xl px-4 py-2.5 text-xs outline-none focus:bg-white transition-all shadow-inner"
                  />
                  <button
                    onClick={handleSendMessage}
                    className="p-2.5 bg-[#4ECDC4] text-white border-2 border-[#2D3436] rounded-xl shadow-[2px_2px_0px_#2D3436] hover:-translate-y-0.5 active:translate-y-px active:shadow-none transition-all cursor-pointer block"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* ========================================== */}
        {/* SUBTAB 4: CALENDAR EVENT */}
        {/* ========================================== */}
        {commTab === 'calendar' && (
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-serif font-bold italic text-slate-800">
                  Kalender Acara Sekolah
                </h3>
                <p className="text-xs text-slate-500">
                  Agenda workshop wali murid, gelar seni, pertemuan paguyuban, dan piknik PAUD
                </p>
              </div>

              {currentUserRole === 'guru' && (
                <button
                  onClick={() => setShowEventModal(true)}
                  className="px-4 py-2 bg-[#4ECDC4] text-white rounded-xl border-2 border-[#2D3436] font-bold text-xs flex items-center space-x-1.5 hover:-translate-y-0.5 hover:shadow-[3px_3px_0px_#2D3436] cursor-pointer transition-all"
                >
                  <Plus className="w-4 h-4" />
                  <span>Jadwalkan Acara</span>
                </button>
              )}
            </div>

            {/* Event list */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {events.map((evt) => {
                const isParticipating = currentUserRole === 'orangtua' && evt.rsvpStudentIds.includes(selectedStudentId);
                const rsvpCount = evt.rsvpStudentIds.length;

                return (
                  <article 
                    key={evt.id} 
                    className="bg-white border-3 border-[#2D3436] shadow-[4px_4px_0px_#2D3436] rounded-2xl p-5 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3.5">
                        <span className="px-2.5 py-0.5 text-[9px] bg-[#FFE66D] border-2 border-[#2D3436] rounded-full font-mono font-bold uppercase">
                          {evt.category}
                        </span>
                        
                        <div className="flex items-center text-slate-500 text-[11px] font-mono font-bold space-x-1">
                          <Calendar className="w-3.5 h-3.5 text-[#FF6B6B]" />
                          <span>{evt.date}</span>
                        </div>
                      </div>

                      <h4 className="font-serif font-bold text-base text-slate-800 mb-2 leading-tight">
                        {evt.title}
                      </h4>

                      <p className="text-xs text-slate-500 mb-4 line-clamp-3 leading-relaxed">
                        {evt.description}
                      </p>

                      {/* Meta context info */}
                      <div className="space-y-1.5 mb-5 bg-[#F7F4EF]/40 p-2.5 rounded-lg border border-slate-200">
                        <div className="flex items-center text-[10px] text-slate-600 space-x-2">
                          <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                          <span>Pukul: {evt.time}</span>
                        </div>
                        <div className="flex items-center text-[10px] text-slate-600 space-x-2">
                          <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                          <span className="truncate">Tempat: {evt.location}</span>
                        </div>
                      </div>
                    </div>

                    {/* RSVP section */}
                    <div className="border-t border-slate-100 pt-3.5 flex items-center justify-between gap-2 mt-auto">
                      <div className="flex items-center space-x-1">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#4ECDC4]" />
                        <span className="text-[10px] font-mono text-slate-500 font-bold">
                          {rsvpCount} Orang Tua Menyetujui
                        </span>
                      </div>

                      {currentUserRole === 'orangtua' ? (
                        <button
                          onClick={() => handleToggleRSVP(evt.id, selectedStudentId)}
                          className={`px-3.5 py-1.5 text-xs font-bold rounded-xl border-2 border-[#2D3436] shadow-[2px_2px_0px_#2D3436] active:translate-y-px transition-all cursor-pointer flex items-center space-x-1.5 ${
                            isParticipating 
                              ? 'bg-[#4ECDC4] text-white hover:bg-[#3dbbb2]' 
                              : 'bg-white text-slate-600 hover:bg-[#FFE66D]/25'
                          }`}
                        >
                          <CheckCircle2 className="w-4 h-4 shrink-0" />
                          <span>{isParticipating ? 'Hadir (Batal)' : 'Hadir (Konfirmasi)'}</span>
                        </button>
                      ) : (
                        <div className="text-[10px] bg-slate-100 p-1 px-2 border border-slate-200 rounded font-mono font-bold text-slate-500">
                          Guru View Only
                        </div>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}

      </div>

      {/* ========================================== */}
      {/* MODALS / FORMS POPUPS */}
      {/* ========================================== */}
      
      {/* 1. Modal Create Update */}
      {showUpdateModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-xs">
          <div className="bg-white border-3 border-[#2D3436] shadow-[6px_6px_0px_#2D3436] rounded-2xl max-w-lg w-full p-6 relative">
            <h4 className="font-serif font-bold text-lg text-slate-800 mb-1">
              Kirim Pembaruan Kelas Baru
            </h4>
            <p className="text-xs text-slate-500 mb-4">Laporkan aktivitas, sentra belajar, maupun capaian kelompok siswa didikan</p>
            
            <form onSubmit={handleCreateUpdate} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] font-bold font-mono text-slate-500 uppercase block mb-1">Tipe Update</label>
                  <select 
                    value={newUpdateType} 
                    onChange={(e) => setNewUpdateType(e.target.value as UpdateType)}
                    className="w-full bg-slate-50 border-2 border-[#2D3436] p-2 text-xs rounded-xl"
                  >
                    <option value="Harian">Harian (Sentra / Kelompok)</option>
                    <option value="Mingguan">Mingguan (Rangkuman Portofolio)</option>
                  </select>
                </div>
                <div>
                  <label className="text-[10px] font-bold font-mono text-slate-500 uppercase block mb-1">Pilih Gambar Ilustrasi</label>
                  <select 
                    value={newUpdateMediaUrl} 
                    onChange={(e) => setNewUpdateMediaUrl(e.target.value)}
                    className="w-full bg-slate-50 border-2 border-[#2D3436] p-2 text-xs rounded-xl"
                  >
                    {SAMPLE_PRESET_IMAGES.map((img) => (
                      <option key={img.url} value={img.url}>{img.label}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="text-[10px] font-bold font-mono text-slate-500 uppercase block mb-1">Judul Kegiatan</label>
                <input 
                  type="text" 
                  value={newUpdateTitle}
                  onChange={(e) => setNewUpdateTitle(e.target.value)}
                  placeholder="Contoh: Eksperimen Membuat Pelangi Hujan (Sentra Sains)"
                  className="w-full bg-slate-50 border-2 border-[#2D3436] p-2.5 text-xs rounded-xl"
                  required
                />
              </div>

              <div>
                <label className="text-[10px] font-bold font-mono text-slate-500 uppercase block mb-1">Deskripsi Narasi Pembelajaran (Kurikulum Merdeka 2026)</label>
                <textarea 
                  value={newUpdateContent}
                  onChange={(e) => setNewUpdateContent(e.target.value)}
                  rows={4}
                  placeholder="Ceritakan proses aktivitas anak hasil karya mereka, refleksi capaian kompetensi elemen NABP, Jati Diri, atau STEAM..."
                  className="w-full bg-slate-50 border-2 border-[#2D3436] p-2.5 text-xs rounded-xl"
                  required
                />
              </div>

              <div>
                <label className="text-[10px] font-bold font-mono text-slate-500 uppercase block mb-1">Tandai Anak Didik (Opsional)</label>
                <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto p-2 border border-slate-200 rounded-lg">
                  {students.map((stud) => {
                    const isChecked = newUpdateTagged.includes(stud.id);
                    const consent = getConsentStatus(stud.id);

                    return (
                      <button
                        type="button"
                        key={stud.id}
                        onClick={() => {
                          if (isChecked) {
                            setNewUpdateTagged(newUpdateTagged.filter(id => id !== stud.id));
                          } else {
                            setNewUpdateTagged([...newUpdateTagged, stud.id]);
                          }
                        }}
                        className={`px-2 py-1 rounded bg-slate-100 text-[10px] font-bold border-2 transition-all flex items-center space-x-1 cursor-pointer ${
                          isChecked 
                            ? 'bg-[#FFE66D] border-[#2D3436]' 
                            : 'border-[#2D3436]/10 text-slate-600'
                        }`}
                      >
                        <span>{stud.name.split(' ')[0]}</span>
                        {!consent && <ShieldAlert className="w-3.5 h-3.5 text-rose-500" title="Terbatas" />}
                      </button>
                    );
                  })}
                </div>
                <p className="text-[9px] text-slate-400 mt-1">Anak dengan tanda ⚠️ memiliki pembatasan privasi media dari orang tua.</p>
              </div>

              <div className="flex items-center justify-end space-x-2 pt-2">
                <button 
                  type="button" 
                  onClick={() => setShowUpdateModal(false)}
                  className="px-4 py-2 text-xs font-bold font-mono text-slate-600 bg-slate-100 rounded-xl border border-slate-300 pointer-cursor hover:bg-slate-200"
                >
                  Batal
                </button>
                <button 
                  type="submit"
                  className="px-5 py-2 text-xs font-bold text-white bg-[#4ECDC4] border-2 border-[#2D3436] rounded-xl shadow-[2px_2px_0px_#2D3436] transition-transform active:translate-y-px cursor-pointer"
                >
                  Kirim & Publikasikan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 2. Modal Create Announcement */}
      {showAnnModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-xs">
          <div className="bg-white border-3 border-[#2D3436] shadow-[6px_6px_0px_#2D3436] rounded-2xl max-w-lg w-full p-6 relative">
            <h4 className="font-serif font-bold text-lg text-slate-800 mb-1">
              Buat Pengumuman Baru
            </h4>
            <p className="text-xs text-slate-500 mb-4">Kirimkan info penting, jadwal libur, agenda bersama, atau edaran resmi lainnya</p>
            
            <form onSubmit={handleCreateAnnouncement} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] font-bold font-mono text-slate-500 uppercase block mb-1">Kategori</label>
                  <select 
                    value={newAnnCategory} 
                    onChange={(e) => setNewAnnCategory(e.target.value as AnnouncementCategory)}
                    className="w-full bg-slate-50 border-2 border-[#2D3436] p-2 text-xs rounded-xl"
                  >
                    <option value="Pemberitahuan">Pemberitahuan Umum</option>
                    <option value="Urgen">Penting / Darurat</option>
                    <option value="Akademik">Akademik / Libur</option>
                    <option value="Kegiatan">Aktivitas Luar Kelas</option>
                  </select>
                </div>
                <div className="flex items-end pb-1.5 pl-2">
                  <label className="flex items-center space-x-2 cursor-pointer text-xs font-bold text-slate-700 select-none">
                    <input 
                      type="checkbox" 
                      checked={newAnnPinned}
                      onChange={(e) => setNewAnnPinned(e.target.checked)}
                      className="w-4 h-4 rounded border-2 border-[#2D3436] text-[#4ECDC4]"
                    />
                    <span>Sematkan Paling Atas</span>
                  </label>
                </div>
              </div>

              <div>
                <label className="text-[10px] font-bold font-mono text-slate-500 uppercase block mb-1">Judul Pengumuman</label>
                <input 
                  type="text" 
                  value={newAnnTitle}
                  onChange={(e) => setNewAnnTitle(e.target.value)}
                  placeholder="Contoh: Edaran Kegiatan Libur Idul Fitri 1447H"
                  className="w-full bg-slate-50 border-2 border-[#2D3436] p-2.5 text-xs rounded-xl"
                  required
                />
              </div>

              <div>
                <label className="text-[10px] font-bold font-mono text-slate-500 uppercase block mb-1">Isi Pengumuman Lengkap</label>
                <textarea 
                  value={newAnnContent}
                  onChange={(e) => setNewAnnContent(e.target.value)}
                  rows={5}
                  placeholder="Tuliskan detail waktu, lokasi, ketentuan pakaian, serta regulasi secara transparan..."
                  className="w-full bg-slate-50 border-2 border-[#2D3436] p-2.5 text-xs rounded-xl"
                  required
                />
              </div>

              <div className="flex items-center justify-end space-x-2 pt-2">
                <button 
                  type="button" 
                  onClick={() => setShowAnnModal(false)}
                  className="px-4 py-2 text-xs font-bold font-mono text-slate-600 bg-slate-100 rounded-xl border border-slate-300 pointer-cursor hover:bg-slate-200"
                >
                  Batal
                </button>
                <button 
                  type="submit"
                  className="px-5 py-2 text-xs font-bold text-white bg-[#4ECDC4] border-2 border-[#2D3436] rounded-xl shadow-[2px_2px_0px_#2D3436] transition-transform active:translate-y-px cursor-pointer"
                >
                  Publikasikan Edaran
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 3. Modal Create Calendar Event */}
      {showEventModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-xs">
          <div className="bg-white border-3 border-[#2D3436] shadow-[6px_6px_0px_#2D3436] rounded-2xl max-w-lg w-full p-6 relative">
            <h4 className="font-serif font-bold text-lg text-slate-800 mb-1">
              Jadwalkan Acara Sekolah Baru
            </h4>
            <p className="text-xs text-slate-500 mb-4">Tambahkan acara ke agenda kalender agar diketahui oleh para wali murid</p>
            
            <form onSubmit={handleCreateEvent} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] font-bold font-mono text-slate-500 uppercase block mb-1">Kategori Acara</label>
                  <select 
                    value={newEventCategory} 
                    onChange={(e) => setNewEventCategory(e.target.value as any)}
                    className="w-full bg-slate-50 border-2 border-[#2D3436] p-2 text-xs rounded-xl"
                  >
                    <option value="Kunjungan">Kunjungan Keluar (Field Trip)</option>
                    <option value="Pentas">Gelar Karya & Pentas Seni</option>
                    <option value="Rapat">Pertemuan / Parenting</option>
                    <option value="Akademik">Akademik / Pengambilan Rapor</option>
                  </select>
                </div>
                <div>
                  <label className="text-[10px] font-bold font-mono text-slate-500 uppercase block mb-1">Tanggal Pelaksanaan</label>
                  <input 
                    type="date" 
                    value={newEventDate}
                    onChange={(e) => setNewEventDate(e.target.value)}
                    className="w-full bg-slate-50 border-2 border-[#2D3436] p-2 text-xs rounded-xl"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] font-bold font-mono text-slate-500 uppercase block mb-1">Waktu / Jam</label>
                  <input 
                    type="text" 
                    value={newEventTime}
                    onChange={(e) => setNewEventTime(e.target.value)}
                    placeholder="Contoh: 08:00 - 11:30 WIB"
                    className="w-full bg-slate-50 border-2 border-[#2D3436] p-2 text-xs rounded-xl"
                    required
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold font-mono text-slate-500 uppercase block mb-1">Tempat / Lokasi</label>
                  <input 
                    type="text" 
                    value={newEventLocation}
                    onChange={(e) => setNewEventLocation(e.target.value)}
                    placeholder="Contoh: Ruang Aula Utama"
                    className="w-full bg-slate-50 border-2 border-[#2D3436] p-2 text-xs rounded-xl"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] font-bold font-mono text-slate-500 uppercase block mb-1">Nama Acara</label>
                <input 
                  type="text" 
                  value={newEventTitle}
                  onChange={(e) => setNewEventTitle(e.target.value)}
                  placeholder="Contoh: Gelar Karya Merdeka Kriya PAUD"
                  className="w-full bg-slate-50 border-2 border-[#2D3436] p-2.5 text-xs rounded-xl"
                  required
                />
              </div>

              <div>
                <label className="text-[10px] font-bold font-mono text-slate-500 uppercase block mb-1">Deskripsi Singkat Acara</label>
                <textarea 
                  value={newEventDesc}
                  onChange={(e) => setNewEventDesc(e.target.value)}
                  rows={3}
                  placeholder="Tuliskan keterangan detail acara, tujuan, materi pengajaran maupun himbauan bagi wali siswa..."
                  className="w-full bg-slate-50 border-2 border-[#2D3436] p-2.5 text-xs rounded-xl"
                  required
                />
              </div>

              <div className="flex items-center justify-end space-x-2 pt-2">
                <button 
                  type="button" 
                  onClick={() => setShowEventModal(false)}
                  className="px-4 py-2 text-xs font-bold font-mono text-slate-600 bg-slate-100 rounded-xl border border-slate-300 pointer-cursor hover:bg-slate-200"
                >
                  Batal
                </button>
                <button 
                  type="submit"
                  className="px-5 py-2 text-xs font-bold text-white bg-[#4ECDC4] border-2 border-[#2D3436] rounded-xl shadow-[2px_2px_0px_#2D3436] transition-transform active:translate-y-px cursor-pointer"
                >
                  Tambahkan ke Kalender
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
