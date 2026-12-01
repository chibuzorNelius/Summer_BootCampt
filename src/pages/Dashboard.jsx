import { ArrowRight, CheckCircle2, Clock, Compass, LogOut, Pencil } from 'lucide-react';
import { SKILLS } from '../data/skills';
import { CHALLENGES } from '../data/challenges';
import { deriveDashboardMetrics } from '../utils/campLogic';
import ProgressBar from '../components/ProgressBar';

export default function Dashboard({
  appState,
  onNavigate,
  onOpenOnboarding,
  onResetDemo,
  onSelectSkill,
  onSelectChallenge,
}) {
  const { profile } = appState;

  if (!profile) {
    return (
      <section className="section">
        <div className="container">
          <div className="empty-state" style={{ padding: '56px 24px' }}>
            <div className="icon-box icon-box--green" aria-hidden="true">
              <Compass size={22} />
            </div>
            <h1 className="empty-state__title" style={{ fontSize: '24px' }}>
              Create a demo profile to personalize your dashboard
            </h1>
            <p className="empty-state__desc">
              Pick a display name and your summer interests so we can keep track of the skills you
              explore and challenges you complete right in your browser.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '6px' }}>
              <button type="button" className="btn btn--primary" onClick={onOpenOnboarding}>
                Join the Camp
              </button>
              <button
                type="button"
                className="btn btn--secondary"
                onClick={() => onNavigate('explore')}
              >
                Explore Skills First
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const metrics = deriveDashboardMetrics(appState, SKILLS, CHALLENGES);
  const hasCurrentActivities =
    metrics.startedSkills.length > 0 || metrics.inProgressChallenges.length > 0;

  return (
    <div>
      <section className="page-header">
        <div className="container page-header__inner">
          <div>
            <p className="page-kicker">Camper Dashboard · Demo Profile (LocalStorage)</p>
            <h1 className="page-title">Welcome back, {profile.displayName}</h1>
            <div className="meta-line" style={{ marginTop: '10px' }}>
              <span>Interests:</span>
              {profile.interests.map((interest, idx) => (
                <span key={interest} style={{ color: 'var(--ink-primary)', fontWeight: 600 }}>
                  {idx > 0 && (
                    <span aria-hidden="true" style={{ color: 'var(--ink-muted)' }}>
                      {' '}
                      ·{' '}
                    </span>
                  )}
                  {interest}
                </span>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
            <button
              type="button"
              className="btn btn--secondary btn--sm"
              onClick={onOpenOnboarding}
            >
              <Pencil size={14} aria-hidden="true" />
              <span>Edit Interests</span>
            </button>
            <button
              type="button"
              className="btn btn--danger-outline btn--sm"
              onClick={onResetDemo}
            >
              <LogOut size={14} aria-hidden="true" />
              <span>Log out / Reset Demo</span>
            </button>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
          {/* Derived Stats Row */}
          <div className="stats-row">
            <div className="stat-card">
              <div className="stat-card__label">Challenges Completed</div>
              <div className="stat-card__value tabular-nums">
                {metrics.challengesCompletedCount}
                <span style={{ fontSize: '15px', fontWeight: 500, color: 'var(--ink-muted)' }}>
                  {' '}
                  / {metrics.totalChallengesCount}
                </span>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-card__label">Skills Explored</div>
              <div className="stat-card__value tabular-nums">
                {metrics.skillsExploredCount}
                <span style={{ fontSize: '15px', fontWeight: 500, color: 'var(--ink-muted)' }}>
                  {' '}
                  / {metrics.totalSkillsCount}
                </span>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-card__label">Challenges In Progress</div>
              <div className="stat-card__value tabular-nums">
                {metrics.challengesInProgressCount}
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-card__label">Demo Mentor Requests</div>
              <div className="stat-card__value tabular-nums">
                {metrics.mentorshipRequestsCount}
              </div>
            </div>
          </div>

          {/* Overall Progress Indicator */}
          <div className="panel">
            <ProgressBar
              label="Overall Summer Progress (Skills Started + Challenges Completed)"
              value={metrics.progressPercent}
              max={100}
            />
          </div>

          <div className="dashboard-split">
            {/* Left Column: Current Activities & Recently Completed */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <div className="panel">
                <div className="panel__head">
                  <h2 style={{ fontSize: '18px', fontWeight: 700 }}>Current Activities</h2>
                  <button
                    type="button"
                    className="text-link-btn"
                    onClick={() => onNavigate('challenges')}
                  >
                    <span>All challenges</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </button>
                </div>

                {hasCurrentActivities ? (
                  <div>
                    {metrics.inProgressChallenges.map((challenge) => (
                      <div key={challenge.id} className="activity-row">
                        <div>
                          <div style={{ fontWeight: 600 }}>{challenge.title}</div>
                          <div className="meta-line" style={{ marginTop: '2px' }}>
                            <Clock size={13} aria-hidden="true" />
                            <span>In Progress</span>
                            <span aria-hidden="true">·</span>
                            <span>{challenge.estimatedTime}</span>
                          </div>
                        </div>
                        <button
                          type="button"
                          className="btn btn--soft btn--sm"
                          onClick={() => onSelectChallenge(challenge)}
                        >
                          Continue
                        </button>
                      </div>
                    ))}

                    {metrics.startedSkills.map((skill) => (
                      <div key={skill.id} className="activity-row">
                        <div>
                          <div style={{ fontWeight: 600 }}>{skill.name}</div>
                          <div className="meta-line" style={{ marginTop: '2px' }}>
                            <span>Skill Path</span>
                            <span aria-hidden="true">·</span>
                            <span>{skill.category}</span>
                          </div>
                        </div>
                        <button
                          type="button"
                          className="btn btn--secondary btn--sm"
                          onClick={() => onSelectSkill(skill)}
                        >
                          View Path
                        </button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="empty-state">
                    <h3 className="empty-state__title">No active items yet</h3>
                    <p className="empty-state__desc">
                      Start a skill roadmap or pick a challenge to see your active summer projects
                      here.
                    </p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                      <button
                        type="button"
                        className="btn btn--primary btn--sm"
                        onClick={() => onNavigate('explore')}
                      >
                        Explore Skills
                      </button>
                      <button
                        type="button"
                        className="btn btn--secondary btn--sm"
                        onClick={() => onNavigate('challenges')}
                      >
                        Browse Challenges
                      </button>
                    </div>
                  </div>
                )}
              </div>

              <div className="panel">
                <div className="panel__head">
                  <h2 style={{ fontSize: '18px', fontWeight: 700 }}>Recently Completed Challenges</h2>
                </div>

                {metrics.completedChallenges.length > 0 ? (
                  <div>
                    {metrics.completedChallenges.map((challenge) => (
                      <div key={challenge.id} className="activity-row">
                        <div>
                          <div style={{ fontWeight: 600 }}>{challenge.title}</div>
                          <div className="meta-line" style={{ marginTop: '2px' }}>
                            <CheckCircle2
                              size={13}
                              style={{ color: 'var(--green-primary)' }}
                              aria-hidden="true"
                            />
                            <span style={{ color: 'var(--green-primary)' }}>Completed</span>
                            <span aria-hidden="true">·</span>
                            <span>{challenge.category}</span>
                          </div>
                        </div>
                        <button
                          type="button"
                          className="btn btn--secondary btn--sm"
                          onClick={() => onSelectChallenge(challenge)}
                        >
                          Review
                        </button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p style={{ color: 'var(--ink-secondary)', fontSize: '15px' }}>
                    You haven&apos;t marked any challenges completed yet. Open a challenge and click
                    &ldquo;Mark as Completed&rdquo; when you finish.
                  </p>
                )}
              </div>
            </div>

            {/* Right Column: Suggested Next Activities */}
            <div className="panel">
              <div className="panel__head">
                <h2 style={{ fontSize: '18px', fontWeight: 700 }}>Suggested Next Activities</h2>
              </div>
              <p style={{ color: 'var(--ink-secondary)', fontSize: '14px' }}>
                Recommended based on your selected interests ({profile.interests.join(', ')}).
              </p>

              {metrics.suggestedSkills.length === 0 && metrics.suggestedChallenges.length === 0 ? (
                <div className="notice-box notice-box--green">
                  <CheckCircle2 size={18} style={{ flexShrink: 0 }} aria-hidden="true" />
                  <span>
                    Amazing! You have explored every skill and started or completed every challenge.
                  </span>
                </div>
              ) : (
                <div>
                  {metrics.suggestedSkills.map((skill) => (
                    <div key={skill.id} className="activity-row">
                      <div>
                        <div className="meta-line">
                          <span>Skill</span>
                          <span aria-hidden="true">·</span>
                          <span>{skill.duration}</span>
                        </div>
                        <div style={{ fontWeight: 600, marginTop: '2px' }}>{skill.name}</div>
                      </div>
                      <button
                        type="button"
                        className="btn btn--secondary btn--sm"
                        onClick={() => onSelectSkill(skill)}
                      >
                        Explore
                      </button>
                    </div>
                  ))}

                  {metrics.suggestedChallenges.map((challenge) => (
                    <div key={challenge.id} className="activity-row">
                      <div>
                        <div className="meta-line">
                          <span>Challenge</span>
                          <span aria-hidden="true">·</span>
                          <span>{challenge.estimatedTime}</span>
                        </div>
                        <div style={{ fontWeight: 600, marginTop: '2px' }}>{challenge.title}</div>
                      </div>
                      <button
                        type="button"
                        className="btn btn--primary btn--sm"
                        onClick={() => onSelectChallenge(challenge)}
                      >
                        Start
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
