'use client'

import { useMemo, useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

// Function Type Visualiser — drag points in set A (left) to values in set B
// (right) to define a function. The widget classifies it as injective /
// surjective / bijective and shows the verdict live.

const A_VALUES = [1, 2, 3, 4]
const B_VALUES = ['a', 'b', 'c', 'd']

export function FunctionVisualizer() {
  // map[i] = index into B_VALUES that A[i] maps to, or -1 for "no image"
  const [map, setMap] = useState<number[]>([0, 1, 2, 3])

  const cycle = (i: number) => {
    setMap((prev) => {
      const next = [...prev]
      next[i] = (next[i] + 2) % (B_VALUES.length + 1) - 1
      return next
    })
  }

  const analysis = useMemo(() => {
    const defined = map.filter((v) => v >= 0)
    const isFunction = defined.length === A_VALUES.length
    const seen = new Set(defined)
    const injective = isFunction && defined.length === seen.size
    const imageSet = new Set(defined)
    const surjective = isFunction && imageSet.size === B_VALUES.length
    const bijective = injective && surjective
    return { isFunction, injective, surjective, bijective }
  }, [map])

  const presets: { name: string; data: number[] }[] = [
    { name: 'Identity', data: [0, 1, 2, 3] },
    { name: 'All to a', data: [0, 0, 0, 0] },
    { name: 'Swap pairs', data: [1, 0, 3, 2] },
    { name: 'Skip d', data: [0, 1, 2, 1] },
  ]

  // Layout
  const aX = 50
  const bX = 270
  const yFor = (i: number, total: number) => 50 + (i * 160) / (total - 1)

  return (
    <Card className="border-violet-200 bg-gradient-to-br from-violet-50 to-white">
      <CardHeader>
        <CardTitle className="text-violet-700">Function Type Visualiser</CardTitle>
        <CardDescription>
          Click a row to cycle Aᵢ's image through {`{a, b, c, d, ∅}`}. A proper function must hit exactly one image. Live verdict: injective, surjective, bijective.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-6 md:grid-cols-2">
        <div>
          <svg viewBox="0 0 320 220" className="w-full rounded-lg border border-violet-100 bg-white">
            {/* Set A */}
            <ellipse cx={aX} cy={110} rx="34" ry="100" fill="rgba(139,92,246,0.08)" stroke="rgb(124,58,237)" strokeWidth="2" />
            <text x={aX} y={20} textAnchor="middle" className="fill-violet-700" fontSize="13" fontWeight="700">A</text>

            {/* Set B */}
            <ellipse cx={bX} cy={110} rx="34" ry="100" fill="rgba(244,63,94,0.08)" stroke="rgb(225,29,72)" strokeWidth="2" />
            <text x={bX} y={20} textAnchor="middle" className="fill-rose-700" fontSize="13" fontWeight="700">B</text>

            {/* Arrows */}
            {map.map((bIdx, i) => {
              if (bIdx < 0) return null
              const yA = yFor(i, A_VALUES.length)
              const yB = yFor(bIdx, B_VALUES.length)
              return (
                <g key={i}>
                  <path
                    d={`M ${aX + 24} ${yA} C ${aX + 100} ${yA}, ${bX - 100} ${yB}, ${bX - 24} ${yB}`}
                    fill="none"
                    stroke="rgb(124,58,237)"
                    strokeWidth="2"
                  />
                  <polygon
                    points={`${bX - 24},${yB} ${bX - 30},${yB - 4} ${bX - 30},${yB + 4}`}
                    fill="rgb(124,58,237)"
                  />
                </g>
              )
            })}

            {/* A vertices */}
            {A_VALUES.map((v, i) => {
              const y = yFor(i, A_VALUES.length)
              return (
                <g key={`a-${i}`} className="cursor-pointer" onClick={() => cycle(i)}>
                  <circle cx={aX} cy={y} r="14" fill="white" stroke="rgb(124,58,237)" strokeWidth="2" />
                  <text x={aX} y={y + 4} textAnchor="middle" fontSize="11" fontWeight="700" fill="rgb(124,58,237)">{v}</text>
                </g>
              )
            })}

            {/* B vertices */}
            {B_VALUES.map((v, i) => {
              const y = yFor(i, B_VALUES.length)
              const used = map.includes(i)
              return (
                <g key={`b-${i}`}>
                  <circle
                    cx={bX}
                    cy={y}
                    r="14"
                    fill={used ? 'rgb(225,29,72)' : 'white'}
                    stroke="rgb(225,29,72)"
                    strokeWidth="2"
                  />
                  <text
                    x={bX}
                    y={y + 4}
                    textAnchor="middle"
                    fontSize="11"
                    fontWeight="700"
                    fill={used ? 'white' : 'rgb(225,29,72)'}
                  >{v}</text>
                </g>
              )
            })}
          </svg>

          <div className="mt-3 flex flex-wrap gap-2">
            {presets.map((p) => (
              <Button
                key={p.name}
                size="sm"
                variant="outline"
                onClick={() => setMap(p.data)}
                className="border-violet-200 text-violet-700 hover:bg-violet-100"
              >
                {p.name}
              </Button>
            ))}
          </div>
        </div>

        <div className="space-y-3 text-sm">
          <div className="rounded-lg bg-white p-3 shadow-sm">
            <div className="font-mono text-xs text-muted-foreground">Mapping</div>
            {A_VALUES.map((v, i) => (
              <div key={i} className="font-mono">
                {v} ↦ {map[i] >= 0 ? B_VALUES[map[i]] : <span className="text-rose-500">∅ (undefined)</span>}
              </div>
            ))}
          </div>

          <Verdict label="Is a function?" on={analysis.isFunction} />
          <Verdict label="Injective (one-to-one)" on={analysis.injective} />
          <Verdict label="Surjective (onto)" on={analysis.surjective} />
          <Verdict label="Bijective" on={analysis.bijective} highlight />

          <div className="rounded-lg bg-amber-50 p-3 text-xs text-amber-900">
            {analysis.bijective
              ? 'Bijective functions pair every element of A with exactly one element of B — they have inverses.'
              : analysis.isFunction
              ? 'Try swapping arrows until every B value is hit and no two arrows collide.'
              : 'A function must send every element of A to exactly one element of B.'}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function Verdict({ label, on, highlight }: { label: string; on: boolean; highlight?: boolean }) {
  return (
    <div
      className={`flex items-center justify-between rounded-md px-3 py-2 shadow-sm ${
        highlight ? 'bg-violet-100' : 'bg-white'
      }`}
    >
      <span className="text-sm font-medium">{label}</span>
      <Badge
        variant={on ? 'default' : 'secondary'}
        className={on ? 'bg-violet-600 text-white' : 'bg-slate-200 text-slate-500'}
      >
        {on ? '✓ yes' : '✗ no'}
      </Badge>
    </div>
  )
}
