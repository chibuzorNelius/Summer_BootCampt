export function validateOnboardingForm({ displayName, interests }) {
  const errors = {};
  const cleanName = typeof displayName === 'string' ? displayName.trim() : '';
  const cleanInterests = Array.isArray(interests)
    ? interests.filter((item) => typeof item === 'string' && item.trim().length > 0)
    : [];

  if (!cleanName) {
    errors.displayName = 'Please enter a display name to join the camp.';
  } else if (cleanName.length < 2) {
    errors.displayName = 'Display name must be at least 2 characters.';
  } else if (cleanName.length > 32) {
    errors.displayName = 'Display name must be 32 characters or fewer.';
  }

  if (cleanInterests.length === 0) {
    errors.interests = 'Select at least one interest so we can tailor your dashboard.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    cleanData: {
      displayName: cleanName,
      interests: Array.from(new Set(cleanInterests)),
    },
  };
}

export function startSkillInState(state, skillId) {
  if (!skillId) return state;
  if (state.startedSkills.includes(skillId)) {
    return state;
  }
  return {
    ...state,
    startedSkills: [...state.startedSkills, skillId],
  };
}

export function removeSkillFromState(state, skillId) {
  return {
    ...state,
    startedSkills: state.startedSkills.filter((id) => id !== skillId),
  };
}

export function getChallengeStatus(state, challengeId) {
  const status = state?.challengeStatuses?.[challengeId];
  if (status === 'in_progress' || status === 'completed') {
    return status;
  }
  return 'available';
}

export function setChallengeStatusInState(state, challengeId, nextStatus) {
  if (!challengeId) return state;
  const validStatus =
    nextStatus === 'available' || nextStatus === 'in_progress' || nextStatus === 'completed'
      ? nextStatus
      : 'available';

  const nextStatuses = {
    ...state.challengeStatuses,
  };

  if (validStatus === 'available') {
    delete nextStatuses[challengeId];
  } else {
    nextStatuses[challengeId] = validStatus;
  }

  let nextCompletedOrder = state.completedOrder.filter((id) => id !== challengeId);
  if (validStatus === 'completed') {
    nextCompletedOrder = [challengeId, ...nextCompletedOrder];
  }

  return {
    ...state,
    challengeStatuses: nextStatuses,
    completedOrder: nextCompletedOrder,
  };
}

export function requestMentorshipInState(state, mentorId, note = '') {
  if (!mentorId) return state;
  return {
    ...state,
    mentorshipRequests: {
      ...state.mentorshipRequests,
      [mentorId]: {
        requestedAt: new Date().toISOString(),
        note: typeof note === 'string' ? note.trim() : '',
      },
    },
  };
}

export function filterSkills(skills, { category = 'All', query = '', difficulty = 'All' } = {}) {
  const normalizedQuery = query.trim().toLowerCase();
  return skills.filter((skill) => {
    const matchesCategory = category === 'All' || skill.category === category;
    const matchesDifficulty = difficulty === 'All' || skill.difficulty === difficulty;
    const matchesQuery =
      !normalizedQuery ||
      skill.name.toLowerCase().includes(normalizedQuery) ||
      skill.category.toLowerCase().includes(normalizedQuery) ||
      skill.shortDescription.toLowerCase().includes(normalizedQuery);

    return matchesCategory && matchesDifficulty && matchesQuery;
  });
}

export function filterChallenges(
  challenges,
  state,
  { category = 'All', status = 'All', query = '' } = {}
) {
  const normalizedQuery = query.trim().toLowerCase();
  return challenges.filter((challenge) => {
    const currentStatus = getChallengeStatus(state, challenge.id);
    const matchesCategory = category === 'All' || challenge.category === category;
    const matchesStatus = status === 'All' || currentStatus === status;
    const matchesQuery =
      !normalizedQuery ||
      challenge.title.toLowerCase().includes(normalizedQuery) ||
      challenge.category.toLowerCase().includes(normalizedQuery) ||
      challenge.shortDescription.toLowerCase().includes(normalizedQuery);

    return matchesCategory && matchesStatus && matchesQuery;
  });
}

export function deriveDashboardMetrics(state, skills, challenges) {
  const startedSkillObjects = skills.filter((skill) => state.startedSkills.includes(skill.id));

  const inProgressChallenges = challenges.filter(
    (challenge) => getChallengeStatus(state, challenge.id) === 'in_progress'
  );

  const completedChallengesMap = new Map(challenges.map((c) => [c.id, c]));
  const completedChallenges = state.completedOrder
    .map((id) => completedChallengesMap.get(id))
    .filter(Boolean);

  // Include any completed challenges that weren't in completedOrder as safety fallback
  for (const challenge of challenges) {
    if (
      getChallengeStatus(state, challenge.id) === 'completed' &&
      !completedChallenges.some((item) => item.id === challenge.id)
    ) {
      completedChallenges.push(challenge);
    }
  }

  const totalItems = skills.length + challenges.length;
  const activeOrDoneItems = startedSkillObjects.length + completedChallenges.length;
  const progressPercent =
    totalItems > 0 ? Math.min(100, Math.round((activeOrDoneItems / totalItems) * 100)) : 0;

  const userInterests = state?.profile?.interests ?? [];

  // Suggest unstarted skills and available challenges, prioritizing user interests
  const unstartedSkills = skills.filter((s) => !state.startedSkills.includes(s.id));
  const availableChallenges = challenges.filter(
    (c) => getChallengeStatus(state, c.id) === 'available'
  );

  const scoreByInterest = (tags = []) =>
    tags.reduce((score, tag) => (userInterests.includes(tag) ? score + 1 : score), 0);

  const suggestedSkills = [...unstartedSkills]
    .sort((a, b) => scoreByInterest(b.interestTags) - scoreByInterest(a.interestTags))
    .slice(0, 2);

  const suggestedChallenges = [...availableChallenges]
    .sort((a, b) => scoreByInterest(b.interestTags) - scoreByInterest(a.interestTags))
    .slice(0, 3);

  const requestedMentorIds = Object.keys(state.mentorshipRequests || {});

  return {
    skillsExploredCount: startedSkillObjects.length,
    totalSkillsCount: skills.length,
    challengesCompletedCount: completedChallenges.length,
    challengesInProgressCount: inProgressChallenges.length,
    totalChallengesCount: challenges.length,
    mentorshipRequestsCount: requestedMentorIds.length,
    progressPercent,
    startedSkills: startedSkillObjects,
    inProgressChallenges,
    completedChallenges,
    suggestedSkills,
    suggestedChallenges,
  };
}
