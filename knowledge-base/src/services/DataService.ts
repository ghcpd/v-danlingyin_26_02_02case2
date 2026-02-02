import type { Note, Category, Tag } from '../types';

class DataService {
  private notes: Note[] = [];
  private categories: Category[] = [];
  private tags: Tag[] = [];

  constructor() {
    this.initializeMockData();
  }

  private initializeMockData() {
    // Initialize categories
    this.categories = [
      { id: '1', name: 'Programming' },
      { id: '2', name: 'Personal' },
      { id: '3', name: 'Work' },
      { id: '4', name: 'Learning' },
    ];

    // Initialize tags
    this.tags = [
      { id: '1', name: 'JavaScript' },
      { id: '2', name: 'React' },
      { id: '3', name: 'TypeScript' },
      { id: '4', name: 'Important' },
      { id: '5', name: 'Tutorial' },
      { id: '6', name: 'Ideas' },
      { id: '7', name: 'Research' },
    ];

    // Initialize notes
    this.notes = [
      {
        id: '1',
        title: 'React Hooks Best Practices',
        content: `# React Hooks Best Practices

## useState
- Always use functional updates when new state depends on previous state
- Don't call hooks inside loops, conditions, or nested functions

## useEffect
- Always declare dependencies in the dependency array
- Use cleanup functions for subscriptions and timers

## Custom Hooks
- Extract reusable logic into custom hooks
- Follow the "use" naming convention`,
        categoryId: '1',
        tagIds: ['2', '3', '5'],
        createdAt: new Date('2024-01-15'),
        updatedAt: new Date('2024-01-20'),
      },
      {
        id: '2',
        title: 'Project Ideas for 2024',
        content: `# Project Ideas

1. Personal knowledge base (this app!)
2. Habit tracker with analytics
3. Recipe manager with meal planning
4. Book notes and reading tracker
5. Photography portfolio`,
        categoryId: '2',
        tagIds: ['6', '4'],
        createdAt: new Date('2024-01-10'),
        updatedAt: new Date('2024-01-10'),
      },
      {
        id: '3',
        title: 'TypeScript Tips',
        content: `# TypeScript Tips

- Use strict mode for better type safety
- Leverage utility types (Partial, Pick, Omit, etc.)
- Use const assertions for literal types
- Prefer interfaces over type aliases for objects
- Use discriminated unions for complex types`,
        categoryId: '1',
        tagIds: ['3', '5'],
        createdAt: new Date('2024-01-12'),
        updatedAt: new Date('2024-01-18'),
      },
      {
        id: '4',
        title: 'Meeting Notes - Q1 Planning',
        content: `# Q1 Planning Meeting

**Date:** January 8, 2024

## Key Points
- Focus on user engagement metrics
- New feature rollout in March
- Team expansion planned for February

## Action Items
- [ ] Review budget proposals
- [ ] Schedule follow-up meetings
- [ ] Document technical requirements`,
        categoryId: '3',
        tagIds: ['4'],
        createdAt: new Date('2024-01-08'),
        updatedAt: new Date('2024-01-08'),
      },
      {
        id: '5',
        title: 'JavaScript Array Methods',
        content: `# JavaScript Array Methods Reference

## Transformation
- map() - transform each element
- filter() - select elements based on condition
- reduce() - accumulate to single value

## Search
- find() - first matching element
- findIndex() - index of first match
- includes() - check if element exists

## Iteration
- forEach() - execute function for each element
- every() - test if all pass condition
- some() - test if any pass condition`,
        categoryId: '4',
        tagIds: ['1', '5', '7'],
        createdAt: new Date('2024-01-05'),
        updatedAt: new Date('2024-01-15'),
      },
    ];
  }

  // Notes CRUD
  getAllNotes(): Note[] {
    return [...this.notes];
  }

  getNoteById(id: string): Note | undefined {
    return this.notes.find(note => note.id === id);
  }

  createNote(note: Omit<Note, 'id' | 'createdAt' | 'updatedAt'>): Note {
    const newNote: Note = {
      ...note,
      id: Date.now().toString(),
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.notes.push(newNote);
    return newNote;
  }

  updateNote(id: string, updates: Partial<Omit<Note, 'id' | 'createdAt'>>): Note | undefined {
    const index = this.notes.findIndex(note => note.id === id);
    if (index === -1) return undefined;

    this.notes[index] = {
      ...this.notes[index],
      ...updates,
      updatedAt: new Date(),
    };
    return this.notes[index];
  }

  deleteNote(id: string): boolean {
    const index = this.notes.findIndex(note => note.id === id);
    if (index === -1) return false;
    this.notes.splice(index, 1);
    return true;
  }

  // Categories CRUD
  getAllCategories(): Category[] {
    return [...this.categories];
  }

  getCategoryById(id: string): Category | undefined {
    return this.categories.find(cat => cat.id === id);
  }

  createCategory(name: string): Category {
    const newCategory: Category = {
      id: Date.now().toString(),
      name,
    };
    this.categories.push(newCategory);
    return newCategory;
  }

  updateCategory(id: string, name: string): Category | undefined {
    const index = this.categories.findIndex(cat => cat.id === id);
    if (index === -1) return undefined;
    this.categories[index].name = name;
    return this.categories[index];
  }

  deleteCategory(id: string): boolean {
    const index = this.categories.findIndex(cat => cat.id === id);
    if (index === -1) return false;
    this.categories.splice(index, 1);
    return true;
  }

  // Tags CRUD
  getAllTags(): Tag[] {
    return [...this.tags];
  }

  getTagById(id: string): Tag | undefined {
    return this.tags.find(tag => tag.id === id);
  }

  createTag(name: string): Tag {
    const newTag: Tag = {
      id: Date.now().toString(),
      name,
    };
    this.tags.push(newTag);
    return newTag;
  }

  updateTag(id: string, name: string): Tag | undefined {
    const index = this.tags.findIndex(tag => tag.id === id);
    if (index === -1) return undefined;
    this.tags[index].name = name;
    return this.tags[index];
  }

  deleteTag(id: string): boolean {
    const index = this.tags.findIndex(tag => tag.id === id);
    if (index === -1) return false;
    this.tags.splice(index, 1);
    return true;
  }

  // Search and filter
  searchNotes(query: string): Note[] {
    const lowerQuery = query.toLowerCase();
    return this.notes.filter(
      note =>
        note.title.toLowerCase().includes(lowerQuery) ||
        note.content.toLowerCase().includes(lowerQuery)
    );
  }

  getNotesByCategory(categoryId: string): Note[] {
    return this.notes.filter(note => note.categoryId === categoryId);
  }

  getNotesByTags(tagIds: string[]): Note[] {
    if (tagIds.length === 0) return this.notes;
    return this.notes.filter(note =>
      tagIds.every(tagId => note.tagIds.includes(tagId))
    );
  }
}

export const dataService = new DataService();
