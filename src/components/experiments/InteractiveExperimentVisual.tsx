import React, { useEffect, useMemo, useState } from 'react';
import { Play, Pause, RotateCcw, Activity, SlidersHorizontal } from 'lucide-react';
import { Experiment } from '../../types';

interface Props { experiment: Experiment; }

export const InteractiveExperimentVisual: React.FC<Props> = ({ experiment }) => {
  const [value, setValue] = useState(50);
  const [playing, setPlaying] = useState(true);
  const [showLabels, setShowLabels] = useState(true);
  const id = experiment.id.toLowerCase();
  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => setValue(current => current >= 100 ? 0 : current + 2), 180);
    return () => window.clearInterval(timer);
  }, [playing]);
  const kind = useMemo(() => {
    if (/pendulum|simple-harmonic/.test(id)) return 'pendulum';
    if (/wave/.test(id)) return 'wave';
    if (/ohms-law/.test(id)) return 'circuit';
    if (/optics|lens/.test(id)) return 'lens';
    if (/titration/.test(id)) return 'titration';
    if (/electrochemistry/.test(id)) return 'cell';
    if (/reaction-rate/.test(id)) return 'rate';
    if (/microscopy|plant-cell|cell-explorer/.test(id)) return 'cellbio';
    if (/osmosis/.test(id)) return 'osmosis';
    if (/mitosis/.test(id)) return 'mitosis';
    if (/plant-anatomy/.test(id)) return 'anatomy';
    if (/ecology/.test(id)) return 'ecology';
    if (/genetics|dna/.test(id)) return 'genetics';
    if (/statistics/.test(id)) return 'statistics';
    if (/probability/.test(id)) return 'probability';
    if (/calculus|function/.test(id)) return 'graph';
    if (/bonding/.test(id)) return 'bonding';
    if (/computer/.test(id)) return 'computer';
    return experiment.subjectId === 'chemistry' ? 'chemistry' : experiment.subjectId === 'biology' ? 'cellbio' : experiment.subjectId === 'mathematics' ? 'graph' : 'physics';
  }, [id, experiment.subjectId]);

  const titles: Record<string, string> = {
    pendulum: 'Oscillation model', wave: 'Wave interference model', circuit: 'Voltage–current circuit', lens: 'Convex lens ray diagram',
    titration: 'Virtual titration apparatus', cell: 'Electrochemical cell model', rate: 'Reaction-rate comparison',
    cellbio: 'Microscope specimen explorer', osmosis: 'Osmosis model', mitosis: 'Cell-division sequence',
    anatomy: 'Plant tissue cross-section', ecology: 'Quadrat sampling field', genetics: 'Inheritance model',
    statistics: 'Data distribution visualiser', probability: 'Probability trial visualiser', graph: 'Live function plot',
    bonding: 'Molecular bonding model', computer: 'Digital logic workspace', chemistry: 'Molecular model', physics: 'Physics concept model'
  };
  const descriptions: Record<string, string> = {
    pendulum: 'Change the starting displacement and observe how the bob moves about its equilibrium position.',
    wave: 'Adjust the wavelength to compare wave spacing and the resulting interference pattern.',
    circuit: 'Change the voltage setting and observe the corresponding current for a fixed resistance.',
    lens: 'Move the object and follow the principal rays to understand image formation.',
    titration: 'Explore the burette, flask and indicator endpoint as a schematic learning model.',
    cell: 'Follow electron flow through an idealised electrochemical cell.',
    rate: 'Compare how changing a model condition affects the relative reaction-rate curve.',
    cellbio: 'Select and inspect the main structures in a simplified educational specimen.',
    osmosis: 'Change the concentration difference and observe the direction of water movement.',
    mitosis: 'Step through the main phases of cell division.',
    anatomy: 'Compare the organised tissue regions in a simplified plant section.',
    ecology: 'Change sample effort and compare the organisms counted in a quadrat.',
    genetics: 'Explore how two alleles combine in a simplified inheritance cross.',
    statistics: 'Change the dataset spread and compare the distribution.',
    probability: 'Run repeatable virtual trials and compare observed outcomes.',
    graph: 'Change a parameter and watch the plotted curve update.',
    bonding: 'Explore a simplified molecular structure and shared electron region.',
    computer: 'Toggle logic inputs and inspect the resulting output.',
    chemistry: 'Explore a schematic molecular arrangement.',
    physics: 'Adjust the model setting and inspect the resulting physical system.'
  };

  const angle = 12 + value * 0.56;
  const current = (value / 100) * 2;
  const phase = Math.floor(value / 20);
  const output = value > 50 ? 1 : 0;

  const drawing = () => {
    switch (kind) {
      case 'pendulum':
        return <><path d="M350 35 L350 60" stroke="#94a3b8" strokeWidth="5"/><path d={`M350 60 L${350 + Math.sin((playing ? value : 50) / 100 * Math.PI) * 150} ${60 + Math.cos((playing ? value : 50) / 100 * Math.PI) * 220}`} stroke="#38bdf8" strokeWidth="4"/><circle cx={350 + Math.sin((playing ? value : 50) / 100 * Math.PI) * 150} cy={60 + Math.cos((playing ? value : 50) / 100 * Math.PI) * 220} r="22" fill="#0ea5e9" stroke="#bae6fd" strokeWidth="4"/><path d="M200 280 Q350 330 500 280" fill="none" stroke="#64748b" strokeDasharray="6 7"/><circle cx="350" cy="60" r="7" fill="#e2e8f0"/>{showLabels && <><text x="365" y="80" fill="#cbd5e1" fontSize="14">Pivot</text><text x="510" y="285" fill="#cbd5e1" fontSize="14">Equilibrium arc</text></>}</>;
      case 'wave':
        return <>{[0,1,2].map((n)=><path key={n} d={Array.from({length:101},(_,i)=>{const x=35+i*6.3;const y=150+Math.sin((i/100*4*Math.PI)+(value/100*Math.PI*2)+n*0.8)*((n===2)?55:30);return `${i===0?'M':'L'}${x} ${y}`;}).join(' ')} fill="none" stroke={['#38bdf8','#a78bfa','#34d399'][n]} strokeWidth={n===2?4:2.5}/>) }{showLabels&&<text x="35" y="45" fill="#cbd5e1" fontSize="15">Superposition of waves</text>}</>;
      case 'circuit':
        return <><path d="M160 100 H260 M440 100 H540 V280 H160 V100" stroke="#94a3b8" strokeWidth="5" fill="none"/><path d="M260 100 v-25 h45 v50 h45 v-50 h45 v50 h45 v-25" stroke="#fbbf24" strokeWidth="4" fill="none"/><circle cx="160" cy="190" r="35" fill="#0f172a" stroke="#38bdf8" strokeWidth="4"/><text x="160" y="196" textAnchor="middle" fill="#e0f2fe" fontSize="18">V</text><path d="M190 280 l20 -12 l-20 -12 l20 -12" fill="none" stroke="#34d399" strokeWidth="4"/>{showLabels&&<><text x="350" y="55" textAnchor="middle" fill="#fbbf24" fontSize="16">Resistor</text><text x="160" y="245" textAnchor="middle" fill="#cbd5e1" fontSize="14">Source</text><text x="350" y="320" textAnchor="middle" fill="#34d399" fontSize="15">I = {current.toFixed(2)} A (illustrative)</text></>}</>;
      case 'lens':
        return <><path d="M350 35 Q285 180 350 325 Q415 180 350 35" fill="#38bdf8" fillOpacity=".16" stroke="#7dd3fc" strokeWidth="5"/><path d="M40 180 H660" stroke="#64748b" strokeDasharray="6 6"/><path d="M110 180 L350 180 L560 95 M110 180 L350 180 L560 265" stroke="#fbbf24" strokeWidth="3" fill="none"/><path d="M110 180 L110 105 L90 125 M110 105 L130 125" stroke="#34d399" strokeWidth="4" fill="none"/><path d="M560 95 L560 265" stroke="#34d399" strokeWidth="4"/>{showLabels&&<><text x="350" y="25" textAnchor="middle" fill="#bae6fd" fontSize="15">Convex lens</text><text x="110" y="85" fill="#cbd5e1" fontSize="14">Object</text><text x="570" y="185" fill="#cbd5e1" fontSize="14">Image</text></>}</>;
      case 'titration':
        return <><path d="M300 35 H400 M350 35 V205" stroke="#cbd5e1" strokeWidth="7"/><path d="M330 205 H370 L370 225" stroke="#cbd5e1" strokeWidth="5" fill="none"/><path d="M320 225 Q350 245 380 225" fill="none" stroke="#38bdf8" strokeWidth="4"/><path d="M250 240 L450 240 L425 315 Q350 345 275 315 Z" fill="#a78bfa" fillOpacity=".18" stroke="#c4b5fd" strokeWidth="4"/><path d="M275 285 Q350 300 425 285" stroke="#c084fc" strokeWidth="3" fill="none"/>{showLabels&&<><text x="410" y="100" fill="#cbd5e1" fontSize="14">Burette</text><text x="455" y="280" fill="#cbd5e1" fontSize="14">Conical flask</text><text x="350" y="375" textAnchor="middle" fill="#c4b5fd" fontSize="14">Schematic only · supervised practical</text></>}</>;
      case 'cell':
        return <><rect x="130" y="70" width="180" height="235" rx="20" fill="#0f766e" fillOpacity=".18" stroke="#2dd4bf" strokeWidth="4"/><rect x="390" y="70" width="180" height="235" rx="20" fill="#7c3aed" fillOpacity=".16" stroke="#a78bfa" strokeWidth="4"/><path d="M310 185 H390" stroke="#fbbf24" strokeWidth="8"/><path d="M350 170 l20 15 -20 15" fill="none" stroke="#fbbf24" strokeWidth="5"/><path d="M220 70 V45 H480 V70" fill="none" stroke="#38bdf8" strokeWidth="4"/>{showLabels&&<><text x="220" y="185" textAnchor="middle" fill="#99f6e4" fontSize="18">Anode</text><text x="480" y="185" textAnchor="middle" fill="#ddd6fe" fontSize="18">Cathode</text><text x="350" y="35" textAnchor="middle" fill="#bae6fd" fontSize="14">Electron flow →</text><text x="350" y="340" textAnchor="middle" fill="#cbd5e1" fontSize="13">Salt bridge and half-cells (schematic)</text></>}</>;
      case 'rate':
      case 'statistics':
      case 'graph':
      case 'probability':
        return <><path d="M55 35 V310 H650" stroke="#64748b" strokeWidth="2" fill="none"/>{Array.from({length:9},(_,i)=><path key={i} d={`M55 ${65+i*30} H650`} stroke="#334155" strokeDasharray="3 7"/>)}
          {kind==='statistics' ? Array.from({length:9},(_,i)=><rect key={i} x={95+i*58} y={280-(Math.max(5,80-Math.abs(i-4)*15)*(value/65))} width="34" height={Math.max(5,80-Math.abs(i-4)*15)*(value/65)} rx="5" fill="#a78bfa"/>) :
          kind==='probability' ? Array.from({length:8},(_,i)=><rect key={i} x={110+i*65} y={285-((i*17+value*3)%80)} width="35" height={((i*17+value*3)%80)} rx="5" fill={i%2?'#38bdf8':'#34d399'}/>) :
          <path d={Array.from({length:100},(_,i)=>{const x=60+i*5.8;const t=i/99;const y=kind==='rate'?290-(1-Math.exp(-t*(1+value/25)))*220:290-(0.5+0.4*Math.sin(t*6.28))*value*2.1;return `${i?'L':'M'}${x} ${y}`;}).join(' ')} fill="none" stroke="#38bdf8" strokeWidth="4"/>}
          {showLabels&&<text x="350" y="25" textAnchor="middle" fill="#cbd5e1" fontSize="15">{kind==='statistics'?'Frequency distribution':kind==='probability'?'Repeated sample outcomes':kind==='rate'?'Illustrative concentration / time trend':'Function y = f(x)'}</text>}</>;
      case 'osmosis':
        return <><rect x="110" y="80" width="530" height="230" rx="18" fill="#0f172a" stroke="#64748b" strokeWidth="3"/><path d="M375 85 V305" stroke="#38bdf8" strokeWidth="5" strokeDasharray="8 6"/>{Array.from({length:12},(_,i)=><circle key={i} cx={150+(i*37)%190} cy={115+(i*47)%160} r="7" fill="#38bdf8"/>) }{Array.from({length:Math.max(3,Math.round(value/5))},(_,i)=><circle key={i} cx={420+(i*41)%190} cy={120+(i*37)%150} r="7" fill="#fbbf24"/>) }<path d="M320 195 H430 M415 180 L430 195 L415 210" stroke="#34d399" strokeWidth="5" fill="none"/>{showLabels&&<><text x="220" y="65" textAnchor="middle" fill="#bae6fd" fontSize="15">More dilute</text><text x="505" y="65" textAnchor="middle" fill="#fde68a" fontSize="15">More concentrated</text><text x="375" y="340" textAnchor="middle" fill="#cbd5e1" fontSize="14">Water movement across a selectively permeable membrane</text></>}</>;
      case 'mitosis':
        return <>{['Interphase','Prophase','Metaphase','Anaphase','Telophase'].map((name,i)=><g key={name} transform={`translate(${75+i*135},175)`}><circle r="48" fill="#0f766e" fillOpacity=".18" stroke={phase===i?'#34d399':'#64748b'} strokeWidth={phase===i?5:2}/>{i<2?<circle r="20" fill="#a78bfa" fillOpacity=".65"/>:i===2?<path d="M-25 -20 L25 20 M-25 20 L25 -20 M0 -30 V30" stroke="#c4b5fd" strokeWidth="4"/>:i===3?<path d="M-25 0 L0 -20 L25 0 M-25 0 L0 20 L25 0" stroke="#c4b5fd" strokeWidth="4" fill="none"/>:<><circle cx="-18" r="15" fill="#a78bfa"/><circle cx="18" r="15" fill="#a78bfa"/></>}<text y="75" textAnchor="middle" fill="#cbd5e1" fontSize="12">{name}</text></g>)}</>;
      case 'anatomy':
      case 'cellbio':
        return <><ellipse cx="350" cy="180" rx="245" ry="125" fill="#10b981" fillOpacity=".10" stroke="#34d399" strokeWidth="5"/><ellipse cx="350" cy="180" rx="215" ry="100" fill="none" stroke="#6ee7b7" strokeWidth="2"/><ellipse cx="315" cy="170" rx="45" ry="35" fill="#8b5cf6" fillOpacity=".65" stroke="#c4b5fd" strokeWidth="3"/>{Array.from({length:8},(_,i)=><ellipse key={i} cx={180+(i*67)%340} cy={115+(i*39)%125} rx="18" ry="9" fill="#fbbf24" fillOpacity=".65"/>) }{showLabels&&<><text x="315" y="175" textAnchor="middle" fill="white" fontSize="13">Nucleus</text><text x="350" y="330" textAnchor="middle" fill="#a7f3d0" fontSize="14">Illustrative cell / tissue structure</text></>}</>;
      case 'ecology':
        return <><rect x="125" y="55" width="450" height="260" fill="#14532d" fillOpacity=".25" stroke="#86efac" strokeWidth="5"/>{[1,2,3].map(i=><path key={i} d={`M${125+i*112} 55 V315 M125 ${55+i*65} H575`} stroke="#86efac" strokeWidth="2"/>) }{Array.from({length:Math.round(5+value/4)},(_,i)=><g key={i} transform={`translate(${150+(i*71)%390},${80+(i*43)%210})`}><path d="M0 0 q-18 -25 -22 -5 q10 18 22 5 q18 -25 22 -5 q-10 18 -22 5" fill="#4ade80"/><path d="M0 0 V20" stroke="#bbf7d0" strokeWidth="2"/></g>)}{showLabels&&<text x="350" y="350" textAnchor="middle" fill="#bbf7d0" fontSize="14">Sample quadrat · plants are illustrative</text>}</>;
      case 'genetics':
        return <><path d="M270 45 C500 100 200 250 430 315 M430 45 C200 100 500 250 270 315" fill="none" stroke="#38bdf8" strokeWidth="8"/>{Array.from({length:8},(_,i)=><path key={i} d={`M${285+(i%2)*35} ${65+i*34} L${415-(i%2)*35} ${65+i*34}`} stroke="#fbbf24" strokeWidth="4"/>)}<rect x="80" y="95" width="110" height="65" rx="12" fill="#0f172a" stroke="#a78bfa" strokeWidth="2"/><rect x="510" y="95" width="110" height="65" rx="12" fill="#0f172a" stroke="#a78bfa" strokeWidth="2"/><text x="135" y="135" fill="#ddd6fe" textAnchor="middle" fontSize="22">A</text><text x="565" y="135" fill="#ddd6fe" textAnchor="middle" fontSize="22">a</text>{showLabels&&<text x="350" y="365" fill="#cbd5e1" textAnchor="middle" fontSize="14">DNA double helix · allele model</text>}</>;
      case 'bonding':
      case 'chemistry':
        return <><circle cx="265" cy="180" r="68" fill="#0ea5e9" fillOpacity=".25" stroke="#7dd3fc" strokeWidth="4"/><circle cx="435" cy="180" r="68" fill="#a78bfa" fillOpacity=".25" stroke="#c4b5fd" strokeWidth="4"/><ellipse cx="350" cy="180" rx="72" ry="34" fill="#fbbf24" fillOpacity=".35" stroke="#fbbf24" strokeDasharray="5 5" strokeWidth="2"/>{showLabels&&<><text x="265" y="185" textAnchor="middle" fill="white" fontSize="20">A</text><text x="435" y="185" textAnchor="middle" fill="white" fontSize="20">B</text><text x="350" y="250" textAnchor="middle" fill="#fde68a" fontSize="14">Shared electron region</text></>}</>;
      case 'computer':
        return <><rect x="120" y="75" width="170" height="75" rx="12" fill="#0f172a" stroke="#38bdf8" strokeWidth="3"/><rect x="410" y="75" width="170" height="75" rx="12" fill="#0f172a" stroke="#38bdf8" strokeWidth="3"/><path d="M290 112 H410 M350 112 V210" stroke="#94a3b8" strokeWidth="4"/><rect x="270" y="210" width="160" height="80" rx="14" fill="#164e63" stroke="#67e8f9" strokeWidth="3"/><text x="205" y="120" fill="#bae6fd" textAnchor="middle" fontSize="24">A = {output}</text><text x="495" y="120" fill="#bae6fd" textAnchor="middle" fontSize="24">B = {value>35?1:0}</text><text x="350" y="258" fill="white" textAnchor="middle" fontSize="22">OUT = {output & (value>35?1:0)}</text>{showLabels&&<text x="350" y="340" fill="#cbd5e1" textAnchor="middle" fontSize="14">Logic-gate input/output illustration</text>}</>;
      default:
        return <><path d="M70 280 Q180 40 350 180 T630 80" fill="none" stroke="#38bdf8" strokeWidth="5"/><circle cx={350} cy={180-value/3} r="12" fill="#fbbf24"/><path d="M70 310 H650 M70 35 V310" stroke="#64748b" strokeWidth="2"/>{showLabels&&<text x="350" y="25" fill="#cbd5e1" textAnchor="middle" fontSize="15">Interactive concept illustration</text>}</>;
    }
  };

  return (
    <section className="overflow-hidden rounded-2xl border border-cyan-500/20 bg-[#080f1e] shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-slate-900/80 px-4 py-3">
        <div className="flex items-center gap-2"><Activity className="h-4 w-4 text-cyan-300"/><div><div className="text-sm font-bold text-white">{titles[kind]}</div><div className="text-[11px] text-slate-400">Interactive visual model · {experiment.curriculumUnit || experiment.subjectId}</div></div></div>
        <div className="flex gap-2"><button onClick={()=>setPlaying(v=>!v)} className="rounded-lg border border-slate-700 px-3 py-1.5 text-xs text-slate-200 hover:border-cyan-400">{playing?<Pause className="mr-1 inline h-3 w-3"/>:<Play className="mr-1 inline h-3 w-3"/>}{playing?'Pause':'Play'}</button><button onClick={()=>{setValue(50);setPlaying(true);}} className="rounded-lg border border-slate-700 px-3 py-1.5 text-xs text-slate-200 hover:border-cyan-400"><RotateCcw className="mr-1 inline h-3 w-3"/>Reset</button></div>
      </div>
      <div className="grid gap-4 p-4 lg:grid-cols-[minmax(0,1fr)_230px]">
        <div className="rounded-xl border border-slate-800 bg-[#060b15] p-2">
          <svg viewBox="0 0 700 390" role="img" aria-label={titles[kind]} className="h-auto min-h-[220px] w-full">{drawing()}</svg>
          <div className="flex flex-wrap items-center justify-between gap-2 px-2 pb-1 text-[10px] text-slate-500"><span>Conceptual diagram · not experimental measurement data</span><button onClick={()=>setShowLabels(v=>!v)} className="underline decoration-dotted underline-offset-2">{showLabels?'Hide labels':'Show labels'}</button></div>
        </div>
        <div className="space-y-4">
          <div><div className="flex items-center gap-2 text-xs font-bold text-cyan-200"><SlidersHorizontal className="h-3.5 w-3.5"/> Model control</div><input aria-label="Model parameter" type="range" min="0" max="100" value={value} onChange={e=>setValue(Number(e.target.value))} className="mt-3 w-full accent-cyan-400"/><div className="mt-1 flex justify-between text-[10px] text-slate-500"><span>Low</span><span>{value}%</span><span>High</span></div></div>
          <div className="rounded-xl border border-cyan-500/20 bg-cyan-500/5 p-3"><div className="text-[10px] font-bold uppercase tracking-wider text-cyan-300">Live model reading</div><div className="mt-2 text-xl font-black text-white tabular-nums">{kind==='circuit'?current.toFixed(2)+' A':kind==='pendulum'?angle.toFixed(0)+'°':kind==='mitosis'?['Interphase','Prophase','Metaphase','Anaphase','Telophase'][phase]:'Parameter '+value}</div><p className="mt-1 text-[11px] leading-5 text-slate-400">{descriptions[kind]}</p></div>
          <p className="text-[10px] leading-4 text-slate-500">This simplified visual supports concept learning. Real practical work, where applicable, must follow teacher instructions and appropriate laboratory supervision.</p>
        </div>
      </div>
    </section>
  );
};
