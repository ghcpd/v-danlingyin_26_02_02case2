import React, { useState, useEffect } from 'react';
import type { Note, Category, Tag } from '../types';
import { dataService } from '../services/DataService';
import './NotesOverview.css';

interface NotesOverviewProps {
  onSelectNote: (note: Note) => void;
  onCreateNote: () => void;
}

export const NotesOverview: React.FC<NotesOverviewProps> = ({ onSelectNote, onCreateNote }) => {
  const [notes, setNotes] = useState<Note[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [tags, setTags] = useState<Tag[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');

  const filterNotes = () => {
    let filtered = dataService.getAllNotes();

    // Apply search
    if (searchQuery) {
      filtered = dataService.searchNotes(searchQuery);
    }

    // Apply category filter
    if (selectedCategory) {
      filtered = filtered.filter(note => note.categoryId === selectedCategory);
    }

    // Apply tag filters (AND logic - note must have all selected tags)
    if (selectedTags.length > 0) {
      filtered = filtered.filter(note =>
        selectedTags.every(tagId => note.tagIds.includes(tagId))
      );
    }

    // Sort by updated date (most recent first)
    filtered.sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime());

    setNotes(filtered);
  };

  const loadData = () => {
    setCategories(dataService.getAllCategories());
    setTags(dataService.getAllTags());
    filterNotes();
  };

  useEffect(() => {
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    filterNotes();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchQuery, selectedCategory, selectedTags]);

  const handleTagToggle = (tagId: string) => {
    setSelectedTags(prev =>
      prev.includes(tagId)
        ? prev.filter(id => id !== tagId)
        : [...prev, tagId]
    );
  };

  const handleDeleteNote = (e: React.MouseEvent, noteId: string) => {
    e.stopPropagation();
    if (window.confirm('Are you sure you want to delete this note?')) {
      dataService.deleteNote(noteId);
      filterNotes();
    }
  };

  const getCategoryName = (categoryId: string): string => {
    return categories.find(cat => cat.id === categoryId)?.name || 'Unknown';
  };

  const getTagName = (tagId: string): string => {
    return tags.find(tag => tag.id === tagId)?.name || '';
  };

  const formatDate = (date: Date): string => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <div className="notes-overview">
      <header className="overview-header">
        <h1>Knowledge Base</h1>
        <button className="btn-primary" onClick={onCreateNote}>
          + New Note
        </button>
      </header>

      <div className="filters-section">
        <div className="search-box">
          <input
            type="text"
            placeholder="Search notes by title or content..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="filter-controls">
          <div className="category-filter">
            <label>Category:</label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              <option value="">All Categories</option>
              {categories.map(cat => (
                <option key={cat.id} value={cat.id}>{cat.name}</option>
              ))}
            </select>
          </div>

          <div className="view-toggle">
            <button
              className={viewMode === 'list' ? 'active' : ''}
              onClick={() => setViewMode('list')}
            >
              List
            </button>
            <button
              className={viewMode === 'grid' ? 'active' : ''}
              onClick={() => setViewMode('grid')}
            >
              Grid
            </button>
          </div>
        </div>

        <div className="tags-filter">
          <label>Filter by tags (select multiple):</label>
          <div className="tag-list">
            {tags.map(tag => (
              <button
                key={tag.id}
                className={`tag-chip ${selectedTags.includes(tag.id) ? 'selected' : ''}`}
                onClick={() => handleTagToggle(tag.id)}
              >
                {tag.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="results-info">
        <p>
          {notes.length} note{notes.length !== 1 ? 's' : ''} found
          {selectedTags.length > 0 && ` with tag${selectedTags.length > 1 ? 's' : ''}: ${selectedTags.map(id => getTagName(id)).join(', ')}`}
        </p>
      </div>

      <div className={`notes-container ${viewMode}`}>
        {notes.length === 0 ? (
          <div className="no-notes">
            <p>No notes found. Create your first note!</p>
          </div>
        ) : (
          notes.map(note => (
            <div
              key={note.id}
              className="note-card"
              onClick={() => onSelectNote(note)}
            >
              <div className="note-header">
                <h3>{note.title}</h3>
                <button
                  className="btn-delete"
                  onClick={(e) => handleDeleteNote(e, note.id)}
                  title="Delete note"
                >
                  ×
                </button>
              </div>
              
              <div className="note-preview">
                {note.content.substring(0, 150)}
                {note.content.length > 150 && '...'}
              </div>

              <div className="note-meta">
                <span className="category-badge">
                  {getCategoryName(note.categoryId)}
                </span>
                <div className="note-tags">
                  {note.tagIds.map(tagId => (
                    <span key={tagId} className="tag-badge">
                      {getTagName(tagId)}
                    </span>
                  ))}
                </div>
              </div>

              <div className="note-footer">
                <span className="date">Updated: {formatDate(note.updatedAt)}</span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
