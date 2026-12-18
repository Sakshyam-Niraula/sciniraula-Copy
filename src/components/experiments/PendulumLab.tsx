import React, { useMemo, useState } from 'react';
import { Activity, RotateCcw } from 'lucide-react';

interface Props { onUpdateTelemetry?: (parameters: Record<string, any>, measurements: Record<string, any>) => void; onOpenAssistant?: () => void; }

export const PendulumLab: React.FC<Props> = ({ onUpdateTelemetry }) => {
  const [length, setLength] = useState(0.75);
  const [gravity, setGravity] = useState(9.81);
  const [angle, setAngle] = useState(10);
  const [trials, setTrials] = useState(10);
  const [recorded, setRecorded] = useState<number[]>([]);
  const [observations, setObservations] = useState<{ length: number; period: number; periodSquared: number }[]>([]);
  const period = useMemo(() => 2 * Math.PI * Math.sqrt(length / gravity), [length, gravity]);
  const totalTime = period * trials;
  const theoreticalTime = totalTime;
  const measuredTime = recorded.length ? recorded.reduce((a,b)=>a+b,0)/recorded.length : null;
  const pushTelemetry = () => onUpdateTelemetry?.({ length, gravity, initialAngle: angle, oscillations: trials }, { theoreticalPeriod: period, theoreticalTime, measuredTime });
  const reset = () => { setLength(0.75); setGravity(9.81); setAngle(10); setTrials(10); setRecorded([]); setObservations([]); };
  const bobX = 180 + Math.sin(angle * Math.PI / 180) * 115;
  const bobY = 45 + Math.cos(angle * Math.PI / 180) * 115;
  return <div className="space-y-5">
    <section className="rounded-2xl border border-sky-500/20 bg-slate-900/80 p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3"><div><div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-300"><Activity className="h-4 w-4"/> Physics • Grade 11</div><h2 className="mt-2 text-2xl font-extrabold text-white">Simple Pendulum Investigation</h2><p className="mt-2 max-w-2xl text-sm text-slate-400">Change the pendulum length, gravity and starting angle. Observe the model and investigate how the period depends on length.</p></div><button onClick={reset} className="inline-flex items-center gap-2 rounded-lg border border-slate-700 px-3 py-2 text-xs text-slate-300 hover:border-sky-400"><RotateCcw className="h-3.5 w-3.5"/>Reset</button></div>
      <div className="mt-6 grid gap-5 lg:grid-cols-[1fr_1fr]">
        <div className="rounded-xl border border-slate-800 bg-slate-950 p-4">
          <div className="mb-2 text-xs font-semibold text-slate-400">Pendulum model • schematic, not to scale</div>
          <svg viewBox="0 0 360 205" role="img" aria-label="Schematic pendulum at selected angle" className="w-full">
            <line x1="120" y1="18" x2="240" y2="18" stroke="#64748b" strokeWidth="5" strokeLinecap="round"/>
            <circle cx="180" cy="45" r="5" fill="#e2e8f0"/>
            <line x1="180" y1="45" x2={bobX} y2={bobY} stroke="#38bdf8" strokeWidth="3"/>
            <circle cx={bobX} cy={bobY} r="14" fill="#0ea5e9" stroke="#bae6fd" strokeWidth="3"/>
            <line x1="180" y1="45" x2="180" y2="178" stroke="#475569" strokeDasharray="4 5"/>
            <path d="M180 90 A45 45 0 0 0 188 89" fill="none" stroke="#a78bfa" strokeWidth="2"/>
            <text x="180" y="198" fill="#94a3b8" textAnchor="middle" fontSize="10">Pivot and bob illustration</text>
          </svg>
          <div className="mt-3 grid grid-cols-2 gap-2"><div className="rounded-lg bg-slate-900 p-3"><div className="text-[10px] uppercase text-slate-500">Period (T)</div><div className="mt-1 font-mono text-xl font-bold text-cyan-300">{period.toFixed(3)} s</div></div><div className="rounded-lg bg-slate-900 p-3"><div className="text-[10px] uppercase text-slate-500">Frequency (f)</div><div className="mt-1 font-mono text-xl font-bold text-cyan-300">{(1/period).toFixed(3)} Hz</div></div></div>
        </div>
        <div className="space-y-4">
          <label className="block text-xs font-semibold text-slate-300">String length: <span className="text-cyan-300">{length.toFixed(2)} m</span><input className="mt-2 w-full accent-sky-400" type="range" min="0.2" max="2" step="0.05" value={length} onChange={e=>setLength(Number(e.target.value))}/></label>
          <label className="block text-xs font-semibold text-slate-300">Gravitational acceleration: <span className="text-cyan-300">{gravity.toFixed(2)} m/s²</span><input className="mt-2 w-full accent-sky-400" type="range" min="1.6" max="24.8" step="0.01" value={gravity} onChange={e=>setGravity(Number(e.target.value))}/></label>
          <label className="block text-xs font-semibold text-slate-300">Initial angle: <span className="text-cyan-300">{angle}°</span><input className="mt-2 w-full accent-sky-400" type="range" min="2" max="30" step="1" value={angle} onChange={e=>setAngle(Number(e.target.value))}/></label>
          <label className="block text-xs font-semibold text-slate-300">Oscillations to time: <span className="text-cyan-300">{trials}</span><input className="mt-2 w-full accent-sky-400" type="range" min="5" max="30" step="1" value={trials} onChange={e=>setTrials(Number(e.target.value))}/></label>
          <div className="rounded-xl border border-sky-500/20 bg-sky-500/5 p-4"><div className="text-xs font-bold text-sky-300">Predicted time for {trials} oscillations</div><div className="mt-1 text-2xl font-black text-white">{theoreticalTime.toFixed(2)} s</div><p className="mt-1 text-[11px] leading-5 text-slate-400">Model assumes a light string, point bob, negligible friction and a small initial angle.</p></div>
          <div className="grid gap-2 sm:grid-cols-2"><button onClick={() => setObservations(rows => [...rows, { length, period, periodSquared: period * period }])} className="w-full rounded-xl border border-sky-500/40 px-4 py-3 text-sm font-bold text-sky-200 hover:bg-sky-500/10">Record this trial</button><button onClick={pushTelemetry} className="w-full rounded-xl bg-sky-500 px-4 py-3 text-sm font-bold text-slate-950 hover:bg-sky-400">Send measurements to lab record</button></div>
        </div>
      </div>
    </section>
    <section className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5"><div className="flex flex-wrap items-center justify-between gap-2"><h3 className="font-bold text-white">Observation table</h3><span className="text-xs text-slate-500">{observations.length} recorded trial(s)</span></div><div className="mt-3 overflow-x-auto"><table className="w-full text-left text-xs"><thead className="text-slate-400"><tr><th className="p-2">Trial</th><th className="p-2">Length (m)</th><th className="p-2">Period T (s)</th><th className="p-2">T² (s²)</th></tr></thead><tbody>{observations.map((o,i)=><tr key={i} className="border-t border-slate-800 text-slate-300"><td className="p-2">{i+1}</td><td className="p-2 font-mono">{o.length.toFixed(2)}</td><td className="p-2 font-mono">{o.period.toFixed(3)}</td><td className="p-2 font-mono">{o.periodSquared.toFixed(3)}</td></tr>)}</tbody></table>{observations.length===0&&<p className="p-3 text-xs text-slate-500">Adjust the string length and record several trials to compare T² with L.</p>}</div></section>
    <section className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5"><h3 className="font-bold text-white">Investigation notes</h3><div className="mt-3 grid gap-3 sm:grid-cols-2"><div className="rounded-xl bg-slate-950 p-4"><div className="text-xs text-sky-300">Working equation</div><p className="mt-2 font-mono text-sm text-white">T = 2π √(L / g)</p><p className="mt-2 text-xs text-slate-400">For small oscillations, period increases with the square root of length.</p></div><div className="rounded-xl bg-slate-950 p-4"><div className="text-xs text-sky-300">Try this</div><p className="mt-2 text-sm text-slate-300">Double the string length. Does the period double, or does it increase by a smaller factor?</p><p className="mt-2 text-xs text-slate-500">Compare your results while keeping gravity unchanged.</p></div></div><p className="mt-3 text-[11px] text-slate-500">This is a mathematical simulation. A real practical should be performed only with normal school-lab supervision.</p></section>
  </div>;
};
