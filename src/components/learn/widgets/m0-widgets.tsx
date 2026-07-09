'use client'

import { useState } from 'react'
import { WidgetShell, TipBox } from './widget-shell'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

// ============================================================
// set-builder — drag elements into sets and see roster form
// ============================================================
const ALL_ELEMS = ['1', '2', '3', '4', '5', 'a', 'b', 'c', 'x', 'y']

export function SetBuilderWidget() {
  const [setA, setSetA] = useState<Set<string>>(new Set(['1', '2', '3']))
  const [setB, setSetB] = useState<Set<string>>(new Set(['a', 'b']))

  const toggle = (s: Set<string>, el: string, set: (s: Set<string>) => void) => {
    const next = new Set(s)
    if (next.has(el)) next.delete(el)
    else next.add(el)
    set(next)
  }

  const fmt = (s: Set<string>) => (s.size === 0 ? '∅' : `{${[...s].join(', ')}}`)

  return (
    <WidgetShell
      title="Build your own sets"
      description="Click an element to add it to set A or set B. See roster form, cardinality, and subset relations update live."
      accentClass="border-slate-200 bg-gradient-to-br from-slate-50 to-white"
    >
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          {ALL_ELEMS.map((el) => (
            <div key={el} className="flex flex-col items-center gap-1">
              <span className="font-mono text-sm font-bold">{el}</span>
              <div className="flex gap-1">
                <Button
                  size="sm"
                  variant="outline"
                  className={`h-7 px-2 text-[10px] ${setA.has(el) ? 'bg-emerald-500 text-white' : 'border-emerald-200 text-emerald-700'}`}
                  onClick={() => toggle(setA, el, setSetA)}
                >A</Button>
                <Button
                  size="sm"
                  variant="outline"
                  className={`h-7 px-2 text-[10px] ${setB.has(el) ? 'bg-amber-500 text-white' : 'border-amber-200 text-amber-700'}`}
                  onClick={() => toggle(setB, el, setSetB)}
                >B</Button>
              </div>
            </div>
          ))}
        </div>

        <div className="grid gap-2 sm:grid-cols-2">
          <div className="rounded-md border border-emerald-200 bg-emerald-50 p-3">
            <div className="text-xs font-semibold text-emerald-700">Set A</div>
            <div className="font-mono text-sm">{fmt(setA)}</div>
            <div className="mt-1 text-xs text-emerald-700">|A| = {setA.size}</div>
          </div>
          <div className="rounded-md border border-amber-200 bg-amber-50 p-3">
            <div className="text-xs font-semibold text-amber-700">Set B</div>
            <div className="font-mono text-sm">{fmt(setB)}</div>
            <div className="mt-1 text-xs text-amber-700">|B| = {setB.size}</div>
          </div>
        </div>

        <div className="rounded-md bg-white p-3 text-sm shadow-sm">
          <div className="mb-1 text-xs font-semibold uppercase text-muted-foreground">Subset check</div>
          <div className="font-mono">
            A ⊆ B? {setA.size === 0 || [...setA].every((x) => setB.has(x)) ? <span className="text-emerald-600">yes ✓</span> : <span className="text-rose-500">no ✗</span>}
          </div>
          <div className="font-mono">
            B ⊆ A? {setB.size === 0 || [...setB].every((x) => setA.has(x)) ? <span className="text-emerald-600">yes ✓</span> : <span className="text-rose-500">no ✗</span>}
          </div>
          <div className="font-mono">
            A = B? {[...setA].every((x) => setB.has(x)) && [...setB].every((x) => setA.has(x)) ? <span className="text-emerald-600">yes ✓</span> : <span className="text-rose-500">no ✗</span>}
          </div>
        </div>

        <TipBox>The power set P(A) has 2^|A| = {Math.pow(2, setA.size)} subsets.</TipBox>
      </div>
    </WidgetShell>
  )
}

