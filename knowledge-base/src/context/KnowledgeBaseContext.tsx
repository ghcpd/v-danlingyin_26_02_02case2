/**
 * Knowledge Base Context
 * 
 * Central state management for the entire application using React Context.
 * Handles all CRUD operations for Notes, Categories, and Tags.
 * Also manages filtering, searching, and view preferences.
 */

import React, { createContext, useContext, useReducer, useCallback, useMemo } from 'react';
import { v4 as uuidv4 } from 'uuid';
import {
  Note,
  Category,
  Tag,
  NoteFormData,
  CategoryFormData,
  TagFormData,
  NotesFilter,
  ViewMode,
  SortConfig,
  ID,
} from '../types';
import { mockNotes, mockCategories, mockTags } from '../data/mockData';

// Application State
interface AppState {
  notes: Note[];
  categories: Category[];
  tags: Tag[];
  filter: NotesFilter;
  viewMode: ViewMode;
  sortConfig: SortConfig;
}

// Action Types
type Action =
  | { type: 'ADD_NOTE'; payload: Note }
  | { type: 'UPDATE_NOTE'; payload: Note }
  | { type: 'DELETE_NOTE'; payload: ID }
  | { type: 'ADD_CATEGORY'; payload: Category }
  | { type: 'UPDATE_CATEGORY'; payload: Category }
  | { type: 'DELETE_CATEGORY'; payload: ID }
  | { type: 'ADD_TAG'; payload: Tag }
  | { type: 'UPDATE_TAG'; payload: Tag }
  | { type: 'DELETE_TAG'; payload: ID }
  | { type: 'SET_FILTER'; payload: Partial<NotesFilter> }
  | { type: 'CLEAR_FILTER' }
  | { type: 'SET_VIEW_MODE'; payload: ViewMode }
  | { type: 'SET_SORT_CONFIG'; payload: SortConfig };

// Initial State
const initialState: AppState = {
  notes: mockNotes,
  categories: mockCategories,
  tags: mockTags,
  filter: {
    searchQuery: '',
    categoryId: null,
    tagIds: [],
  },
  viewMode: 'list',
  sortConfig: {
    option: 'updatedAt',
    direction: 'desc',
  },
};

// Reducer
function appReducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'ADD_NOTE':
      return { ...state, notes: [...state.notes, action.payload] };

    case 'UPDATE_NOTE':
      return {
        ...state,
        notes: state.notes.map((note) =>
          note.id === action.payload.id ? action.payload : note
        ),
      };

    case 'DELETE_NOTE':
      return {
        ...state,
        notes: state.notes.filter((note) => note.id !== action.payload),
      };

    case 'ADD_CATEGORY':
      return { ...state, categories: [...state.categories, action.payload] };

    case 'UPDATE_CATEGORY':
      return {
        ...state,
        categories: state.categories.map((cat) =>
          cat.id === action.payload.id ? action.payload : cat
        ),
      };

    case 'DELETE_CATEGORY':
      // Also remove category from notes that reference it
      return {
        ...state,
        categories: state.categories.filter((cat) => cat.id !== action.payload),
        notes: state.notes.map((note) =>
          note.categoryId === action.payload
            ? { ...note, categoryId: null }
            : note
        ),
        filter:
          state.filter.categoryId === action.payload
            ? { ...state.filter, categoryId: null }
            : state.filter,
      };

    case 'ADD_TAG':
      return { ...state, tags: [...state.tags, action.payload] };

    case 'UPDATE_TAG':
      return {
        ...state,
        tags: state.tags.map((tag) =>
          tag.id === action.payload.id ? action.payload : tag
        ),
      };

    case 'DELETE_TAG':
      // Also remove tag from notes that reference it
      return {
        ...state,
        tags: state.tags.filter((tag) => tag.id !== action.payload),
        notes: state.notes.map((note) => ({
          ...note,
          tagIds: note.tagIds.filter((id) => id !== action.payload),
        })),
        filter: {
          ...state.filter,
          tagIds: state.filter.tagIds.filter((id) => id !== action.payload),
        },
      };

    case 'SET_FILTER':
      return { ...state, filter: { ...state.filter, ...action.payload } };

    case 'CLEAR_FILTER':
      return {
        ...state,
        filter: { searchQuery: '', categoryId: null, tagIds: [] },
      };

    case 'SET_VIEW_MODE':
      return { ...state, viewMode: action.payload };

    case 'SET_SORT_CONFIG':
      return { ...state, sortConfig: action.payload };

    default:
      return state;
  }
}

