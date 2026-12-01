import { useEffect, useState } from 'react';
import { CheckCircle2, Info } from 'lucide-react';
import Modal from './Modal';

export default function MentorDetailModal({
  mentor,
  requestRecord,
  onClose,
  onRequestMentorship,
}) {
  const [note, setNote] = useState('');
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setNote(requestRecord?.note || '');
    setImgFailed(false);
  }, [mentor, requestRecord]);

  if (!mentor) return null;

  const isRequested = Boolean(requestRecord);

  const handleSubmit = (event) => {
    event.preventDefault();
    onRequestMentorship(mentor.id, note);
  };

  return (
    <Modal
      isOpen={Boolean(mentor)}
      onClose={onClose}
      subtitle={mentor.availabilityNote}
      title={mentor.name}
    >
      <div className="mentor-card__header">
        <div className="avatar-frame avatar-frame--lg">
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
          <p style={{ fontWeight: 700, fontSize: '16px' }}>{mentor.role}</p>
          <p className="meta-line" style={{ marginTop: '4px' }}>
            {mentor.expertise}
          </p>
          <p className="meta-line" style={{ marginTop: '4px' }}>
            Topic: {mentor.officeHoursTopic}
          </p>
        </div>
      </div>

      <p style={{ color: 'var(--ink-secondary)', fontSize: '15px' }}>{mentor.bio}</p>

      <div>
        <h3 style={{ fontSize: '15px', fontWeight: 700, marginBottom: '8px' }}>
          Can Help With
        </h3>
        <div className="meta-line">
          {mentor.skills.map((skill, idx) => (
            <span key={skill}>
              {idx > 0 && <span aria-hidden="true"> · </span>}
              {skill}
            </span>
          ))}
        </div>
      </div>

      <div className="notice-box">
        <Info size={18} style={{ flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
        <span>
          This is a fictional sample mentor profile. Submitting a request demonstrates local UI
          state and does not contact a real mentor or book an appointment.
        </span>
      </div>

      {isRequested ? (
        <div className="notice-box notice-box--green">
          <CheckCircle2 size={18} style={{ flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
          <div>
            <strong>Demo request saved locally!</strong>
            {requestRecord.note ? (
              <p style={{ marginTop: '4px' }}>Your note: &ldquo;{requestRecord.note}&rdquo;</p>
            ) : (
              <p style={{ marginTop: '4px' }}>
                You sent a sample mentorship request to {mentor.name}.
              </p>
            )}
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div className="form-group">
            <label htmlFor="mentor-request-note" className="form-label">
              What would you like feedback on? (optional)
            </label>
            <textarea
              id="mentor-request-note"
              className="form-textarea"
              rows={3}
              placeholder={`e.g. Hi ${mentor.name.split(' ')[0]}, I'd love feedback on my summer project idea...`}
              value={note}
              maxLength={240}
              onChange={(e) => setNote(e.target.value)}
            />
          </div>

          <div className="modal-footer" style={{ marginTop: '0' }}>
            <button type="button" className="btn btn--secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn--primary">
              Send Demo Request
            </button>
          </div>
        </form>
      )}
    </Modal>
  );
}
