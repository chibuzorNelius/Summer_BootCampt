import {
  ArrowRight,
  CheckCircle2,
  Code2,
  Compass,
  Cpu,
  Lightbulb,
  Mic,
  Palette,
  Video,
} from 'lucide-react';

const ICON_MAP = {
  Palette,
  Video,
  Code2,
  Cpu,
  Mic,
  Compass,
  Lightbulb,
};

export function SkillIcon({ iconName, accentTone = 'green' }) {
  const IconComponent = ICON_MAP[iconName] || Lightbulb;
  const toneClass = `icon-box icon-box--${accentTone}`;
  return (
    <span className={toneClass} aria-hidden="true">
      <IconComponent size={20} strokeWidth={2} />
    </span>
  );
}

export default function SkillCard({ skill, isStarted, onSelect }) {
  return (
    <article className="card">
      <div className="card__top">
        <SkillIcon iconName={skill.iconName} accentTone={skill.accentTone} />
        {isStarted ? (
          <span className="status-label status-label--completed">
            <CheckCircle2 size={15} aria-hidden="true" />
            <span>Started</span>
          </span>
        ) : (
          <span className="meta-line">{skill.difficulty}</span>
        )}
      </div>

      <div className="meta-line">
        <span>{skill.category}</span>
        <span aria-hidden="true">·</span>
        <span>{skill.duration}</span>
      </div>

      <h3 className="card__title">{skill.name}</h3>
      <p className="card__desc">{skill.shortDescription}</p>

      <div className="card__footer">
        <span className="meta-line">{skill.difficulty} level</span>
        <button
          type="button"
          className={isStarted ? 'btn btn--soft btn--sm' : 'btn btn--secondary btn--sm'}
          onClick={() => onSelect(skill)}
        >
          <span>{isStarted ? 'Continue Skill' : 'Explore Skill'}</span>
          <ArrowRight size={15} aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}
