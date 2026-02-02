/**
 * Search Bar Component
 * 
 * Provides search functionality for filtering notes by title or content.
 */

import React from 'react';
import { useKnowledgeBase } from '../context/KnowledgeBaseContext';

export function SearchBar() {
  const { filter, setSearchQuery } = useKnowledgeBase();

  return (
    <div className="search-input-wrapper">
      <span className="search-icon">🔍</span>
      <input
        type="text"
        className="form-input search-input"
        placeholder="Search notes by title or content..."
        value={filter.searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />
    </div>
  );
}
