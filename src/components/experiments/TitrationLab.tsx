import React, { useMemo, useState } from 'react';
import { FlaskConical, RotateCcw } from 'lucide-react';

interface Props { onUpdateTelemetry?: (parameters: Record<string, any>, measurements: Record<string, any>) => void; onOpenAssistant?: () => void; }
export const TitrationLab: React.FC<Props> = ({ onUpdateTelemetry }) => {
  const [added, setAdded] = useState(25);
  const [acidConcentration, setAcidConcentration] = useState(0.1);
  const [baseConcentration, setBaseConcentration] = useState(0.1);
  const [readings, setReadings] = useState<{ volume: number; pH: number }[]>([]);
  const acidVolume = 25;
  const pH = useMemo(() => {
    const acidMoles = acidConcentration * acidVolume / 1000;
    const baseMoles = baseConcentration * added / 1000;
    const totalVolume = (acidVolume + added) / 1000;
    const excess = acidMoles - baseMoles;
    if (Math.abs(excess) < 1e-10) return 7;
    if (excess > 0) return -Math.log10(excess / totalVolume);
    return 14 + Math.log10((-excess) / totalVolume);
  }, [added, acidConcentration, baseConcentration]);
  const equivalenceVolume = acidConcentration * acidVolume / baseConcentration;
  const points = Array.from({length: 61}, (_,i) => {
    const v = i * 1.5;
    const acid = acidConcentration * acidVolume / 1000;
    const base = baseConcentration * v / 1000;
    const excess = acid - base;
    const total = (acidVolume + v) / 1000;
    const y = Math.abs(excess) < 1e-10 ? 7 : excess > 0 ? -Math.log10(excess/total) : 14 + Math.log10((-excess)/total);
    return {x: 35 + v/90*310, y: 155 - Math.max(0,Math.min(14,y))/14*130};
  });
  const path = points.map((p,i)=>`${i?'L':'M'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
  const reset = () => {setAdded(25);setAcidConcentration(0.1);setBaseConcentration(0.1);setReadings([]);};
  return <div className="space-y-5">
    <section className="rounded-2xl border border-cyan-500/20 bg-slate-900/80 p-5 sm:p-6">
      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-300"><FlaskConical className="h-4 w-4"/> Chemistry • Grade 11</div>
      <div className="mt-2 flex flex-wrap items-start justify-between gap-3"><div><h2 className="text-2xl font-extrabold text-white">Acid–Base Titration Simulator</h2><p className="mt-2 max-w-2xl text-sm text-slate-400">Model a strong acid–strong base neutralisation. Adjust concentrations and added base volume to inspect pH and the equivalence point.</p></div><button onClick={reset} className="inline-flex items-center gap-2 rounded-lg border border-slate-700 px-3 py-2 text-xs text-slate-300"><RotateCcw className="h-3.5 w-3.5"/>Reset</button></div>
      <div className="mt-6 grid gap-5 lg:grid-cols-2">
        <div className="space-y-4">
          <label className="block text-xs font-semibold text-slate-300">Acid concentration (HCl): <span className="text-cyan-300">{acidConcentration.toFixed(2)} mol/L</span><input className="mt-2 w-full accent-cyan-400" type="range" min="0.05" max="0.2" step="0.01" value={acidConcentration} onChange={e=>setAcidConcentration(Number(e.target.value))}/></label>
          <label className="block text-xs font-semibold text-slate-300">Base concentration (NaOH): <span className="text-cyan-300">{baseConcentration.toFixed(2)} mol/L</span><input className="mt-2 w-full accent-cyan-400" type="range" min="0.05" max="0.2" step="0.01" value={baseConcentration} onChange={e=>setBaseConcentration(Number(e.target.value))}/></label>
          <label className="block text-xs font-semibold text-slate-300">Base volume added: <span className="text-cyan-300">{added.toFixed(1)} mL</span><input className="mt-2 w-full accent-cyan-400" type="range" min="0" max="90" step="0.5" value={added} onChange={e=>setAdded(Number(e.target.value))}/></label>
          <div className="grid grid-cols-2 gap-3"><div className="rounded-xl bg-slate-950 p-4"><div className="text-[10px] uppercase text-slate-500">Current pH</div><div className="mt-1 text-3xl font-black text-white">{pH.toFixed(2)}</div></div><div className="rounded-xl bg-slate-950 p-4"><div className="text-[10px] uppercase text-slate-500">Equivalence volume</div><div className="mt-1 text-2xl font-black text-cyan-300">{equivalenceVolume.toFixed(1)} mL</div></div></div>
          <div className="rounded-xl border border-cyan-500/20 bg-cyan-500/5 p-4"><div className="text-xs font-bold text-cyan-300">Current model interpretation</div><p className="mt-1 text-sm text-slate-300">{Math.abs(added-equivalenceVolume)<0.3?'At the equivalence point: acid and base moles are approximately equal.':added<equivalenceVolume?'Acid is in excess, so the solution is acidic.':'Base is in excess, so the solution is basic.'}</p><button onClick={()=>onUpdateTelemetry?.({acidConcentration,baseConcentration,acidVolume,baseVolumeAdded:added},{pH,equivalenceVolume})} className="mt-3 w-full rounded-lg bg-cyan-400 px-3 py-2.5 text-xs font-bold text-slate-950">Send results to lab record</button></div>
        </div>
        <div className="rounded-xl border border-slate-800 bg-slate-950 p-4"><div className="text-xs font-semibold text-slate-300">Model titration curve</div><svg viewBox="0 0 370 190" className="mt-3 w-full" role="img" aria-label="Calculated pH against added base volume"><line x1="35" y1="25" x2="35" y2="155" stroke="#64748b"/><line x1="35" y1="155" x2="345" y2="155" stroke="#64748b"/>{[0,7,14].map(v=><g key={v}><line x1="35" y1={155-v/14*130} x2="345" y2={155-v/14*130} stroke="#334155" strokeDasharray="3 4"/><text x="25" y={159-v/14*130} fill="#94a3b8" textAnchor="end" fontSize="10">{v}</text></g>)}<path d={path} fill="none" stroke="#22d3ee" strokeWidth="3" strokeLinejoin="round"/><line x1={35+equivalenceVolume/90*310} y1="25" x2={35+equivalenceVolume/90*310} y2="155" stroke="#a78bfa" strokeDasharray="4 4"/><circle cx={35+added/90*310} cy={155-pH/14*130} r="5" fill="#fbbf24" stroke="#fff" strokeWidth="1.5"/><text x="190" y="180" fill="#94a3b8" textAnchor="middle" fontSize="10">Base added (mL)</text><text x="9" y="18" fill="#94a3b8" fontSize="10">pH</text></svg><div className="mt-2 flex flex-wrap gap-4 text-[10px] text-slate-400"><span><span className="mr-1 inline-block h-2 w-2 rounded-full bg-cyan-400"/>Calculated curve</span><span><span className="mr-1 inline-block h-2 w-2 rounded-full bg-violet-400"/>Equivalence volume</span><span><span className="mr-1 inline-block h-2 w-2 rounded-full bg-amber-400"/>Current point</span></div><p className="mt-3 text-[11px] leading-5 text-slate-500">Idealised calculation for a strong acid and strong base at approximately 25°C. Activity effects and indicator colour are not modelled.</p></div>
      </div>
      <div className="mt-5 rounded-xl border border-slate-800 bg-slate-950 p-4"><div className="flex items-center justify-between"><h3 className="text-sm font-bold text-white">Recorded pH readings</h3><span className="text-xs text-slate-500">{readings.length} point(s)</span></div><div className="mt-2 overflow-x-auto"><table className="w-full text-left text-xs"><thead className="text-slate-400"><tr><th className="p-2">Reading</th><th className="p-2">Base added (mL)</th><th className="p-2">Calculated pH</th></tr></thead><tbody>{readings.map((r,i)=><tr key={i} className="border-t border-slate-800 text-slate-300"><td className="p-2">{i+1}</td><td className="p-2 font-mono">{r.volume.toFixed(1)}</td><td className="p-2 font-mono">{r.pH.toFixed(2)}</td></tr>)}</tbody></table>{readings.length===0&&<p className="p-2 text-xs text-slate-500">Move the volume slider and record points to build a table across the curve.</p>}</div></div>
    </section>
    <section className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5"><h3 className="font-bold text-white">Concept check</h3><p className="mt-2 text-sm text-slate-300">At the equivalence point for this strong acid–strong base model, why is the pH approximately 7?</p><p className="mt-2 text-xs text-slate-500">Because equal stoichiometric amounts of HCl and NaOH have reacted to form water and a neutral salt in the ideal model.</p><p className="mt-3 text-[11px] text-amber-300">This is a digital model, not instructions for carrying out a chemical procedure. Real laboratory work requires teacher supervision and approved school-lab safety procedures.</p></section>
  </div>;
};