// Context Types
interface KnowledgeBaseContextType {
  // State
  notes: Note[];
  categories: Category[];
  tags: Tag[];
  filter: NotesFilter;
  viewMode: ViewMode;
  sortConfig: SortConfig;
  filteredNotes: Note[];

  // Note Actions
  addNote: (data: NoteFormData) => Note;
  updateNote: (id: ID, data: NoteFormData) => void;
  deleteNote: (id: ID) => void;
  getNote: (id: ID) => Note | undefined;

  // Category Actions
  addCategory: (data: CategoryFormData) => Category;
  updateCategory: (id: ID, data: CategoryFormData) => void;
  deleteCategory: (id: ID) => void;
  getCategory: (id: ID) => Category | undefined;

  // Tag Actions
  addTag: (data: TagFormData) => Tag;
  updateTag: (id: ID, data: TagFormData) => void;
  deleteTag: (id: ID) => void;
  getTag: (id: ID) => Tag | undefined;

  // Filter Actions
  setSearchQuery: (query: string) => void;
  setCategoryFilter: (categoryId: ID | null) => void;
  toggleTagFilter: (tagId: ID) => void;
  clearFilters: () => void;

  // View Actions
  setViewMode: (mode: ViewMode) => void;
  setSortConfig: (config: SortConfig) => void;

  // Utility functions
  getNotesCount: (categoryId?: ID) => number;
  getTagUsageCount: (tagId: ID) => number;
}

const KnowledgeBaseContext = createContext<KnowledgeBaseContextType | null>(null);

