/**
 * Category Selector Component
 * 
 * A dropdown component for selecting a category for a note.
 */

import React from 'react';
import { useKnowledgeBase } from '../context/KnowledgeBaseContext';
import { ID } from '../types';

interface CategorySelectorProps {
  selectedCategoryId: ID | null;
  onChange: (categoryId: ID | null) => void;
}

export function CategorySelector({ selectedCategoryId, onChange }: CategorySelectorProps) {
  const { categories } = useKnowledgeBase();

  return (
    <select
      className="form-select"
      value={selectedCategoryId || ''}
      onChange={(e) => onChange(e.target.value || null)}
    >
      <option value="">No category</option>
      {categories.map((category) => (
        <option key={category.id} value={category.id}>
          {category.name}
        </option>
      ))}
    </select>
  );
}
