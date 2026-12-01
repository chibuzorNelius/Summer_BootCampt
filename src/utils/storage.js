export const STORAGE_KEY = 'summer_bootcamp_demo_state_v1';

export const DEFAULT_APP_STATE = {
  profile: null,
  startedSkills: [],
  challengeStatuses: {},
  completedOrder: [],
  mentorshipRequests: {},
};

function isPlainObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

export function sanitizeAppState(raw) {
  if (!isPlainObject(raw)) {
    return { ...DEFAULT_APP_STATE };
  }

  let profile = null;
  if (isPlainObject(raw.profile) && typeof raw.profile.displayName === 'string') {
    const trimmedName = raw.profile.displayName.trim();
    if (trimmedName.length > 0) {
      const interests = Array.isArray(raw.profile.interests)
        ? raw.profile.interests.filter((item) => typeof item === 'string' && item.trim().length > 0)
        : [];
      profile = {
        displayName: trimmedName,
        interests: Array.from(new Set(interests)),
        joinedAt:
          typeof raw.profile.joinedAt === 'string' ? raw.profile.joinedAt : new Date().toISOString(),
      };
    }
  }

  const startedSkills = Array.isArray(raw.startedSkills)
    ? Array.from(
        new Set(raw.startedSkills.filter((id) => typeof id === 'string' && id.trim().length > 0))
      )
    : [];

  const challengeStatuses = {};
  if (isPlainObject(raw.challengeStatuses)) {
    for (const [key, value] of Object.entries(raw.challengeStatuses)) {
      if (
        typeof key === 'string' &&
        (value === 'available' || value === 'in_progress' || value === 'completed')
      ) {
        challengeStatuses[key] = value;
      }
    }
  }

  const completedOrder = Array.isArray(raw.completedOrder)
    ? Array.from(
        new Set(
          raw.completedOrder.filter(
            (id) => typeof id === 'string' && challengeStatuses[id] === 'completed'
          )
        )
      )
    : [];

  const mentorshipRequests = {};
  if (isPlainObject(raw.mentorshipRequests)) {
    for (const [mentorId, record] of Object.entries(raw.mentorshipRequests)) {
      if (typeof mentorId === 'string' && isPlainObject(record)) {
        mentorshipRequests[mentorId] = {
          requestedAt:
            typeof record.requestedAt === 'string'
              ? record.requestedAt
              : new Date().toISOString(),
          note: typeof record.note === 'string' ? record.note : '',
        };
      }
    }
  }

  return {
    profile,
    startedSkills,
    challengeStatuses,
    completedOrder,
    mentorshipRequests,
  };
}

export function loadAppState(storage = typeof window !== 'undefined' ? window.localStorage : null) {
  if (!storage || typeof storage.getItem !== 'function') {
    return { ...DEFAULT_APP_STATE };
  }

  try {
    const serialized = storage.getItem(STORAGE_KEY);
    if (!serialized) {
      return { ...DEFAULT_APP_STATE };
    }
    const parsed = JSON.parse(serialized);
    return sanitizeAppState(parsed);
  } catch {
    return { ...DEFAULT_APP_STATE };
  }
}

export function saveAppState(
  state,
  storage = typeof window !== 'undefined' ? window.localStorage : null
) {
  if (!storage || typeof storage.setItem !== 'function') {
    return false;
  }

  try {
    const clean = sanitizeAppState(state);
    storage.setItem(STORAGE_KEY, JSON.stringify(clean));
    return true;
  } catch {
    return false;
  }
}

export function clearAppState(storage = typeof window !== 'undefined' ? window.localStorage : null) {
  if (!storage || typeof storage.removeItem !== 'function') {
    return false;
  }

  try {
    storage.removeItem(STORAGE_KEY);
    return true;
  } catch {
    return false;
  }
}
