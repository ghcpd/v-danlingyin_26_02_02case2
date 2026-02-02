import React, { useState, useEffect } from 'react';
import type { Category, Tag } from '../types';
import { dataService } from '../services/DataService';
import './ManagementView.css';

interface ManagementViewProps {
  onBack: () => void;
}

export const ManagementView: React.FC<ManagementViewProps> = ({ onBack }) => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [tags, setTags] = useState<Tag[]>([]);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [newTagName, setNewTagName] = useState('');
  const [editingCategory, setEditingCategory] = useState<{ id: string; name: string } | null>(null);
  const [editingTag, setEditingTag] = useState<{ id: string; name: string } | null>(null);

  const loadData = () => {
    setCategories(dataService.getAllCategories());
    setTags(dataService.getAllTags());
  };

  useEffect(() => {
    loadData();
  }, []);

  // Category operations
  const handleCreateCategory = () => {
    if (!newCategoryName.trim()) {
      alert('Please enter a category name');
      return;
    }
    dataService.createCategory(newCategoryName.trim());
    setNewCategoryName('');
    loadData();
  };

  const handleUpdateCategory = () => {
    if (!editingCategory) return;
    if (!editingCategory.name.trim()) {
      alert('Please enter a category name');
      return;
    }
    dataService.updateCategory(editingCategory.id, editingCategory.name.trim());
    setEditingCategory(null);
    loadData();
  };

  const handleDeleteCategory = (id: string) => {
    const notesInCategory = dataService.getNotesByCategory(id);
    if (notesInCategory.length > 0) {
      if (!window.confirm(`This category has ${notesInCategory.length} note(s). Delete anyway?`)) {
        return;
      }
    }
    dataService.deleteCategory(id);
    loadData();
  };

  // Tag operations
  const handleCreateTag = () => {
    if (!newTagName.trim()) {
      alert('Please enter a tag name');
      return;
    }
    dataService.createTag(newTagName.trim());
    setNewTagName('');
    loadData();
  };

  const handleUpdateTag = () => {
    if (!editingTag) return;
    if (!editingTag.name.trim()) {
      alert('Please enter a tag name');
      return;
    }
    dataService.updateTag(editingTag.id, editingTag.name.trim());
    setEditingTag(null);
    loadData();
  };

  const handleDeleteTag = (id: string) => {
    const notesWithTag = dataService.getAllNotes().filter(note => note.tagIds.includes(id));
    if (notesWithTag.length > 0) {
      if (!window.confirm(`This tag is used in ${notesWithTag.length} note(s). Delete anyway?`)) {
        return;
      }
    }
    dataService.deleteTag(id);
    loadData();
  };

  return (
    <div className="management-view">
      <header className="management-header">
        <h1>Manage Categories & Tags</h1>
        <button className="btn-secondary" onClick={onBack}>
          ← Back to Notes
        </button>
      </header>

      <div className="management-content">
        {/* Categories Section */}
        <section className="management-section">
          <h2>Categories</h2>
          
          <div className="create-form">
            <input
              type="text"
              value={newCategoryName}
              onChange={(e) => setNewCategoryName(e.target.value)}
              placeholder="New category name..."
              onKeyPress={(e) => e.key === 'Enter' && handleCreateCategory()}
            />
            <button className="btn-primary" onClick={handleCreateCategory}>
              Add Category
            </button>
          </div>

          <div className="items-list">
            {categories.length === 0 ? (
              <p className="empty-message">No categories yet. Create one above!</p>
            ) : (
              categories.map(category => (
                <div key={category.id} className="item-row">
                  {editingCategory && editingCategory.id === category.id ? (
                    <>
                      <input
                        type="text"
                        value={editingCategory.name}
                        onChange={(e) => setEditingCategory({ ...editingCategory, name: e.target.value })}
                        onKeyPress={(e) => e.key === 'Enter' && handleUpdateCategory()}
                        autoFocus
                      />
                      <div className="item-actions">
                        <button className="btn-save" onClick={handleUpdateCategory}>
                          Save
                        </button>
                        <button className="btn-cancel" onClick={() => setEditingCategory(null)}>
                          Cancel
                        </button>
                      </div>
                    </>
                  ) : (
                    <>
                      <span className="item-name">{category.name}</span>
                      <div className="item-actions">
                        <button
                          className="btn-edit"
                          onClick={() => setEditingCategory({ id: category.id, name: category.name })}
                        >
                          Edit
                        </button>
                        <button
                          className="btn-delete"
                          onClick={() => handleDeleteCategory(category.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </>
                  )}
                </div>
              ))
            )}
          </div>
        </section>

        {/* Tags Section */}
        <section className="management-section">
          <h2>Tags</h2>
          
          <div className="create-form">
            <input
              type="text"
              value={newTagName}
              onChange={(e) => setNewTagName(e.target.value)}
              placeholder="New tag name..."
              onKeyPress={(e) => e.key === 'Enter' && handleCreateTag()}
            />
            <button className="btn-primary" onClick={handleCreateTag}>
              Add Tag
            </button>
          </div>

          <div className="items-list">
            {tags.length === 0 ? (
              <p className="empty-message">No tags yet. Create one above!</p>
            ) : (
              tags.map(tag => (
                <div key={tag.id} className="item-row">
                  {editingTag && editingTag.id === tag.id ? (
                    <>
                      <input
                        type="text"
                        value={editingTag.name}
                        onChange={(e) => setEditingTag({ ...editingTag, name: e.target.value })}
                        onKeyPress={(e) => e.key === 'Enter' && handleUpdateTag()}
                        autoFocus
                      />
                      <div className="item-actions">
                        <button className="btn-save" onClick={handleUpdateTag}>
                          Save
                        </button>
                        <button className="btn-cancel" onClick={() => setEditingTag(null)}>
                          Cancel
                        </button>
                      </div>
                    </>
                  ) : (
                    <>
                      <span className="item-name tag-preview">{tag.name}</span>
                      <div className="item-actions">
                        <button
                          className="btn-edit"
                          onClick={() => setEditingTag({ id: tag.id, name: tag.name })}
                        >
                          Edit
                        </button>
                        <button
                          className="btn-delete"
                          onClick={() => handleDeleteTag(tag.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </>
                  )}
                </div>
              ))
            )}
          </div>
        </section>
      </div>
    </div>
  );
};
