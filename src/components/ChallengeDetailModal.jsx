import { CheckCircle2, RotateCcw } from 'lucide-react';
import Modal from './Modal';
import { ChallengeStatusBadge } from './ChallengeCard';

export default function ChallengeDetailModal({
  challenge,
  status,
  onClose,
  onChangeStatus,
}) {
  if (!challenge) return null;

  return (
    <Modal
      isOpen={Boolean(challenge)}
      onClose={onClose}
      subtitle={`${challenge.category} · ${challenge.difficulty} · ${challenge.estimatedTime}`}
      title={challenge.title}
      footer={
        <>
          {status !== 'available' && (
            <button
              type="button"
              className="btn btn--secondary"
              onClick={() => onChangeStatus(challenge.id, 'available')}
            >
              <RotateCcw size={15} aria-hidden="true" />
              <span>Reset Status</span>
            </button>
          )}

          {status === 'available' && (
            <button
              type="button"
              className="btn btn--secondary"
              onClick={() => onChangeStatus(challenge.id, 'in_progress')}
            >
              Start Challenge
            </button>
          )}

          {status !== 'completed' ? (
            <button
              type="button"
              className="btn btn--primary"
              onClick={() => onChangeStatus(challenge.id, 'completed')}
            >
              <CheckCircle2 size={16} aria-hidden="true" />
              <span>Mark as Completed</span>
            </button>
          ) : (
            <button type="button" className="btn btn--primary" onClick={onClose}>
              Done
            </button>
          )}
        </>
      }
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
        <span className="meta-line">Self-guided activity</span>
        <ChallengeStatusBadge status={status} />
      </div>

      {status === 'completed' && (
        <div className="notice-box notice-box--green">
          <CheckCircle2 size={18} style={{ flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
          <span>
            Nice work! This challenge is marked completed and saved to your browser progress.
          </span>
        </div>
      )}

      <div>
        <h3 style={{ fontSize: '16px', fontWeight: 700, marginBottom: '6px' }}>Objective</h3>
        <p style={{ color: 'var(--ink-secondary)', fontSize: '15px' }}>{challenge.objective}</p>
      </div>

      <div>
        <h3 style={{ fontSize: '16px', fontWeight: 700, marginBottom: '10px' }}>
          Step-by-Step Instructions
        </h3>
        <ol className="detail-list">
          {challenge.instructions.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </div>

      <div>
        <h3 style={{ fontSize: '16px', fontWeight: 700, marginBottom: '10px' }}>
          Completion Criteria
        </h3>
        <ul className="detail-list">
          {challenge.criteria.map((criterion) => (
            <li key={criterion}>{criterion}</li>
          ))}
        </ul>
      </div>
    </Modal>
  );
}
