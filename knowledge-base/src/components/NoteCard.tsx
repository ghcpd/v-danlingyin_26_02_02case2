/**
 * Note Card Component
 * 
 * Displays a note preview in the overview list/grid.
 * Shows title, preview content, category, tags, and timestamps.
 */

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Note } from '../types';
import { useKnowledgeBase } from '../context/KnowledgeBaseContext';

interface NoteCardProps {
  note: Note;
}

export function NoteCard({ note }: NoteCardProps) {
  const navigate = useNavigate();
  const { getCategory, getTag, deleteNote } = useKnowledgeBase();

  const category = note.categoryId ? getCategory(note.categoryId) : null;
  const tags = note.tagIds.map((id) => getTag(id)).filter(Boolean);

  // Get a plain text preview of the content (strip markdown)
  const getPreview = (content: string): string => {
    return content
      .replace(/#{1,6}\s/g, '') // Remove headers
      .replace(/\*\*/g, '')     // Remove bold
      .replace(/\*/g, '')       // Remove italic
      .replace(/`{1,3}[^`]*`{1,3}/g, '') // Remove code blocks
      .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1') // Replace links with text
      .replace(/\n/g, ' ')      // Replace newlines with spaces
      .trim()
      .slice(0, 200);
  };

  const formatDate = (date: Date): string => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm('Are you sure you want to delete this note?')) {
      deleteNote(note.id);
    }
  };

  return (
    <div
      className="card card-clickable note-card"
      onClick={() => navigate(`/notes/${note.id}`)}
    >
      <div className="note-card-header">
        <h3 className="note-card-title">{note.title}</h3>
        <button
          className="btn btn-ghost btn-sm"
          onClick={handleDelete}
          title="Delete note"
        >
          🗑️
        </button>
      </div>

      <div className="note-card-meta">
        {category && <span>📁 {category.name} • </span>}
        <span>Updated {formatDate(note.updatedAt)}</span>
      </div>

      <p className="note-card-preview">{getPreview(note.content)}</p>

      <div className="note-card-footer">
        <div className="tags-container">
          {tags.slice(0, 3).map((tag) => (
            <span key={tag!.id} className="tag">
              #{tag!.name}
            </span>
          ))}
          {tags.length > 3 && (
            <span className="tag">+{tags.length - 3} more</span>
          )}
        </div>
        <span className="text-muted text-sm">
          Created {formatDate(note.createdAt)}
        </span>
      </div>
    </div>
  );
}