// ============================================================
// truth-table-mini — small 2-variable truth table for prerequisites
// ============================================================
export function TruthTableMiniWidget() {
  return (
    <WidgetShell
      title="Truth table basics"
      description="The full Truth Table Builder lives in Module I — here's a quick preview for the basic connectives."
      accentClass="border-slate-200 bg-gradient-to-br from-slate-50 to-white"
    >
      <div className="overflow-x-auto">
        <table className="w-full text-center text-sm font-mono">
          <thead className="bg-slate-100">
            <tr>
              <th className="px-3 py-2">p</th>
              <th className="px-3 py-2">q</th>
              <th className="px-3 py-2">¬p</th>
              <th className="px-3 py-2">p∧q</th>
              <th className="px-3 py-2">p∨q</th>
              <th className="px-3 py-2">p→q</th>
            </tr>
          </thead>
          <tbody>
            {[
              { p: 'T', q: 'T' },
              { p: 'T', q: 'F' },
              { p: 'F', q: 'T' },
              { p: 'F', q: 'F' },
            ].map(({ p, q }, i) => {
              const np = p === 'T' ? 'F' : 'T'
              const and = p === 'T' && q === 'T' ? 'T' : 'F'
              const or = p === 'T' || q === 'T' ? 'T' : 'F'
              const imp = p === 'T' && q === 'F' ? 'F' : 'T'
              const cell = (v: string) => <td className={`px-3 py-1.5 font-semibold ${v === 'T' ? 'text-emerald-600' : 'text-rose-500'}`}>{v}</td>
              return (
                <tr key={i} className="border-t">
                  <td className="px-3 py-1.5">{p}</td>
                  <td className="px-3 py-1.5">{q}</td>
                  {cell(np)}{cell(and)}{cell(or)}{cell(imp)}
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
      <TipBox>Notice p → q is false only when p is true and q is false.</TipBox>
    </WidgetShell>
  )
}

// ============================================================
// cartesian-product — visualise A × B grid
// ============================================================
export function CartesianProductWidget() {
  const [aStr, setAStr] = useState('1, 2, 3')
  const [bStr, setBStr] = useState('x, y')
  const a = aStr.split(',').map((s) => s.trim()).filter(Boolean)
  const b = bStr.split(',').map((s) => s.trim()).filter(Boolean)

  return (
    <WidgetShell
      title="Cartesian product A × B"
      description="Type comma-separated elements for A and B. The grid below shows every ordered pair."
      accentClass="border-slate-200 bg-gradient-to-br from-slate-50 to-white"
    >
      <div className="space-y-3">
        <div className="grid gap-2 sm:grid-cols-2">
          <div>
            <Label className="text-xs">Set A</Label>
            <Input value={aStr} onChange={(e) => setAStr(e.target.value)} className="font-mono text-sm" />
          </div>
          <div>
            <Label className="text-xs">Set B</Label>
            <Input value={bStr} onChange={(e) => setBStr(e.target.value)} className="font-mono text-sm" />
          </div>
        </div>

        <div className="overflow-x-auto rounded-md border border-slate-200 bg-white">
          <table className="text-center text-sm font-mono">
            <thead className="bg-slate-100">
              <tr>
                <th className="px-3 py-2 text-slate-500">A × B</th>
                {b.map((bv, j) => (
                  <th key={j} className="px-3 py-2 text-amber-700">{bv}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {a.map((av, i) => (
                <tr key={i} className="border-t">
                  <td className="bg-slate-50 px-3 py-1.5 font-bold text-emerald-700">{av}</td>
                  {b.map((bv, j) => (
                    <td key={j} className="px-3 py-1.5 text-slate-700">({av}, {bv})</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex flex-wrap gap-3 text-xs">
          <span className="rounded-md bg-white px-3 py-2 shadow-sm">
            |A| = <span className="font-mono font-bold text-emerald-700">{a.length}</span>
          </span>
          <span className="rounded-md bg-white px-3 py-2 shadow-sm">
            |B| = <span className="font-mono font-bold text-amber-700">{b.length}</span>
          </span>
          <span className="rounded-md bg-white px-3 py-2 shadow-sm">
            |A × B| = <span className="font-mono font-bold text-slate-700">{a.length * b.length}</span>
          </span>
        </div>
      </div>
    </WidgetShell>
  )
}

// ============================================================
// function-preview — small injection/surjection/bijection demo
// ============================================================
export function FunctionPreviewWidget() {
  // small fixed example: f: {1,2,3} -> {a,b,c,d}
  const map = [0, 1, 2] // 1->a, 2->b, 3->c (injective, not surjective)
  const aVals = ['1', '2', '3']
  const bVals = ['a', 'b', 'c', 'd']

  return (
    <WidgetShell
      title="Function preview"
      description="A function sends every element of A to exactly one element of B. The full visualiser is in Module III."
      accentClass="border-slate-200 bg-gradient-to-br from-slate-50 to-white"
    >
      <svg viewBox="0 0 280 160" className="w-full">
        <ellipse cx={50} cy={80} rx={28} ry={68} fill="rgba(16,185,129,0.08)" stroke="rgb(5,150,105)" strokeWidth="2" />
        <ellipse cx={230} cy={80} rx={28} ry={68} fill="rgba(244,63,94,0.08)" stroke="rgb(225,29,72)" strokeWidth="2" />
        <text x={50} y={15} textAnchor="middle" fontSize="12" fontWeight="700" fill="rgb(5,150,105)">A</text>
        <text x={230} y={15} textAnchor="middle" fontSize="12" fontWeight="700" fill="rgb(225,29,72)">B</text>

        {aVals.map((v, i) => {
          const yA = 50 + i * 30
          const yB = 35 + map[i] * 35
          return (
            <g key={i}>
              <path d={`M 75 ${yA} C 130 ${yA}, 150 ${yB}, 205 ${yB}`} fill="none" stroke="rgb(124,58,237)" strokeWidth="2" />
              <polygon points={`205,${yB} 199,${yB - 4} 199,${yB + 4}`} fill="rgb(124,58,237)" />
              <circle cx={50} cy={yA} r="13" fill="white" stroke="rgb(5,150,105)" strokeWidth="2" />
              <text x={50} y={yA + 4} textAnchor="middle" fontSize="11" fontWeight="700" fill="rgb(5,150,105)">{v}</text>
              <circle cx={230} cy={yB} r="13" fill="rgb(225,29,72)" stroke="rgb(225,29,72)" strokeWidth="2" />
              <text x={230} y={yB + 4} textAnchor="middle" fontSize="11" fontWeight="700" fill="white">{bVals[map[i]]}</text>
            </g>
          )
        })}
        {/* Unused 'd' on the right */}
        <circle cx={230} cy={140} r="13" fill="white" stroke="rgb(225,29,72)" strokeWidth="2" />
        <text x={230} y={144} textAnchor="middle" fontSize="11" fontWeight="700" fill="rgb(225,29,72)">d</text>
      </svg>
      <TipBox color="emerald">
        Here f(1)=a, f(2)=b, f(3)=c. Distinct inputs hit distinct outputs (✓ injective) but 'd' is missed (✗ not surjective).
      </TipBox>
    </WidgetShell>
  )
}

// ============================================================
// counting-calculator — permutation & combination calculator
// ============================================================
function factorial(n: number): number {
  if (n < 0) return NaN
  if (n > 170) return Infinity
  let r = 1
  for (let i = 2; i <= n; i++) r *= i
  return r
}

export function CountingCalculatorWidget() {
  const [n, setN] = useState('5')
  const [r, setR] = useState('2')

  const N = parseInt(n, 10)
  const R = parseInt(r, 10)
  const valid = !isNaN(N) && !isNaN(R) && N >= 0 && R >= 0 && R <= N

  const perm = valid ? factorial(N) / factorial(N - R) : NaN
  const comb = valid ? factorial(N) / (factorial(R) * factorial(N - R)) : NaN

  return (
    <WidgetShell
      title="Permutations & Combinations"
      description="Compute P(n, r) and C(n, r) for any n, r. Remember: P counts ordered arrangements, C counts unordered selections."
      accentClass="border-slate-200 bg-gradient-to-br from-slate-50 to-white"
    >
      <div className="space-y-3">
        <div className="grid gap-2 sm:grid-cols-2">
          <div>
            <Label className="text-xs">n (total items)</Label>
            <Input value={n} onChange={(e) => setN(e.target.value)} className="font-mono" />
          </div>
          <div>
            <Label className="text-xs">r (chosen)</Label>
            <Input value={r} onChange={(e) => setR(e.target.value)} className="font-mono" />
          </div>
        </div>

        {valid ? (
          <div className="grid gap-2 sm:grid-cols-2">
            <div className="rounded-md border border-emerald-200 bg-emerald-50 p-3">
              <div className="text-xs font-semibold text-emerald-700">Permutation P(n, r)</div>
              <div className="font-mono text-lg font-bold text-emerald-800">{perm.toLocaleString()}</div>
              <div className="mt-1 text-[10px] text-emerald-700">n! / (n−r)!</div>
            </div>
            <div className="rounded-md border border-amber-200 bg-amber-50 p-3">
              <div className="text-xs font-semibold text-amber-700">Combination C(n, r)</div>
              <div className="font-mono text-lg font-bold text-amber-800">{comb.toLocaleString()}</div>
              <div className="mt-1 text-[10px] text-amber-700">n! / (r! · (n−r)!)</div>
            </div>
          </div>
        ) : (
          <div className="rounded-md bg-rose-50 p-3 text-xs text-rose-700">Enter 0 ≤ r ≤ n with both non-negative integers.</div>
        )}

        <TipBox>Ratio P/C = r! — the number of ways to order r items.</TipBox>
      </div>
    </WidgetShell>
  )
}

// ============================================================
// graph-basics — labelled graph with degrees
// ============================================================
export function GraphBasicsWidget() {
  // K3 — the triangle
  const verts = [
    { id: 'a', x: 90, y: 50 },
    { id: 'b', x: 50, y: 130 },
    { id: 'c', x: 130, y: 130 },
  ]
  const edges = [
    ['a', 'b'], ['b', 'c'], ['c', 'a'],
  ]
  const deg = (v: string) => edges.filter((e) => e[0] === v || e[1] === v).length

  return (
    <WidgetShell
      title="A simple graph: K₃"
      description="Vertices (circles) and edges (lines). The degree of each vertex is the number of edges touching it."
      accentClass="border-slate-200 bg-gradient-to-br from-slate-50 to-white"
    >
      <svg viewBox="0 0 180 170" className="w-full max-w-sm">
        {edges.map(([a, b], i) => {
          const va = verts.find((v) => v.id === a)!
          const vb = verts.find((v) => v.id === b)!
          return <line key={i} x1={va.x} y1={va.y} x2={vb.x} y2={vb.y} stroke="rgb(100,116,139)" strokeWidth="2" />
        })}
        {verts.map((v) => (
          <g key={v.id}>
            <circle cx={v.x} cy={v.y} r="16" fill="white" stroke="rgb(71,85,105)" strokeWidth="2.5" />
            <text x={v.x} y={v.y + 4} textAnchor="middle" fontSize="13" fontWeight="700" fill="rgb(51,65,85)">{v.id}</text>
            <text x={v.x + 22} y={v.y - 10} fontSize="10" fill="rgb(120,53,69)" className="font-mono">deg={deg(v.id)}</text>
          </g>
        ))}
      </svg>
      <TipBox color="emerald">Sum of degrees = 2 × (number of edges) = {2 * edges.length}. This is the Handshaking Lemma.</TipBox>
    </WidgetShell>
  )
}
