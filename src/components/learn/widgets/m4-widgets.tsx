'use client'

import { useState, useMemo } from 'react'
import { WidgetShell, TipBox } from './widget-shell'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

// ============================================================
// inclusion-exclusion — count union of 2 or 3 sets
// ============================================================
export function InclusionExclusionWidget() {
  const [a, setA] = useState('18')
  const [b, setB] = useState('15')
  const [c, setC] = useState('12')
  const [ab, setAB] = useState('8')
  const [ac, setAC] = useState('6')
  const [bc, setBC] = useState('7')
  const [abc, setABC] = useState('4')

  const A = +a, B = +b, C = +c, AB = +ab, AC = +ac, BC = +bc, ABC = +abc
  const valid = [A, B, C, AB, AC, BC, ABC].every((n) => !isNaN(n) && n >= 0)
  const union = valid ? A + B + C - AB - AC - BC + ABC : NaN
  const onlyA = valid ? A - AB - AC + ABC : NaN
  const onlyB = valid ? B - AB - BC + ABC : NaN
  const onlyC = valid ? C - AC - BC + ABC : NaN

  return (
    <WidgetShell
      title="Inclusion–Exclusion Principle"
      description="|A ∪ B ∪ C| = |A| + |B| + |C| − |A∩B| − |A∩C| − |B∩C| + |A∩B∩C|. Type the seven region sizes to see the union."
      accentClass="border-rose-200 bg-gradient-to-br from-rose-50 to-white"
    >
      <div className="space-y-3">
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          <NumField label="|A|" value={a} set={setA} color="text-emerald-700" />
          <NumField label="|B|" value={b} set={setB} color="text-amber-700" />
          <NumField label="|C|" value={c} set={setC} color="text-violet-700" />
          <NumField label="|A∩B|" value={ab} set={setAB} color="text-slate-700" />
          <NumField label="|A∩C|" value={ac} set={setAC} color="text-slate-700" />
          <NumField label="|B∩C|" value={bc} set={setBC} color="text-slate-700" />
          <NumField label="|A∩B∩C|" value={abc} set={setABC} color="text-slate-700" />
        </div>

        {valid ? (
          <>
            <div className="rounded-md border-2 border-rose-200 bg-rose-50 p-3 text-center">
              <div className="text-xs font-semibold text-rose-700">|A ∪ B ∪ C|</div>
              <div className="font-mono text-2xl font-bold text-rose-800">{union}</div>
            </div>
            <div className="grid grid-cols-3 gap-2 text-center text-xs">
              <div className="rounded-md bg-emerald-50 p-2">
                <div className="text-emerald-700">only A</div>
                <div className="font-mono text-base font-bold">{onlyA}</div>
              </div>
              <div className="rounded-md bg-amber-50 p-2">
                <div className="text-amber-700">only B</div>
                <div className="font-mono text-base font-bold">{onlyB}</div>
              </div>
              <div className="rounded-md bg-violet-50 p-2">
                <div className="text-violet-700">only C</div>
                <div className="font-mono text-base font-bold">{onlyC}</div>
              </div>
            </div>
            <div className="rounded-md bg-white p-2 text-center text-xs font-mono">
              {A} + {B} + {C} − {AB} − {AC} − {BC} + {ABC} = <span className="font-bold text-rose-700">{union}</span>
            </div>
          </>
        ) : (
          <div className="rounded-md bg-rose-50 p-3 text-xs text-rose-700">All values must be non-negative numbers.</div>
        )}

        <TipBox color="rose">The pattern alternates +, −, +, −, … over k-fold intersections. Each region is counted the right number of times.</TipBox>
      </div>
    </WidgetShell>
  )
}

function NumField({ label, value, set, color }: { label: string; value: string; set: (v: string) => void; color: string }) {
  return (
    <div>
      <Label className={`text-xs font-mono ${color}`}>{label}</Label>
      <Input value={value} onChange={(e) => set(e.target.value)} className="font-mono text-sm" />
    </div>
  )
}

