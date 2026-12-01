import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_APP_STATE,
  loadAppState,
  saveAppState,
  clearAppState,
  sanitizeAppState,
} from './storage.js';
import {
  validateOnboardingForm,
  startSkillInState,
  setChallengeStatusInState,
  getChallengeStatus,
  requestMentorshipInState,
  filterSkills,
  filterChallenges,
  deriveDashboardMetrics,
} from './campLogic.js';
import { SKILLS } from '../data/skills.js';
import { CHALLENGES } from '../data/challenges.js';

function createMemoryStorage(initial = {}) {
  const store = { ...initial };
  return {
    getItem(key) {
      return Object.prototype.hasOwnProperty.call(store, key) ? store[key] : null;
    },
    setItem(key, value) {
      store[key] = String(value);
    },
    removeItem(key) {
      delete store[key];
    },
  };
}

test('loadAppState gracefully handles missing or malformed LocalStorage JSON', () => {
  const emptyStorage = createMemoryStorage();
  assert.deepEqual(loadAppState(emptyStorage), DEFAULT_APP_STATE);

  const corruptStorage = createMemoryStorage({
    summer_bootcamp_demo_state_v1: '{broken-json!!',
  });
  assert.deepEqual(loadAppState(corruptStorage), DEFAULT_APP_STATE);

  const weirdShapeStorage = createMemoryStorage({
    summer_bootcamp_demo_state_v1: JSON.stringify({
      profile: { displayName: '   ', interests: [123, 'Design'] },
      startedSkills: ['skill-web-dev', 99, 'skill-web-dev'],
      challengeStatuses: {
        'challenge-event-poster': 'completed',
        'challenge-bad': 'hacked_status',
      },
      completedOrder: ['challenge-event-poster', 'challenge-not-completed'],
    }),
  });

  const sanitized = loadAppState(weirdShapeStorage);
  assert.equal(sanitized.profile, null);
  assert.deepEqual(sanitized.startedSkills, ['skill-web-dev']);
  assert.deepEqual(sanitized.challengeStatuses, { 'challenge-event-poster': 'completed' });
  assert.deepEqual(sanitized.completedOrder, ['challenge-event-poster']);
});

test('saveAppState and clearAppState round-trip state cleanly', () => {
  const storage = createMemoryStorage();
  const state = sanitizeAppState({
    profile: { displayName: 'Jordan', interests: ['Design', 'Coding'] },
    startedSkills: ['skill-graphic-design'],
    challengeStatuses: { 'challenge-event-poster': 'in_progress' },
    completedOrder: [],
    mentorshipRequests: {},
  });

  assert.equal(saveAppState(state, storage), true);
  const loaded = loadAppState(storage);
  assert.equal(loaded.profile.displayName, 'Jordan');
  assert.deepEqual(loaded.profile.interests, ['Design', 'Coding']);

  assert.equal(clearAppState(storage), true);
  assert.deepEqual(loadAppState(storage), DEFAULT_APP_STATE);
});

test('validateOnboardingForm enforces name and at least one interest', () => {
  const invalidEmpty = validateOnboardingForm({ displayName: '  ', interests: [] });
  assert.equal(invalidEmpty.isValid, false);
  assert.ok(invalidEmpty.errors.displayName);
  assert.ok(invalidEmpty.errors.interests);

  const invalidShort = validateOnboardingForm({ displayName: 'A', interests: ['Design'] });
  assert.equal(invalidShort.isValid, false);
  assert.ok(invalidShort.errors.displayName);
  assert.equal(invalidShort.errors.interests, undefined);

  const valid = validateOnboardingForm({
    displayName: '  Maya  ',
    interests: ['Design', 'Coding', 'Design'],
  });
  assert.equal(valid.isValid, true);
  assert.equal(valid.cleanData.displayName, 'Maya');
  assert.deepEqual(valid.cleanData.interests, ['Design', 'Coding']);
});

test('skill start, challenge status transitions, and mentorship requests update state cleanly', () => {
  let state = { ...DEFAULT_APP_STATE };
  state = startSkillInState(state, 'skill-web-dev');
  state = startSkillInState(state, 'skill-web-dev');
  assert.deepEqual(state.startedSkills, ['skill-web-dev']);

  assert.equal(getChallengeStatus(state, 'challenge-portfolio-page'), 'available');
  state = setChallengeStatusInState(state, 'challenge-portfolio-page', 'in_progress');
  assert.equal(getChallengeStatus(state, 'challenge-portfolio-page'), 'in_progress');
  assert.deepEqual(state.completedOrder, []);

  state = setChallengeStatusInState(state, 'challenge-portfolio-page', 'completed');
  assert.equal(getChallengeStatus(state, 'challenge-portfolio-page'), 'completed');
  assert.deepEqual(state.completedOrder, ['challenge-portfolio-page']);

  state = requestMentorshipInState(state, 'mentor-david', 'Would love feedback on CSS Grid!');
  assert.equal(state.mentorshipRequests['mentor-david'].note, 'Would love feedback on CSS Grid!');
});

test('filterSkills and filterChallenges filter by category, status, and search query', () => {
  const webSkills = filterSkills(SKILLS, { category: 'Web Development', query: 'html' });
  assert.equal(webSkills.length, 1);
  assert.equal(webSkills[0].id, 'skill-web-dev');

  let state = { ...DEFAULT_APP_STATE };
  state = setChallengeStatusInState(state, 'challenge-event-poster', 'completed');
  const completedChallenges = filterChallenges(CHALLENGES, state, { status: 'completed' });
  assert.equal(completedChallenges.length, 1);
  assert.equal(completedChallenges[0].id, 'challenge-event-poster');
});

test('deriveDashboardMetrics derives real counts and prioritizes user interests', () => {
  let state = {
    ...DEFAULT_APP_STATE,
    profile: { displayName: 'Alex', interests: ['Coding'] },
  };
  state = startSkillInState(state, 'skill-graphic-design');
  state = setChallengeStatusInState(state, 'challenge-event-poster', 'completed');
  state = setChallengeStatusInState(state, 'challenge-coding-problem', 'in_progress');
  state = requestMentorshipInState(state, 'mentor-david');

  const metrics = deriveDashboardMetrics(state, SKILLS, CHALLENGES);
  assert.equal(metrics.skillsExploredCount, 1);
  assert.equal(metrics.challengesCompletedCount, 1);
  assert.equal(metrics.challengesInProgressCount, 1);
  assert.equal(metrics.mentorshipRequestsCount, 1);
  assert.equal(metrics.progressPercent, Math.round((2 / (SKILLS.length + CHALLENGES.length)) * 100));
  assert.equal(metrics.completedChallenges[0].id, 'challenge-event-poster');
  assert.equal(metrics.inProgressChallenges[0].id, 'challenge-coding-problem');
  assert.equal(metrics.suggestedSkills[0].id, 'skill-web-dev');
});
