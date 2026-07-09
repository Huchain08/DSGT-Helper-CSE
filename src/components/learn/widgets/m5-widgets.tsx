'use client'

import { useState, useMemo } from 'react'
import { WidgetShell, TipBox, MiniBadge } from './widget-shell'
import { Button } from '@/components/ui/button'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'

// ============================================================
// algebra-tester — show how a structure is checked for semigroup / monoid axioms
// ============================================================
type Op = (i: number, j: number) => number
type Structure = {
  id: string
  name: string
  elements: string[]
  op: Op
  identity?: number  // -1 means no identity
  note: string
}

const STRUCTS: Structure[] = [
  {
    id: 'posint-add',
    name: '(ℕ≥1, +) — positive integers',
    elements: ['1', '2', '3', '…'],
    op: (i, j) => i + j + 1, // doesn't matter — illustrative
    identity: -1,
    note: 'Associative ✓. No identity (0 is missing). So a semigroup, NOT a monoid.',
  },
  {
    id: 'nat0-add',
    name: '(ℕ₀, +) — non-negative integers',
    elements: ['0', '1', '2', '…'],
    op: (i, j) => i + j,
    identity: 0,
    note: 'Associative ✓, identity 0 ✓, no inverses for positives. So a monoid, NOT a group.',
  },
  {
    id: 'int-add',
    name: '(ℤ, +) — integers',
    elements: ['…', '-1', '0', '1', '…'],
    op: (i, j) => i + j,
    identity: 0,
    note: 'Associative ✓, identity 0 ✓, inverses (−n) ✓. This is a group — and Abelian.',
  },
  {
    id: 'strings',
    name: '(Σ*, concat) — strings',
    elements: ['ε', 'a', 'b', 'aa', '…'],
    op: (i, j) => i, // illustrative
    identity: 0,
    note: 'Associative ✓, identity ε ✓, no inverses (cannot "un-concatenate"). Monoid, NOT a group.',
  },
]

export function AlgebraTesterWidget() {
  const [sid, setSid] = useState('nat0-add')
  const s = STRUCTS.find((x) => x.id === sid)!
  return (
    <WidgetShell
      title="Semigroup → Monoid ladder"
      description="Each structure adds one axiom. Pick a structure to see which axioms it satisfies."
      accentClass="border-teal-200 bg-gradient-to-br from-teal-50 to-white"
    >
      <div className="space-y-3">
        <RadioGroup value={sid} onValueChange={setSid} className="space-y-1">
          {STRUCTS.map((st) => (
            <label key={st.id} className={`flex cursor-pointer items-start gap-2 rounded-md border p-2 text-xs ${sid === st.id ? 'border-teal-400 bg-teal-50' : 'border-slate-200 hover:bg-slate-50'}`}>
              <RadioGroupItem value={st.id} id={st.id} className="mt-0.5" />
              <div>
                <div className="font-mono font-semibold">{st.name}</div>
              </div>
            </label>
          ))}
        </RadioGroup>

        <div className="space-y-2 rounded-md bg-white p-3 shadow-sm">
          <MiniBadge on={true} label="closure (binary op)" color="teal" />
          <MiniBadge on={true} label="associativity" color="teal" />
          <MiniBadge on={s.identity !== undefined && s.identity >= 0} label="identity element" color="teal" />
          <MiniBadge on={s.id === 'int-add'} label="inverses (group)" color="teal" />
        </div>

        <TipBox color="teal">{s.note}</TipBox>
      </div>
    </WidgetShell>
  )
}

// ============================================================
// group-tester — verify group axioms on a chosen structure
// ============================================================
type Group = {
  id: string
  name: string
  elements: string[]
  op: Op
  identity: number
  abelian: boolean
}

