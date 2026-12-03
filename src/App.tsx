import { useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { SpeakersSection } from './components/SpeakersSection';
import { ProgrammeSection, type BlockFilter } from './components/ProgrammeSection';
import { AboutAndVenue } from './components/AboutAndVenue';
import { PortalSection, type PortalTab } from './components/PortalSection';
import { Footer } from './components/Footer';

export default function App() {
  const [programmeFilter, setProgrammeFilter] = useState<BlockFilter>('All');
  const [highlightedSessionId, setHighlightedSessionId] = useState<string | null>(null);
  const [selectedSessionIds, setSelectedSessionIds] = useState<string[]>([
    'welcome-tour',
    'keynote-ai',
  ]);
  const [activeTrackId, setActiveTrackId] = useState<string>('programming');
  const [portalTab, setPortalTab] = useState<PortalTab>('register');

  const scrollToElement = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleRegisterClick = () => {
    setPortalTab('register');
    scrollToElement('portal');
  };

  const handleSelectTrack = (trackId: string) => {
    setActiveTrackId(trackId);
    scrollToElement('about');
  };

  const handleSelectSpeakerSession = (sessionId: string) => {
    setProgrammeFilter('All');
    setHighlightedSessionId(sessionId);
    setSelectedSessionIds((prev) =>
      prev.includes(sessionId) ? prev : [...prev, sessionId]
    );
    scrollToElement(`session-${sessionId}`);
  };

  const handleToggleSession = (sessionId: string) => {
    setSelectedSessionIds((prev) =>
      prev.includes(sessionId)
        ? prev.filter((id) => id !== sessionId)
        : [...prev, sessionId]
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink">
      <Header onRegisterClick={handleRegisterClick} />

      <main className="flex-1">
        <HeroSection
          onRegisterClick={handleRegisterClick}
          onSelectTrack={handleSelectTrack}
        />
        <SpeakersSection onSelectSpeakerSession={handleSelectSpeakerSession} />
        <ProgrammeSection
          activeFilter={programmeFilter}
          onFilterChange={setProgrammeFilter}
          highlightedSessionId={highlightedSessionId}
          selectedSessionIds={selectedSessionIds}
          onToggleSession={handleToggleSession}
          onReserveSelected={handleRegisterClick}
        />
        <AboutAndVenue
          activeTrackId={activeTrackId}
          onSelectTrack={setActiveTrackId}
          onRegisterClick={handleRegisterClick}
        />
        <PortalSection
          activeTab={portalTab}
          onTabChange={setPortalTab}
          selectedSessionIds={selectedSessionIds}
        />
      </main>

      <Footer />
    </div>
  );
}
