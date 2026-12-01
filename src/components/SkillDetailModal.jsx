import { CheckCircle2 } from 'lucide-react';
import Modal from './Modal';
import { SkillIcon } from './SkillCard';

export default function SkillDetailModal({
  skill,
  isStarted,
  onClose,
  onStartSkill,
  onRemoveSkill,
}) {
  if (!skill) return null;

  return (
    <Modal
      isOpen={Boolean(skill)}
      onClose={onClose}
      subtitle={`${skill.category} · ${skill.difficulty} · ${skill.duration}`}
      title={skill.name}
      footer={
        <>
          <button type="button" className="btn btn--secondary" onClick={onClose}>
            Close
          </button>
          {isStarted ? (
            <button
              type="button"
              className="btn btn--soft"
              onClick={() => onRemoveSkill(skill.id)}
            >
              Remove from My Skills
            </button>
          ) : (
            <button
              type="button"
              className="btn btn--primary"
              onClick={() => onStartSkill(skill.id)}
            >
              Start Skill
            </button>
          )}
        </>
      }
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
        <SkillIcon iconName={skill.iconName} accentTone={skill.accentTone} />
        <p style={{ color: 'var(--ink-secondary)', fontSize: '15px' }}>{skill.introduction}</p>
      </div>

      {isStarted && (
        <div className="notice-box notice-box--green">
          <CheckCircle2 size={18} style={{ flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
          <span>
            You have started this skill path. It is saved in your local dashboard progress.
          </span>
        </div>
      )}

      <div>
        <h3 style={{ fontSize: '16px', fontWeight: 700, marginBottom: '10px' }}>
          Suggested Learning Activities
        </h3>
        <ul className="detail-list">
          {skill.activities.map((activity) => (
            <li key={activity}>{activity}</li>
          ))}
        </ul>
      </div>

      <div>
        <h3 style={{ fontSize: '16px', fontWeight: 700, marginBottom: '10px' }}>
          Mini Learning Roadmap
        </h3>
        <div className="roadmap-list">
          {skill.roadmap.map((item) => (
            <div key={item.step} className="roadmap-item">
              <div className="roadmap-item__title">{item.step}</div>
              <div className="roadmap-item__detail">{item.detail}</div>
            </div>
          ))}
        </div>
      </div>
    </Modal>
  );
}
