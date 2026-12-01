import { useState } from 'react';
import { Search, X } from 'lucide-react';
import { CHALLENGES, CHALLENGE_CATEGORIES } from '../data/challenges';
import { filterChallenges, getChallengeStatus } from '../utils/campLogic';
import ChallengeCard from '../components/ChallengeCard';
import ProgressBar from '../components/ProgressBar';

const STATUS_FILTERS = [
  { id: 'All', label: 'All Statuses' },
  { id: 'available', label: 'Available' },
  { id: 'in_progress', label: 'In Progress' },
  { id: 'completed', label: 'Completed' },
];

export default function Challenges({ appState, onSelectChallenge }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [query, setQuery] = useState('');

  const filtered = filterChallenges(CHALLENGES, appState, {
    category: selectedCategory,
    status: statusFilter,
    query,
  });

  const completedCount = CHALLENGES.filter(
    (c) => getChallengeStatus(appState, c.id) === 'completed'
  ).length;

  const hasActiveFilters =
    selectedCategory !== 'All' || statusFilter !== 'All' || query.trim() !== '';

  const resetFilters = () => {
    setSelectedCategory('All');
    setStatusFilter('All');
    setQuery('');
  };

  return (
    <div>
      <section className="page-header">
        <div className="container page-header__inner">
          <div>
            <p className="page-kicker">Self-Guided Activities</p>
            <h1 className="page-title">Summer Challenges</h1>
            <p className="page-subtitle">
              Practical, bite-sized creative missions you can complete at your own pace. Open any
              challenge to read its instructions and track your progress locally.
            </p>
          </div>
          <div style={{ minWidth: '240px', flex: '0 1 300px' }}>
            <ProgressBar
              label="Challenges Completed"
              value={completedCount}
              max={CHALLENGES.length}
              detail={`${completedCount} / ${CHALLENGES.length}`}
            />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="toolbar">
            <div className="toolbar__row">
              <div className="search-field">
                <Search size={18} className="search-field__icon" aria-hidden="true" />
                <label htmlFor="challenge-search" className="sr-only">
                  Search challenges
                </label>
                <input
                  id="challenge-search"
                  type="text"
                  className="search-field__input"
                  placeholder="Search challenges by title or topic..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
                {query && (
                  <button
                    type="button"
                    className="search-field__clear"
                    aria-label="Clear challenge search"
                    onClick={() => setQuery('')}
                  >
                    <X size={16} />
                  </button>
                )}
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <label htmlFor="challenge-status-filter" className="form-label" style={{ whiteSpace: 'nowrap' }}>
                  Status
                </label>
                <select
                  id="challenge-status-filter"
                  className="select-field"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                >
                  {STATUS_FILTERS.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="filter-tabs" role="group" aria-label="Challenge category filters">
              {CHALLENGE_CATEGORIES.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    className={`filter-tab ${isActive ? 'filter-tab--active' : ''}`}
                    aria-pressed={isActive}
                    onClick={() => setSelectedCategory(category)}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          {filtered.length > 0 ? (
            <div className="grid-3">
              {filtered.map((challenge) => (
                <ChallengeCard
                  key={challenge.id}
                  challenge={challenge}
                  status={getChallengeStatus(appState, challenge.id)}
                  onSelect={onSelectChallenge}
                />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <h2 className="empty-state__title">No challenges match these filters</h2>
              <p className="empty-state__desc">
                Try clearing your search or switching back to all challenge categories and statuses.
              </p>
              {hasActiveFilters && (
                <button type="button" className="btn btn--secondary" onClick={resetFilters}>
                  Reset Filters
                </button>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
