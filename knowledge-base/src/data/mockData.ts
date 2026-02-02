/**
 * Mock Data for Personal Knowledge Base
 * 
 * Provides initial sample data for demonstration and development.
 */

import { Note, Category, Tag } from '../types';

export const mockCategories: Category[] = [
  { id: 'cat-1', name: 'Work', createdAt: new Date('2024-01-01') },
  { id: 'cat-2', name: 'Personal', createdAt: new Date('2024-01-02') },
  { id: 'cat-3', name: 'Learning', createdAt: new Date('2024-01-03') },
  { id: 'cat-4', name: 'Projects', createdAt: new Date('2024-01-04') },
];

export const mockTags: Tag[] = [
  { id: 'tag-1', name: 'javascript', createdAt: new Date('2024-01-01') },
  { id: 'tag-2', name: 'react', createdAt: new Date('2024-01-01') },
  { id: 'tag-3', name: 'typescript', createdAt: new Date('2024-01-01') },
  { id: 'tag-4', name: 'important', createdAt: new Date('2024-01-02') },
  { id: 'tag-5', name: 'todo', createdAt: new Date('2024-01-02') },
  { id: 'tag-6', name: 'reference', createdAt: new Date('2024-01-03') },
  { id: 'tag-7', name: 'ideas', createdAt: new Date('2024-01-03') },
];

export const mockNotes: Note[] = [
  {
    id: 'note-1',
    title: 'Getting Started with React Hooks',
    content: `# React Hooks Overview

React Hooks are functions that let you use state and other React features in functional components.

## Most Common Hooks

### useState
\`\`\`javascript
const [count, setCount] = useState(0);
\`\`\`

### useEffect
Used for side effects like data fetching, subscriptions, or DOM manipulation.

### useContext
Access context values without wrapping components.

## Best Practices
- Only call hooks at the top level
- Only call hooks from React functions
- Use custom hooks for reusable logic`,
    categoryId: 'cat-3',
    tagIds: ['tag-1', 'tag-2'],
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-01-20'),
  },
  {
    id: 'note-2',
    title: 'TypeScript Configuration Tips',
    content: `# TypeScript tsconfig Best Practices

## Strict Mode Settings
Enable strict mode for better type safety:

\`\`\`json
{
  "compilerOptions": {
    "strict": true,
    "noImplicitAny": true,
    "strictNullChecks": true
  }
}
\`\`\`

## Path Aliases
Configure path aliases for cleaner imports:

\`\`\`json
{
  "paths": {
    "@/*": ["./src/*"]
  }
}
\`\`\``,
    categoryId: 'cat-3',
    tagIds: ['tag-3', 'tag-6'],
    createdAt: new Date('2024-01-18'),
    updatedAt: new Date('2024-01-22'),
  },
  {
    id: 'note-3',
    title: 'Project Ideas for 2024',
    content: `# Project Ideas

## Web Applications
1. Personal Knowledge Base (this one!)
2. Habit Tracker with visualizations
3. Recipe Manager with meal planning

## Learning Goals
- Master TypeScript generics
- Learn about micro-frontends
- Explore Web Components

## Priority: HIGH
Focus on building things that solve real problems.`,
    categoryId: 'cat-4',
    tagIds: ['tag-7', 'tag-4'],
    createdAt: new Date('2024-01-10'),
    updatedAt: new Date('2024-02-01'),
  },
  {
    id: 'note-4',
    title: 'Meeting Notes - Q1 Planning',
    content: `# Q1 Planning Meeting

**Date:** January 5, 2024
**Attendees:** Team

## Action Items
- [ ] Review previous quarter metrics
- [ ] Set OKRs for Q1
- [ ] Allocate resources for new projects

## Key Decisions
- Focus on user experience improvements
- Reduce technical debt by 20%
- Launch new feature by end of March`,
    categoryId: 'cat-1',
    tagIds: ['tag-4', 'tag-5'],
    createdAt: new Date('2024-01-05'),
    updatedAt: new Date('2024-01-05'),
  },
  {
    id: 'note-5',
    title: 'Reading List',
    content: `# Books to Read

## Technical
- Clean Architecture by Robert C. Martin
- Designing Data-Intensive Applications
- The Pragmatic Programmer

## Non-Technical
- Atomic Habits
- Deep Work
- The Psychology of Money

## Currently Reading
📖 Designing Data-Intensive Applications`,
    categoryId: 'cat-2',
    tagIds: ['tag-6'],
    createdAt: new Date('2024-01-08'),
    updatedAt: new Date('2024-01-25'),
  },
];
