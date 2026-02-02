import { useState } from 'react';
import type { Note } from './types';
import { NotesOverview } from './components/NotesOverview';
import { NoteEditor } from './components/NoteEditor';
import { ManagementView } from './components/ManagementView';
import './App.css';

type View = 'overview' | 'editor' | 'management';

function App() {
  const [currentView, setCurrentView] = useState<View>('overview');
  const [selectedNote, setSelectedNote] = useState<Note | null>(null);

  const handleSelectNote = (note: Note) => {
    setSelectedNote(note);
    setCurrentView('editor');
  };

  const handleCreateNote = () => {
    setSelectedNote(null);
    setCurrentView('editor');
  };

  const handleSaveNote = () => {
    setCurrentView('overview');
    setSelectedNote(null);
  };

  const handleCancelEdit = () => {
    setCurrentView('overview');
    setSelectedNote(null);
  };

  const handleManageCategories = () => {
    setCurrentView('management');
  };

  const handleBackToOverview = () => {
    setCurrentView('overview');
  };

  return (
    <div className="app">
      <nav className="app-nav">
        <div className="nav-brand">📚 Knowledge Base</div>
        <div className="nav-links">
          <button
            className={currentView === 'overview' ? 'active' : ''}
            onClick={handleBackToOverview}
          >
            Notes
          </button>
          <button
            className={currentView === 'management' ? 'active' : ''}
            onClick={handleManageCategories}
          >
            Manage Tags & Categories
          </button>
        </div>
      </nav>

      <main className="app-content">
        {currentView === 'overview' && (
          <NotesOverview
            onSelectNote={handleSelectNote}
            onCreateNote={handleCreateNote}
          />
        )}

        {currentView === 'editor' && (
          <NoteEditor
            note={selectedNote}
            onSave={handleSaveNote}
            onCancel={handleCancelEdit}
          />
        )}

        {currentView === 'management' && (
          <ManagementView onBack={handleBackToOverview} />
        )}
      </main>
    </div>
  );
}

export default App;
