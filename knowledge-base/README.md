# Personal Knowledge Base & Notes Application

A complete, fully-functional web application for managing personal knowledge notes, built with React and TypeScript.

## 📋 Overview

This application is a lightweight personal wiki that allows users to create, organize, and browse personal knowledge notes. It features a clean, intuitive interface with powerful search and filtering capabilities.

## ✨ Features

### Core Functionality
- **Create, Edit, and Delete Notes** - Full CRUD operations for managing notes
- **Rich Content Support** - Markdown-style content with preview
- **Categorization** - Organize notes into custom categories
- **Tagging System** - Assign multiple tags to each note for flexible organization
- **Search** - Full-text search across note titles and content
- **Advanced Filtering** - Filter notes by:
  - Category (single selection)
  - Tags (multiple selection with AND logic)
  - Search query (title and content)

### User Interface
- **Notes Overview** - List and grid view options for browsing notes
- **Note Editor** - Dedicated editing workspace with:
  - Title and content fields
  - Category selection
  - Multi-tag selector
  - Timestamp metadata (created/updated)
- **Management View** - Centralized interface for managing categories and tags

### Data Management
- **In-Memory Storage** - No backend required, data persists during session
- **Mock Data** - Pre-populated with sample notes for immediate exploration
- **Instant Updates** - All changes reflect immediately in the UI

## 🏗️ Architecture

### Data Models

#### Note
```typescript
{
  id: string;
  title: string;
  content: string;
  categoryId: string;
  tagIds: string[];
  createdAt: Date;
  updatedAt: Date;
}
```

#### Category
```typescript
{
  id: string;
  name: string;
}
```

#### Tag
```typescript
{
  id: string;
  name: string;
}
```

### Project Structure
```
knowledge-base/
├── src/
│   ├── components/
│   │   ├── NotesOverview.tsx      # Main notes listing view
│   │   ├── NotesOverview.css
│   │   ├── NoteEditor.tsx         # Note creation/editing
│   │   ├── NoteEditor.css
│   │   ├── ManagementView.tsx     # Categories & tags management
│   │   └── ManagementView.css
│   ├── services/
│   │   └── DataService.ts         # Data management & operations
│   ├── types/
│   │   └── index.ts               # TypeScript type definitions
│   ├── App.tsx                    # Main application & routing
│   ├── App.css
│   └── index.css                  # Global styles
```

## 🔍 Search and Filtering Implementation

### Search Algorithm
The search functionality uses case-insensitive substring matching across both note titles and content:
```typescript
searchNotes(query: string): Note[] {
  const lowerQuery = query.toLowerCase();
  return this.notes.filter(
    note =>
      note.title.toLowerCase().includes(lowerQuery) ||
      note.content.toLowerCase().includes(lowerQuery)
  );
}
```

### Filtering Logic
Filters can be combined for precise results:
1. **Search Query** - Applied first, filters by text match
2. **Category Filter** - Narrows to notes in selected category
3. **Tag Filters** - Uses AND logic (note must have ALL selected tags)

Results are sorted by most recently updated first.

### UI Features
- **Real-time Filtering** - Results update as you type/select
- **Multi-Tag Selection** - Click tags to toggle selection
- **Visual Feedback** - Selected filters highlighted in blue
- **Results Counter** - Shows number of matching notes
- **View Toggle** - Switch between list and grid layouts

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation
```bash
cd knowledge-base
npm install
```

### Running the Application
```bash
npm run dev
```

The application will open at `http://localhost:5173`

### Building for Production
```bash
npm run build
```

## 💡 Usage Guide

### Creating a Note
1. Click "New Note" button in the overview
2. Enter a title (required)
3. Select a category (required)
4. Choose one or more tags (optional)
5. Write your content (Markdown supported)
6. Click "Save Note"

### Searching and Filtering
1. Use the search box to find notes by title or content
2. Select a category from the dropdown to filter by category
3. Click tags to filter by multiple tags (AND logic)
4. Results update in real-time
5. Toggle between list and grid views

### Managing Categories and Tags
1. Click "Manage Tags & Categories" in the navigation
2. Add new categories or tags using the input fields
3. Edit existing items by clicking "Edit"
4. Delete items with the "Delete" button
5. System warns if items are in use before deletion

### Editing Notes
1. Click any note card in the overview
2. Make your changes in the editor
3. Click "Save Note" to persist changes
4. Click "Cancel" to discard changes

### Deleting Notes
1. Click the "×" button on any note card
2. Confirm deletion in the dialog
3. Note is immediately removed

## 🎨 UI Design Philosophy

The application prioritizes **usability and information structure** over visual styling:

- **Clean Layout** - Minimalist design focuses attention on content
- **Consistent Spacing** - Uniform padding and margins for visual rhythm
- **Logical Grouping** - Related controls and information grouped together
- **Clear Hierarchy** - Font sizes and weights establish information priority
- **Accessible Colors** - High contrast for readability
- **Responsive Feedback** - Hover states and transitions provide interactivity cues

## 🔧 Technical Details

### Technology Stack
- **React 18** - UI framework
- **TypeScript** - Type safety and better developer experience
- **Vite** - Fast build tool and dev server
- **CSS3** - Styling (no external CSS frameworks)

### Key Design Decisions

1. **No External State Management** - Used React's built-in state for simplicity
2. **Service Layer Pattern** - Centralized data operations in DataService
3. **Component-Based Architecture** - Each view is a self-contained component
4. **Type Safety** - Full TypeScript coverage for reliability
5. **In-Memory Storage** - Simple session-based persistence
6. **Vanilla CSS** - No dependencies for styling, full control

### Browser Support
- Modern browsers (Chrome, Firefox, Safari, Edge)
- ES6+ features required
- No IE11 support

## 📝 Sample Data

The application includes 5 sample notes covering:
- React Hooks Best Practices
- Project Ideas for 2024
- TypeScript Tips
- Meeting Notes - Q1 Planning
- JavaScript Array Methods

Sample categories: Programming, Personal, Work, Learning
Sample tags: JavaScript, React, TypeScript, Important, Tutorial, Ideas, Research

## 🔄 Future Enhancements

Potential features for future development:
- LocalStorage persistence
- Note export (Markdown, PDF)
- Bulk operations
- Note templates
- Rich text editor
- File attachments
- Note linking
- Full-text search with highlighting
- Dark mode
- Keyboard shortcuts
- Note archiving
- Favorites/pinning

## 📄 License

This is a demonstration project created for educational purposes.

## 🙋 Support

For questions or issues, please refer to the code comments and documentation within the source files.


      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
