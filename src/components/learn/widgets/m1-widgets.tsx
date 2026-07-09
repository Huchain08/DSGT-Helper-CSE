'use client'

import { useState } from 'react'
import { WidgetShell, TipBox } from './widget-shell'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'

// ============================================================
// set-hierarchy — visualise subsets and power set
// ============================================================
export function SetHierarchyWidget() {
  const [base, setBase] = useState<Set<string>>(new Set(['a', 'b']))
  const universe = ['a', 'b', 'c', 'd']

  const subsets = (() => {
    const arr = [...base]
    const result: string[][] = [[]]
    for (const el of arr) {
      const len = result.length
      for (let i = 0; i < len; i++) result.push([...result[i], el])
    }
    return result.sort((x, y) => x.length - y.length)
  })()

  const toggle = (el: string) => {
    const next = new Set(base)
    if (next.has(el)) next.delete(el)
    else next.add(el)
    setBase(next)
  }

  return (
    <WidgetShell
      title="Sets, subsets & power set"
      description="Toggle elements to build set A. The power set P(A) — the set of all subsets — is computed live."
      accentClass="border-emerald-200 bg-gradient-to-br from-emerald-50 to-white"
    >
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <Label className="text-xs">Universal set U = {`{a, b, c, d}`}. Pick A ⊆ U:</Label>
          <div className="flex gap-1">
            {universe.map((el) => (
              <Button
                key={el}
                size="sm"
                variant="outline"
                className={`h-7 w-7 p-0 font-mono ${base.has(el) ? 'bg-emerald-500 text-white' : 'border-emerald-200 text-emerald-700'}`}
                onClick={() => toggle(el)}
              >{el}</Button>
            ))}
          </div>
        </div>

        <div className="rounded-md border border-emerald-200 bg-white p-3">
          <div className="text-xs font-semibold text-emerald-700">Set A</div>
          <div className="font-mono text-sm">{base.size === 0 ? '∅' : `{${[...base].join(', ')}}`}</div>
          <div className="mt-1 text-xs text-emerald-700">|A| = {base.size}, |P(A)| = 2^|A| = {Math.pow(2, base.size)}</div>
        </div>

        <div className="rounded-md border border-slate-200 bg-white p-3">
          <div className="mb-1 text-xs font-semibold uppercase text-muted-foreground">Power set P(A)</div>
          <div className="flex flex-wrap gap-1.5">
            {subsets.map((s, i) => (
              <span key={i} className="rounded bg-emerald-50 px-2 py-0.5 font-mono text-xs text-emerald-700">
                {s.length === 0 ? '∅' : `{${s.join(', ')}}`}
              </span>
            ))}
          </div>
        </div>

        <TipBox color="emerald">Try making A = ∅ — its power set is {`{∅}`} with 1 element.</TipBox>
      </div>
    </WidgetShell>
  )
}

