import React, { useMemo, useState } from 'react';
import { Binary, Code2, Cpu, Database, Globe, Network, ShieldCheck } from 'lucide-react';

type LabTab = 'systems' | 'number' | 'logic' | 'programming' | 'web' | 'database' | 'network' | 'security';
type Gate = 'AND' | 'OR' | 'XOR' | 'XNOR' | 'NAND' | 'NOR' | 'NOT';
type Base = 2 | 8 | 10 | 16;

const SAMPLE_STUDENTS = [
  { id: 1, name: 'Aarav', grade: 11, score: 82 },
  { id: 2, name: 'Mira', grade: 12, score: 91 },
  { id: 3, name: 'Samir', grade: 11, score: 76 },
  { id: 4, name: 'Nisha', grade: 12, score: 88 },
];

const TAB_ITEMS: { id: LabTab; label: string; grade: string; icon: React.ElementType }[] = [
  { id: 'systems', label: 'Computer systems', grade: 'Grade 11', icon: Cpu },
  { id: 'number', label: 'Number systems', grade: 'Grade 11', icon: Binary },
  { id: 'logic', label: 'Logic gates', grade: 'Grade 11', icon: ShieldCheck },
  { id: 'programming', label: 'Programming', grade: 'Grades 11–12', icon: Code2 },
  { id: 'web', label: 'Web technology', grade: 'Grades 11–12', icon: Globe },
  { id: 'database', label: 'Database', grade: 'Grade 12', icon: Database },
  { id: 'network', label: 'Networking', grade: 'Grade 12', icon: Network },
  { id: 'security', label: 'Digital safety', grade: 'Grade 11', icon: ShieldCheck },
];

