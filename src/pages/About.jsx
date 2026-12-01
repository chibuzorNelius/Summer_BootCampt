import { useState } from 'react';
import { ArrowRight, BookOpen, Compass, ShieldCheck } from 'lucide-react';
import { CAMP_ASSETS } from '../data/navigation';

export default function About({ onNavigate, profile, onOpenOnboarding }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div>
      <section className="page-header">
        <div className="container">
          <p className="page-kicker">About the Platform</p>
          <h1 className="page-title">Learn by Making, All Summer Long</h1>
          <p className="page-subtitle">
            &ldquo;Summer Bootcamp is a space to explore new skills, challenge yourself, create
            meaningful projects, and make the most of your learning journey.&rdquo;
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container about-split">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
            <h2 style={{ fontSize: '26px', fontWeight: 800 }}>
              A calm, creative launchpad for curious young learners
            </h2>
            <p style={{ color: 'var(--ink-secondary)' }}>
              Summer breaks are the best time to experiment without the pressure of exams or grades.
              Summer Bootcamp brings together approachable skill roadmaps, practical weekend-sized
              challenges, and friendly sample mentor profiles in one place.
            </p>
            <p style={{ color: 'var(--ink-secondary)' }}>
              Whether you want to design your first event poster, code a personal webpage, script a
              30-second video explainer, or pitch a community improvement, you can start in minutes
              and track your own progress.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '6px' }}>
              <button
                type="button"
                className="btn btn--primary"
                onClick={() => onNavigate('explore')}
              >
                <span>Explore Skills</span>
                <ArrowRight size={16} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="btn btn--secondary"
                onClick={() => (profile ? onNavigate('dashboard') : onOpenOnboarding())}
              >
                {profile ? 'Open Dashboard' : 'Join the Camp'}
              </button>
            </div>
          </div>

          <div className="about-image-frame">
            {!imgFailed ? (
              <img
                src={CAMP_ASSETS.aboutStudio}
                alt="Sunlit creative workshop desk with sketchbooks, camera, laptop, and green plants"
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
              />
            ) : (
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--green-primary)',
                }}
              >
                <Compass size={42} aria-hidden="true" />
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="section section--tinted">
        <div className="container">
          <div className="grid-3">
            <article className="card">
              <div className="icon-box icon-box--green" aria-hidden="true">
                <Compass size={20} />
              </div>
              <h3 className="card__title">Guided Skill Tracks</h3>
              <p className="card__desc">
                Seven focused tracks spanning design, web development, AI literacy, video creation,
                communication, entrepreneurship, and problem-solving.
              </p>
            </article>

            <article className="card">
              <div className="icon-box icon-box--yellow" aria-hidden="true">
                <BookOpen size={20} />
              </div>
              <h3 className="card__title">Self-Guided Challenges</h3>
              <p className="card__desc">
                Clear objectives, step-by-step instructions, and simple completion checklists you can
                finish offline or on your own computer.
              </p>
            </article>

            <article className="card">
              <div className="icon-box icon-box--blue" aria-hidden="true">
                <ShieldCheck size={20} />
              </div>
              <h3 className="card__title">Transparent Demo Storage</h3>
              <p className="card__desc">
                This frontend assignment stores your demo camper profile, challenges, and sample
                mentor requests in browser LocalStorage only—not for real accounts or private data.
              </p>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}
