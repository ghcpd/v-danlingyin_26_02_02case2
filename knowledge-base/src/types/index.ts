/**
 * Data Models for Personal Knowledge Base
 * 
 * This file defines the core entities and their relationships:
 * - Note: Main content entity with title, content, timestamps, and relations to Category and Tags
 * - Category: Hierarchical organization structure for notes
 * - Tag: Flat labeling system for flexible note classification
 */

// Unique identifier type for all entities
export type ID = string;

// Category entity - represents folders/categories for organizing notes
export interface Category {
  id: ID;
  name: string;
  createdAt: Date;
}

// Tag entity - represents labels that can be applied to multiple notes
export interface Tag {
  id: ID;
  name: string;
  createdAt: Date;
}

// Note entity - the main content unit of the knowledge base
export interface Note {
  id: ID;
  title: string;
  content: string; // Markdown-style content
  categoryId: ID | null; // A note can optionally belong to a category
  tagIds: ID[]; // A note can have multiple tags
  createdAt: Date;
  updatedAt: Date;
}

// Form data for creating/editing notes (without auto-generated fields)
export interface NoteFormData {
  title: string;
  content: string;
  categoryId: ID | null;
  tagIds: ID[];
}

// Form data for creating/editing categories
export interface CategoryFormData {
  name: string;
}

// Form data for creating/editing tags
export interface TagFormData {
  name: string;
}

// Filter options for the notes list
export interface NotesFilter {
  searchQuery: string;
  categoryId: ID | null;
  tagIds: ID[]; // Multiple tags can be combined (AND logic)
}

// View mode for notes display
export type ViewMode = 'list' | 'grid';

// Sort options for notes
export type SortOption = 'updatedAt' | 'createdAt' | 'title';
export type SortDirection = 'asc' | 'desc';

export interface SortConfig {
  option: SortOption;
  direction: SortDirection;
}
