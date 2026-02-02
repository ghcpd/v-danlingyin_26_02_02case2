/**
 * Tag Selector Component
 * 
 * A multi-select component for choosing tags to assign to a note.
 * Supports selecting multiple tags and displays them inline.
 */

import React from 'react';
import { useKnowledgeBase } from '../context/KnowledgeBaseContext';
import { ID } from '../types';

interface TagSelectorProps {
  selectedTagIds: ID[];
  onChange: (tagIds: ID[]) => void;
}

export function TagSelector({ selectedTagIds, onChange }: TagSelectorProps) {
  const { tags } = useKnowledgeBase();

  const toggleTag = (tagId: ID) => {
    if (selectedTagIds.includes(tagId)) {
      onChange(selectedTagIds.filter((id) => id !== tagId));
    } else {
      onChange([...selectedTagIds, tagId]);
    }
  };

  return (
    <div className="tags-container">
      {tags.map((tag) => (
        <button
          key={tag.id}
          type="button"
          className={`tag ${selectedTagIds.includes(tag.id) ? 'active' : ''}`}
          onClick={() => toggleTag(tag.id)}
        >
          #{tag.name}
        </button>
      ))}
      {tags.length === 0 && (
        <span className="text-muted text-sm">No tags available. Create some in Tag Management.</span>
      )}
    </div>
  );
}