export const ComputerScienceLab: React.FC = () => {
  const [tab, setTab] = useState<LabTab>('number');
  const [base, setBase] = useState<Base>(10);
  const [numberInput, setNumberInput] = useState('42');
  const [binaryA, setBinaryA] = useState('1010');
  const [binaryB, setBinaryB] = useState('0011');
  const [gate, setGate] = useState<Gate>('AND');
  const [inputA, setInputA] = useState(false);
  const [inputB, setInputB] = useState(true);
  const [showAlgorithm, setShowAlgorithm] = useState(false);
  const [htmlCode, setHtmlCode] = useState('<main>\n  <h1>Hello, SciNiraula!</h1>\n  <p>My first web page.</p>\n  <button>Explore</button>\n</main>\n<style>\n  body { font-family: Arial; padding: 24px; }\n  h1 { color: #0284c7; }\n  button { padding: 8px 14px; border: 0; border-radius: 8px; background: #0284c7; color: white; }\n</style>');
  const [sqlView, setSqlView] = useState<'all' | 'grade11' | 'average'>('all');

  const parsedNumber = useMemo(() => {
    const trimmed = numberInput.trim();
    if (!trimmed) return null;
    const validPattern: Record<Base, RegExp> = {
      2: /^[01]+$/,
      8: /^[0-7]+$/,
      10: /^\d+$/,
      16: /^[0-9a-f]+$/i,
    };
    if (!validPattern[base].test(trimmed)) return null;
    const value = Number.parseInt(trimmed, base);
    return Number.isSafeInteger(value) ? value : null;
  }, [numberInput, base]);

  const gateResult = (() => {
    if (gate === 'NOT') return !inputA;
    if (gate === 'AND') return inputA && inputB;
    if (gate === 'OR') return inputA || inputB;
    if (gate === 'XOR') return inputA !== inputB;
    if (gate === 'XNOR') return inputA === inputB;
    if (gate === 'NAND') return !(inputA && inputB);
    return !(inputA || inputB);
  })();

  const visibleStudents = sqlView === 'grade11'
    ? SAMPLE_STUDENTS.filter((student) => student.grade === 11)
    : SAMPLE_STUDENTS;
  const averageScore = SAMPLE_STUDENTS.reduce((sum, student) => sum + student.score, 0) / SAMPLE_STUDENTS.length;
  const sqlText = sqlView === 'grade11'
    ? 'SELECT * FROM students WHERE grade = 11;'
    : sqlView === 'average'
      ? 'SELECT AVG(score) FROM students;'
      : 'SELECT * FROM students;';

  const previewDocument = `<!doctype html><html><head><meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline';"><meta name="viewport" content="width=device-width, initial-scale=1"></head><body>${htmlCode}</body></html>`;

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-sky-500/20 bg-gradient-to-br from-sky-950/70 via-slate-900 to-indigo-950/50 p-6 sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-sky-400/20 bg-sky-400/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-sky-300">
              <Cpu className="h-3.5 w-3.5" /> NEB Computer Science • Com.231 / Com.232
            </div>
            <h2 className="text-2xl font-extrabold text-white sm:text-3xl">Computer Science Practice Studio</h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-300">Explore computer systems, number conversion, Boolean logic, algorithms, web development, databases and networking through guided interactive tasks.</p>
          </div>
          <div className="rounded-xl border border-slate-700 bg-slate-950/70 px-4 py-3 text-center">
            <div className="text-2xl font-bold text-white">8</div>
            <div className="text-[10px] uppercase tracking-wider text-slate-400">Practice modules</div>
          </div>
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2">
        {TAB_ITEMS.map((item) => {
          const Icon = item.icon;
          return <button key={item.id} onClick={() => setTab(item.id)} className={`inline-flex shrink-0 items-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-semibold transition-colors ${tab === item.id ? 'border-sky-400 bg-sky-500 text-slate-950' : 'border-slate-800 bg-slate-900 text-slate-300 hover:border-slate-600'}`}>
            <Icon className="h-4 w-4" /><span>{item.label}<span className="ml-1.5 text-[9px] opacity-70">{item.grade}</span></span>
          </button>;
        })}
      </div>

      {tab === 'systems' && <section className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 sm:p-6">
        <h3 className="text-lg font-bold text-white">Computer system: IPO model</h3>
        <p className="mt-1 text-sm text-slate-400">Explore how a computer receives data, processes it, stores it and presents information.</p>
        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-4">
          {[
            ['INPUT', 'Keyboard, mouse, scanner', 'Data enters the system.'],
            ['PROCESS', 'CPU • ALU • Control Unit', 'Instructions are processed.'],
            ['STORAGE', 'RAM • SSD • HDD', 'Data and results are stored.'],
            ['OUTPUT', 'Monitor • printer • speaker', 'Information is presented.'],
          ].map(([name, devices, detail], index) => <div key={name} className="rounded-xl border border-sky-500/20 bg-slate-950 p-4">
            <div className="text-xs font-extrabold tracking-widest text-sky-300">{String(index + 1).padStart(2, '0')} / {name}</div>
            <div className="mt-3 text-sm font-semibold text-white">{devices}</div>
            <p className="mt-2 text-xs leading-5 text-slate-400">{detail}</p>
          </div>)}
        </div>
        <div className="mt-5 rounded-xl border border-slate-800 bg-slate-950/70 p-4 text-sm text-slate-300">
          <strong>Quick check:</strong> Which CPU component performs arithmetic and logical operations? <span className="font-semibold text-sky-300">The ALU (Arithmetic Logic Unit).</span>
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-800 bg-slate-950 p-4"><div className="text-xs font-bold text-sky-300">Operating system tasks</div><p className="mt-2 text-xs leading-5 text-slate-400">Manage files and folders, memory, processes, devices, user accounts and system resources. Compare GUI-based systems with open-source operating systems such as Linux.</p></div>
          <div className="rounded-xl border border-slate-800 bg-slate-950 p-4"><div className="text-xs font-bold text-sky-300">Application package practice</div><p className="mt-2 text-xs leading-5 text-slate-400">Use a word processor for a formatted report, a spreadsheet for formulas and charts, and presentation software to communicate findings.</p></div>
        </div>
      </section>}

      {tab === 'number' && <section className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 sm:p-6">
        <h3 className="text-lg font-bold text-white">Number-system converter</h3>
        <p className="mt-1 text-sm text-slate-400">Convert a non-negative whole number between binary, octal, decimal and hexadecimal.</p>
        <div className="mt-5 grid gap-4 sm:grid-cols-[1fr_180px]">
          <label className="text-xs font-semibold text-slate-300">Enter value
            <input value={numberInput} onChange={(event) => setNumberInput(event.target.value)} inputMode="text" className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 font-mono text-lg text-white outline-none focus:border-sky-400" placeholder="Enter a whole number" />
          </label>
          <label className="text-xs font-semibold text-slate-300">Input base
            <select value={base} onChange={(event) => setBase(Number(event.target.value) as Base)} className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-3 text-sm text-white">
              <option value={2}>Binary (2)</option><option value={8}>Octal (8)</option><option value={10}>Decimal (10)</option><option value={16}>Hexadecimal (16)</option>
            </select>
          </label>
        </div>
        {parsedNumber === null ? <p className="mt-3 text-sm text-amber-300">Enter a valid whole number for the selected base.</p> : <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {([{label:'Binary',radix:2},{label:'Octal',radix:8},{label:'Decimal',radix:10},{label:'Hexadecimal',radix:16}] as const).map((item) => <div key={item.radix} className="rounded-xl border border-slate-800 bg-slate-950 p-4">
            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">{item.label}</div>
            <div className="mt-2 break-all font-mono text-lg font-bold text-cyan-300">{parsedNumber.toString(item.radix).toUpperCase()}</div>
          </div>)}
        </div>}
      </section>}

      {tab === 'number' && (
        <div className="mt-5 rounded-xl border border-slate-800 bg-slate-950 p-4">
          <h4 className="text-sm font-bold text-white">Binary addition and complements</h4>
          <p className="mt-1 text-xs text-slate-400">Try binary addition and inspect the one’s and two’s complement of the first value.</p>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <label className="text-xs text-slate-300">Binary A<input value={binaryA} onChange={(event) => setBinaryA(event.target.value)} className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-900 p-2 font-mono text-white" /></label>
            <label className="text-xs text-slate-300">Binary B<input value={binaryB} onChange={(event) => setBinaryB(event.target.value)} className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-900 p-2 font-mono text-white" /></label>
          </div>
          {/^[01]+$/.test(binaryA) && /^[01]+$/.test(binaryB) ? <div className="mt-3 grid gap-2 text-xs sm:grid-cols-3">
            <div className="rounded-lg bg-slate-900 p-3"><span className="text-slate-400">A + B</span><div className="mt-1 font-mono font-bold text-cyan-300">{(Number.parseInt(binaryA, 2) + Number.parseInt(binaryB, 2)).toString(2)}</div></div>
            <div className="rounded-lg bg-slate-900 p-3"><span className="text-slate-400">One’s complement of A</span><div className="mt-1 font-mono font-bold text-cyan-300">{binaryA.replace(/[01]/g, (bit) => bit === '0' ? '1' : '0')}</div></div>
            <div className="rounded-lg bg-slate-900 p-3"><span className="text-slate-400">Two’s complement of A</span><div className="mt-1 font-mono font-bold text-cyan-300">{((2 ** binaryA.length) - Number.parseInt(binaryA, 2)) % (2 ** binaryA.length)).toString(2).padStart(binaryA.length, '0')}</div></div>
          </div> : <p className="mt-2 text-xs text-amber-300">Use only 0 and 1 in the binary inputs.</p>}
        </div>
      )}
      {tab === 'logic' && <section className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 sm:p-6">
        <h3 className="text-lg font-bold text-white">Boolean logic gate simulator</h3>
        <p className="mt-1 text-sm text-slate-400">Change the inputs and observe the output of common logic gates.</p>
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          <label className="text-xs font-semibold text-slate-300">Gate
            <select value={gate} onChange={(event) => setGate(event.target.value as Gate)} className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-3 text-white">
              {(['AND','OR','XOR','XNOR','NAND','NOR','NOT'] as Gate[]).map((value) => <option key={value}>{value}</option>)}
            </select>
          </label>
          <button onClick={() => setInputA((value) => !value)} className="rounded-xl border border-slate-700 bg-slate-950 p-4 text-left">
            <span className="block text-xs text-slate-400">Input A</span><span className="mt-1 block text-2xl font-bold text-white">{Number(inputA)}</span><span className="text-[10px] text-sky-300">Click to toggle</span>
          </button>
          <button onClick={() => setInputB((value) => !value)} disabled={gate === 'NOT'} className="rounded-xl border border-slate-700 bg-slate-950 p-4 text-left disabled:opacity-40">
            <span className="block text-xs text-slate-400">Input B</span><span className="mt-1 block text-2xl font-bold text-white">{Number(inputB)}</span><span className="text-[10px] text-sky-300">Click to toggle</span>
          </button>
        </div>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-sky-400/30 bg-sky-500/10 p-5">
          <div><div className="text-xs font-bold uppercase tracking-wider text-sky-300">Output • {gate}</div><div className="mt-1 text-sm text-slate-300">Boolean result</div></div>
          <div className="text-4xl font-black text-white">{Number(gateResult)}</div>
        </div>
        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[300px] text-left text-sm"><thead className="text-xs text-slate-400"><tr><th className="p-2">A</th><th className="p-2">B</th><th className="p-2">{gate}</th></tr></thead><tbody>{[false,true].flatMap((a) => (gate === 'NOT' ? [null] : [false,true]).map((b) => {
            const result = gate === 'NOT' ? !a : gate === 'AND' ? a && Boolean(b) : gate === 'OR' ? a || Boolean(b) : gate === 'XOR' ? a !== Boolean(b) : gate === 'XNOR' ? a === Boolean(b) : gate === 'NAND' ? !(a && Boolean(b)) : gate === 'NOR' ? !(a || Boolean(b)) : !a;
            return <tr key={String(a)+String(b)} className="border-t border-slate-800 text-white"><td className="p-2">{Number(a)}</td><td className="p-2">{b === null ? '—' : Number(b)}</td><td className="p-2 font-bold text-cyan-300">{Number(result)}</td></tr>;
          }))}</tbody></table>
        </div>
      </section>}

      {tab === 'programming' && <section className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 sm:p-6">
        <h3 className="text-lg font-bold text-white">Algorithm design practice</h3>
        <p className="mt-1 text-sm text-slate-400">Plan a solution before translating it into a programming language.</p>
        <div className="mt-5 rounded-xl border border-slate-800 bg-slate-950 p-4">
          <div className="text-xs font-bold uppercase tracking-wider text-sky-300">Task</div>
          <p className="mt-2 text-sm text-white">Design an algorithm to find the largest of three input numbers.</p>
          <button onClick={() => setShowAlgorithm((value) => !value)} className="mt-4 rounded-lg bg-sky-500 px-4 py-2 text-xs font-bold text-slate-950">{showAlgorithm ? 'Hide solution' : 'Reveal sample algorithm'}</button>
          {showAlgorithm && <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm text-slate-300"><li>Start and read A, B and C.</li><li>Set largest = A.</li><li>If B is greater than largest, set largest = B.</li><li>If C is greater than largest, set largest = C.</li><li>Display largest and stop.</li></ol>}
        </div>
        <div className="mt-4 rounded-xl border border-slate-800 bg-slate-950 p-4">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-400">C programming example • reference only</div>
          <pre className="mt-3 overflow-x-auto text-xs leading-6 text-emerald-300"><code>{'#include <stdio.h>\nint main(void) {\n  int a = 12, b = 7, c = 19;\n  int largest = a;\n  if (b > largest) largest = b;\n  if (c > largest) largest = c;\n  printf("%d\\n", largest);\n  return 0;\n}'}</code></pre>
          <p className="mt-2 text-xs text-slate-500">Grade 11 introduces C fundamentals; Grade 12 extends programming with functions, pointers, structures and file handling. This studio explains sample code but does not execute arbitrary code.</p>
        </div>
      </section>}

      {tab === 'programming' && (
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-800 bg-slate-950 p-4"><div className="text-xs font-bold text-cyan-300">Grade 12 • Object-oriented programming</div><p className="mt-2 text-xs leading-5 text-slate-400">Review classes, objects, attributes, methods, encapsulation and the difference between procedural and object-oriented approaches.</p></div>
          <div className="rounded-xl border border-slate-800 bg-slate-950 p-4"><div className="text-xs font-bold text-cyan-300">Grade 12 • Software development process</div><p className="mt-2 text-xs leading-5 text-slate-400">Plan a small project through requirements, design, implementation, testing, documentation and maintenance.</p></div>
        </div>
      )}
      {tab === 'web' && <section className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 sm:p-6">
        <h3 className="text-lg font-bold text-white">HTML and CSS mini studio</h3>
        <p className="mt-1 text-sm text-slate-400">Edit the markup and styles, then inspect the isolated preview. JavaScript is disabled in the preview.</p>
        <div className="mt-5 grid gap-4 lg:grid-cols-2">
          <label className="text-xs font-semibold text-slate-300">HTML + CSS editor
            <textarea value={htmlCode} onChange={(event) => setHtmlCode(event.target.value)} spellCheck={false} className="mt-2 min-h-[280px] w-full resize-y rounded-xl border border-slate-700 bg-slate-950 p-4 font-mono text-xs leading-6 text-emerald-300 outline-none focus:border-sky-400" />
          </label>
          <div className="text-xs font-semibold text-slate-300">Live preview
            <iframe title="HTML and CSS practice preview" sandbox="" srcDoc={previewDocument} className="mt-2 h-[280px] w-full rounded-xl border border-slate-700 bg-white" />
          </div>
        </div>
      </section>}

      {tab === 'web' && (
        <div className="mt-4 rounded-xl border border-slate-800 bg-slate-950 p-4">
          <div className="text-xs font-bold text-cyan-300">Grade 12 extension • JavaScript and PHP</div>
          <p className="mt-2 text-xs leading-5 text-slate-400">The NEB course extends web technology into client-side JavaScript, form handling and server-side PHP/database concepts. This preview intentionally runs HTML and CSS only.</p>
          <pre className="mt-3 overflow-x-auto text-xs leading-5 text-emerald-300"><code>{'// JavaScript reference example\nconst message = "Welcome to SciNiraula";\nconsole.log(message);'}</code></pre>
        </div>
      )}
      {tab === 'database' && <section className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 sm:p-6">
        <h3 className="text-lg font-bold text-white">SQL query practice</h3>
        <p className="mt-1 text-sm text-slate-400">Run one of the prepared read-only queries against a small sample table.</p>
        <div className="mt-5 flex flex-wrap gap-2">
          <button onClick={() => setSqlView('all')} className={`rounded-lg px-3 py-2 text-xs font-semibold ${sqlView === 'all' ? 'bg-sky-500 text-slate-950' : 'bg-slate-800 text-slate-300'}`}>All records</button>
          <button onClick={() => setSqlView('grade11')} className={`rounded-lg px-3 py-2 text-xs font-semibold ${sqlView === 'grade11' ? 'bg-sky-500 text-slate-950' : 'bg-slate-800 text-slate-300'}`}>Filter Grade 11</button>
          <button onClick={() => setSqlView('average')} className={`rounded-lg px-3 py-2 text-xs font-semibold ${sqlView === 'average' ? 'bg-sky-500 text-slate-950' : 'bg-slate-800 text-slate-300'}`}>Average score</button>
        </div>
        <pre className="mt-4 overflow-x-auto rounded-xl border border-slate-800 bg-slate-950 p-4 text-xs text-emerald-300">{sqlText}</pre>
        {sqlView === 'average' ? <div className="mt-4 rounded-xl border border-slate-800 bg-slate-950 p-5"><div className="text-xs text-slate-400">AVG(score)</div><div className="mt-1 text-3xl font-bold text-cyan-300">{averageScore.toFixed(2)}</div></div> : <div className="mt-4 overflow-x-auto"><table className="w-full min-w-[320px] text-left text-sm"><thead className="text-xs text-slate-400"><tr><th className="p-2">ID</th><th className="p-2">Name</th><th className="p-2">Grade</th><th className="p-2">Score</th></tr></thead><tbody>{visibleStudents.map((student) => <tr key={student.id} className="border-t border-slate-800 text-slate-200"><td className="p-2">{student.id}</td><td className="p-2">{student.name}</td><td className="p-2">{student.grade}</td><td className="p-2">{student.score}</td></tr>)}</tbody></table></div>}
        <p className="mt-3 text-[11px] text-slate-500">Sample dataset only. No external or live database is connected.</p>
              <div className="mt-4 rounded-xl border border-slate-800 bg-slate-950 p-4">
          <div className="text-xs font-bold text-cyan-300">Grade 12 • DBMS concepts</div>
          <p className="mt-2 text-xs leading-5 text-slate-400">Review fields, records, primary keys, relational tables, DDL, DML and the purpose of normalization (1NF–3NF). The example table is deliberately small so you can focus on query structure.</p>
        </div>
</section>}

      {tab === 'security' && <section className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 sm:p-6">
        <h3 className="text-lg font-bold text-white">Digital citizenship, multimedia and information security</h3>
        <p className="mt-1 text-sm text-slate-400">Review the responsible use of digital tools and the core ideas of information protection.</p>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-800 bg-slate-950 p-4"><div className="text-sm font-bold text-cyan-300">Multimedia components</div><ul className="mt-3 list-disc space-y-1 pl-5 text-xs leading-5 text-slate-300"><li>Text and graphics</li><li>Audio and video</li><li>Animation and interactive media</li></ul></div>
          <div className="rounded-xl border border-slate-800 bg-slate-950 p-4"><div className="text-sm font-bold text-cyan-300">Security checklist</div><ul className="mt-3 list-disc space-y-1 pl-5 text-xs leading-5 text-slate-300"><li>Use unique, strong passwords and multi-factor authentication.</li><li>Keep software and devices updated.</li><li>Check links and attachments before opening.</li><li>Protect personal information and respect others’ privacy.</li><li>Credit creators and respect intellectual property.</li></ul></div>
        </div>
        <div className="mt-4 rounded-xl border border-slate-800 bg-slate-950 p-4 text-xs leading-5 text-slate-300"><span className="font-semibold text-cyan-300">Reflection:</span> Explain how a digital signature can help verify the authenticity and integrity of a digital document.</div>
              <div className="mt-4 rounded-xl border border-slate-800 bg-slate-950 p-4">
          <div className="text-xs font-bold text-cyan-300">Grade 12 • Recent trends in ICT</div>
          <p className="mt-2 text-xs leading-5 text-slate-400">Explore how artificial intelligence, cloud computing, the Internet of Things and newer digital services affect everyday life, education and work. Consider benefits, limitations, privacy and responsible use.</p>
        </div>
</section>}

      {tab === 'network' && <section className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 sm:p-6">
        <h3 className="text-lg font-bold text-white">Basic network topology</h3>
        <p className="mt-1 text-sm text-slate-400">A simple star topology connects each device to a central switch.</p>
        <div className="mt-6 rounded-xl border border-slate-800 bg-slate-950 p-5">
          <div className="mx-auto w-fit rounded-xl border border-cyan-400/40 bg-cyan-400/10 px-5 py-3 text-center"><Network className="mx-auto h-5 w-5 text-cyan-300" /><div className="mt-1 text-xs font-bold text-white">Network switch</div></div>
          <div className="mx-auto h-8 w-px bg-sky-400/60" />
          <div className="mx-auto grid max-w-2xl grid-cols-2 gap-3 sm:grid-cols-4">
            {['Computer 1','Computer 2','Computer 3','Printer'].map((device) => <div key={device} className="relative rounded-xl border border-slate-700 bg-slate-900 px-3 py-4 text-center"><div className="absolute -top-4 left-1/2 h-4 w-px -translate-x-1/2 bg-sky-400/60" /><div className="text-xs font-semibold text-white">{device}</div><div className="mt-1 text-[10px] text-slate-400">Connected node</div></div>)}
          </div>
        </div>
        <div className="mt-4 rounded-xl border border-slate-800 bg-slate-950 p-4 text-sm text-slate-300"><span className="font-semibold text-cyan-300">Remember:</span> In a star topology, a single device or cable failure usually affects that node, while switch failure can interrupt the whole local network.</div>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-800 bg-slate-950 p-4"><div className="text-xs font-bold text-cyan-300">Network scope</div><p className="mt-2 text-xs text-slate-400">LAN connects devices within a limited area; WAN spans larger geographic areas.</p></div>
          <div className="rounded-xl border border-slate-800 bg-slate-950 p-4"><div className="text-xs font-bold text-cyan-300">OSI reference model</div><p className="mt-2 text-xs leading-5 text-slate-400">Physical, Data Link, Network, Transport, Session, Presentation and Application.</p></div>
        </div>
</section>}
    </div>
  );
};

export default ComputerScienceLab;
