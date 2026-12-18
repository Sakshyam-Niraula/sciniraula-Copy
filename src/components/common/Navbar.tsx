import React, { useState } from 'react';
import { BrandLogo } from './BrandLogo';
import { Bookmark, Search, Compass, FlaskConical, Atom, Sigma, Dna, Cpu, Menu, X, Sparkles, Library, Brain, Home } from 'lucide-react';
import { SubjectId } from '../../types';

interface NavbarProps {
  currentView: string;
  onNavigate: (view: string, subParam?: any) => void;
  bookmarkCount: number;
  onOpenSearch: () => void;
  onOpenBookmarks: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  onNavigate,
  bookmarkCount,
  onOpenSearch,
  onOpenBookmarks,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const subjects: { id: SubjectId; name: string; shortName: string; icon: any; color: string }[] = [
    { id: 'physics', name: 'Physics', shortName: 'Physics', icon: Atom, color: 'text-sky-400' },
    { id: 'mathematics', name: 'Mathematics', shortName: 'Maths', icon: Sigma, color: 'text-violet-400' },
    { id: 'chemistry', name: 'Chemistry', shortName: 'Chemistry', icon: FlaskConical, color: 'text-cyan-400' },
    { id: 'biology', name: 'Biology', shortName: 'Biology', icon: Dna, color: 'text-emerald-400' },
    { id: 'computer-science', name: 'Computer Science', shortName: 'Computer', icon: Cpu, color: 'text-cyan-300' },
  ];

  const handleNav = (view: string, param?: any) => {
    onNavigate(view, param);
    setMobileMenuOpen(false);
  };

  const openMcqs = () => {
    handleNav('resources');
    window.setTimeout(() => document.getElementById('mcq-practice')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 120);
  };

  const pillBase = 'shrink-0 inline-flex items-center gap-1.5 rounded-full border px-3 py-2 text-xs font-semibold transition-all duration-200 whitespace-nowrap';
  const activePill = 'border-sky-400/40 bg-sky-400/15 text-sky-200 shadow-[0_0_18px_rgba(56,189,248,0.10)]';
  const idlePill = 'border-transparent bg-slate-900/55 text-slate-300 hover:border-slate-700 hover:bg-slate-800 hover:text-white';

  return (
    <header className="sticky top-0 z-50 w-full border-b border-sky-500/10 bg-[#070b14]/90 shadow-lg shadow-black/10 backdrop-blur-xl">
      <div className="mx-auto flex min-h-16 max-w-[1600px] items-center gap-3 px-3 sm:px-5 lg:px-6">
        <button onClick={() => handleNav('landing')} className="flex shrink-0 items-center text-left focus:outline-none">
          <BrandLogo size="md" showTagline={false} />
        </button>

        {/* Scrollable pill navigation keeps every destination reachable on laptop widths. */}
        <nav aria-label="Main navigation" className="hidden min-w-0 flex-1 items-center justify-center gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden xl:flex">
          <button onClick={() => handleNav('landing')} className={pillBase + ' ' + (currentView === 'landing' ? activePill : idlePill)}><Home className="h-3.5 w-3.5" />Home</button>
          <button onClick={() => handleNav('dashboard')} className={pillBase + ' ' + (currentView === 'dashboard' ? activePill : idlePill)}><Compass className="h-3.5 w-3.5 text-sky-400" />Dashboard</button>
          {subjects.map((sub) => {
            const Icon = sub.icon;
            const isActive = currentView === `subject-${sub.id}` || (currentView === 'experiment' && false);
            return <button key={sub.id} onClick={() => handleNav('subject', sub.id)} className={pillBase + ' ' + (isActive ? activePill : idlePill)}><Icon className={'h-3.5 w-3.5 ' + sub.color} />{sub.shortName}</button>;
          })}
          <button onClick={() => handleNav('resources')} className={pillBase + ' ' + (currentView === 'resources' ? activePill : idlePill)}><Library className="h-3.5 w-3.5 text-cyan-300" />NEB Resources</button>
          <button onClick={openMcqs} className={pillBase + ' ' + idlePill}><Brain className="h-3.5 w-3.5 text-violet-300" />MCQs</button>
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-2">
          <button onClick={onOpenSearch} className="inline-flex items-center gap-2 rounded-full border border-slate-700/70 bg-slate-900/80 p-2 text-slate-300 transition hover:border-sky-500/40 hover:text-white sm:px-3" title="Search experiments (Ctrl + K)">
            <Search className="h-4 w-4 text-sky-400" /><span className="hidden 2xl:inline text-xs text-slate-400">Search labs</span><kbd className="hidden 2xl:inline rounded border border-slate-700 bg-slate-800 px-1.5 py-0.5 text-[10px]">⌘K</kbd>
          </button>
          <button onClick={onOpenBookmarks} className="relative rounded-full border border-slate-700/70 bg-slate-900/80 p-2 text-slate-300 transition hover:border-sky-500/40 hover:text-white" title="Saved experiments">
            <Bookmark className="h-4 w-4 text-amber-400" />
            {bookmarkCount > 0 && <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-sky-500 px-1 text-[10px] font-bold text-slate-950">{bookmarkCount}</span>}
          </button>
          <button onClick={() => handleNav('experiment', 'projectile-motion')} className="hidden shrink-0 items-center gap-1.5 rounded-full bg-gradient-to-r from-sky-500 to-blue-600 px-3.5 py-2 text-xs font-bold text-white shadow-lg shadow-sky-500/20 transition hover:brightness-110 sm:inline-flex">
            <Sparkles className="h-3.5 w-3.5 text-cyan-100" /><span className="hidden 2xl:inline">Launch Lab</span><span className="2xl:hidden">Lab</span>
          </button>
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'} aria-expanded={mobileMenuOpen} className="rounded-full border border-slate-700 bg-slate-900 p-2 text-slate-300 hover:text-white xl:hidden">
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && <div className="border-t border-sky-500/10 bg-[#0b1120] px-3 pb-4 pt-3 xl:hidden">
        <nav aria-label="Mobile navigation" className="flex flex-wrap gap-2">
          <button onClick={() => handleNav('landing')} className={pillBase + ' ' + idlePill}><Home className="h-4 w-4" />Home</button>
          <button onClick={() => handleNav('dashboard')} className={pillBase + ' ' + idlePill}><Compass className="h-4 w-4 text-sky-400" />Dashboard</button>
          {subjects.map((sub) => { const Icon = sub.icon; return <button key={sub.id} onClick={() => handleNav('subject', sub.id)} className={pillBase + ' ' + idlePill}><Icon className={'h-4 w-4 ' + sub.color} />{sub.name} Lab</button>; })}
          <button onClick={() => handleNav('resources')} className={pillBase + ' ' + idlePill}><Library className="h-4 w-4 text-cyan-300" />NEB Resources</button>
          <button onClick={openMcqs} className={pillBase + ' ' + idlePill}><Brain className="h-4 w-4 text-violet-300" />MCQ Practice</button>
          <button onClick={() => handleNav('experiment', 'projectile-motion')} className={pillBase + ' border-sky-500/30 bg-sky-500/15 text-sky-200'}><Sparkles className="h-4 w-4" />Launch Lab</button>
        </nav>
      </div>}
    </header>
  );
};
