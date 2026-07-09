'use client'

import { useMemo, useState } from 'react'
import { WidgetShell, TipBox, MiniBadge } from './widget-shell'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Slider } from '@/components/ui/slider'

// ============================================================
// relation-matrix — build a relation as a matrix, see digraph + roster
// ============================================================
const N_M = 4

export function RelationMatrixWidget() {
  const [m, setM] = useState<boolean[][]>(() => {
    const r = Array.from({ length: N_M }, () => Array(N_M).fill(false))
    r[0][1] = r[1][2] = r[2][3] = true  // 1→2→3→4 chain
    return r
  })
  const toggle = (i: number, j: number) => setM((p) => {
    const n = p.map((r) => [...r])
    n[i][j] = !n[i][j]
    return n
  })
  const roster = useMemo(() => {
    const r: string[] = []
    for (let i = 0; i < N_M; i++) for (let j = 0; j < N_M; j++) if (m[i][j]) r.push(`(${i + 1},${j + 1})`)
    return r
  }, [m])

  const pos = [
    { x: 60, y: 50 },
    { x: 180, y: 50 },
    { x: 60, y: 150 },
    { x: 180, y: 150 },
  ]

  return (
    <WidgetShell
      title="Relation as matrix, digraph, and roster"
      description="Toggle cells to define the relation. All three representations update together."
      accentClass="border-amber-200 bg-gradient-to-br from-amber-50 to-white"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <div className="mb-1 text-xs font-semibold text-amber-700">Matrix form</div>
          <table className="text-center font-mono text-sm">
            <thead>
              <tr><th></th>{[1,2,3,4].map((n) => <th key={n} className="px-2 py-1 text-amber-700">{n}</th>)}</tr>
            </thead>
            <tbody>
              {m.map((row, i) => (
                <tr key={i}>
                  <td className="bg-amber-50 px-2 py-1 font-bold text-amber-700">{i + 1}</td>
                  {row.map((on, j) => (
                    <td key={j} className="p-0.5">
                      <button
                        onClick={() => toggle(i, j)}
                        className={`h-7 w-7 rounded text-xs font-bold ${on ? 'bg-amber-500 text-white' : 'bg-amber-50 text-amber-300 hover:bg-amber-100'}`}
                      >{on ? '1' : '0'}</button>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div>
          <div className="mb-1 text-xs font-semibold text-amber-700">Digraph form</div>
          <svg viewBox="0 0 240 200" className="w-full">
            {m.map((row, i) => row.map((on, j) => {
              if (!on) return null
              const a = pos[i], b = pos[j]
              if (i === j) return (
                <g key={`${i}-${j}`}>
                  <path d={`M ${a.x} ${a.y - 12} a 12 12 0 1 1 -0.1 0`} fill="none" stroke="rgb(217,119,6)" strokeWidth="2" />
                </g>
              )
              return <line key={`${i}-${j}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="rgb(217,119,6)" strokeWidth="2" />
            }))}
            {pos.map((p, i) => (
              <g key={i}>
                <circle cx={p.x} cy={p.y} r="14" fill="white" stroke="rgb(180,83,9)" strokeWidth="2" />
                <text x={p.x} y={p.y + 4} textAnchor="middle" fontSize="12" fontWeight="700" fill="rgb(146,64,14)">{i + 1}</text>
              </g>
            ))}
          </svg>
        </div>
      </div>
      <div className="mt-2 rounded-md bg-white p-2 text-sm shadow-sm">
        <span className="text-xs font-semibold text-amber-700">Roster form: </span>
        <span className="font-mono">{roster.length ? `{${roster.join(', ')}}` : '∅'}</span>
      </div>
    </WidgetShell>
  )
}

// ============================================================
// equivalence-classes — partition visualiser for mod-n
// ============================================================
export function EquivalenceClassesWidget() {
  const [mod, setMod] = useState(3)
  const elems = Array.from({ length: 15 }, (_, i) => i + 1)
  const classes = useMemo(() => {
    const c: number[][] = Array.from({ length: mod }, () => [])
    elems.forEach((n) => c[n % mod].push(n))
    return c
  }, [mod])
  const colors = ['bg-emerald-500', 'bg-amber-500', 'bg-violet-500', 'bg-rose-500', 'bg-teal-500', 'bg-fuchsia-500']

  return (
    <WidgetShell
      title="Equivalence classes of mod n"
      description="Congruence mod n partitions ℤ into n classes. Drag to change n and watch the partition."
      accentClass="border-amber-200 bg-gradient-to-br from-amber-50 to-white"
    >
      <div className="space-y-3">
        <div>
          <div className="flex items-baseline justify-between">
            <Label>Modulus n = <span className="font-mono text-amber-700">{mod}</span></Label>
          </div>
          <Slider min={2} max={6} value={[mod]} onValueChange={([v]) => setMod(v)} />
        </div>

        <div className="space-y-2">
          {classes.map((cls, i) => (
            <div key={i} className="flex items-center gap-2 rounded-md bg-white p-2 shadow-sm">
              <div className={`flex h-8 w-8 flex-none items-center justify-center rounded-full ${colors[i % colors.length]} text-xs font-bold text-white`}>[{i}]</div>
              <div className="flex flex-wrap gap-1">
                {cls.map((n) => (
                  <span key={n} className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs">{n}</span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <TipBox color="amber">The classes are disjoint and their union is all of ℤ. Every integer belongs to exactly one class.</TipBox>
      </div>
    </WidgetShell>
  )
}

// ============================================================
// closure-visualiser — show reflexive / symmetric / transitive closure
// ============================================================
export function ClosureVisualiserWidget() {
  const base = [
    [false, true, false, false],
    [false, false, true, false],
    [false, false, false, true],
    [false, false, false, false],
  ]
  const [mode, setMode] = useState<'reflexive' | 'symmetric' | 'transitive'>('reflexive')

  const closure = useMemo(() => {
    const n = base.length
    const m = base.map((r) => [...r])
    if (mode === 'reflexive') {
      for (let i = 0; i < n; i++) m[i][i] = true
    } else if (mode === 'symmetric') {
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (m[i][j]) m[j][i] = true
    } else {
      // transitive — Warshall
      for (let k = 0; k < n; k++) for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
        if (m[i][k] && m[k][j]) m[i][j] = true
      }
    }
    return m
  }, [mode])

  const newPairs = useMemo(() => {
    const n = base.length
    const r: [number, number][] = []
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (closure[i][j] && !base[i][j]) r.push([i, j])
    return r
  }, [closure])

  return (
    <WidgetShell
      title="Closures of a relation"
      description="Start with R = {(1,2),(2,3),(3,4)}. See what each closure adds."
      accentClass="border-amber-200 bg-gradient-to-br from-amber-50 to-white"
    >
      <div className="space-y-3">
        <div className="flex flex-wrap gap-1">
          {(['reflexive', 'symmetric', 'transitive'] as const).map((m) => (
            <Button
              key={m}
              size="sm"
              variant={mode === m ? 'default' : 'outline'}
              className={mode === m ? 'bg-amber-600 text-white' : 'border-amber-200 text-amber-700'}
              onClick={() => setMode(m)}
            >{m} closure</Button>
          ))}
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <div className="mb-1 text-xs font-semibold text-slate-500">Original R</div>
            <MatrixView m={base} />
          </div>
          <div>
            <div className="mb-1 text-xs font-semibold text-amber-700">After {mode} closure</div>
            <MatrixView m={closure} highlight={newPairs} />
          </div>
        </div>

        <div className="rounded-md bg-white p-3 text-sm shadow-sm">
          <span className="font-semibold text-amber-700">Pairs added: </span>
          <span className="font-mono">{newPairs.length ? newPairs.map(([i, j]) => `(${i + 1},${j + 1})`).join(', ') : 'none'}</span>
        </div>
      </div>
    </WidgetShell>
  )
}

function MatrixView({ m, highlight = [] }: { m: boolean[][]; highlight?: [number, number][] }) {
  return (
    <table className="text-center font-mono text-xs">
      <thead>
        <tr><th></th>{m.map((_, j) => <th key={j} className="px-1.5 py-0.5 text-amber-700">{j + 1}</th>)}</tr>
      </thead>
      <tbody>
        {m.map((row, i) => (
          <tr key={i}>
            <td className="bg-amber-50 px-1.5 py-0.5 font-bold text-amber-700">{i + 1}</td>
            {row.map((on, j) => {
              const isNew = highlight.some(([a, b]) => a === i && b === j)
              return (
                <td key={j} className={`px-1.5 py-0.5 font-bold ${on ? (isNew ? 'bg-emerald-100 text-emerald-700' : 'text-amber-700') : 'text-slate-300'}`}>
                  {on ? '1' : '0'}
                </td>
              )
            })}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

// ============================================================
// warshall-stepper — step through Warshall's algorithm
// ============================================================
export function WarshallStepperWidget() {
  const initial = [
    [false, true, false, false],
    [false, false, true, false],
    [false, false, false, true],
    [false, false, false, false],
  ]
  const [step, setStep] = useState(0) // 0 = initial, 1..4 = after intermediate vertex k
  const n = 4
  const matrices = useMemo(() => {
    const all: boolean[][][] = [initial.map((r) => [...r])]
    for (let k = 0; k < n; k++) {
      const prev = all[all.length - 1].map((r) => [...r])
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
        if (prev[i][k] && prev[k][j]) prev[i][j] = true
      }
      all.push(prev)
    }
    return all
  }, [])
  const current = matrices[step]
  const changed: [number, number][] = []
  if (step > 0) {
    const prev = matrices[step - 1]
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (current[i][j] && !prev[i][j]) changed.push([i, j])
  }

  return (
    <WidgetShell
      title="Warshall's algorithm, step by step"
      description="Each step allows vertex k to act as an intermediate hop. Step through to see shortcuts appear."
      accentClass="border-amber-200 bg-gradient-to-br from-amber-50 to-white"
    >
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <Button size="sm" variant="outline" onClick={() => setStep(0)} disabled={step === 0}>Reset</Button>
          <Button size="sm" variant="outline" onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0}>← Back</Button>
          <div className="flex-1 text-center text-sm font-semibold text-amber-700">
            {step === 0 ? 'Initial matrix R' : `After allowing k = ${step} as intermediate`}
          </div>
          <Button size="sm" className="bg-amber-600 hover:bg-amber-700" onClick={() => setStep((s) => Math.min(n, s + 1))} disabled={step === n}>Next →</Button>
        </div>

        <div className="flex justify-center">
          <MatrixView m={current} highlight={changed} />
        </div>

        <div className="rounded-md bg-white p-3 text-xs shadow-sm">
          {step === 0 ? (
            <span>Initial: only direct edges 1→2, 2→3, 3→4 are present.</span>
          ) : step === n ? (
            <span className="text-emerald-700">Done — this is the transitive closure R⁺.</span>
          ) : (
            <span>Allowing intermediate k={step}, new pairs added: <span className="font-mono">{changed.length ? changed.map(([i, j]) => `(${i + 1},${j + 1})`).join(', ') : 'none'}</span></span>
          )}
        </div>

        <TipBox color="amber">Total work: O(n³) — three nested loops over the n vertices.</TipBox>
      </div>
    </WidgetShell>
  )
}

// ============================================================
// poset-explorer — Hasse diagram of D_n (divisors of n)
// ============================================================
export function PosetExplorerWidget() {
  const [n, setN] = useState(12)
  const divisors = useMemo(() => {
    const ds: number[] = []
    for (let i = 1; i <= n; i++) if (n % i === 0) ds.push(i)
    return ds
  }, [n])

  // Layer by number of prime factors (with multiplicity)
  const layers = useMemo(() => {
    const cnt = (k: number) => {
      let c = 0, x = k
      for (let d = 2; d * d <= x; d++) while (x % d === 0) { c++; x /= d }
      if (x > 1) c++
      return c
    }
    const grouped: number[][] = []
    divisors.forEach((d) => {
      const c = cnt(d)
      if (!grouped[c]) grouped[c] = []
      grouped[c].push(d)
    })
    return grouped.filter(Boolean)
  }, [divisors])

  // Cover relations: a covers b if a | b, a < b, and no c with a < c < b
  const covers = useMemo(() => {
    const r: [number, number][] = []
    for (const a of divisors) for (const b of divisors) {
      if (a !== b && b % a === 0) {
        let isCover = true
        for (const c of divisors) {
          if (c !== a && c !== b && b % c === 0 && c % a === 0) { isCover = false; break }
        }
        if (isCover) r.push([a, b])
      }
    }
    return r
  }, [divisors])

  // Compute positions
  const positions = useMemo(() => {
    const pos: Record<number, { x: number; y: number }> = {}
    layers.forEach((layer, li) => {
      const y = 30 + (layers.length - 1 - li) * 50
      layer.forEach((d, i) => {
        const x = 50 + (i + 1) * (200 / (layer.length + 1))
        pos[d] = { x, y }
      })
    })
    return pos
  }, [layers])

  return (
    <WidgetShell
      title="Poset explorer — divisors of n"
      description="The set Dₙ of divisors of n ordered by divisibility forms a poset. Hasse diagram updates live."
      accentClass="border-amber-200 bg-gradient-to-br from-amber-50 to-white"
    >
      <div className="space-y-3">
        <div>
          <Label>n = <span className="font-mono text-amber-700">{n}</span></Label>
          <Slider min={6} max={30} value={[n]} onValueChange={([v]) => setN(v)} />
        </div>

        <svg viewBox="0 0 250 220" className="w-full max-w-sm">
          {covers.map(([a, b], i) => {
            const pa = positions[a], pb = positions[b]
            return <line key={i} x1={pa.x} y1={pa.y} x2={pb.x} y2={pb.y} stroke="rgb(180,83,9)" strokeWidth="1.5" />
          })}
          {divisors.map((d) => {
            const p = positions[d]
            return (
              <g key={d}>
                <circle cx={p.x} cy={p.y} r="13" fill="white" stroke="rgb(180,83,9)" strokeWidth="2" />
                <text x={p.x} y={p.y + 4} textAnchor="middle" fontSize="10" fontWeight="700" fill="rgb(146,64,14)">{d}</text>
              </g>
            )
          })}
        </svg>

        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="rounded-md bg-white p-2 shadow-sm">
            <span className="font-semibold text-amber-700">Maximal:</span>{' '}
            {divisors.filter((d) => d === n).join(', ')}
          </div>
          <div className="rounded-md bg-white p-2 shadow-sm">
            <span className="font-semibold text-amber-700">Minimal / least:</span>{' '}
            {divisors.filter((d) => d === 1).join(', ')}
          </div>
        </div>

        <TipBox color="amber">Try n = 12 — the divisors 1, 2, 3, 4, 6, 12 form a diamond-shaped lattice.</TipBox>
      </div>
    </WidgetShell>
  )
}

// ============================================================
// hasse-builder — Hasse diagram of D_30 with chain/antichain toggle
// ============================================================
export function HasseBuilderWidget() {
  // Pre-defined D_30 layout
  const positions: Record<number, { x: number; y: number }> = {
    1: { x: 120, y: 200 },
    2: { x: 60, y: 150 },
    3: { x: 120, y: 150 },
    5: { x: 180, y: 150 },
    6: { x: 60, y: 100 },
    10: { x: 120, y: 100 },
    15: { x: 180, y: 100 },
    30: { x: 120, y: 50 },
  }
  const divisors = [1, 2, 3, 5, 6, 10, 15, 30]
  const covers: [number, number][] = [
    [1, 2], [1, 3], [1, 5],
    [2, 6], [2, 10],
    [3, 6], [3, 15],
    [5, 10], [5, 15],
    [6, 30], [10, 30], [15, 30],
  ]
  const [highlight, setHighlight] = useState<'none' | 'chain' | 'antichain'>('none')
  const chainSet = new Set([1, 2, 6, 30])
  const antichainSet = new Set([2, 3, 5])

  return (
    <WidgetShell
      title="Hasse diagram of D₃₀"
      description="Divisors of 30 under divisibility. Highlight a chain or an antichain to see the difference."
      accentClass="border-amber-200 bg-gradient-to-br from-amber-50 to-white"
    >
      <div className="space-y-3">
        <div className="flex flex-wrap gap-1">
          {(['none', 'chain', 'antichain'] as const).map((h) => (
            <Button
              key={h}
              size="sm"
              variant={highlight === h ? 'default' : 'outline'}
              className={highlight === h ? 'bg-amber-600 text-white' : 'border-amber-200 text-amber-700'}
              onClick={() => setHighlight(h)}
            >{h === 'none' ? 'no highlight' : h}</Button>
          ))}
        </div>

        <svg viewBox="0 0 240 230" className="w-full max-w-sm">
          {covers.map(([a, b], i) => {
            const pa = positions[a], pb = positions[b]
            const lit = highlight === 'chain' && chainSet.has(a) && chainSet.has(b)
            return <line key={i} x1={pa.x} y1={pa.y} x2={pb.x} y2={pb.y} stroke={lit ? 'rgb(5,150,105)' : 'rgb(180,83,9)'} strokeWidth={lit ? 3 : 1.5} />
          })}
          {divisors.map((d) => {
            const p = positions[d]
            const inChain = highlight === 'chain' && chainSet.has(d)
            const inAnti = highlight === 'antichain' && antichainSet.has(d)
            const fill = inChain ? 'rgb(5,150,105)' : inAnti ? 'rgb(124,58,237)' : 'white'
            const txtFill = inChain || inAnti ? 'white' : 'rgb(146,64,14)'
            return (
              <g key={d}>
                <circle cx={p.x} cy={p.y} r="13" fill={fill} stroke="rgb(180,83,9)" strokeWidth="2" />
                <text x={p.x} y={p.y + 4} textAnchor="middle" fontSize="10" fontWeight="700" fill={txtFill}>{d}</text>
              </g>
            )
          })}
        </svg>

        <div className="text-xs text-muted-foreground">
          {highlight === 'chain' && <span>Chain {`{1, 2, 6, 30}`} — every pair comparable (length 3).</span>}
          {highlight === 'antichain' && <span>Antichain {`{2, 3, 5}`} — no two are comparable.</span>}
          {highlight === 'none' && <span>D₃₀ has 8 divisors and 12 cover relations.</span>}
        </div>
      </div>
    </WidgetShell>
  )
}

// ============================================================
// chain-antichain — explain Dilworth's theorem with D_12
// ============================================================
export function ChainAntichainWidget() {
  return (
    <WidgetShell
      title="Chains vs antichains"
      description="In any finite poset, Dilworth's theorem says: min #chains covering P = max antichain size."
      accentClass="border-amber-200 bg-gradient-to-br from-amber-50 to-white"
    >
      <div className="space-y-3 text-sm">
        <div className="rounded-md border border-emerald-200 bg-emerald-50 p-3">
          <div className="font-semibold text-emerald-700">Chain</div>
          <p className="mt-1 text-xs">A subset in which every pair is comparable. Example in D₁₂: {`{1, 2, 4, 12}`} — a chain of length 3.</p>
        </div>
        <div className="rounded-md border border-violet-200 bg-violet-50 p-3">
          <div className="font-semibold text-violet-700">Antichain</div>
          <p className="mt-1 text-xs">A subset in which no two distinct elements are comparable. Example in D₁₂: {`{4, 6}`} — neither divides the other.</p>
        </div>
        <div className="rounded-md border border-amber-200 bg-amber-50 p-3">
          <div className="font-semibold text-amber-700">Dilworth's theorem</div>
          <p className="mt-1 text-xs">The minimum number of chains needed to partition a poset equals the size of its largest antichain. For D₁₂ that number is 2: e.g. {`{1,2,4,12} ∪ {3,6}`}.</p>
        </div>
        <TipBox color="amber">Dual statement (Mirsky's theorem): min #antichains to partition = max chain length.</TipBox>
      </div>
    </WidgetShell>
  )
}

// ============================================================
// lattice-visualiser — Boolean lattice B_3 with meet/join
// ============================================================
export function LatticeVisualiserWidget() {
  // B_3 = power set of {a, b, c}
  const nodes = [
    { id: '∅', set: [], x: 120, y: 200, level: 0 },
    { id: '{a}', set: ['a'], x: 50, y: 150, level: 1 },
    { id: '{b}', set: ['b'], x: 120, y: 150, level: 1 },
    { id: '{c}', set: ['c'], x: 190, y: 150, level: 1 },
    { id: '{a,b}', set: ['a', 'b'], x: 50, y: 100, level: 2 },
    { id: '{a,c}', set: ['a', 'c'], x: 120, y: 100, level: 2 },
    { id: '{b,c}', set: ['b', 'c'], x: 190, y: 100, level: 2 },
    { id: '{a,b,c}', set: ['a', 'b', 'c'], x: 120, y: 50, level: 3 },
  ]
  const covers: [string, string][] = [
    ['∅', '{a}'], ['∅', '{b}'], ['∅', '{c}'],
    ['{a}', '{a,b}'], ['{a}', '{a,c}'],
    ['{b}', '{a,b}'], ['{b}', '{b,c}'],
    ['{c}', '{a,c}'], ['{c}', '{b,c}'],
    ['{a,b}', '{a,b,c}'], ['{a,c}', '{a,b,c}'], ['{b,c}', '{a,b,c}'],
  ]
  const [selA, setSelA] = useState(1) // index into nodes
  const [selB, setSelB] = useState(6)
  const A = nodes[selA].set
  const B = nodes[selB].set
  const meetSet = A.filter((x) => B.includes(x))
  const joinSet = [...new Set([...A, ...B])]
  const meetNode = nodes.find((n) => n.set.length === meetSet.length && meetSet.every((x) => n.set.includes(x)))
  const joinNode = nodes.find((n) => n.set.length === joinSet.length && joinSet.every((x) => n.set.includes(x)))

  return (
    <WidgetShell
      title="Lattice explorer — Boolean lattice B₃"
      description="Pick two elements. Meet ∧ = greatest lower bound = intersection. Join ∨ = least upper bound = union."
      accentClass="border-amber-200 bg-gradient-to-br from-amber-50 to-white"
    >
      <div className="space-y-3">
        <svg viewBox="0 0 240 230" className="w-full max-w-sm">
          {covers.map(([a, b], i) => {
            const na = nodes.find((n) => n.id === a)!
            const nb = nodes.find((n) => n.id === b)!
            return <line key={i} x1={na.x} y1={na.y} x2={nb.x} y2={nb.y} stroke="rgb(180,83,9)" strokeWidth="1.5" />
          })}
          {nodes.map((n, i) => {
            const isA = i === selA
            const isB = i === selB
            const isMeet = meetNode?.id === n.id && !isA && !isB
            const isJoin = joinNode?.id === n.id && !isA && !isB
            const fill = isA ? 'rgb(5,150,105)' : isB ? 'rgb(225,29,72)' : isMeet ? 'rgb(217,119,6)' : isJoin ? 'rgb(124,58,237)' : 'white'
            const txtFill = isA || isB || isMeet || isJoin ? 'white' : 'rgb(146,64,14)'
            return (
              <g key={n.id} className="cursor-pointer" onClick={() => {
                // click: assign to A first, then B, then back to A
                if (i === selA) return
                if (i === selB) return
                setSelA(selB); setSelB(i)
              }}>
                <circle cx={n.x} cy={n.y} r={n.id.length > 4 ? 18 : 14} fill={fill} stroke="rgb(180,83,9)" strokeWidth="2" />
                <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize={n.id.length > 4 ? 8 : 10} fontWeight="700" fill={txtFill}>{n.id}</text>
              </g>
            )
          })}
        </svg>

        <div className="grid grid-cols-3 gap-2 text-xs">
          <div className="rounded-md bg-emerald-50 p-2 text-emerald-700">
            <div className="font-semibold">A (green)</div>
            <div className="font-mono">{nodes[selA].id}</div>
          </div>
          <div className="rounded-md bg-amber-50 p-2 text-amber-700">
            <div className="font-semibold">A ∧ B (meet)</div>
            <div className="font-mono">{meetNode?.id ?? '∅'}</div>
          </div>
          <div className="rounded-md bg-violet-50 p-2 text-violet-700">
            <div className="font-semibold">A ∨ B (join)</div>
            <div className="font-mono">{joinNode?.id ?? '∅'}</div>
          </div>
        </div>
        <div className="rounded-md bg-rose-50 p-2 text-xs text-rose-700">
          B (red) = <span className="font-mono">{nodes[selB].id}</span>. Click any node to rotate the selection.
        </div>
        <TipBox color="amber">A bounded, distributive, complemented lattice is called a Boolean lattice — exactly the algebra of truth values.</TipBox>
      </div>
    </WidgetShell>
  )
}
