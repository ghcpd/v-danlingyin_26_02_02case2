/**
 * Note Editor Page
 * 
 * A focused workspace for creating and editing notes.
 * Features:
 * - Large title input
 * - Markdown-style content textarea
 * - Category selector
 * - Tag multi-selector
 * - Auto-save visual feedback
 * - Delete functionality
 */

import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useKnowledgeBase } from '../context/KnowledgeBaseContext';
import { CategorySelector } from '../components/CategorySelector';
import { TagSelector } from '../components/TagSelector';
import { ID, NoteFormData } from '../types';

export function NoteEditor() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getNote, addNote, updateNote, deleteNote } = useKnowledgeBase();

  const isNewNote = id === 'new';
  const existingNote = !isNewNote && id ? getNote(id) : null;

  const [formData, setFormData] = useState<NoteFormData>({
    title: '',
    content: '',
    categoryId: null,
    tagIds: [],
  });
  const [isDirty, setIsDirty] = useState(false);
  const [lastSaved, setLastSaved] = useState<Date | null>(null);

  // Load existing note data
  useEffect(() => {
    if (existingNote) {
      setFormData({
        title: existingNote.title,
        content: existingNote.content,
        categoryId: existingNote.categoryId,
        tagIds: existingNote.tagIds,
      });
    }
  }, [existingNote]);

  // Auto-save effect for existing notes
  useEffect(() => {
    if (!isNewNote && existingNote && isDirty) {
      const timer = setTimeout(() => {
        updateNote(existingNote.id, formData);
        setLastSaved(new Date());
        setIsDirty(false);
      }, 1000); // Auto-save after 1 second of inactivity

      return () => clearTimeout(timer);
    }
  }, [formData, isDirty, isNewNote, existingNote, updateNote]);

  const handleChange = useCallback(
    (field: keyof NoteFormData, value: string | ID | null | ID[]) => {
      setFormData((prev) => ({ ...prev, [field]: value }));
      setIsDirty(true);
    },
    []
  );

  const handleSave = () => {
    if (!formData.title.trim()) {
      alert('Please enter a title for your note.');
      return;
    }

    if (isNewNote) {
      const newNote = addNote(formData);
      navigate(`/notes/${newNote.id}`, { replace: true });
    } else if (existingNote) {
      updateNote(existingNote.id, formData);
      setLastSaved(new Date());
      setIsDirty(false);
    }
  };

  const handleDelete = () => {
    if (existingNote && window.confirm('Are you sure you want to delete this note?')) {
      deleteNote(existingNote.id);
      navigate('/');
    }
  };

  const formatDate = (date: Date): string => {
    return new Date(date).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    });
  };

  // Redirect if note not found
  if (!isNewNote && !existingNote && id) {
    return (
      <div className="main-content">
        <div className="page-content">
          <div className="empty-state">
            <div className="empty-state-icon">🔍</div>
            <h3 className="empty-state-title">Note not found</h3>
            <p className="empty-state-description">
              The note you're looking for doesn't exist or has been deleted.
            </p>
            <Link to="/" className="btn btn-primary">
              ← Back to Notes
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="main-content">
      <header className="page-header">
        <Link to="/" className="btn btn-secondary">
          ← Back
        </Link>
        <div className="flex items-center gap-md">
          {lastSaved && !isDirty && (
            <span className="text-sm text-muted">
              ✓ Saved at {formatDate(lastSaved)}
            </span>
          )}
          {isDirty && (
            <span className="text-sm text-muted">
              Unsaved changes...
            </span>
          )}
          <button className="btn btn-primary" onClick={handleSave}>
            💾 {isNewNote ? 'Create Note' : 'Save'}
          </button>
          {!isNewNote && (
            <button className="btn btn-danger" onClick={handleDelete}>
              🗑️ Delete
            </button>
          )}
        </div>
      </header>

      <div className="page-content">
        <div className="note-editor">
          <div className="note-editor-header">
            <input
              type="text"
              className="note-editor-title"
              placeholder="Untitled Note"
              value={formData.title}
              onChange={(e) => handleChange('title', e.target.value)}
            />
          </div>

          <div className="note-editor-body">
            <textarea
              className="note-editor-content"
              placeholder="Start writing your note here...

You can use Markdown formatting:
# Heading 1
## Heading 2
**bold text**
*italic text*
- bullet points
1. numbered lists
`code`
```
code blocks
```"
              value={formData.content}
              onChange={(e) => handleChange('content', e.target.value)}
            />
          </div>

          <div className="note-editor-meta">
            <div className="note-editor-meta-item">
              <span className="note-editor-meta-label">Category</span>
              <CategorySelector
                selectedCategoryId={formData.categoryId}
                onChange={(id) => handleChange('categoryId', id)}
              />
            </div>

            <div className="note-editor-meta-item" style={{ flex: 1 }}>
              <span className="note-editor-meta-label">Tags</span>
              <TagSelector
                selectedTagIds={formData.tagIds}
                onChange={(ids) => handleChange('tagIds', ids)}
              />
            </div>

            {existingNote && (
              <div className="note-editor-meta-item">
                <span className="note-editor-meta-label">Info</span>
                <span className="text-sm text-muted">
                  Created: {formatDate(existingNote.createdAt)}
                  <br />
                  Updated: {formatDate(existingNote.updatedAt)}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
