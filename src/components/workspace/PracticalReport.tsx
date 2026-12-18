import React, { useMemo, useState } from 'react';
import { ClipboardList, Printer, RotateCcw } from 'lucide-react';

interface Props {
  experimentTitle: string;
  parameters: Record<string, any>;
  measurements: Record<string, any>;
}

export const PracticalReport: React.FC<Props> = ({ experimentTitle, parameters, measurements }) => {
  const [aim, setAim] = useState('');
  const [observation, setObservation] = useState('');
  const [conclusion, setConclusion] = useState('');
  const [reflection, setReflection] = useState('');
  const hasResults = Object.keys(parameters).length > 0 || Object.keys(measurements).length > 0;
  const resultRows = useMemo(() => [
    ...Object.entries(parameters).map(([key, value]) => ({ label: key, value: String(value) })),
    ...Object.entries(measurements).map(([key, value]) => ({ label: key, value: String(value) })),
  ], [parameters, measurements]);
  const reset = () => { setAim(''); setObservation(''); setConclusion(''); setReflection(''); };
  return (
    <section className="print-report mt-6 rounded-2xl border border-violet-500/20 bg-slate-900/80 p-5 sm:p-6 print:rounded-none print:border-0 print:bg-white print:text-black">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2"><ClipboardList className="h-5 w-5 text-violet-300 print:hidden"/><div><p className="text-xs font-bold uppercase tracking-wider text-violet-300 print:text-violet-700">Practical record</p><h2 className="mt-1 text-xl font-bold text-white print:text-black">Experiment report</h2></div></div>
        <div className="flex gap-2 print:hidden">
          <button onClick={reset} className="inline-flex items-center gap-2 rounded-lg border border-slate-700 px-3 py-2 text-xs text-slate-300"><RotateCcw className="h-3.5 w-3.5"/>Clear notes</button>
          <button onClick={() => window.print()} className="inline-flex items-center gap-2 rounded-lg bg-violet-500 px-3 py-2 text-xs font-bold text-white"><Printer className="h-3.5 w-3.5"/>Print / Save PDF</button>
        </div>
      </div>
      <p className="mt-2 text-sm text-slate-400 print:text-slate-700">{experimentTitle}</p>
      <div className="mt-5 grid gap-4 sm:grid-cols-2 print:grid-cols-2">
        <label className="text-xs font-semibold text-slate-300 print:text-black">Aim<textarea value={aim} onChange={e=>setAim(e.target.value)} rows={2} placeholder="What are you investigating?" className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 p-3 text-sm font-normal text-white placeholder:text-slate-500 print:border-slate-400 print:bg-white print:text-black"/></label>
        <label className="text-xs font-semibold text-slate-300 print:text-black">Observation<textarea value={observation} onChange={e=>setObservation(e.target.value)} rows={2} placeholder="Describe the pattern or result you noticed." className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 p-3 text-sm font-normal text-white placeholder:text-slate-500 print:border-slate-400 print:bg-white print:text-black"/></label>
        <label className="text-xs font-semibold text-slate-300 print:text-black">Conclusion<textarea value={conclusion} onChange={e=>setConclusion(e.target.value)} rows={2} placeholder="What does the evidence support?" className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 p-3 text-sm font-normal text-white placeholder:text-slate-500 print:border-slate-400 print:bg-white print:text-black"/></label>
        <label className="text-xs font-semibold text-slate-300 print:text-black">Reflection / sources of error<textarea value={reflection} onChange={e=>setReflection(e.target.value)} rows={2} placeholder="What could affect the result or be improved?" className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 p-3 text-sm font-normal text-white placeholder:text-slate-500 print:border-slate-400 print:bg-white print:text-black"/></label>
      </div>
      <div className="mt-5"><h3 className="text-sm font-bold text-white print:text-black">Recorded simulator data</h3>{hasResults ? <div className="mt-2 overflow-x-auto rounded-xl border border-slate-800 print:border-slate-300"><table className="w-full text-left text-xs"><thead className="bg-slate-950 text-slate-400 print:bg-slate-100 print:text-black"><tr><th className="px-3 py-2">Variable</th><th className="px-3 py-2">Recorded value</th></tr></thead><tbody>{resultRows.map((row,i)=><tr key={row.label} className="border-t border-slate-800 text-slate-300 print:border-slate-300 print:text-black"><td className="px-3 py-2 font-medium">{row.label}</td><td className="px-3 py-2 font-mono">{row.value}</td></tr>)}</tbody></table></div> : <p className="mt-2 rounded-lg border border-dashed border-slate-700 p-4 text-xs text-slate-500">Run the simulator and choose “Send results to lab record” or “Save observation” to populate this table.</p>}</div>
      <p className="mt-4 text-[11px] text-slate-500 print:text-slate-600">This report is a learning aid. Review calculations and add your own observations before submitting schoolwork.</p>
    </section>
  );
};