// ============================================================
// solving-methods — compare characteristic-equation and iteration
// ============================================================
export function SolvingMethodsWidget() {
  // Fibonacci: a_n = a_{n-1} + a_{n-2}, a_0=0, a_1=1
  // roots of r^2 = r + 1: phi = (1+√5)/2, psi = (1-√5)/2
  const phi = (1 + Math.sqrt(5)) / 2
  const psi = (1 - Math.sqrt(5)) / 2
  const binet = (n: number) => Math.round((Math.pow(phi, n) - Math.pow(psi, n)) / Math.sqrt(5))
  const iter = (n: number) => {
    if (n === 0) return 0
    if (n === 1) return 1
    let a = 0, b = 1
    for (let i = 2; i <= n; i++) [a, b] = [b, a + b]
    return b
  }
  const terms = Array.from({ length: 10 }, (_, i) => i)
  const [method, setMethod] = useState<'characteristic' | 'iteration' | 'master'>('characteristic')

  return (
    <WidgetShell
      title="Solving methods compared"
      description="Three classic techniques applied to Fibonacci. Pick a method to see how each one arrives at the answer."
      accentClass="border-rose-200 bg-gradient-to-br from-rose-50 to-white"
    >
      <div className="space-y-3">
        <div className="flex flex-wrap gap-1">
          {([
            { id: 'characteristic', name: 'Characteristic equation' },
            { id: 'iteration', name: 'Iteration / unfolding' },
            { id: 'master', name: 'Master theorem' },
          ] as const).map((m) => (
            <Button
              key={m.id}
              size="sm"
              variant={method === m.id ? 'default' : 'outline'}
              className={method === m.id ? 'bg-rose-600 text-white' : 'border-rose-200 text-rose-700'}
              onClick={() => setMethod(m.id)}
            >{m.name}</Button>
          ))}
        </div>

        <div className="rounded-md border border-rose-200 bg-white p-3">
          {method === 'characteristic' && (
            <div className="space-y-1 text-sm">
              <div className="font-mono">aₙ = aₙ₋₁ + aₙ₋₂  →  r² = r + 1</div>
              <div className="font-mono text-xs">Roots: φ = (1+√5)/2 ≈ {phi.toFixed(4)}, ψ = (1−√5)/2 ≈ {psi.toFixed(4)}</div>
              <div className="font-mono">aₙ = A·φⁿ + B·ψⁿ</div>
              <div className="font-mono text-xs">Using a₀=0, a₁=1: A = 1/√5, B = −1/√5</div>
              <div className="rounded bg-rose-50 p-2 font-mono text-rose-700">Closed form: aₙ = (φⁿ − ψⁿ) / √5  (Binet's formula)</div>
            </div>
          )}
          {method === 'iteration' && (
            <div className="space-y-1 text-sm font-mono">
              <div>aₙ = aₙ₋₁ + aₙ₋₂</div>
              <div>= (aₙ₋₂ + aₙ₋₃) + (aₙ₋₃ + aₙ₋₄)</div>
              <div>= ... expanding until we hit a₀, a₁</div>
              <div className="rounded bg-rose-50 p-2 text-xs text-rose-700">After n steps: aₙ = sum of binomial coefficients along the recursion tree — this leads back to Fibonacci numbers themselves.</div>
            </div>
          )}
          {method === 'master' && (
            <div className="space-y-1 text-sm">
              <div className="font-mono">T(n) = aT(n/b) + f(n)</div>
              <div className="text-xs text-muted-foreground">Three cases depending on f vs n^(log_b a):</div>
              <ul className="ml-4 list-disc text-xs space-y-1">
                <li><strong>Case 1:</strong> f = O(n^(log_b a − ε)) → T = Θ(n^(log_b a))</li>
                <li><strong>Case 2:</strong> f = Θ(n^(log_b a)) → T = Θ(n^(log_b a) · log n)</li>
                <li><strong>Case 3:</strong> f = Ω(n^(log_b a + ε)) → T = Θ(f)</li>
              </ul>
              <div className="rounded bg-rose-50 p-2 text-xs text-rose-700">Example: merge sort T(n) = 2T(n/2) + n falls in Case 2 → Θ(n log n).</div>
            </div>
          )}
        </div>

        <div className="rounded-md border border-emerald-200 bg-emerald-50 p-3">
          <div className="text-xs font-semibold text-emerald-700">Fibonacci sequence (verified by Binet's formula)</div>
          <div className="mt-1 flex flex-wrap gap-1.5">
            {terms.map((n) => (
              <span key={n} className="rounded bg-white px-2 py-0.5 font-mono text-xs">
                a{n}={binet(n)} <span className="text-emerald-600">({iter(n)})</span>
              </span>
            ))}
          </div>
          <div className="mt-1 text-[10px] text-emerald-700">Both methods agree — that's the validation!</div>
        </div>
      </div>
    </WidgetShell>
  )
}
