import React, { useMemo, useState } from 'react';
import { NEB_MCQ_BANK } from '../../data/nebMcqBank';
import { Brain, CheckCircle2, RotateCcw } from 'lucide-react';

export const MCQPractice: React.FC = () => {
  const [grade, setGrade] = useState<11 | 12>(11);
  const [subject, setSubject] = useState('Physics');
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const subjects = useMemo(() => NEB_MCQ_BANK.filter(set => set.grade === grade).map(set => set.subject), [grade]);
  const active = NEB_MCQ_BANK.find(set => set.grade === grade && set.subject === subject) || NEB_MCQ_BANK.find(set => set.grade === grade);
  const score = active?.questions.filter((question, index) => answers[index] === question.answer).length || 0;

  const changeGrade = (value: 11 | 12) => {
    setGrade(value);
    const next = NEB_MCQ_BANK.find(set => set.grade === value);
    if (next) setSubject(next.subject);
    setAnswers({});
    setSubmitted(false);
  };
  const reset = () => { setAnswers({}); setSubmitted(false); };

  return <section id="mcq-practice" className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
    <div className="rounded-2xl border border-violet-400/20 bg-gradient-to-br from-[#11152d] to-[#0a1020] p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div><div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-violet-300"><Brain className="h-4 w-4"/> NEB revision</div><h2 className="mt-2 text-2xl font-bold text-white">MCQ Practice Studio</h2><p className="mt-2 text-sm text-slate-400">Original SciNiraula revision questions with instant explanations.</p></div>
        <span className="rounded-full border border-violet-400/20 bg-violet-400/10 px-3 py-1.5 text-xs text-violet-200">{NEB_MCQ_BANK.length} subject-grade sets</span>
      </div>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <label className="text-xs font-semibold text-slate-400">GRADE<select value={grade} onChange={e=>changeGrade(Number(e.target.value) as 11 | 12)} className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-3 text-sm text-white"><option value={11}>Grade 11</option><option value={12}>Grade 12</option></select></label>
        <label className="text-xs font-semibold text-slate-400">SUBJECT<select value={active?.subject || subject} onChange={e=>{setSubject(e.target.value);reset();}} className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-3 text-sm text-white">{subjects.map(s=><option key={s} value={s}>{s}</option>)}</select></label>
      </div>
      {active && <div className="mt-5 space-y-4">{active.questions.map((question,index)=><div key={question.q} className="rounded-xl border border-slate-800 bg-slate-950/70 p-4">
        <p className="text-sm font-semibold text-white">{index+1}. {question.q}</p>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">{question.options.map((option,optionIndex)=><label key={option} className={'flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2.5 text-sm '+(answers[index]===optionIndex?'border-violet-400 bg-violet-400/10 text-white':'border-slate-800 text-slate-300 hover:border-slate-600')}>
          <input type="radio" name={'mcq-studio-'+grade+'-'+active.subject+'-'+index} checked={answers[index]===optionIndex} onChange={()=>{setAnswers(current=>({...current,[index]:optionIndex}));setSubmitted(false);}} className="accent-violet-400"/>{option}
        </label>)}</div>
        {submitted && <div className="mt-3 rounded-lg bg-slate-900 p-3 text-xs leading-5 text-slate-300"><span className="font-bold text-cyan-300">Correct answer: {question.options[question.answer]}.</span> {question.explanation}</div>}
      </div>)}</div>}
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <button disabled={!active || Object.keys(answers).length!==active.questions.length} onClick={()=>setSubmitted(true)} className="rounded-lg bg-violet-500 px-4 py-2.5 text-xs font-bold text-white disabled:cursor-not-allowed disabled:opacity-40">Check answers</button>
        <button onClick={reset} className="inline-flex items-center gap-2 rounded-lg border border-slate-700 px-4 py-2.5 text-xs font-semibold text-slate-300"><RotateCcw className="h-3.5 w-3.5"/>Reset quiz</button>
        {submitted && <span className="inline-flex items-center gap-2 text-sm font-bold text-white"><CheckCircle2 className="h-4 w-4 text-emerald-400"/>Score: {score}/{active?.questions.length}</span>}
      </div>
    </div>
  </section>;
};
