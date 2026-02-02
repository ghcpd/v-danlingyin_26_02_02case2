import React, { useState, useEffect } from 'react';
import type { Note, Category, Tag } from '../types';
import { dataService } from '../services/DataService';
import './NoteEditor.css';

interface NoteEditorProps {
  note: Note | null;
  onSave: () => void;
  onCancel: () => void;
}

export const NoteEditor: React.FC<NoteEditorProps> = ({ note, onSave, onCancel }) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [selectedTagIds, setSelectedTagIds] = useState<string[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [tags, setTags] = useState<Tag[]>([]);

  useEffect(() => {
    setCategories(dataService.getAllCategories());
    setTags(dataService.getAllTags());

    if (note) {
      setTitle(note.title);
      setContent(note.content);
      setCategoryId(note.categoryId);
      setSelectedTagIds(note.tagIds);
    } else {
      // Set defaults for new note
      const cats = dataService.getAllCategories();
      if (cats.length > 0) {
        setCategoryId(cats[0].id);
      }
    }
  }, [note]);

  const handleTagToggle = (tagId: string) => {
    setSelectedTagIds(prev =>
      prev.includes(tagId)
        ? prev.filter(id => id !== tagId)
        : [...prev, tagId]
    );
  };

  const handleSave = () => {
    if (!title.trim()) {
      alert('Please enter a title');
      return;
    }

    if (!categoryId) {
      alert('Please select a category');
      return;
    }

    if (note) {
      // Update existing note
      dataService.updateNote(note.id, {
        title: title.trim(),
        content: content.trim(),
        categoryId,
        tagIds: selectedTagIds,
      });
    } else {
      // Create new note
      dataService.createNote({
        title: title.trim(),
        content: content.trim(),
        categoryId,
        tagIds: selectedTagIds,
      });
    }

    onSave();
  };

  const getTagName = (tagId: string): string => {
    return tags.find(tag => tag.id === tagId)?.name || '';
  };

  return (
    <div className="note-editor">
      <header className="editor-header">
        <h1>{note ? 'Edit Note' : 'New Note'}</h1>
        <div className="editor-actions">
          <button className="btn-secondary" onClick={onCancel}>
            Cancel
          </button>
          <button className="btn-primary" onClick={handleSave}>
            Save Note
          </button>
        </div>
      </header>

      <div className="editor-content">
        <div className="form-group">
          <label htmlFor="title">Title *</label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter note title..."
            autoFocus
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="category">Category *</label>
            <select
              id="category"
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
            >
              <option value="">Select a category</option>
              {categories.map(cat => (
                <option key={cat.id} value={cat.id}>{cat.name}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="form-group">
          <label>Tags (select multiple)</label>
          <div className="tag-selector">
            {tags.map(tag => (
              <button
                key={tag.id}
                type="button"
                className={`tag-chip ${selectedTagIds.includes(tag.id) ? 'selected' : ''}`}
                onClick={() => handleTagToggle(tag.id)}
              >
                {tag.name}
              </button>
            ))}
          </div>
          {selectedTagIds.length > 0 && (
            <div className="selected-tags-preview">
              Selected: {selectedTagIds.map(id => getTagName(id)).join(', ')}
            </div>
          )}
        </div>

        <div className="form-group content-group">
          <label htmlFor="content">Content (Markdown supported)</label>
          <textarea
            id="content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Write your note content here... You can use Markdown formatting."
            rows={20}
          />
          <div className="content-hint">
            Use Markdown: # for headings, ** for bold, * for italic, - for lists
          </div>
        </div>

        {note && (
          <div className="note-metadata">
            <p>Created: {new Date(note.createdAt).toLocaleString()}</p>
            <p>Last Updated: {new Date(note.updatedAt).toLocaleString()}</p>
          </div>
        )}
      </div>
    </div>
  );
};
