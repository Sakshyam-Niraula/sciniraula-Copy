import React, { useState } from 'react';
import { LABORATORIES, EXPERIMENTS } from '../../data/laboratories';
import { SubjectId, UserProgress } from '../../types';
import { ArrowLeft, Play, Bookmark, CheckCircle, Atom, Sigma, FlaskConical, Dna, Cpu, Clock, Target, ShieldCheck, BookOpen } from 'lucide-react';

interface SubjectPageProps {
  subjectId: SubjectId;
  onNavigate: (view: string, subParam?: any) => void;
  userProgress: UserProgress;
  onToggleBookmark: (id: string) => void;
}

export const SubjectPage: React.FC<SubjectPageProps> = ({
  subjectId,
  onNavigate,
  userProgress,
  onToggleBookmark,
}) => {
  const [filterDifficulty, setFilterDifficulty] = useState<string>('all');
  const [filterGrade, setFilterGrade] = useState<'all' | '11' | '12'>('all');
  const [showRecordGuide, setShowRecordGuide] = useState(false);

  const lab = LABORATORIES.find((l) => l.id === subjectId) || LABORATORIES[0];
  const experiments = EXPERIMENTS.filter((e) => e.subjectId === subjectId);
  const activeCount = experiments.filter((e) => e.status === 'active').length;
  const upcomingCount = experiments.filter((e) => e.status === 'upcoming').length;

  const filtered = experiments.filter((e) => {
    if (filterDifficulty !== 'all' && e.difficulty !== filterDifficulty) return false;
    if (filterGrade !== 'all' && e.grade !== undefined && e.grade !== 'Both' && String(e.grade) !== filterGrade) return false;
    return true;
  });

  const getSubjectIcon = (sub: SubjectId) => {
    switch (sub) {
      case 'physics': return Atom;
      case 'mathematics': return Sigma;
      case 'chemistry': return FlaskConical;
      case 'biology': return Dna;
      case 'computer-science': return Cpu;
    }
  };

  const Icon = getSubjectIcon(lab.id);

  return (
    <div className="min-h-screen bg-[#070b14] py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Top Breadcrumb */}
      <button
        onClick={() => onNavigate('dashboard')}
        className="mb-6 inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Return to Dashboard</span>
      </button>

      {/* Hero Banner for Subject */}
      <div className={`mb-10 p-8 rounded-3xl bg-gradient-to-br ${lab.gradient} border border-sky-500/20 shadow-2xl relative overflow-hidden`}>
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900/60 border border-slate-700/60 text-xs font-semibold text-white mb-3">
              <Icon className="w-4 h-4" style={{ color: lab.accentColor }} />
              <span>NEB Grade 11 &amp; 12 Laboratory</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-2">
              {lab.name}
            </h1>
            <p className="text-sky-300 font-medium text-sm mb-3">{lab.tagline}</p>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {lab.description}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 text-center min-w-[120px]">
              <div className="text-2xl font-mono-num font-bold text-white">{activeCount}</div>
              <div className="text-[11px] text-slate-400">Active Workspaces</div>
            </div>
            <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 text-center min-w-[120px]">
              <div className="text-2xl font-mono-num font-bold text-slate-400">{upcomingCount}</div>
              <div className="text-[11px] text-slate-400">Roadmap Labs</div>
            </div>
          </div>
        </div>
      </div>

      <div className="mb-6">
        <button onClick={() => setShowRecordGuide((value) => !value)} aria-expanded={showRecordGuide} className="inline-flex items-center gap-2 rounded-xl border border-sky-500/20 bg-slate-900/70 px-4 py-2.5 text-xs font-semibold text-sky-300 hover:border-sky-400/50">
          <BookOpen className="h-4 w-4" /> {showRecordGuide ? 'Hide' : 'Open'} NEB practical record guide
        </button>
        {showRecordGuide && <div className="mt-3 rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
          <h3 className="text-sm font-bold text-white">Practical record structure</h3>
          <p className="mt-1 text-xs text-slate-400">Use this structure for lab experiments, computer practicals and project work. Follow your teacher’s subject-specific instructions.</p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ['01 • Objective', 'State what you are investigating or building.'],
              ['02 • Materials / setup', 'List apparatus, software, tools or datasets.'],
              ['03 • Method', 'Record the procedure or steps in order.'],
              ['04 • Observation', 'Write readings, outputs, screenshots or findings.'],
              ['05 • Analysis', 'Show calculations, tables, graphs or debugging notes.'],
              ['06 • Conclusion', 'Explain what the results demonstrate.'],
              ['07 • Errors / precautions', 'Note limitations, safety and ways to improve accuracy.'],
              ['08 • Viva / reflection', 'Prepare to explain the objective, method and result.'],
            ].map(([heading, detail]) => <div key={heading} className="rounded-xl border border-slate-800 bg-slate-950 p-3"><div className="text-xs font-bold text-cyan-300">{heading}</div><p className="mt-1 text-[11px] leading-5 text-slate-400">{detail}</p></div>)}
          </div>
        </div>}
      </div>

      {/* Experiment Filtering */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <span>Experiment Catalogue</span>
          <span className="text-xs font-mono font-normal text-slate-400">({filtered.length})</span>
        </h2>

        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-400">Grade:</span>
          <select value={filterGrade} onChange={(e) => setFilterGrade(e.target.value as 'all' | '11' | '12')} className="px-3 py-1.5 bg-slate-900 border border-slate-800 rounded-lg text-xs text-white focus:outline-none focus:border-sky-500">
            <option value="all">All Grades</option><option value="11">Grade 11</option><option value="12">Grade 12</option>
          </select>
          <span className="text-xs text-slate-400">Difficulty:</span>
          <select
            value={filterDifficulty}
            onChange={(e) => setFilterDifficulty(e.target.value)}
            className="px-3 py-1.5 bg-slate-900 border border-slate-800 rounded-lg text-xs text-white focus:outline-none focus:border-sky-500"
          >
            <option value="all">All Levels</option>
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
          </select>
        </div>
      </div>

      {/* Experiments List */}
      <div className="space-y-6">
        {filtered.map((exp) => {
          const isBookmarked = userProgress.bookmarkedIds.includes(exp.id);
          const isCompleted = userProgress.completedExperimentIds.includes(exp.id);

          return (
            <div
              key={exp.id}
              className="p-6 rounded-2xl lab-card border border-slate-800 hover:border-sky-500/30 transition-all flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6"
            >
              <div className="max-w-3xl space-y-3">
                <div className="flex items-center gap-3">
                  <span className={`text-[10px] font-mono px-2 py-0.5 rounded font-semibold ${
                    exp.difficulty === 'Beginner'
                      ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                      : exp.difficulty === 'Intermediate'
                      ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                      : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                  }`}>
                    {exp.difficulty}
                  </span>
                  {exp.grade && <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-sky-500/10 text-sky-300 border border-sky-500/20">{exp.grade === 'Both' ? 'Grades 11–12' : 'Grade ' + exp.grade}</span>}
                  <span className="text-xs font-mono text-slate-400 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    ~{exp.estimatedMinutes} mins
                  </span>
                  {isCompleted && (
                    <span className="text-xs text-emerald-400 flex items-center gap-1 font-semibold">
                      <CheckCircle className="w-3.5 h-3.5" />
                      Completed
                    </span>
                  )}
                </div>

                <h3 className="text-xl font-bold text-white">{exp.title}</h3>
                <p className="text-xs text-slate-300 leading-relaxed">{exp.description}</p>
                {exp.curriculumUnit && <p className="text-[10px] font-semibold uppercase tracking-wider text-cyan-400">NEB area: {exp.curriculumUnit}</p>}

                {/* Learning Objectives */}
                <div className="space-y-1 pt-1">
                  <div className="text-[11px] font-semibold text-sky-400 uppercase tracking-wider flex items-center gap-1.5">
                    <Target className="w-3.5 h-3.5" />
                    <span>Learning Objectives:</span>
                  </div>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-[11px] text-slate-400">
                    {exp.learningObjectives.slice(0, 2).map((obj, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <span className="text-sky-400 mt-0.5">•</span>
                        <span>{obj}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex sm:flex-col items-center gap-3 w-full lg:w-auto justify-end">
                {exp.status === 'active' ? (
                  <button
                    onClick={() => onNavigate('experiment', exp.id)}
                    className="w-full sm:w-auto px-6 py-2.5 rounded-xl font-semibold text-xs bg-sky-500 hover:bg-sky-400 text-slate-950 transition-colors flex items-center justify-center gap-2 shadow-lg shadow-sky-500/20"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>Enter Workspace</span>
                  </button>
                ) : (
                  <button onClick={() => onNavigate("experiment", exp.id)} className="w-full sm:w-auto px-6 py-2.5 rounded-xl font-semibold text-xs bg-sky-500 hover:bg-sky-400 text-slate-950 transition-colors flex items-center justify-center gap-2"><Play className="w-3.5 h-3.5 fill-current"/><span>Enter Workspace</span></button>
                )}

                <button
                  onClick={() => onToggleBookmark(exp.id)}
                  className={`p-2 rounded-xl border transition-colors flex items-center gap-1.5 text-xs ${
                    isBookmarked
                      ? 'border-amber-500/40 bg-amber-500/10 text-amber-400'
                      : 'border-slate-800 bg-slate-900 text-slate-400 hover:text-white'
                  }`}
                >
                  <Bookmark className="w-4 h-4 fill-current" />
                  <span className="hidden sm:inline">{isBookmarked ? 'Saved' : 'Save'}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
