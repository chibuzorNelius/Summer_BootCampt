import { ArrowRight, CheckCircle2, Circle, Clock } from 'lucide-react';

export function ChallengeStatusBadge({ status }) {
  if (status === 'completed') {
    return (
      <span className="status-label status-label--completed">
        <CheckCircle2 size={15} aria-hidden="true" />
        <span>Completed</span>
      </span>
    );
  }
  if (status === 'in_progress') {
    return (
      <span className="status-label status-label--in_progress">
        <Clock size={15} aria-hidden="true" />
        <span>In Progress</span>
      </span>
    );
  }
  return (
    <span className="status-label status-label--available">
      <Circle size={15} aria-hidden="true" />
      <span>Available</span>
    </span>
  );
}

export default function ChallengeCard({ challenge, status, onSelect }) {
  const buttonLabel =
    status === 'completed'
      ? 'Review Challenge'
      : status === 'in_progress'
        ? 'Continue Challenge'
        : 'View Challenge';

  const buttonClass =
    status === 'in_progress'
      ? 'btn btn--primary btn--sm'
      : status === 'completed'
        ? 'btn btn--soft btn--sm'
        : 'btn btn--secondary btn--sm';

  return (
    <article className="card">
      <div className="card__top">
        <div className="meta-line">
          <span>{challenge.category}</span>
          <span aria-hidden="true">·</span>
          <span>{challenge.difficulty}</span>
        </div>
        <ChallengeStatusBadge status={status} />
      </div>

      <h3 className="card__title">{challenge.title}</h3>
      <p className="card__desc">{challenge.shortDescription}</p>

      <div className="card__footer">
        <span className="meta-line">{challenge.estimatedTime}</span>
        <button
          type="button"
          className={buttonClass}
          onClick={() => onSelect(challenge)}
        >
          <span>{buttonLabel}</span>
          <ArrowRight size={15} aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}
