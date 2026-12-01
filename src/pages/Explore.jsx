import { useState } from 'react';
import { Search, X } from 'lucide-react';
import { SKILLS, SKILL_CATEGORIES } from '../data/skills';
import { filterSkills } from '../utils/campLogic';
import SkillCard from '../components/SkillCard';

export default function Explore({ appState, onSelectSkill }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [difficulty, setDifficulty] = useState('All');
  const [query, setQuery] = useState('');

  const filtered = filterSkills(SKILLS, {
    category: selectedCategory,
    difficulty,
    query,
  });

  const hasActiveFilters = selectedCategory !== 'All' || difficulty !== 'All' || query.trim() !== '';

  const resetFilters = () => {
    setSelectedCategory('All');
    setDifficulty('All');
    setQuery('');
  };

  return (
    <div>
      <section className="page-header">
        <div className="container page-header__inner">
          <div>
            <p className="page-kicker">Skill Directory</p>
            <h1 className="page-title">Explore Skills</h1>
            <p className="page-subtitle">
              Discover creative and technical topics across seven tracks. Select any skill to read
              its roadmap, try suggested activities, and save it to your summer progress.
            </p>
          </div>
          <div className="meta-line tabular-nums">
            <span>{appState.startedSkills.length} of {SKILLS.length} skills started</span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="toolbar">
            <div className="toolbar__row">
              <div className="search-field">
                <Search size={18} className="search-field__icon" aria-hidden="true" />
                <label htmlFor="skill-search" className="sr-only">
                  Search skills
                </label>
                <input
                  id="skill-search"
                  type="text"
                  className="search-field__input"
                  placeholder="Search skills, tools, or topics..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
                {query && (
                  <button
                    type="button"
                    className="search-field__clear"
                    aria-label="Clear skill search"
                    onClick={() => setQuery('')}
                  >
                    <X size={16} />
                  </button>
                )}
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <label htmlFor="skill-difficulty-filter" className="form-label" style={{ whiteSpace: 'nowrap' }}>
                  Level
                </label>
                <select
                  id="skill-difficulty-filter"
                  className="select-field"
                  value={difficulty}
                  onChange={(e) => setDifficulty(e.target.value)}
                >
                  <option value="All">All Levels</option>
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                </select>
              </div>
            </div>

            <div className="filter-tabs" role="group" aria-label="Skill category filters">
              {SKILL_CATEGORIES.map((category) => {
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
              {filtered.map((skill) => (
                <SkillCard
                  key={skill.id}
                  skill={skill}
                  isStarted={appState.startedSkills.includes(skill.id)}
                  onSelect={onSelectSkill}
                />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <h2 className="empty-state__title">No matching skills found</h2>
              <p className="empty-state__desc">
                Try clearing your search term or switching back to all skill categories.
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
