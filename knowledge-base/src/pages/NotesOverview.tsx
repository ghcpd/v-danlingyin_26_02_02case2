/**
 * Notes Overview Page
 * 
 * Main page displaying all notes in a list or grid view.
 * Features:
 * - Search bar for finding notes
 * - Filter bar with active filters and view controls
 * - Notes displayed as cards
 * - Empty state when no notes match filters
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { useKnowledgeBase } from '../context/KnowledgeBaseContext';
import { SearchBar } from '../components/SearchBar';
import { FilterBar } from '../components/FilterBar';
import { NoteCard } from '../components/NoteCard';

export function NotesOverview() {
  const { filteredNotes, viewMode, filter, categories } = useKnowledgeBase();

  const activeCategory = filter.categoryId
    ? categories.find((c) => c.id === filter.categoryId)
    : null;

  const pageTitle = activeCategory ? activeCategory.name : 'All Notes';

  return (
    <div className="main-content">
      <header className="page-header">
        <h2>📄 {pageTitle}</h2>
        <div style={{ flex: 1, maxWidth: '400px' }}>
          <SearchBar />
        </div>
        <Link to="/notes/new" className="btn btn-primary">
          ✏️ New Note
        </Link>
      </header>

      <div className="page-content">
        <FilterBar />

        {filteredNotes.length > 0 ? (
          <>
            <p className="text-muted text-sm mb-md">
              Showing {filteredNotes.length} note{filteredNotes.length !== 1 ? 's' : ''}
            </p>
            <div className={`notes-grid view-${viewMode}`}>
              {filteredNotes.map((note) => (
                <NoteCard key={note.id} note={note} />
              ))}
            </div>
          </>
        ) : (
          <div className="empty-state">
            <div className="empty-state-icon">📝</div>
            <h3 className="empty-state-title">No notes found</h3>
            <p className="empty-state-description">
              {filter.searchQuery || filter.categoryId || filter.tagIds.length > 0
                ? 'Try adjusting your filters or search query.'
                : 'Get started by creating your first note.'}
            </p>
            <Link to="/notes/new" className="btn btn-primary">
              ✏️ Create Note
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
