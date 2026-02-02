/**
 * Main Application Component
 * 
 * Sets up routing and the overall application layout.
 * Uses React Router for navigation between pages.
 */

import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { KnowledgeBaseProvider } from './context/KnowledgeBaseContext';
import { Sidebar } from './components/Sidebar';
import { NotesOverview } from './pages/NotesOverview';
import { NoteEditor } from './pages/NoteEditor';
import { ManagePage } from './pages/ManagePage';
import './styles/index.css';

function App() {
  return (
    <KnowledgeBaseProvider>
      <BrowserRouter>
        <div className="app-layout">
          <Sidebar />
          <Routes>
            <Route path="/" element={<NotesOverview />} />
            <Route path="/notes/:id" element={<NoteEditor />} />
            <Route path="/manage" element={<ManagePage />} />
          </Routes>
        </div>
      </BrowserRouter>
    </KnowledgeBaseProvider>
  );
}

export default App;
