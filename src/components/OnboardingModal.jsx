import { useEffect, useState } from 'react';
import { Info } from 'lucide-react';
import Modal from './Modal';
import { INTEREST_OPTIONS } from '../data/navigation';
import { validateOnboardingForm } from '../utils/campLogic';

export default function OnboardingModal({ isOpen, onClose, existingProfile, onSaveProfile }) {
  const [displayName, setDisplayName] = useState('');
  const [interests, setInterests] = useState([]);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (isOpen) {
      setDisplayName(existingProfile?.displayName || '');
      setInterests(existingProfile?.interests || []);
      setErrors({});
    }
  }, [isOpen, existingProfile]);

  const toggleInterest = (interestId) => {
    setInterests((prev) =>
      prev.includes(interestId) ? prev.filter((item) => item !== interestId) : [...prev, interestId]
    );
    if (errors.interests) {
      setErrors((prev) => ({ ...prev, interests: undefined }));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validation = validateOnboardingForm({ displayName, interests });
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    onSaveProfile({
      displayName: validation.cleanData.displayName,
      interests: validation.cleanData.interests,
      joinedAt: existingProfile?.joinedAt || new Date().toISOString(),
    });
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      subtitle="Demo Profile Setup"
      title={existingProfile ? 'Update Your Camp Interests' : 'Join Summer Bootcamp'}
    >
      <div className="notice-box notice-box--yellow">
        <Info size={18} style={{ flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
        <span>
          <strong>Demo mode only:</strong> Your name and interests are stored locally in this
          browser via LocalStorage. No account, password, or personal data is sent to a server.
        </span>
      </div>

      <form id="onboarding-form" onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
        <div className="form-group">
          <label htmlFor="camp-display-name" className="form-label">
            Display name
          </label>
          <input
            id="camp-display-name"
            type="text"
            className="form-input"
            placeholder="e.g. Jordan"
            value={displayName}
            maxLength={32}
            aria-invalid={Boolean(errors.displayName)}
            aria-describedby={errors.displayName ? 'camp-name-error' : undefined}
            onChange={(e) => {
              setDisplayName(e.target.value);
              if (errors.displayName) {
                setErrors((prev) => ({ ...prev, displayName: undefined }));
              }
            }}
          />
          {errors.displayName && (
            <p id="camp-name-error" className="form-error" role="alert">
              {errors.displayName}
            </p>
          )}
        </div>

        <fieldset style={{ border: 'none', padding: 0, margin: 0 }}>
          <legend className="form-label" style={{ marginBottom: '10px' }}>
            What would you like to explore this summer?
          </legend>
          <div className="interest-grid">
            {INTEREST_OPTIONS.map((option) => {
              const selected = interests.includes(option.id);
              return (
                <label
                  key={option.id}
                  className={`interest-option ${selected ? 'interest-option--selected' : ''}`}
                >
                  <input
                    type="checkbox"
                    checked={selected}
                    onChange={() => toggleInterest(option.id)}
                  />
                  <span>{option.label}</span>
                </label>
              );
            })}
          </div>
          {errors.interests && (
            <p className="form-error" role="alert" style={{ marginTop: '8px' }}>
              {errors.interests}
            </p>
          )}
        </fieldset>

        <div className="modal-footer" style={{ marginTop: '4px' }}>
          <button type="button" className="btn btn--secondary" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="btn btn--primary">
            {existingProfile ? 'Save Changes' : 'Enter Dashboard'}
          </button>
        </div>
      </form>
    </Modal>
  );
}
