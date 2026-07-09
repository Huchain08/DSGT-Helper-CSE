'use client'

import { useMemo, useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'

// Recurrence Relation Solver — solve linear homogeneous recurrences of order 1
// or 2 with constant coefficients. Form: a_n = c1·a_{n-1} + c2·a_{n-2}.

export function RecurrenceSolver() {
  const [c1, setC1] = useState('1')
  const [c2, setC2] = useState('1')
  const [a0, setA0] = useState('0')
  const [a1, setA1] = useState('1')
  const [nTerms, setNTerms] = useState(10)

  const result = useMemo(() => {
    const A = parseFloat(c1)
    const B = parseFloat(c2)
    const X0 = parseFloat(a0)
    const X1 = parseFloat(a1)
    if ([A, B, X0, X1].some((v) => isNaN(v))) return { error: 'Enter valid numbers in all fields.' }

    // Generate terms
    const terms: number[] = [X0, X1]
    for (let i = 2; i < nTerms; i++) terms.push(A * terms[i - 1] + B * terms[i - 2])

    // Solve characteristic equation: r² = A·r + B  (treating single-step as B=0)
    // r² − A·r − B = 0
    const disc = A * A + 4 * B
    let form: string
    let closedForm: string
    if (Math.abs(B) < 1e-9) {
      // Order-1: a_n = A·a_{n-1}, closed form a_n = a_0·A^n (or a_1·A^{n-1})
      form = `aₙ = ${A}·aₙ₋₁`
      closedForm = `aₙ = ${X0}·(${A})ⁿ`
    } else if (disc > 0) {
      const r1 = (A + Math.sqrt(disc)) / 2
      const r2 = (A - Math.sqrt(disc)) / 2
      // Solve X0 = α + β, X1 = α·r1 + β·r2
      const det = r1 - r2
      const alpha = (X1 - X0 * r2) / det
      const beta = (X0 * r1 - X1) / det
      form = `aₙ = ${A}·aₙ₋₁ + ${B}·aₙ₋₂  (roots r₁=${r1.toFixed(4)}, r₂=${r2.toFixed(4)})`
      closedForm = `aₙ = ${alpha.toFixed(4)}·(${r1.toFixed(4)})ⁿ + ${beta.toFixed(4)}·(${r2.toFixed(4)})ⁿ`
    } else if (Math.abs(disc) < 1e-9) {
      const r = A / 2
      const alpha = X0
      const beta = X1 - X0 * r
      form = `aₙ = ${A}·aₙ₋₁ + ${B}·aₙ₋₂  (repeated root r=${r.toFixed(4)})`
      closedForm = `aₙ = (${alpha.toFixed(4)} + ${beta.toFixed(4)}·n)·(${r.toFixed(4)})ⁿ`
    } else {
      const re = A / 2
      const im = Math.sqrt(-disc) / 2
      const mag = Math.hypot(re, im)
      const theta = Math.atan2(im, re)
      form = `aₙ = ${A}·aₙ₋₁ + ${B}·aₙ₋₂  (complex roots ${re.toFixed(3)} ± ${im.toFixed(3)}i)`
      closedForm = `aₙ = ${mag.toFixed(4)}ⁿ · (C₁ cos(${theta.toFixed(4)}n) + C₂ sin(${theta.toFixed(4)}n))`
    }

    return { terms, form, closedForm }
  }, [c1, c2, a0, a1, nTerms])

  const presets: { name: string; data: { c1: string; c2: string; a0: string; a1: string } }[] = [
    { name: 'Fibonacci', data: { c1: '1', c2: '1', a0: '0', a1: '1' } },
    { name: 'Powers of 2', data: { c1: '2', c2: '0', a0: '1', a1: '2' } },
    { name: 'Towers of Hanoi', data: { c1: '2', c2: '1', a0: '0', a1: '1' } },
    { name: 'Lucas', data: { c1: '1', c2: '1', a0: '2', a1: '1' } },
  ]

  const maxTerm = result && 'terms' in result ? Math.max(...result.terms.map(Math.abs)) : 1

  return (
    <Card className="border-rose-200 bg-gradient-to-br from-rose-50 to-white">
      <CardHeader>
        <CardTitle className="text-rose-700">Recurrence Solver</CardTitle>
        <CardDescription>
          Solve <span className="font-mono">aₙ = c₁·aₙ₋₁ + c₂·aₙ₋₂</span> with given initial values. Try the Fibonacci preset!
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-5">
        <div className="grid gap-3 sm:grid-cols-4">
          <div>
            <Label htmlFor="c1">c₁</Label>
            <Input id="c1" value={c1} onChange={(e) => setC1(e.target.value)} className="font-mono" />
          </div>
          <div>
            <Label htmlFor="c2">c₂</Label>
            <Input id="c2" value={c2} onChange={(e) => setC2(e.target.value)} className="font-mono" />
          </div>
          <div>
            <Label htmlFor="a0">a₀</Label>
            <Input id="a0" value={a0} onChange={(e) => setA0(e.target.value)} className="font-mono" />
          </div>
          <div>
            <Label htmlFor="a1">a₁</Label>
            <Input id="a1" value={a1} onChange={(e) => setA1(e.target.value)} className="font-mono" />
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {presets.map((p) => (
            <Button
              key={p.name}
              size="sm"
              variant="outline"
              onClick={() => {
                setC1(p.data.c1); setC2(p.data.c2); setA0(p.data.a0); setA1(p.data.a1)
              }}
              className="border-rose-200 text-rose-700 hover:bg-rose-100"
            >
              {p.name}
            </Button>
          ))}
        </div>

        {result && 'error' in result ? (
          <div className="rounded-lg bg-rose-100 p-3 text-rose-800">{result.error}</div>
        ) : result && 'terms' in result ? (
          <>
            <div className="rounded-lg bg-white p-3 shadow-sm">
              <div className="text-xs uppercase tracking-wide text-muted-foreground">Recurrence</div>
              <div className="font-mono text-sm">{result.form}</div>
              <div className="mt-2 text-xs uppercase tracking-wide text-muted-foreground">Closed form</div>
              <div className="font-mono text-sm break-words">{result.closedForm}</div>
            </div>

            <div>
              <div className="mb-1 flex items-center justify-between">
                <span className="text-sm font-medium">Sequence (first {result.terms.length} terms)</span>
                <Badge variant="outline" className="font-mono">
                  growth: {result.terms[result.terms.length - 1] > result.terms[result.terms.length - 2] ? '↗' : result.terms[result.terms.length - 1] < result.terms[result.terms.length - 2] ? '↘' : '→'}
                </Badge>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {result.terms.map((t, i) => (
                  <div
                    key={i}
                    className="flex flex-col items-center rounded-md bg-rose-50 px-2 py-1 text-rose-700"
                    style={{ transform: `scale(${0.85 + 0.15 * Math.min(1, Math.abs(t) / maxTerm)})` }}
                  >
                    <span className="text-[10px] text-muted-foreground">a{i}</span>
                    <span className="font-mono text-xs font-bold">{Math.abs(t) > 1e9 ? t.toExponential(2) : t}</span>
                  </div>
                ))}
              </div>
            </div>
          </>
        ) : null}
      </CardContent>
    </Card>
  )
}
