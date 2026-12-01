import { useState } from 'react';
import { CheckCircle2, Info } from 'lucide-react';
import { MENTORS, MENTOR_EXPERTISE_FILTERS } from '../data/mentors';
import MentorCard from '../components/MentorCard';

export default function Mentorship({
  appState,
  onSelectMentor,
  onQuickRequestMentor,
  lastRequestedMentorName,
}) {
  const [selectedExpertise, setSelectedExpertise] = useState('All');

  const filteredMentors =
    selectedExpertise === 'All'
      ? MENTORS
      : MENTORS.filter((mentor) => mentor.expertise === selectedExpertise);

  return (
    <div>
      <section className="page-header">
        <div className="container page-header__inner">
          <div>
            <p className="page-kicker">Community Guides</p>
            <h1 className="page-title">Mentorship Discovery</h1>
            <p className="page-subtitle">
              Browse sample mentor profiles across design, software development, content creation,
              and public speaking.
            </p>
          </div>
          <div className="meta-line tabular-nums">
            <span>
              {Object.keys(appState.mentorshipRequests).length}{' '}
              {Object.keys(appState.mentorshipRequests).length === 1
                ? 'demo request saved'
                : 'demo requests saved'}
            </span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div className="notice-box notice-box--yellow">
            <Info size={18} style={{ flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
            <span>
              <strong>Demonstration profiles:</strong> These mentors are fictional examples for
              exploring the Summer Bootcamp interface. Clicking &ldquo;Request Mentorship&rdquo;
              saves a local demo request in your browser and does not contact real people or book
              appointments.
            </span>
          </div>

          {lastRequestedMentorName && (
            <div className="notice-box notice-box--green" role="status">
              <CheckCircle2 size={18} style={{ flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
              <span>
                Demo mentorship request saved locally for <strong>{lastRequestedMentorName}</strong>.
              </span>
            </div>
          )}

          <div className="filter-tabs" role="group" aria-label="Mentor expertise filters">
            {MENTOR_EXPERTISE_FILTERS.map((expertise) => {
              const isActive = selectedExpertise === expertise;
              return (
                <button
                  key={expertise}
                  type="button"
                  className={`filter-tab ${isActive ? 'filter-tab--active' : ''}`}
                  aria-pressed={isActive}
                  onClick={() => setSelectedExpertise(expertise)}
                >
                  {expertise}
                </button>
              );
            })}
          </div>

          <div className="grid-2">
            {filteredMentors.map((mentor) => (
              <MentorCard
                key={mentor.id}
                mentor={mentor}
                isRequested={Boolean(appState.mentorshipRequests[mentor.id])}
                onViewProfile={onSelectMentor}
                onQuickRequest={onQuickRequestMentor}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
