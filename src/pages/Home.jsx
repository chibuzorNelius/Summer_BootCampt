import { useState } from 'react';
import { ArrowRight, Compass, Sparkles, Users } from 'lucide-react';
import { SKILLS } from '../data/skills';
import { CHALLENGES } from '../data/challenges';
import { MENTORS } from '../data/mentors';
import { CAMP_ASSETS } from '../data/navigation';
import SkillCard from '../components/SkillCard';
import ChallengeCard from '../components/ChallengeCard';
import MentorCard from '../components/MentorCard';
import { getChallengeStatus } from '../utils/campLogic';

export default function Home({
  appState,
  onNavigate,
  onOpenOnboarding,
  onSelectSkill,
  onSelectChallenge,
  onSelectMentor,
  onQuickRequestMentor,
}) {
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const featuredSkills = SKILLS.slice(0, 3);
  const activeChallenges = CHALLENGES.slice(0, 3);
  const featuredMentors = MENTORS.slice(0, 2);

  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="container hero__grid">
          <div>
            <p className="hero__eyebrow">Summer Learning &amp; Creativity Hub</p>
            <h1 className="hero__title">Make This Summer Count.</h1>
            <p className="hero__subtitle">
              Explore new skills, take on creative challenges, and grow through practical
              activities designed for curious young makers, coders, and storytellers.
            </p>

            <div className="hero__actions">
              <button
                type="button"
                className="btn btn--primary btn--lg"
                onClick={() => onNavigate('explore')}
              >
                <span>Explore Activities</span>
                <ArrowRight size={18} aria-hidden="true" />
              </button>

              <button
                type="button"
                className="btn btn--secondary btn--lg"
                onClick={() =>
                  appState.profile ? onNavigate('dashboard') : onOpenOnboarding()
                }
              >
                {appState.profile ? 'Go to Dashboard' : 'Join the Camp'}
              </button>
            </div>

            <div className="hero__highlights">
              <div>
                <div className="hero__stat-val tabular-nums">{SKILLS.length}</div>
                <div className="hero__stat-label">Guided skill paths</div>
              </div>
              <div>
                <div className="hero__stat-val tabular-nums">{CHALLENGES.length}</div>
                <div className="hero__stat-label">Self-guided challenges</div>
              </div>
              <div>
                <div className="hero__stat-val tabular-nums">{MENTORS.length}</div>
                <div className="hero__stat-label">Sample mentors</div>
              </div>
            </div>
          </div>

          <div className="hero__media-frame">
            {!heroImgFailed ? (
              <img
                src={CAMP_ASSETS.heroIllustration}
                alt="Young learners collaborating around a bright summer workshop table with laptops, sketchbooks, and plants"
                className="hero__media-img"
                referrerPolicy="no-referrer"
                onError={() => setHeroImgFailed(true)}
              />
            ) : (
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '12px',
                  padding: '24px',
                  textAlign: 'center',
                  color: 'var(--green-primary)',
                }}
              >
                <Compass size={40} aria-hidden="true" />
                <span style={{ fontWeight: 700, fontSize: '18px' }}>
                  Create, build, and learn together this summer
                </span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Featured Learning Paths */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <h2 className="section-head__title">Featured Learning Paths</h2>
              <p className="section-head__sub">
                Start with approachable, step-by-step skill guides across design, coding, media,
                and communication.
              </p>
            </div>
            <button
              type="button"
              className="text-link-btn"
              onClick={() => onNavigate('explore')}
            >
              <span>Browse all {SKILLS.length} skills</span>
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>

          <div className="grid-3">
            {featuredSkills.map((skill) => (
              <SkillCard
                key={skill.id}
                skill={skill}
                isStarted={appState.startedSkills.includes(skill.id)}
                onSelect={onSelectSkill}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Active Challenges */}
      <section className="section section--tinted">
        <div className="container">
          <div className="section-head">
            <div>
              <h2 className="section-head__title">Active Summer Challenges</h2>
              <p className="section-head__sub">
                Pick a creative prompt, follow the checklist at your own pace, and track what you
                finish.
              </p>
            </div>
            <button
              type="button"
              className="text-link-btn"
              onClick={() => onNavigate('challenges')}
            >
              <span>See all {CHALLENGES.length} challenges</span>
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>

          <div className="grid-3">
            {activeChallenges.map((challenge) => (
              <ChallengeCard
                key={challenge.id}
                challenge={challenge}
                status={getChallengeStatus(appState, challenge.id)}
                onSelect={onSelectChallenge}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Mentorship & Community Preview */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <h2 className="section-head__title">Meet Our Sample Mentors</h2>
              <p className="section-head__sub">
                Explore fictional mentor profiles across design, coding, video, and speaking—and
                try sending a local demo mentorship request.
              </p>
            </div>
            <button
              type="button"
              className="text-link-btn"
              onClick={() => onNavigate('mentorship')}
            >
              <span>Explore mentorship</span>
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>

          <div className="grid-2">
            {featuredMentors.map((mentor) => (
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

      {/* Short About & Final Call-to-Action */}
      <section className="section section--tinted">
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '36px' }}>
          <div className="grid-2">
            <div className="panel">
              <div className="icon-box icon-box--yellow" aria-hidden="true">
                <Sparkles size={20} />
              </div>
              <h2 style={{ fontSize: '22px', fontWeight: 800 }}>Why Summer Bootcamp?</h2>
              <p style={{ color: 'var(--ink-secondary)' }}>
                &ldquo;Summer Bootcamp is a space to explore new skills, challenge yourself, create
                meaningful projects, and make the most of your learning journey.&rdquo;
              </p>
              <div>
                <button
                  type="button"
                  className="text-link-btn"
                  onClick={() => onNavigate('about')}
                >
                  <span>Read more about the camp</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="panel">
              <div className="icon-box icon-box--blue" aria-hidden="true">
                <Users size={20} />
              </div>
              <h2 style={{ fontSize: '22px', fontWeight: 800 }}>Built for Independent Pace</h2>
              <p style={{ color: 'var(--ink-secondary)' }}>
                No deadlines or grades—just clear roadmaps, bite-sized creative prompts, and a
                personal demo dashboard stored right in your browser.
              </p>
              <div>
                <button
                  type="button"
                  className="text-link-btn"
                  onClick={() => onNavigate('challenges')}
                >
                  <span>Try your first challenge</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          <div className="cta-banner">
            <div>
              <h2 style={{ fontSize: 'clamp(1.4rem, 2.4vw, 1.85rem)', fontWeight: 800 }}>
                Ready to pick your first summer project?
              </h2>
              <p style={{ marginTop: '8px', color: 'var(--ink-secondary)', maxWidth: '52ch' }}>
                Create a lightweight demo camper profile in seconds to save your interests and
                track your skills and completed challenges.
              </p>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
              <button
                type="button"
                className="btn btn--primary btn--lg"
                onClick={() =>
                  appState.profile ? onNavigate('dashboard') : onOpenOnboarding()
                }
              >
                {appState.profile ? 'Open My Dashboard' : 'Join the Camp'}
              </button>
              <button
                type="button"
                className="btn btn--secondary btn--lg"
                onClick={() => onNavigate('explore')}
              >
                Browse Skills
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