// ============================================================
// set-representation — toggle between roster / set-builder / Venn / bit-vector
// ============================================================
export function SetRepresentationWidget() {
  const [mode, setMode] = useState<'roster' | 'builder' | 'venn' | 'bits'>('roster')
  const U = ['1', '2', '3', '4', '5', '6']
  const A = new Set(['2', '4', '6'])

  return (
    <WidgetShell
      title="Four ways to write a set"
      description="The same set A can be written in many forms — pick a representation to see it."
      accentClass="border-emerald-200 bg-gradient-to-br from-emerald-50 to-white"
    >
      <div className="space-y-3">
        <div className="flex flex-wrap gap-1">
          {(['roster', 'builder', 'venn', 'bits'] as const).map((m) => (
            <Button
              key={m}
              size="sm"
              variant={mode === m ? 'default' : 'outline'}
              className={mode === m ? 'bg-emerald-600 text-white' : 'border-emerald-200 text-emerald-700'}
              onClick={() => setMode(m)}
            >{m}</Button>
          ))}
        </div>

        <div className="rounded-md border border-emerald-200 bg-white p-4">
          {mode === 'roster' && (
            <div>
              <div className="text-xs font-semibold text-emerald-700">Roster / tabular form</div>
              <div className="mt-1 font-mono text-sm">A = {`{2, 4, 6}`}</div>
              <div className="mt-2 text-xs text-muted-foreground">List each element explicitly inside braces.</div>
            </div>
          )}
          {mode === 'builder' && (
            <div>
              <div className="text-xs font-semibold text-emerald-700">Set-builder form</div>
              <div className="mt-1 font-mono text-sm">A = {`{x ∈ ℕ : 1 ≤ x ≤ 6 ∧ 2 | x}`}</div>
              <div className="mt-2 text-xs text-muted-foreground">Describe membership by a rule.</div>
            </div>
          )}
          {mode === 'venn' && (
            <div>
              <div className="text-xs font-semibold text-emerald-700">Venn diagram</div>
              <svg viewBox="0 0 240 160" className="mt-1 w-full max-w-xs">
                <rect x="5" y="5" width="230" height="150" fill="none" stroke="#94a3b8" strokeDasharray="4 3" />
                <text x="12" y="20" fontSize="11" fill="#64748b">U</text>
                {[1, 2, 3, 4, 5, 6].map((n, i) => {
                  const inA = A.has(String(n))
                  return (
                    <g key={n}>
                      <circle cx={inA ? 100 : 180} cy={40 + (i % 6) * 18} r="10" fill={inA ? 'rgb(5,150,105)' : '#cbd5e1'} />
                      <text x={inA ? 100 : 180} y={44 + (i % 6) * 18} textAnchor="middle" fontSize="10" fill="white" fontWeight="700">{n}</text>
                    </g>
                  )
                })}
                <ellipse cx={100} cy={80} rx="55" ry="70" fill="rgba(16,185,129,0.15)" stroke="rgb(5,150,105)" strokeWidth="2" />
                <text x={100} y={155} textAnchor="middle" fontSize="13" fontWeight="700" fill="rgb(5,150,105)">A</text>
              </svg>
              <div className="mt-1 text-xs text-muted-foreground">Draw A as a region inside the universal set U.</div>
            </div>
          )}
          {mode === 'bits' && (
            <div>
              <div className="text-xs font-semibold text-emerald-700">Bit-vector (computer representation)</div>
              <div className="mt-2 overflow-x-auto">
                <table className="font-mono text-sm">
                  <thead>
                    <tr>
                      <th className="px-2 py-1 text-slate-500">elem</th>
                      {U.map((u) => <th key={u} className="px-2 py-1 text-amber-700">{u}</th>)}
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-t">
                      <td className="bg-slate-50 px-2 py-1 font-bold text-emerald-700">A</td>
                      {U.map((u) => (
                        <td key={u} className={`px-2 py-1 font-bold ${A.has(u) ? 'text-emerald-600' : 'text-slate-300'}`}>
                          {A.has(u) ? '1' : '0'}
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="mt-2 text-xs text-muted-foreground">One bit per element of U; 1 means "in A".</div>
            </div>
          )}
        </div>
      </div>
    </WidgetShell>
  )
}

// ============================================================
// set-laws — pick a law, see it applied to live sets
// ============================================================
const LAWS: { name: string; lhs: string; rhs: string; explain: string }[] = [
  { name: 'De Morgan (∪)', lhs: '(A ∪ B)ᶜ', rhs: 'Aᶜ ∩ Bᶜ', explain: "Complement of a union is the intersection of complements." },
  { name: 'De Morgan (∩)', lhs: '(A ∩ B)ᶜ', rhs: 'Aᶜ ∪ Bᶜ', explain: "Complement of an intersection is the union of complements." },
  { name: 'Distributive', lhs: 'A ∪ (B ∩ C)', rhs: '(A ∪ B) ∩ (A ∪ C)', explain: '∪ distributes over ∩, like OR over AND.' },
  { name: 'Distributive (∩)', lhs: 'A ∩ (B ∪ C)', rhs: '(A ∩ B) ∪ (A ∩ C)', explain: '∩ distributes over ∪, like AND over OR.' },
  { name: 'Idempotent', lhs: 'A ∪ A', rhs: 'A', explain: 'A set unioned with itself is just itself.' },
  { name: 'Identity', lhs: 'A ∪ ∅', rhs: 'A', explain: 'Union with the empty set changes nothing.' },
  { name: 'Complement', lhs: 'A ∪ Aᶜ', rhs: 'U', explain: 'A together with everything outside A is the universal set.' },
]

export function SetLawsWidget() {
  const [idx, setIdx] = useState(0)
  const law = LAWS[idx]
  return (
    <WidgetShell
      title="Laws of set theory"
      description="Pick a law to see its two equivalent sides and read the intuition."
      accentClass="border-emerald-200 bg-gradient-to-br from-emerald-50 to-white"
    >
      <div className="space-y-3">
        <div className="flex flex-wrap gap-1">
          {LAWS.map((l, i) => (
            <Button
              key={l.name}
              size="sm"
              variant={i === idx ? 'default' : 'outline'}
              className={i === idx ? 'bg-emerald-600 text-white' : 'border-emerald-200 text-emerald-700'}
              onClick={() => setIdx(i)}
            >{l.name}</Button>
          ))}
        </div>

        <div className="rounded-md border border-emerald-200 bg-white p-4 text-center">
          <div className="font-mono text-lg text-emerald-800">
            <span className="rounded bg-emerald-50 px-2 py-1">{law.lhs}</span>
            <span className="mx-3 text-emerald-500">≡</span>
            <span className="rounded bg-emerald-50 px-2 py-1">{law.rhs}</span>
          </div>
          <div className="mt-3 text-xs text-muted-foreground">{law.explain}</div>
        </div>

        <TipBox color="emerald">The ≡ symbol means "is logically equivalent to" — both sides describe the same set.</TipBox>
      </div>
    </WidgetShell>
  )
}

// ============================================================
// quantifier-explorer — explore ∀/∃ over a small domain
// ============================================================
export function QuantifierExplorerWidget() {
  const domain = [1, 2, 3, 4, 5, 6]
  const [predIdx, setPredIdx] = useState(0)
  const preds: { name: string; fn: (n: number) => boolean; sym: string }[] = [
    { name: 'P(n): n is even', fn: (n) => n % 2 === 0, sym: 'even(n)' },
    { name: 'P(n): n > 2', fn: (n) => n > 2, sym: 'n>2' },
    { name: 'P(n): n divides 6', fn: (n) => 6 % n === 0, sym: 'n|6' },
    { name: 'P(n): n² < 10', fn: (n) => n * n < 10, sym: 'n²<10' },
  ]
  const P = preds[predIdx]
  const all = domain.every(P.fn)
  const some = domain.some(P.fn)
  const trues = domain.filter(P.fn)
  const falses = domain.filter((n) => !P.fn(n))

  return (
    <WidgetShell
      title="Quantifiers over a domain"
      description="Pick a predicate P. The widget shows ∀x P(x) and ∃x P(x) evaluated over the domain {1,2,3,4,5,6}."
      accentClass="border-emerald-200 bg-gradient-to-br from-emerald-50 to-white"
    >
      <div className="space-y-3">
        <div className="flex flex-wrap gap-1">
          {preds.map((p, i) => (
            <Button
              key={i}
              size="sm"
              variant={i === predIdx ? 'default' : 'outline'}
              className={i === predIdx ? 'bg-emerald-600 text-white' : 'border-emerald-200 text-emerald-700'}
              onClick={() => setPredIdx(i)}
            >{p.name}</Button>
          ))}
        </div>

        <div className="overflow-x-auto rounded-md border border-slate-200 bg-white">
          <table className="w-full text-center text-sm font-mono">
            <thead className="bg-slate-100">
              <tr>
                <th className="px-3 py-2 text-slate-500">n</th>
                {domain.map((n) => <th key={n} className="px-3 py-2">{n}</th>)}
              </tr>
            </thead>
            <tbody>
              <tr className="border-t">
                <td className="bg-slate-50 px-3 py-1.5 font-bold text-emerald-700">P(n)</td>
                {domain.map((n) => (
                  <td key={n} className={`px-3 py-1.5 font-bold ${P.fn(n) ? 'text-emerald-600' : 'text-rose-500'}`}>
                    {P.fn(n) ? 'T' : 'F'}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>

        <div className="grid gap-2 sm:grid-cols-2">
          <div className={`rounded-md border p-3 ${all ? 'border-emerald-300 bg-emerald-50' : 'border-rose-300 bg-rose-50'}`}>
            <div className="font-mono text-sm font-bold">∀n P(n):</div>
            <div className={`font-mono text-lg font-bold ${all ? 'text-emerald-700' : 'text-rose-700'}`}>{all ? 'TRUE ✓' : 'FALSE ✗'}</div>
            <div className="mt-1 text-xs text-muted-foreground">{all ? 'every n satisfies P' : `fails for n = ${falses.join(', ')}`}</div>
          </div>
          <div className={`rounded-md border p-3 ${some ? 'border-emerald-300 bg-emerald-50' : 'border-rose-300 bg-rose-50'}`}>
            <div className="font-mono text-sm font-bold">∃n P(n):</div>
            <div className={`font-mono text-lg font-bold ${some ? 'text-emerald-700' : 'text-rose-700'}`}>{some ? 'TRUE ✓' : 'FALSE ✗'}</div>
            <div className="mt-1 text-xs text-muted-foreground">{some ? `witnessed by n = ${trues.join(', ')}` : 'no n satisfies P'}</div>
          </div>
        </div>

        <TipBox color="emerald">Negation rules: ¬(∀n P(n)) ≡ ∃n ¬P(n) and ¬(∃n P(n)) ≡ ∀n ¬P(n).</TipBox>
      </div>
    </WidgetShell>
  )
}

// ============================================================
// proof-walker — step through an induction proof
// ============================================================
export function ProofWalkerWidget() {
  const steps = [
    { title: 'Statement', body: 'Prove: 1 + 2 + … + n = n(n+1)/2 for all n ≥ 1.' },
    { title: 'Base case (n = 1)', body: 'LHS = 1. RHS = 1·(1+1)/2 = 1. ✓ They match, so the statement holds for n=1.' },
    { title: 'Inductive hypothesis', body: 'Assume 1 + 2 + … + k = k(k+1)/2 for some k ≥ 1.' },
    { title: 'Inductive step', body: 'Add (k+1) to both sides: LHS = (1+…+k) + (k+1) = k(k+1)/2 + (k+1) by the hypothesis.' },
    { title: 'Simplify', body: 'k(k+1)/2 + (k+1) = (k+1)(k+2)/2 — factor out (k+1).' },
    { title: 'Conclusion', body: 'This is exactly (k+1)((k+1)+1)/2 — the statement for k+1. By induction, it holds for all n ≥ 1. ∎' },
  ]
  const [step, setStep] = useState(0)
  return (
    <WidgetShell
      title="Walk through an induction proof"
      description="Step through the classic proof that 1+2+…+n = n(n+1)/2. Each step builds on the previous."
      accentClass="border-emerald-200 bg-gradient-to-br from-emerald-50 to-white"
    >
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          {steps.map((_, i) => (
            <button
              key={i}
              onClick={() => setStep(i)}
              className={`h-2.5 flex-1 rounded-full transition-all ${i <= step ? 'bg-emerald-500' : 'bg-slate-200'}`}
              aria-label={`Step ${i + 1}`}
            />
          ))}
        </div>

        <div className="rounded-md border border-emerald-200 bg-white p-4">
          <div className="text-xs font-semibold uppercase tracking-wide text-emerald-700">Step {step + 1} of {steps.length}: {steps[step].title}</div>
          <div className="mt-2 text-sm text-slate-700">{steps[step].body}</div>
        </div>

        <div className="flex justify-between">
          <Button size="sm" variant="outline" onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0}>← Previous</Button>
          <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700" onClick={() => setStep((s) => Math.min(steps.length - 1, s + 1))} disabled={step === steps.length - 1}>Next →</Button>
        </div>

        <TipBox color="emerald">An induction has two parts: a base case, and an inductive step (assume for k, prove for k+1).</TipBox>
      </div>
    </WidgetShell>
  )
}
