import React, { useState } from 'react';
import { Experiment } from '../../types';
import { InteractiveExperimentVisual } from './InteractiveExperimentVisual';
import { BookOpen, CheckCircle2, ClipboardList, Lightbulb, FlaskConical } from 'lucide-react';

interface Props { experiment: Experiment; }

export const GuidedExperimentLab: React.FC<Props> = ({ experiment }) => {
  const [checked, setChecked] = useState<string[]>([]);
  const [observation, setObservation] = useState('');
  const [analysis, setAnalysis] = useState('');
  const [conclusion, setConclusion] = useState('');
  const toggle = (item: string) => setChecked(current => current.includes(item) ? current.filter(x => x !== item) : [...current, item]);

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-cyan-500/20 bg-gradient-to-br from-[#0b1b30] to-slate-950 p-5 sm:p-7">
        <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-cyan-300"><FlaskConical className="h-4 w-4"/> Guided laboratory workspace <span className="rounded-full border border-amber-400/30 bg-amber-400/10 px-2 py-1 text-amber-300">Guided activity</span></div>
        <h2 className="mt-3 text-2xl font-extrabold text-white">Explore: {experiment.title}</h2>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-300">{experiment.description}</p>
        <p className="mt-4 text-xs text-slate-400">NEB {experiment.grade === 'Both' ? 'Grades 11–12' : `Grade ${experiment.grade || '11–12'}`} · {experiment.curriculumUnit || 'Curriculum-aligned investigation'} · About {experiment.estimatedMinutes} minutes</p>
      </section>
      <InteractiveExperimentVisual experiment={experiment} />
      <section className="grid gap-5 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
          <div className="flex items-center gap-2 text-sm font-bold text-white"><CheckCircle2 className="h-4 w-4 text-cyan-300"/> Learning objectives</div>
          <div className="mt-4 space-y-3">{experiment.learningObjectives.map((item,index)=><label key={index} className="flex cursor-pointer items-start gap-3 text-sm text-slate-300"><input type="checkbox" checked={checked.includes(item)} onChange={()=>toggle(item)} className="mt-1 accent-cyan-400"/><span className={checked.includes(item)?'text-slate-500 line-through':''}>{item}</span></label>)}</div>
          <div className="mt-4 text-xs text-cyan-300">{checked.length} of {experiment.learningObjectives.length} objectives reviewed</div>
        </div>
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
          <div className="flex items-center gap-2 text-sm font-bold text-white"><BookOpen className="h-4 w-4 text-cyan-300"/> Theory & equations</div>
          {experiment.equations.length ? <div className="mt-4 space-y-3">{experiment.equations.map((eq,index)=><div key={index} className="rounded-xl border border-slate-800 bg-slate-950 p-3"><div className="text-xs font-bold text-cyan-300">{eq.name}</div><div className="mt-1 overflow-x-auto font-mono text-sm text-white">{eq.formula}</div><p className="mt-1 text-xs leading-5 text-slate-400">{eq.explanation}</p></div>)}</div> : <p className="mt-3 text-sm text-slate-400">Review the concepts and objectives, then record your investigation below.</p>}
        </div>
      </section>
      <section className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 sm:p-6">
        <div className="flex items-center gap-2 text-sm font-bold text-white"><ClipboardList className="h-4 w-4 text-violet-300"/> Investigation notebook</div>
        <p className="mt-1 text-xs text-slate-400">Organise your work here. Notes remain in this workspace session; print the practical record below to keep a copy.</p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <label className="text-xs font-semibold text-slate-300">Observation / data<textarea value={observation} onChange={e=>setObservation(e.target.value)} rows={5} placeholder="Record observations, readings, patterns or outputs..." className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-sm font-normal text-white placeholder:text-slate-500 focus:border-cyan-500 focus:outline-none"/></label>
          <label className="text-xs font-semibold text-slate-300">Analysis<textarea value={analysis} onChange={e=>setAnalysis(e.target.value)} rows={5} placeholder="Explain results. Include calculations or comparisons..." className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-sm font-normal text-white placeholder:text-slate-500 focus:border-cyan-500 focus:outline-none"/></label>
          <label className="text-xs font-semibold text-slate-300 sm:col-span-2">Conclusion / reflection<textarea value={conclusion} onChange={e=>setConclusion(e.target.value)} rows={3} placeholder="What did you learn? What limitations should be considered?" className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-sm font-normal text-white placeholder:text-slate-500 focus:border-cyan-500 focus:outline-none"/></label>
        </div>
      </section>
      <section className="rounded-2xl border border-amber-500/20 bg-amber-500/5 p-5">
        <div className="flex items-center gap-2 text-sm font-bold text-amber-200"><Lightbulb className="h-4 w-4"/> Model assumptions & limitations</div>
        <ul className="mt-3 space-y-2 text-xs leading-5 text-slate-300">{experiment.assumptions.map((item,index)=><li key={index}>• {item}</li>)}</ul>
        <p className="mt-3 text-[11px] text-amber-100/70">This is a guided study workspace, not a substitute for supervised laboratory procedures. Follow your teacher's instructions for physical experiments.</p>
      </section>
    </div>
  );
};
