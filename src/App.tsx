import { useState } from 'react';
import Sidebar, { SidebarTab } from './components/Sidebar';
import DashboardOverview from './components/DashboardOverview';
import StudentManagement from './components/StudentManagement';
import ChecklistAssessment from './components/ChecklistAssessment';
import AnecdotalRecords from './components/AnecdotalRecords';
import PortfolioRecords from './components/PortfolioRecords';
import RaporReports from './components/RaporReports';
import CommunicationModule from './components/CommunicationModule';
import HafalanControl from './components/HafalanControl';

import { 
  INITIAL_STUDENTS, 
  INITIAL_CHECKLISTS, 
  INITIAL_ANECDOTALS, 
  INITIAL_PORTFOLIOS, 
  INITIAL_RAPOR 
} from './data/kurikulum2026';
import { 
  INITIAL_UPDATES, 
  INITIAL_ANNOUNCEMENTS, 
  INITIAL_MESSAGES, 
  INITIAL_EVENTS, 
  INITIAL_CONSENTS 
} from './data/communicationSeed';
import { INITIAL_HAFALAN_ENTRIES } from './data/hafalanSeed';
import { Student, ChecklistEntry, AnecdotalEntry, PortfolioEntry, RaporReport, ClassUpdate, Announcement, DirectMessage, CalendarEvent, ParentConsent, HafalanEntry } from './types';

export default function App() {
  // Read initial tab from URL parameter if present (?tab=hafalan)
  const getInitialTab = (): SidebarTab => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const tabParam = params.get('tab');
      if (tabParam && ['overview', 'students', 'checklist', 'anecdotal', 'portfolio', 'rapor', 'communication', 'hafalan'].includes(tabParam)) {
        return tabParam as SidebarTab;
      }
    }
    return 'overview';
  };

  const [activeTab, setActiveTab] = useState<SidebarTab>(getInitialTab());
  
  // Roster stats
  const [students, setStudents] = useState<Student[]>(INITIAL_STUDENTS);
  const [checklists, setChecklists] = useState<ChecklistEntry[]>(INITIAL_CHECKLISTS);
  const [anecdotals, setAnecdotals] = useState<AnecdotalEntry[]>(INITIAL_ANECDOTALS);
  const [portfolios, setPortfolios] = useState<PortfolioEntry[]>(INITIAL_PORTFOLIOS);
  const [rapors, setRapors] = useState<RaporReport[]>(INITIAL_RAPOR);

  // Communication states
  const [updates, setUpdates] = useState<ClassUpdate[]>(INITIAL_UPDATES);
  const [announcements, setAnnouncements] = useState<Announcement[]>(INITIAL_ANNOUNCEMENTS);
  const [messages, setMessages] = useState<DirectMessage[]>(INITIAL_MESSAGES);
  const [events, setEvents] = useState<CalendarEvent[]>(INITIAL_EVENTS);
  const [consents, setConsents] = useState<ParentConsent[]>(INITIAL_CONSENTS);

  // Hafalan states
  const [hafalanEntries, setHafalanEntries] = useState<HafalanEntry[]>(INITIAL_HAFALAN_ENTRIES);

  // Sync state harian
  const [syncStatus, setSyncStatus] = useState<'synced' | 'syncing' | 'offline'>('synced');

  const handleSyncManual = () => {
    setSyncStatus('syncing');
    
    // Mimic API synchronizing trigger delay
    setTimeout(() => {
      setSyncStatus('synced');
    }, 1200);
  };

  const renderActiveComponent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <DashboardOverview 
            students={students}
            checklists={checklists}
            anecdotals={anecdotals}
            portfolios={portfolios}
            rapors={rapors}
            onNavigate={(tab) => setActiveTab(tab)}
          />
        );
      case 'students':
        return (
          <StudentManagement 
            students={students}
            setStudents={setStudents}
          />
        );
      case 'checklist':
        return (
          <ChecklistAssessment 
            students={students}
            checklists={checklists}
            setChecklists={setChecklists}
          />
        );
      case 'anecdotal':
        return (
          <AnecdotalRecords 
            students={students}
            anecdotals={anecdotals}
            setAnecdotals={setAnecdotals}
          />
        );
      case 'portfolio':
        return (
          <PortfolioRecords 
            students={students}
            portfolios={portfolios}
            setPortfolios={setPortfolios}
          />
        );
      case 'rapor':
        return (
          <RaporReports 
            students={students}
            checklists={checklists}
            anecdotals={anecdotals}
            portfolios={portfolios}
            rapors={rapors}
            setRapors={setRapors}
          />
        );
      case 'communication':
        return (
          <CommunicationModule 
            students={students}
            updates={updates}
            setUpdates={setUpdates}
            announcements={announcements}
            setAnnouncements={setAnnouncements}
            messages={messages}
            setMessages={setMessages}
            events={events}
            setEvents={setEvents}
            consents={consents}
            setConsents={setConsents}
          />
        );
      case 'hafalan':
        return (
          <HafalanControl 
            students={students}
            hafalanEntries={hafalanEntries}
            setHafalanEntries={setHafalanEntries}
          />
        );
      default:
        return (
          <div className="flex-1 p-8 text-center bg-[#F7F4EF]">
            <p className="text-slate-550 font-bold">Tab tidak tersedia.</p>
          </div>
        );
    }
  };

  return (
    <div id="school-app-wrapper" className="flex h-screen w-full overflow-hidden bg-[#F7F4EF] font-sans antialiased text-[#2D2D2D]">
      {/* Sidebar Navigation */}
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        syncStatus={syncStatus}
        onSyncManual={handleSyncManual}
      />
      
      {/* Primary Dashboard Container */}
      <main className="flex-1 flex flex-col min-w-0 h-screen relative">
        {renderActiveComponent()}
      </main>
    </div>
  );
}
