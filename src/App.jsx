import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import OnboardingModal from './components/OnboardingModal';
import SkillDetailModal from './components/SkillDetailModal';
import ChallengeDetailModal from './components/ChallengeDetailModal';
import MentorDetailModal from './components/MentorDetailModal';
import Home from './pages/Home';
import Explore from './pages/Explore';
import Challenges from './pages/Challenges';
import Mentorship from './pages/Mentorship';
import Dashboard from './pages/Dashboard';
import About from './pages/About';
import { clearAppState, DEFAULT_APP_STATE, loadAppState, saveAppState } from './utils/storage';
import {
  getChallengeStatus,
  removeSkillFromState,
  requestMentorshipInState,
  setChallengeStatusInState,
  startSkillInState,
} from './utils/campLogic';

const VALID_PAGES = new Set(['home', 'explore', 'challenges', 'mentorship', 'about', 'dashboard']);

function getInitialPage() {
  if (typeof window === 'undefined') return 'home';
  const hash = window.location.hash.replace('#', '').trim().toLowerCase();
  if (VALID_PAGES.has(hash)) {
    return hash;
  }
  const params = new URLSearchParams(window.location.search);
  if (params.get('autostart') === '1') {
    return 'explore';
  }
  return 'home';
}

export default function App() {
  const [appState, setAppState] = useState(() => loadAppState());
  const [activePage, setActivePage] = useState(() => getInitialPage());
  const [onboardingOpen, setOnboardingOpen] = useState(false);
  const [selectedSkill, setSelectedSkill] = useState(null);
  const [selectedChallenge, setSelectedChallenge] = useState(null);
  const [selectedMentor, setSelectedMentor] = useState(null);
  const [lastRequestedMentorName, setLastRequestedMentorName] = useState('');

  useEffect(() => {
    saveAppState(appState);
  }, [appState]);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '').trim().toLowerCase();
      if (VALID_PAGES.has(hash)) {
        setActivePage(hash);
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = (pageId) => {
    const next = VALID_PAGES.has(pageId) ? pageId : 'home';
    setActivePage(next);
    if (typeof window !== 'undefined') {
      window.location.hash = next;
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  const handleSaveProfile = (profile) => {
    setAppState((prev) => ({
      ...prev,
      profile,
    }));
    setOnboardingOpen(false);
    navigate('dashboard');
  };

  const handleResetDemo = () => {
    clearAppState();
    setAppState({ ...DEFAULT_APP_STATE });
    setLastRequestedMentorName('');
    setSelectedSkill(null);
    setSelectedChallenge(null);
    setSelectedMentor(null);
    navigate('home');
  };

  const handleStartSkill = (skillId) => {
    setAppState((prev) => startSkillInState(prev, skillId));
  };

  const handleRemoveSkill = (skillId) => {
    setAppState((prev) => removeSkillFromState(prev, skillId));
  };

  const handleChangeChallengeStatus = (challengeId, nextStatus) => {
    setAppState((prev) => setChallengeStatusInState(prev, challengeId, nextStatus));
  };

  const handleRequestMentorship = (mentorId, note = '', mentorName = '') => {
    setAppState((prev) => requestMentorshipInState(prev, mentorId, note));
    if (mentorName) {
      setLastRequestedMentorName(mentorName);
    }
  };

  const handleQuickRequestMentor = (mentor) => {
    handleRequestMentorship(mentor.id, '', mentor.name);
  };

  return (
    <div className="app-shell">
      <Navbar
        activePage={activePage}
        onNavigate={navigate}
        profile={appState.profile}
        onOpenOnboarding={() => setOnboardingOpen(true)}
      />

      <main className="app-main">
        {activePage === 'home' && (
          <Home
            appState={appState}
            onNavigate={navigate}
            onOpenOnboarding={() => setOnboardingOpen(true)}
            onSelectSkill={setSelectedSkill}
            onSelectChallenge={setSelectedChallenge}
            onSelectMentor={setSelectedMentor}
            onQuickRequestMentor={handleQuickRequestMentor}
          />
        )}

        {activePage === 'explore' && (
          <Explore appState={appState} onSelectSkill={setSelectedSkill} />
        )}

        {activePage === 'challenges' && (
          <Challenges appState={appState} onSelectChallenge={setSelectedChallenge} />
        )}

        {activePage === 'mentorship' && (
          <Mentorship
            appState={appState}
            onSelectMentor={setSelectedMentor}
            onQuickRequestMentor={handleQuickRequestMentor}
            lastRequestedMentorName={lastRequestedMentorName}
          />
        )}

        {activePage === 'dashboard' && (
          <Dashboard
            appState={appState}
            onNavigate={navigate}
            onOpenOnboarding={() => setOnboardingOpen(true)}
            onResetDemo={handleResetDemo}
            onSelectSkill={setSelectedSkill}
            onSelectChallenge={setSelectedChallenge}
          />
        )}

        {activePage === 'about' && (
          <About
            onNavigate={navigate}
            profile={appState.profile}
            onOpenOnboarding={() => setOnboardingOpen(true)}
          />
        )}
      </main>

      <Footer
        onNavigate={navigate}
        profile={appState.profile}
        onOpenOnboarding={() => setOnboardingOpen(true)}
      />

      <OnboardingModal
        isOpen={onboardingOpen}
        onClose={() => setOnboardingOpen(false)}
        existingProfile={appState.profile}
        onSaveProfile={handleSaveProfile}
      />

      <SkillDetailModal
        skill={selectedSkill}
        isStarted={selectedSkill ? appState.startedSkills.includes(selectedSkill.id) : false}
        onClose={() => setSelectedSkill(null)}
        onStartSkill={handleStartSkill}
        onRemoveSkill={handleRemoveSkill}
      />

      <ChallengeDetailModal
        challenge={selectedChallenge}
        status={selectedChallenge ? getChallengeStatus(appState, selectedChallenge.id) : 'available'}
        onClose={() => setSelectedChallenge(null)}
        onChangeStatus={handleChangeChallengeStatus}
      />

      <MentorDetailModal
        mentor={selectedMentor}
        requestRecord={
          selectedMentor ? appState.mentorshipRequests[selectedMentor.id] || null : null
        }
        onClose={() => setSelectedMentor(null)}
        onRequestMentorship={(mentorId, note) =>
          handleRequestMentorship(mentorId, note, selectedMentor?.name || '')
        }
      />
    </div>
  );
}
