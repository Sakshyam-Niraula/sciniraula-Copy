import React, { useState } from 'react';
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { LandingPage } from './components/landing/LandingPage';
import { Dashboard } from './components/dashboard/Dashboard';
import { SubjectPage } from './components/labs/SubjectPage';
import { LaboratoryWorkspace } from './components/workspace/LaboratoryWorkspace';
import { AcademicResources } from './components/resources/AcademicResources';
import { SearchModal } from './components/common/SearchModal';
import { BookmarksDrawer } from './components/common/BookmarksDrawer';
import { SubjectId, UserProgress } from './types';
import { loadUserProgress, toggleBookmarkStorage, markCompletedStorage, recordVisitedStorage } from './services/storage';

export function App() {
  const [currentView, setCurrentView] = useState<string>('landing');
  const [currentParam, setCurrentParam] = useState<any>(null);
  const [userProgress, setUserProgress] = useState<UserProgress>(loadUserProgress());
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [isBookmarksOpen, setIsBookmarksOpen] = useState<boolean>(false);
  const handleNavigate = (view: string, param?: any) => {
    setCurrentView(view); setCurrentParam(param || null); window.scrollTo({ top: 0, behavior: 'smooth' });
    if (view === 'experiment' && param) setUserProgress(recordVisitedStorage(param));
  };
  const handleToggleBookmark = (id: string) => setUserProgress(toggleBookmarkStorage(id));
  const handleMarkCompleted = (id: string) => setUserProgress(markCompletedStorage(id));
  return <div className="min-h-screen bg-[#070b14] flex flex-col selection:bg-sky-500 selection:text-slate-950">
    <Navbar currentView={currentView === 'subject' ? 'subject-' + currentParam : currentView} onNavigate={handleNavigate} bookmarkCount={userProgress.bookmarkedIds.length} onOpenSearch={() => setIsSearchOpen(true)} onOpenBookmarks={() => setIsBookmarksOpen(true)} />
    <main className="flex-1">
      {currentView === 'landing' && <LandingPage onNavigate={handleNavigate} />}
      {currentView === 'dashboard' && <Dashboard onNavigate={handleNavigate} userProgress={userProgress} onToggleBookmark={handleToggleBookmark} />}
      {currentView === 'subject' && <SubjectPage subjectId={(currentParam as SubjectId) || 'physics'} onNavigate={handleNavigate} userProgress={userProgress} onToggleBookmark={handleToggleBookmark} />}
      {currentView === 'experiment' && <LaboratoryWorkspace experimentId={currentParam || 'projectile-motion'} onNavigate={handleNavigate} userProgress={userProgress} onToggleBookmark={handleToggleBookmark} onMarkCompleted={handleMarkCompleted} />}
      {currentView === 'resources' && <AcademicResources />}
    </main>
    <Footer onNavigate={handleNavigate} />
    <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} onSelectExperiment={(id) => handleNavigate('experiment', id)} />
    <BookmarksDrawer isOpen={isBookmarksOpen} onClose={() => setIsBookmarksOpen(false)} bookmarkedIds={userProgress.bookmarkedIds} onSelectExperiment={(id) => handleNavigate('experiment', id)} onToggleBookmark={handleToggleBookmark} />
  </div>;
}
export default App;
