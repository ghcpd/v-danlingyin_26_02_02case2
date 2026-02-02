/**
 * Sidebar Component
 * 
 * Navigation sidebar containing:
 * - Application branding
 * - Category navigation
 * - Tag filters
 * - Quick actions
 */

import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useKnowledgeBase } from '../context/KnowledgeBaseContext';

export function Sidebar() {
  const location = useLocation();
  const {
    categories,
    tags,
    filter,
    setCategoryFilter,
    toggleTagFilter,
    getNotesCount,
    getTagUsageCount,
  } = useKnowledgeBase();

  const isAllNotesActive = location.pathname === '/' && !filter.categoryId;

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h1>📚 Knowledge Base</h1>
      </div>

      {/* Quick Actions */}
      <div className="sidebar-section">
        <Link to="/notes/new" className="btn btn-primary" style={{ width: '100%' }}>
          ✏️ New Note
        </Link>
      </div>

      {/* All Notes */}
      <div className="sidebar-section">
        <Link
          to="/"
          className={`nav-item ${isAllNotesActive ? 'active' : ''}`}
          onClick={() => setCategoryFilter(null)}
        >
          <span>📄</span>
          <span>All Notes</span>
          <span className="nav-item-count">{getNotesCount()}</span>
        </Link>
      </div>

      {/* Categories */}
      <div className="sidebar-section">
        <div className="sidebar-section-title">Categories</div>
        {categories.map((category) => (
          <Link
            key={category.id}
            to="/"
            className={`nav-item ${filter.categoryId === category.id ? 'active' : ''}`}
            onClick={() => setCategoryFilter(category.id)}
          >
            <span>📁</span>
            <span>{category.name}</span>
            <span className="nav-item-count">{getNotesCount(category.id)}</span>
          </Link>
        ))}
        <Link to="/manage" className="nav-item" style={{ color: 'var(--color-primary)' }}>
          <span>⚙️</span>
          <span>Manage Categories</span>
        </Link>
      </div>

      {/* Tags Filter */}
      <div className="sidebar-section">
        <div className="sidebar-section-title">Filter by Tags</div>
        <div className="tags-container" style={{ padding: 'var(--spacing-sm)' }}>
          {tags.map((tag) => (
            <button
              key={tag.id}
              className={`tag ${filter.tagIds.includes(tag.id) ? 'active' : ''}`}
              onClick={() => toggleTagFilter(tag.id)}
            >
              #{tag.name}
              <span style={{ opacity: 0.7 }}>({getTagUsageCount(tag.id)})</span>
            </button>
          ))}
        </div>
        <Link to="/manage?tab=tags" className="nav-item" style={{ color: 'var(--color-primary)' }}>
          <span>🏷️</span>
          <span>Manage Tags</span>
        </Link>
      </div>
    </aside>
  );
}