const GROUPS: Group[] = [
  {
    id: 'z4',
    name: '(ℤ₄, +)',
    elements: ['0', '1', '2', '3'],
    op: (i, j) => (i + j) % 4,
    identity: 0,
    abelian: true,
  },
  {
    id: 'z6',
    name: '(ℤ₆, +)',
    elements: ['0', '1', '2', '3', '4', '5'],
    op: (i, j) => (i + j) % 6,
    identity: 0,
    abelian: true,
  },
  {
    id: 's3',
    name: 'S₃ (permutations of 3)',
    elements: ['e', '(12)', '(13)', '(23)', '(123)', '(132)'],
    op: (i, j) => {
      const perms = [[0,1,2],[1,0,2],[2,1,0],[0,2,1],[1,2,0],[2,0,1]]
      const p = perms[i], q = perms[j]
      const r = [p[q[0]], p[q[1]], p[q[2]]]
      return perms.findIndex((pp) => pp[0]===r[0] && pp[1]===r[1] && pp[2]===r[2])
    },
    identity: 0,
    abelian: false,
  },
]

export function GroupTesterWidget() {
  const [gid, setGid] = useState('z4')
  const g = GROUPS.find((x) => x.id === gid)!
  const n = g.elements.length
  const table = useMemo(() => g.elements.map((_, i) => g.elements.map((_, j) => g.op(i, j))), [g])

  const orderOf = (i: number) => {
    let k = 1, cur = g.op(i, i)
    while (cur !== g.identity && k <= n + 1) { cur = g.op(cur, i); k++ }
    return k > n ? Infinity : k
  }

  return (
    <WidgetShell
      title="Group axioms on real groups"
      description="Inspect the Cayley table. All four group axioms (closure, associativity, identity, inverses) hold by construction."
      accentClass="border-teal-200 bg-gradient-to-br from-teal-50 to-white"
    >
      <div className="space-y-3">
        <RadioGroup value={gid} onValueChange={setGid} className="flex flex-wrap gap-2">
          {GROUPS.map((gp) => (
            <label key={gp.id} className={`flex cursor-pointer items-center gap-1 rounded-md border px-2 py-1 text-xs ${gid === gp.id ? 'border-teal-400 bg-teal-50' : 'border-slate-200'}`}>
              <RadioGroupItem value={gp.id} id={`g-${gp.id}`} />
              <span className="font-mono">{gp.name}</span>
            </label>
          ))}
        </RadioGroup>

        <div className="overflow-x-auto rounded-md border border-teal-100 bg-white">
          <table className="text-center font-mono text-xs">
            <thead className="bg-teal-100/70">
              <tr>
                <th className="px-2 py-1 text-teal-800">*</th>
                {g.elements.map((el, j) => <th key={j} className="px-2 py-1 text-teal-800">{el}</th>)}
              </tr>
            </thead>
            <tbody>
              {table.map((row, i) => (
                <tr key={i} className="border-t">
                  <td className="bg-teal-50 px-2 py-1 font-bold text-teal-800">{g.elements[i]}</td>
                  {row.map((v, j) => (
                    <td key={j} className={`px-2 py-1 ${v === g.identity ? 'bg-teal-100 font-bold' : ''}`}>
                      {g.elements[v]}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex flex-wrap gap-2">
          <MiniBadge on={true} label="closure" color="teal" />
          <MiniBadge on={true} label="associative" color="teal" />
          <MiniBadge on={true} label="identity" color="teal" />
          <MiniBadge on={true} label="inverses" color="teal" />
          <MiniBadge on={g.abelian} label="Abelian" color="teal" />
        </div>

        <div className="rounded-md bg-white p-3 text-xs shadow-sm">
          <div className="mb-1 font-semibold">Order of each element</div>
          <div className="flex flex-wrap gap-1.5">
            {g.elements.map((el, i) => (
              <Badge key={i} variant="outline" className="font-mono">{el}: {orderOf(i) === Infinity ? '∞' : orderOf(i)}</Badge>
            ))}
          </div>
        </div>

        <TipBox color="teal">{g.abelian ? `${g.name} is Abelian (commutative).` : `${g.name} is non-Abelian — order of multiplication matters.`}</TipBox>
      </div>
    </WidgetShell>
  )
}

// ============================================================
// subgroup-finder — show subgroups of Z_n
// ============================================================
export function SubgroupFinderWidget() {
  const [n, setN] = useState(6)
  // Subgroups of (Z_n, +) correspond to divisors of n
  const divisors = useMemo(() => {
    const ds: number[] = []
    for (let d = 1; d <= n; d++) if (n % d === 0) ds.push(d)
    return ds
  }, [n])

  return (
    <WidgetShell
      title="Subgroups of (ℤₙ, +)"
      description="Every subgroup of a cyclic group is cyclic. The subgroups of (ℤₙ, +) are exactly ⟨d⟩ for each divisor d of n."
      accentClass="border-teal-200 bg-gradient-to-br from-teal-50 to-white"
    >
      <div className="space-y-3">
        <Label>n = <span className="font-mono text-teal-700">{n}</span></Label>
        <div className="flex flex-wrap gap-1">
          {[4, 6, 8, 10, 12, 15].map((v) => (
            <Button key={v} size="sm" variant={n === v ? 'default' : 'outline'} className={n === v ? 'bg-teal-600 text-white' : 'border-teal-200 text-teal-700'} onClick={() => setN(v)}>n={v}</Button>
          ))}
        </div>

        <div className="space-y-2">
          {divisors.map((d) => {
            // ⟨d⟩ = {0, d, 2d, 3d, ...} mod n
            const subgroup: number[] = []
            let cur = 0
            do { subgroup.push(cur); cur = (cur + d) % n } while (cur !== 0 && subgroup.length < n)
            const order = subgroup.length
            return (
              <div key={d} className="flex items-center gap-3 rounded-md bg-white p-2 shadow-sm">
                <Badge variant="outline" className="font-mono">⟨{d}⟩</Badge>
                <span className="font-mono text-xs text-slate-600">{`{${subgroup.join(', ')}}`}</span>
                <span className="ml-auto text-xs text-teal-700">order {order}</span>
              </div>
            )
          })}
        </div>

        <TipBox color="teal">Lagrange's theorem: each subgroup order ({divisors.map((d) => n / d).join(', ')}) divides |G| = {n}.</TipBox>
      </div>
    </WidgetShell>
  )
}

// ============================================================
// cyclic-generator — show which elements generate Z_n
// ============================================================
export function CyclicGeneratorWidget() {
  const [n, setN] = useState(6)
  const gens = useMemo(() => {
    // generators are those k coprime to n
    const gcd = (a: number, b: number): number => b === 0 ? a : gcd(b, a % b)
    const list: { k: number; generates: number[]; isGen: boolean }[] = []
    for (let k = 0; k < n; k++) {
      const seq: number[] = []
      let cur = 0
      do { seq.push(cur); cur = (cur + k) % n } while (cur !== 0 && seq.length < n)
      list.push({ k, generates: seq, isGen: seq.length === n })
    }
    return list
  }, [n])

  const gcd = (a: number, b: number): number => b === 0 ? a : gcd(b, a % b)
  const phi = gens.filter((g) => g.isGen).length

  return (
    <WidgetShell
      title="Cyclic group generators of (ℤₙ, +)"
      description="An element k generates the whole group iff gcd(k, n) = 1. The number of generators is Euler's φ(n)."
      accentClass="border-teal-200 bg-gradient-to-br from-teal-50 to-white"
    >
      <div className="space-y-3">
        <div className="flex flex-wrap gap-1">
          {[4, 5, 6, 8, 10, 12].map((v) => (
            <Button key={v} size="sm" variant={n === v ? 'default' : 'outline'} className={n === v ? 'bg-teal-600 text-white' : 'border-teal-200 text-teal-700'} onClick={() => setN(v)}>n={v}</Button>
          ))}
        </div>

        <div className="space-y-1.5">
          {gens.map(({ k, generates, isGen }) => (
            <div key={k} className={`flex items-center gap-2 rounded-md p-2 text-xs ${isGen ? 'bg-emerald-50 border border-emerald-200' : 'bg-white border border-slate-100'}`}>
              <span className="font-mono font-bold text-teal-700">⟨{k}⟩:</span>
              <span className="font-mono">{`{${generates.join(', ')}}`}</span>
              <span className="ml-auto">
                {isGen ? (
                  <Badge className="bg-emerald-500 text-white">generator ✓</Badge>
                ) : (
                  <Badge variant="outline" className="text-slate-500">gcd({k},{n})={gcd(k, n)}</Badge>
                )}
              </span>
            </div>
          ))}
        </div>

        <TipBox color="teal">φ({n}) = {phi} — that's how many generators (ℤ{n}, +) has.</TipBox>
      </div>
    </WidgetShell>
  )
}

// ============================================================
// ring-tester — verify ring axioms and classify
// ============================================================
type Ring = {
  id: string
  name: string
  hasUnity: boolean
  commutative: boolean
  integralDomain: boolean
  field: boolean
  note: string
}

const RINGS: Ring[] = [
  { id: 'z', name: '(ℤ, +, ·)', hasUnity: true, commutative: true, integralDomain: true, field: false, note: 'Has unity (1), commutative, no zero divisors. But 2 has no inverse — not a field.' },
  { id: 'q', name: '(ℚ, +, ·)', hasUnity: true, commutative: true, integralDomain: true, field: true, note: 'Every non-zero rational has a reciprocal — this is a field.' },
  { id: 'r', name: '(ℝ, +, ·)', hasUnity: true, commutative: true, integralDomain: true, field: true, note: 'Real numbers — also a field.' },
  { id: 'zn', name: '(ℤ₆, +, ·)', hasUnity: true, commutative: true, integralDomain: false, field: false, note: '2 · 3 = 0 (mod 6) — has zero divisors, so not an integral domain.' },
  { id: 'm2r', name: '(M₂(ℝ), +, ·)', hasUnity: true, commutative: false, integralDomain: false, field: false, note: '2×2 matrices under + and ·. Non-commutative and has zero divisors.' },
  { id: '2z', name: '(2ℤ, +, ·)', hasUnity: false, commutative: true, integralDomain: false, field: false, note: 'Even integers — no multiplicative identity. Only a commutative ring.' },
]

export function RingTesterWidget() {
  const [rid, setRid] = useState('z')
  const r = RINGS.find((x) => x.id === rid)!
  return (
    <WidgetShell
      title="Ring classification ladder"
      description="Pick a structure. Each tick adds one axiom: ring → with unity → commutative → integral domain → field."
      accentClass="border-teal-200 bg-gradient-to-br from-teal-50 to-white"
    >
      <div className="space-y-3">
        <RadioGroup value={rid} onValueChange={setRid} className="flex flex-wrap gap-2">
          {RINGS.map((rg) => (
            <label key={rg.id} className={`flex cursor-pointer items-center gap-1 rounded-md border px-2 py-1 text-xs ${rid === rg.id ? 'border-teal-400 bg-teal-50' : 'border-slate-200'}`}>
              <RadioGroupItem value={rg.id} id={`r-${rg.id}`} />
              <span className="font-mono">{rg.name}</span>
            </label>
          ))}
        </RadioGroup>

        <div className="space-y-1.5 rounded-md bg-white p-3 shadow-sm">
          <MiniBadge on={true} label="ring axioms" color="teal" />
          <MiniBadge on={r.hasUnity} label="has unity (1)" color="teal" />
          <MiniBadge on={r.commutative} label="commutative ·" color="teal" />
          <MiniBadge on={r.integralDomain} label="no zero divisors (integral domain)" color="teal" />
          <MiniBadge on={r.field} label="every non-zero has inverse (FIELD)" color="teal" />
        </div>

        <TipBox color="teal">{r.note}</TipBox>
      </div>
    </WidgetShell>
  )
}
