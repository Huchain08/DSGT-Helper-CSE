'use client'

import { useMemo, useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'

// Venn Diagram — three-circle layout with toggles for membership in A, B, C.
// Shows union, intersection, difference, symmetric difference of selected sets.

const U = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

export function VennWidget() {
  const [useC, setUseC] = useState(false)
  const [setA, setSetA] = useState<Set<number>>(new Set([1, 2, 3, 4]))
  const [setB, setSetB] = useState<Set<number>>(new Set([3, 4, 5, 6]))
  const [setC, setSetC] = useState<Set<number>>(new Set([4, 5, 7, 8]))

  const toggle = (s: Set<number>, n: number, set: (s: Set<number>) => void) => {
    const next = new Set(s)
    if (next.has(n)) next.delete(n)
    else next.add(n)
    set(next)
  }

  const union = useMemo(() => new Set([...setA, ...setB, ...(useC ? setC : [])]), [setA, setB, setC, useC])
  const intersection = useMemo(() => {
    const i = new Set([...setA].filter((x) => setB.has(x)))
    if (useC) for (const x of [...i]) if (!setC.has(x)) i.delete(x)
    return i
  }, [setA, setB, setC, useC])
  const difference = useMemo(() => new Set([...setA].filter((x) => !setB.has(x) && (!useC || !setC.has(x)))), [setA, setB, setC, useC])
  const symDiff = useMemo(() => {
    const s = new Set<number>()
    for (const x of setA) if (!setB.has(x) && (!useC || !setC.has(x))) s.add(x)
    for (const x of setB) if (!setA.has(x) && (!useC || !setC.has(x))) s.add(x)
    if (useC) for (const x of setC) if (!setA.has(x) && !setB.has(x)) s.add(x)
    return s
  }, [setA, setB, setC, useC])

  const fmt = (s: Set<number>) => (s.size === 0 ? '∅' : `{${[...s].sort((a, b) => a - b).join(', ')}}`)

  // SVG layout
  const r = 80
  const cx1 = 110, cy1 = 110
  const cx2 = 170, cy2 = 110
  const cx3 = 140, cy3 = 160

  // Determine which region each element of U belongs to
  const regionOf = (n: number) => {
    const inA = setA.has(n)
    const inB = setB.has(n)
    const inC = useC && setC.has(n)
    return { inA, inB, inC }
  }

  // Place each element at the centroid of the regions it belongs to
  const positionOf = (n: number) => {
    const { inA, inB, inC } = regionOf(n)
    const xs: number[] = []
    const ys: number[] = []
    if (inA) { xs.push(cx1); ys.push(cy1) }
    if (inB) { xs.push(cx2); ys.push(cy2) }
    if (inC) { xs.push(cx3); ys.push(cy3) }
    if (xs.length === 0) {
      // outside all — place in the corners
      return { x: 30, y: 220 }
    }
    return { x: xs.reduce((a, b) => a + b, 0) / xs.length, y: ys.reduce((a, b) => a + b, 0) / ys.length }
  }

  return (
    <Card className="border-emerald-200 bg-gradient-to-br from-emerald-50 to-white">
      <CardHeader>
        <CardTitle className="text-emerald-700">Set Operations Visualiser</CardTitle>
        <CardDescription>
          Click any number to toggle its membership in A, B, C. Live read-outs show union, intersection, difference, and symmetric difference.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-6 md:grid-cols-2">
        <div className="space-y-3">
          <label className="flex items-center gap-2 text-sm">
            <Switch checked={useC} onCheckedChange={setUseC} />
            <span>Show third set <span className="font-mono">C</span></span>
          </label>

          <svg viewBox="0 0 280 250" className="w-full max-w-md rounded-lg border border-emerald-100 bg-white">
            {/* Universal set */}
            <rect x="5" y="5" width="270" height="240" fill="none" stroke="#94a3b8" strokeDasharray="4 3" />
            <text x="12" y="20" className="fill-slate-500" fontSize="11">U</text>

            {/* Circles */}
            <circle cx={cx1} cy={cy1} r={r} fill="rgba(16,185,129,0.18)" stroke="rgb(5,150,105)" strokeWidth="2" />
            <circle cx={cx2} cy={cy2} r={r} fill="rgba(244,63,94,0.18)" stroke="rgb(225,29,72)" strokeWidth="2" />
            {useC && (
              <circle cx={cx3} cy={cy3} r={r} fill="rgba(139,92,246,0.18)" stroke="rgb(124,58,237)" strokeWidth="2" />
            )}

            {/* Labels */}
            <text x={cx1 - 60} y={cy1 - 50} fontSize="14" fontWeight="700" fill="rgb(5,150,105)">A</text>
            <text x={cx2 + 50} y={cy2 - 50} fontSize="14" fontWeight="700" fill="rgb(225,29,72)">B</text>
            {useC && <text x={cx3 - 5} y={cy3 + 75} fontSize="14" fontWeight="700" fill="rgb(124,58,237)">C</text>}

            {/* Numbers */}
            {U.map((n) => {
              const pos = positionOf(n)
              return (
                <g key={n} onClick={() => {
                  if (setA.has(n)) toggle(setA, n, setSetA)
                  else if (setB.has(n)) toggle(setB, n, setSetB)
                  else if (useC && setC.has(n)) toggle(setC, n, setSetC)
                  else setSetA(new Set([...setA, n]))
                }}>
                  <circle
                    cx={pos.x}
                    cy={pos.y}
                    r="11"
                    className="cursor-pointer transition-all hover:opacity-80"
                    fill={setA.has(n) ? 'rgb(5,150,105)' : setB.has(n) ? 'rgb(225,29,72)' : useC && setC.has(n) ? 'rgb(124,58,237)' : '#e2e8f0'}
                  />
                  <text x={pos.x} y={pos.y + 4} textAnchor="middle" fontSize="11" fill="white" fontWeight="600">
                    {n}
                  </text>
                </g>
              )
            })}
          </svg>

          <p className="text-xs text-muted-foreground">
            Tip: click a number once to put it in A. Click it again to remove. To move to B/C, drag the toggles below.
          </p>
          <div className="flex flex-wrap gap-3 text-xs">
            {U.map((n) => (
              <div key={n} className="flex flex-col items-center gap-1">
                <span className="font-mono">{n}</span>
                <div className="flex gap-1">
                  <button
                    onClick={() => toggle(setA, n, setSetA)}
                    className={`h-5 w-5 rounded text-[10px] font-bold ${setA.has(n) ? 'bg-emerald-500 text-white' : 'bg-emerald-100 text-emerald-700'}`}
                    title="Toggle A"
                  >A</button>
                  <button
                    onClick={() => toggle(setB, n, setSetB)}
                    className={`h-5 w-5 rounded text-[10px] font-bold ${setB.has(n) ? 'bg-rose-500 text-white' : 'bg-rose-100 text-rose-700'}`}
                    title="Toggle B"
                  >B</button>
                  {useC && (
                    <button
                      onClick={() => toggle(setC, n, setSetC)}
                      className={`h-5 w-5 rounded text-[10px] font-bold ${setC.has(n) ? 'bg-violet-500 text-white' : 'bg-violet-100 text-violet-700'}`}
                      title="Toggle C"
                    >C</button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-3 text-sm">
          <ReadOut label="A" value={fmt(setA)} color="text-emerald-700" />
          <ReadOut label="B" value={fmt(setB)} color="text-rose-700" />
          {useC && <ReadOut label="C" value={fmt(setC)} color="text-violet-700" />}
          <div className="my-2 border-t" />
          <ReadOut label="A ∪ B ∪ C" value={fmt(union)} color="text-slate-700" />
          <ReadOut label="A ∩ B ∩ C" value={fmt(intersection)} color="text-slate-700" />
          <ReadOut label="A − (B ∪ C)" value={fmt(difference)} color="text-slate-700" />
          <ReadOut label="A △ B △ C" value={fmt(symDiff)} color="text-slate-700" />
          <div className="rounded-lg bg-amber-50 p-3 text-xs text-amber-900">
            <strong>Tip:</strong> The symmetric difference △ contains elements in an odd number of the sets.
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function ReadOut({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <div className="flex items-baseline justify-between gap-3 rounded-md bg-white px-3 py-2 shadow-sm">
      <span className={`font-mono text-sm font-semibold ${color}`}>{label}</span>
      <span className="font-mono text-sm">{value}</span>
    </div>
  )
}
