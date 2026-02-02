/**
 * Category and Tag Management Page
 * 
 * Allows users to create, edit, and delete categories and tags.
 * Features:
 * - Tabbed interface for Categories and Tags
 * - Inline add/edit forms
 * - Delete with confirmation
 * - Usage counts for each item
 */

import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useKnowledgeBase } from '../context/KnowledgeBaseContext';
import { ID } from '../types';

type ActiveTab = 'categories' | 'tags';

export function ManagePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState<ActiveTab>('categories');
  
  // Category state
  const [newCategoryName, setNewCategoryName] = useState('');
  const [editingCategoryId, setEditingCategoryId] = useState<ID | null>(null);
  const [editingCategoryName, setEditingCategoryName] = useState('');
  
  // Tag state
  const [newTagName, setNewTagName] = useState('');
  const [editingTagId, setEditingTagId] = useState<ID | null>(null);
  const [editingTagName, setEditingTagName] = useState('');

  const {
    categories,
    tags,
    addCategory,
    updateCategory,
    deleteCategory,
    addTag,
    updateTag,
    deleteTag,
    getNotesCount,
    getTagUsageCount,
  } = useKnowledgeBase();

  // Handle tab from URL query param
  useEffect(() => {
    const tab = searchParams.get('tab');
    if (tab === 'tags') {
      setActiveTab('tags');
    }
  }, [searchParams]);

  const handleTabChange = (tab: ActiveTab) => {
    setActiveTab(tab);
    setSearchParams(tab === 'categories' ? {} : { tab });
  };

  // Category handlers
  const handleAddCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (newCategoryName.trim()) {
      addCategory({ name: newCategoryName.trim() });
      setNewCategoryName('');
    }
  };

  const handleEditCategory = (id: ID, name: string) => {
    setEditingCategoryId(id);
    setEditingCategoryName(name);
  };

  const handleSaveCategory = () => {
    if (editingCategoryId && editingCategoryName.trim()) {
      updateCategory(editingCategoryId, { name: editingCategoryName.trim() });
      setEditingCategoryId(null);
      setEditingCategoryName('');
    }
  };

  const handleDeleteCategory = (id: ID, name: string) => {
    const count = getNotesCount(id);
    const message = count > 0
      ? `Are you sure you want to delete "${name}"? ${count} note(s) will be uncategorized.`
      : `Are you sure you want to delete "${name}"?`;
    
    if (window.confirm(message)) {
      deleteCategory(id);
    }
  };

  // Tag handlers
  const handleAddTag = (e: React.FormEvent) => {
    e.preventDefault();
    if (newTagName.trim()) {
      addTag({ name: newTagName.trim().toLowerCase().replace(/\s+/g, '-') });
      setNewTagName('');
    }
  };

  const handleEditTag = (id: ID, name: string) => {
    setEditingTagId(id);
    setEditingTagName(name);
  };

  const handleSaveTag = () => {
    if (editingTagId && editingTagName.trim()) {
      updateTag(editingTagId, { name: editingTagName.trim().toLowerCase().replace(/\s+/g, '-') });
      setEditingTagId(null);
      setEditingTagName('');
    }
  };

  const handleDeleteTag = (id: ID, name: string) => {
    const count = getTagUsageCount(id);
    const message = count > 0
      ? `Are you sure you want to delete "#${name}"? It will be removed from ${count} note(s).`
      : `Are you sure you want to delete "#${name}"?`;
    
    if (window.confirm(message)) {
      deleteTag(id);
    }
  };

  return (
    <div className="main-content">
      <header className="page-header">
        <h2>⚙️ Manage</h2>
        <Link to="/" className="btn btn-secondary">
          ← Back to Notes
        </Link>
      </header>

      <div className="page-content">
        {/* Tabs */}
        <div className="tabs">
          <button
            className={`tab ${activeTab === 'categories' ? 'active' : ''}`}
            onClick={() => handleTabChange('categories')}
          >
            📁 Categories ({categories.length})
          </button>
          <button
            className={`tab ${activeTab === 'tags' ? 'active' : ''}`}
            onClick={() => handleTabChange('tags')}
          >
            🏷️ Tags ({tags.length})
          </button>
        </div>

        {/* Categories Tab */}
        {activeTab === 'categories' && (
          <div>
            <p className="text-muted mb-md">
              Categories help you organize notes into logical groups. Each note can belong to one category.
            </p>

            {/* Add Category Form */}
            <form className="inline-form mb-md" onSubmit={handleAddCategory}>
              <input
                type="text"
                className="form-input"
                placeholder="New category name..."
                value={newCategoryName}
                onChange={(e) => setNewCategoryName(e.target.value)}
              />
              <button type="submit" className="btn btn-primary" disabled={!newCategoryName.trim()}>
                + Add Category
              </button>
            </form>

            {/* Categories List */}
            <div className="management-list">
              {categories.length === 0 ? (
                <div className="empty-state">
                  <p className="text-muted">No categories yet. Create one above!</p>
                </div>
              ) : (
                categories.map((category) => (
                  <div key={category.id} className="management-item">
                    {editingCategoryId === category.id ? (
                      <>
                        <input
                          type="text"
                          className="form-input"
                          style={{ flex: 1 }}
                          value={editingCategoryName}
                          onChange={(e) => setEditingCategoryName(e.target.value)}
                          autoFocus
                        />
                        <button
                          className="btn btn-primary btn-sm"
                          onClick={handleSaveCategory}
                        >
                          Save
                        </button>
                        <button
                          className="btn btn-secondary btn-sm"
                          onClick={() => setEditingCategoryId(null)}
                        >
                          Cancel
                        </button>
                      </>
                    ) : (
                      <>
                        <span className="management-item-name">📁 {category.name}</span>
                        <span className="management-item-count">
                          {getNotesCount(category.id)} notes
                        </span>
                        <div className="management-item-actions">
                          <button
                            className="btn btn-ghost btn-sm"
                            onClick={() => handleEditCategory(category.id, category.name)}
                          >
                            ✏️ Edit
                          </button>
                          <button
                            className="btn btn-ghost btn-sm"
                            onClick={() => handleDeleteCategory(category.id, category.name)}
                          >
                            🗑️ Delete
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* Tags Tab */}
        {activeTab === 'tags' && (
          <div>
            <p className="text-muted mb-md">
              Tags provide flexible labeling for notes. Each note can have multiple tags, and you can filter by combining tags.
            </p>

            {/* Add Tag Form */}
            <form className="inline-form mb-md" onSubmit={handleAddTag}>
              <input
                type="text"
                className="form-input"
                placeholder="New tag name..."
                value={newTagName}
                onChange={(e) => setNewTagName(e.target.value)}
              />
              <button type="submit" className="btn btn-primary" disabled={!newTagName.trim()}>
                + Add Tag
              </button>
            </form>

            {/* Tags List */}
            <div className="management-list">
              {tags.length === 0 ? (
                <div className="empty-state">
                  <p className="text-muted">No tags yet. Create one above!</p>
                </div>
              ) : (
                tags.map((tag) => (
                  <div key={tag.id} className="management-item">
                    {editingTagId === tag.id ? (
                      <>
                        <input
                          type="text"
                          className="form-input"
                          style={{ flex: 1 }}
                          value={editingTagName}
                          onChange={(e) => setEditingTagName(e.target.value)}
                          autoFocus
                        />
                        <button
                          className="btn btn-primary btn-sm"
                          onClick={handleSaveTag}
                        >
                          Save
                        </button>
                        <button
                          className="btn btn-secondary btn-sm"
                          onClick={() => setEditingTagId(null)}
                        >
                          Cancel
                        </button>
                      </>
                    ) : (
                      <>
                        <span className="management-item-name">#{tag.name}</span>
                        <span className="management-item-count">
                          {getTagUsageCount(tag.id)} notes
                        </span>
                        <div className="management-item-actions">
                          <button
                            className="btn btn-ghost btn-sm"
                            onClick={() => handleEditTag(tag.id, tag.name)}
                          >
                            ✏️ Edit
                          </button>
                          <button
                            className="btn btn-ghost btn-sm"
                            onClick={() => handleDeleteTag(tag.id, tag.name)}
                          >
                            🗑️ Delete
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
