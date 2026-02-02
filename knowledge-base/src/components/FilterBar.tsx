/**
 * Filter Bar Component
 * 
 * Displays active filters and provides controls for:
 * - View mode toggle (list/grid)
 * - Sort options
 * - Clear filters
 */

import React from 'react';
import { useKnowledgeBase } from '../context/KnowledgeBaseContext';
import { SortOption, SortDirection } from '../types';

export function FilterBar() {
  const {
    filter,
    viewMode,
    sortConfig,
    categories,
    tags,
    setViewMode,
    setSortConfig,
    clearFilters,
    setCategoryFilter,
    toggleTagFilter,
  } = useKnowledgeBase();

  const activeCategory = filter.categoryId
    ? categories.find((c) => c.id === filter.categoryId)
    : null;
  const activeTags = filter.tagIds
    .map((id) => tags.find((t) => t.id === id))
    .filter(Boolean);

  const hasActiveFilters =
    filter.searchQuery || filter.categoryId || filter.tagIds.length > 0;

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const [option, direction] = e.target.value.split('-') as [SortOption, SortDirection];
    setSortConfig({ option, direction });
  };

  return (
    <div className="filter-bar">
      {/* Active Filters */}
      <div className="active-filters flex-1">
        {filter.searchQuery && (
          <span className="tag active">
            Search: "{filter.searchQuery}"
            <span className="tag-remove" onClick={() => clearFilters()}>
              ✕
            </span>
          </span>
        )}
        {activeCategory && (
          <span className="tag active">
            📁 {activeCategory.name}
            <span className="tag-remove" onClick={() => setCategoryFilter(null)}>
              ✕
            </span>
          </span>
        )}
        {activeTags.map((tag) => (
          <span key={tag!.id} className="tag active">
            #{tag!.name}
            <span className="tag-remove" onClick={() => toggleTagFilter(tag!.id)}>
              ✕
            </span>
          </span>
        ))}
        {hasActiveFilters && (
          <button className="clear-filters-btn" onClick={clearFilters}>
            Clear all filters
          </button>
        )}
      </div>

      <div className="toolbar">
        {/* Sort Options */}
        <div className="toolbar-group">
          <label className="text-sm text-muted">Sort by:</label>
          <select
            className="form-select"
            style={{ width: 'auto' }}
            value={`${sortConfig.option}-${sortConfig.direction}`}
            onChange={handleSortChange}
          >
            <option value="updatedAt-desc">Recently Updated</option>
            <option value="updatedAt-asc">Least Recently Updated</option>
            <option value="createdAt-desc">Newest First</option>
            <option value="createdAt-asc">Oldest First</option>
            <option value="title-asc">Title A-Z</option>
            <option value="title-desc">Title Z-A</option>
          </select>
        </div>

        <div className="toolbar-divider" />

        {/* View Toggle */}
        <div className="view-toggle">
          <button
            className={`view-toggle-btn ${viewMode === 'list' ? 'active' : ''}`}
            onClick={() => setViewMode('list')}
            title="List view"
          >
            ☰
          </button>
          <button
            className={`view-toggle-btn ${viewMode === 'grid' ? 'active' : ''}`}
            onClick={() => setViewMode('grid')}
            title="Grid view"
          >
            ▦
          </button>
        </div>
      </div>
    </div>
  );
}
