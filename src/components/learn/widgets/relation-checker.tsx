'use client'

import { useMemo, useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { RotateCcw } from 'lucide-react'

// Relation Property Checker — let the user toggle edges in a small directed
// graph on {1, 2, 3, 4} and watch reflexivity / symmetry / antisymmetry /
// transitivity light up live.

const N = 4

export function RelationChecker() {
  const [edges, setEdges] = useState<boolean[][]>(() => {
    // Start with a known equivalence-like example: ≤ on {1..4}
    const m: boolean[][] = Array.from({ length: N }, () => Array(N).fill(false))
    m[0][0] = m[1][1] = m[2][2] = m[3][3] = true
    m[1][0] = m[2][0] = m[2][1] = m[3][0] = m[3][1] = m[3][2] = true
    return m
  })

  const toggle = (i: number, j: number) => {
    setEdges((prev) => {
      const next = prev.map((row) => [...row])
      next[i][j] = !next[i][j]
      return next
    })
  }

  const props = useMemo(() => {
    let reflexive = true
    let irreflexive = true
    let symmetric = true
    let antisymmetric = true
    let transitive = true

    for (let i = 0; i < N; i++) {
      if (!edges[i][i]) reflexive = false
      if (edges[i][i]) irreflexive = false
    }
    for (let i = 0; i < N; i++) {
      for (let j = 0; j < N; j++) {
        if (edges[i][j] && !edges[j][i]) symmetric = false
        if (i !== j && edges[i][j] && edges[j][i]) antisymmetric = false
        if (edges[i][j]) {
          for (let k = 0; k < N; k++) {
            if (edges[j][k] && !edges[i][k]) transitive = false
          }
        }
      }
    }
    const equivalence = reflexive && symmetric && transitive
    const partialOrder = reflexive && antisymmetric && transitive
    return { reflexive, irreflexive, symmetric, antisymmetric, transitive, equivalence, partialOrder }
  }, [edges])

  // Positions for the 4 vertices in a square
  const positions = [
    { x: 90, y: 60 },
    { x: 210, y: 60 },
    { x: 210, y: 180 },
    { x: 90, y: 180 },
  ]

  const presets: { name: string; build: () => boolean[][] }[] = [
    {
      name: 'Empty',
      build: () => Array.from({ length: N }, () => Array(N).fill(false)),
    },
    {
      name: 'Identity',
      build: () => {
        const m = Array.from({ length: N }, () => Array(N).fill(false))
        for (let i = 0; i < N; i++) m[i][i] = true
        return m
      },
    },
    {
      name: '≤',
      build: () => {
        const m = Array.from({ length: N }, () => Array(N).fill(false))
        for (let i = 0; i < N; i++) for (let j = 0; j <= i; j++) m[i][j] = true
        return m
      },
    },
    {
      name: '≡ mod 2',
      build: () => {
        const m = Array.from({ length: N }, () => Array(N).fill(false))
        for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) if (i % 2 === j % 2) m[i][j] = true
        return m
      },
    },
    {
      name: 'Full',
      build: () => Array.from({ length: N }, () => Array(N).fill(true)),
    },
  ]

  return (
    <Card className="border-amber-200 bg-gradient-to-br from-amber-50 to-white">
      <CardHeader>
        <CardTitle className="text-amber-700">Relation Property Checker</CardTitle>
        <CardDescription>
          Click cells in the matrix to toggle edges of the relation on {`{1, 2, 3, 4}`}. Reflexive, symmetric, antisymmetric, transitive — and the equivalence / partial-order verdicts — update live.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-6 md:grid-cols-2">
        <div className="space-y-4">
          {/* Digraph */}
          <svg viewBox="0 0 300 240" className="w-full rounded-lg border border-amber-100 bg-white">
            {/* edges */}
            {edges.map((row, i) =>
              row.map((on, j) => {
                if (!on) return null
                const a = positions[i]
                const b = positions[j]
                if (i === j) {
                  // self-loop
                  return (
                    <g key={`e-${i}-${j}`}>
                      <path
                        d={`M ${a.x} ${a.y - 12} a 14 14 0 1 1 -0.1 0`}
                        fill="none"
                        stroke="rgb(217,119,6)"
                        strokeWidth="2"
                      />
                      <path d={`M ${a.x - 4} ${a.y - 24} l 8 -2 l -3 7 z`} fill="rgb(217,119,6)" />
                    </g>
                  )
                }
                const dx = b.x - a.x
                const dy = b.y - a.y
                const len = Math.hypot(dx, dy)
                const ux = dx / len
                const uy = dy / len
                const sx = a.x + ux * 18
                const sy = a.y + uy * 18
                const ex = b.x - ux * 18
                const ey = b.y - uy * 18
                const reverseOn = edges[j][i]
                const curve = reverseOn ? 10 : 0
                return (
                  <g key={`e-${i}-${j}`}>
                    <path
                      d={`M ${sx} ${sy} Q ${(sx + ex) / 2 + (-uy) * curve} ${(sy + ey) / 2 + ux * curve} ${ex} ${ey}`}
                      fill="none"
                      stroke="rgb(217,119,6)"
                      strokeWidth="2"
                    />
                    <ArrowHead sx={sx} sy={sy} ex={ex} ey={ey} curve={curve} />
                  </g>
                )
              })
            )}
            {/* vertices */}
            {positions.map((p, i) => (
              <g key={`v-${i}`}>
                <circle cx={p.x} cy={p.y} r="16" fill="white" stroke="rgb(180,83,9)" strokeWidth="2" />
                <text x={p.x} y={p.y + 4} textAnchor="middle" fontSize="13" fontWeight="700" fill="rgb(146,64,14)">
                  {i + 1}
                </text>
              </g>
            ))}
          </svg>

          {/* Matrix */}
          <div className="overflow-x-auto">
            <table className="text-center text-sm font-mono">
              <thead>
                <tr>
                  <th className="px-2 py-1"></th>
                  {[1, 2, 3, 4].map((n) => (
                    <th key={n} className="px-2 py-1 text-amber-700">{n}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {edges.map((row, i) => (
                  <tr key={i}>
                    <td className="px-2 py-1 font-bold text-amber-700">{i + 1}</td>
                    {row.map((on, j) => (
                      <td key={j} className="p-0.5">
                        <button
                          onClick={() => toggle(i, j)}
                          className={`h-8 w-8 rounded text-sm font-bold transition-colors ${
                            on ? 'bg-amber-500 text-white' : 'bg-amber-50 text-amber-300 hover:bg-amber-100'
                          }`}
                        >
                          {on ? '1' : '0'}
                        </button>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex flex-wrap gap-2">
            {presets.map((p) => (
              <Button
                key={p.name}
                size="sm"
                variant="outline"
                onClick={() => setEdges(p.build())}
                className="border-amber-200 text-amber-700 hover:bg-amber-100"
              >
                {p.name}
              </Button>
            ))}
            <Button
              size="sm"
              variant="ghost"
              onClick={() => setEdges(Array.from({ length: N }, () => Array(N).fill(false)))}
            >
              <RotateCcw className="mr-1 h-3 w-3" /> Clear
            </Button>
          </div>

          <div className="grid grid-cols-1 gap-2">
            <PropertyRow label="Reflexive" on={props.reflexive} />
            <PropertyRow label="Irreflexive" on={props.irreflexive} />
            <PropertyRow label="Symmetric" on={props.symmetric} />
            <PropertyRow label="Antisymmetric" on={props.antisymmetric} />
            <PropertyRow label="Transitive" on={props.transitive} />
          </div>

          <div className="space-y-2 rounded-lg bg-white p-3 shadow-sm">
            <div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Verdict</div>
            {props.equivalence ? (
              <Badge className="bg-emerald-100 text-emerald-800">Equivalence relation</Badge>
            ) : props.partialOrder ? (
              <Badge className="bg-violet-100 text-violet-800">Partial order (poset)</Badge>
            ) : (
              <Badge variant="outline" className="border-amber-300 text-amber-700">
                General relation
              </Badge>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function PropertyRow({ label, on }: { label: string; on: boolean }) {
  return (
    <div className="flex items-center justify-between rounded-md bg-white px-3 py-2 shadow-sm">
      <span className="text-sm font-medium">{label}</span>
      <Badge variant={on ? 'default' : 'secondary'} className={on ? 'bg-emerald-500 text-white' : 'bg-slate-200 text-slate-500'}>
        {on ? '✓ yes' : '✗ no'}
      </Badge>
    </div>
  )
}

function ArrowHead({ sx, sy, ex, ey, curve }: { sx: number; sy: number; ex: number; ey: number; curve: number }) {
  const angle = Math.atan2(ey - sy, ex - sx)
  const arrowLen = 7
  const arrowAng = Math.PI / 6
  const x1 = ex - arrowLen * Math.cos(angle - arrowAng)
  const y1 = ey - arrowLen * Math.sin(angle - arrowAng)
  const x2 = ex - arrowLen * Math.cos(angle + arrowAng)
  const y2 = ey - arrowLen * Math.sin(angle + arrowAng)
  return <polygon points={`${ex},${ey} ${x1},${y1} ${x2},${y2}`} fill="rgb(217,119,6)" />
}
