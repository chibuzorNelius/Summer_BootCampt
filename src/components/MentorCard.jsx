import { useState } from 'react';
import { CheckCircle2, MessageSquare } from 'lucide-react';

export default function MentorCard({ mentor, isRequested, onViewProfile, onQuickRequest }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <article className="card">
      <div className="mentor-card__header">
        <div className="avatar-frame">
          {!imgFailed && mentor.avatar ? (
            <img
              src={mentor.avatar}
              alt={`${mentor.name}, ${mentor.role}`}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
            />
          ) : (
            <span aria-hidden="true">{mentor.initials}</span>
          )}
        </div>
        <div>
          <h3 className="card__title">{mentor.name}</h3>
          <div className="meta-line" style={{ marginTop: '4px' }}>
            <span>{mentor.expertise}</span>
            <span aria-hidden="true">·</span>
            <span>{mentor.role}</span>
          </div>
        </div>
      </div>

      <p className="card__desc">{mentor.bio}</p>

      <div className="meta-line" aria-label="Mentor skills">
        {mentor.skills.map((skill, index) => (
          <span key={skill}>
            {index > 0 && <span aria-hidden="true"> · </span>}
            {skill}
          </span>
        ))}
      </div>

      <div className="card__footer">
        <button
          type="button"
          className="btn btn--secondary btn--sm"
          onClick={() => onViewProfile(mentor)}
        >
          View Profile
        </button>

        {isRequested ? (
          <span className="status-label status-label--completed">
            <CheckCircle2 size={15} aria-hidden="true" />
            <span>Demo Requested</span>
          </span>
        ) : (
          <button
            type="button"
            className="btn btn--primary btn--sm"
            onClick={() => onQuickRequest(mentor)}
          >
            <MessageSquare size={14} aria-hidden="true" />
            <span>Request Mentorship</span>
          </button>
        )}
      </div>
    </article>
  );
}