// Provider Component
export function KnowledgeBaseProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Memoized filtered and sorted notes
  const filteredNotes = useMemo(() => {
    let result = [...state.notes];

    // Filter by search query (title or content)
    if (state.filter.searchQuery) {
      const query = state.filter.searchQuery.toLowerCase();
      result = result.filter(
        (note) =>
          note.title.toLowerCase().includes(query) ||
          note.content.toLowerCase().includes(query)
      );
    }

    // Filter by category
    if (state.filter.categoryId) {
      result = result.filter((note) => note.categoryId === state.filter.categoryId);
    }

    // Filter by tags (AND logic - note must have ALL selected tags)
    if (state.filter.tagIds.length > 0) {
      result = result.filter((note) =>
        state.filter.tagIds.every((tagId) => note.tagIds.includes(tagId))
      );
    }

    // Sort notes
    result.sort((a, b) => {
      let comparison = 0;
      switch (state.sortConfig.option) {
        case 'title':
          comparison = a.title.localeCompare(b.title);
          break;
        case 'createdAt':
          comparison = new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
          break;
        case 'updatedAt':
        default:
          comparison = new Date(a.updatedAt).getTime() - new Date(b.updatedAt).getTime();
          break;
      }
      return state.sortConfig.direction === 'desc' ? -comparison : comparison;
    });

    return result;
  }, [state.notes, state.filter, state.sortConfig]);

  // Note Actions
  const addNote = useCallback((data: NoteFormData): Note => {
    const now = new Date();
    const newNote: Note = {
      id: uuidv4(),
      ...data,
      createdAt: now,
      updatedAt: now,
    };
    dispatch({ type: 'ADD_NOTE', payload: newNote });
    return newNote;
  }, []);

  const updateNote = useCallback((id: ID, data: NoteFormData) => {
    const existingNote = state.notes.find((n) => n.id === id);
    if (existingNote) {
      dispatch({
        type: 'UPDATE_NOTE',
        payload: {
          ...existingNote,
          ...data,
          updatedAt: new Date(),
        },
      });
    }
  }, [state.notes]);

  const deleteNote = useCallback((id: ID) => {
    dispatch({ type: 'DELETE_NOTE', payload: id });
  }, []);

  const getNote = useCallback(
    (id: ID) => state.notes.find((n) => n.id === id),
    [state.notes]
  );

  // Category Actions
  const addCategory = useCallback((data: CategoryFormData): Category => {
    const newCategory: Category = {
      id: uuidv4(),
      ...data,
      createdAt: new Date(),
    };
    dispatch({ type: 'ADD_CATEGORY', payload: newCategory });
    return newCategory;
  }, []);

  const updateCategory = useCallback((id: ID, data: CategoryFormData) => {
    const existingCategory = state.categories.find((c) => c.id === id);
    if (existingCategory) {
      dispatch({
        type: 'UPDATE_CATEGORY',
        payload: { ...existingCategory, ...data },
      });
    }
  }, [state.categories]);

  const deleteCategory = useCallback((id: ID) => {
    dispatch({ type: 'DELETE_CATEGORY', payload: id });
  }, []);

  const getCategory = useCallback(
    (id: ID) => state.categories.find((c) => c.id === id),
    [state.categories]
  );

  // Tag Actions
  const addTag = useCallback((data: TagFormData): Tag => {
    const newTag: Tag = {
      id: uuidv4(),
      ...data,
      createdAt: new Date(),
    };
    dispatch({ type: 'ADD_TAG', payload: newTag });
    return newTag;
  }, []);

  const updateTag = useCallback((id: ID, data: TagFormData) => {
    const existingTag = state.tags.find((t) => t.id === id);
    if (existingTag) {
      dispatch({
        type: 'UPDATE_TAG',
        payload: { ...existingTag, ...data },
      });
    }
  }, [state.tags]);

  const deleteTag = useCallback((id: ID) => {
    dispatch({ type: 'DELETE_TAG', payload: id });
  }, []);

  const getTag = useCallback(
    (id: ID) => state.tags.find((t) => t.id === id),
    [state.tags]
  );

  // Filter Actions
  const setSearchQuery = useCallback((query: string) => {
    dispatch({ type: 'SET_FILTER', payload: { searchQuery: query } });
  }, []);

  const setCategoryFilter = useCallback((categoryId: ID | null) => {
    dispatch({ type: 'SET_FILTER', payload: { categoryId } });
  }, []);

  const toggleTagFilter = useCallback((tagId: ID) => {
    const currentTags = state.filter.tagIds;
    const newTags = currentTags.includes(tagId)
      ? currentTags.filter((id) => id !== tagId)
      : [...currentTags, tagId];
    dispatch({ type: 'SET_FILTER', payload: { tagIds: newTags } });
  }, [state.filter.tagIds]);

  const clearFilters = useCallback(() => {
    dispatch({ type: 'CLEAR_FILTER' });
  }, []);

  // View Actions
  const setViewMode = useCallback((mode: ViewMode) => {
    dispatch({ type: 'SET_VIEW_MODE', payload: mode });
  }, []);

  const setSortConfig = useCallback((config: SortConfig) => {
    dispatch({ type: 'SET_SORT_CONFIG', payload: config });
  }, []);

  // Utility Functions
  const getNotesCount = useCallback(
    (categoryId?: ID) => {
      if (categoryId) {
        return state.notes.filter((n) => n.categoryId === categoryId).length;
      }
      return state.notes.length;
    },
    [state.notes]
  );

  const getTagUsageCount = useCallback(
    (tagId: ID) => state.notes.filter((n) => n.tagIds.includes(tagId)).length,
    [state.notes]
  );

  const value: KnowledgeBaseContextType = {
    notes: state.notes,
    categories: state.categories,
    tags: state.tags,
    filter: state.filter,
    viewMode: state.viewMode,
    sortConfig: state.sortConfig,
    filteredNotes,
    addNote,
    updateNote,
    deleteNote,
    getNote,
    addCategory,
    updateCategory,
    deleteCategory,
    getCategory,
    addTag,
    updateTag,
    deleteTag,
    getTag,
    setSearchQuery,
    setCategoryFilter,
    toggleTagFilter,
    clearFilters,
    setViewMode,
    setSortConfig,
    getNotesCount,
    getTagUsageCount,
  };

  return (
    <KnowledgeBaseContext.Provider value={value}>
      {children}
    </KnowledgeBaseContext.Provider>
  );
}

// Custom Hook
export function useKnowledgeBase() {
  const context = useContext(KnowledgeBaseContext);
  if (!context) {
    throw new Error('useKnowledgeBase must be used within a KnowledgeBaseProvider');
  }
  return context;
}
