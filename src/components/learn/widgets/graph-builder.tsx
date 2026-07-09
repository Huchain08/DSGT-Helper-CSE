'use client'

import { useCallback, useMemo, useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Plus, Trash2, Shuffle, GitCommit } from 'lucide-react'

type V = { id: number; x: number; y: number }
type E = { a: number; b: number }

// Interactive Graph Builder — add/remove vertices and edges, then read off
// vertex degrees, edge count, Euler verdict (even degrees), and connectivity.

const SVG_W = 380
const SVG_H = 280

export function GraphBuilder() {
  const [vertices, setVertices] = useState<V[]>([
    { id: 1, x: 90, y: 80 },
    { id: 2, x: 280, y: 80 },
    { id: 3, x: 280, y: 220 },
    { id: 4, x: 90, y: 220 },
  ])
  const [edges, setEdges] = useState<E[]>([
    { a: 1, b: 2 },
    { a: 2, b: 3 },
    { a: 3, b: 4 },
    { a: 4, b: 1 },
    { a: 1, b: 3 },
  ])
  const [directed, setDirected] = useState(false)
  const [dragId, setDragId] = useState<number | null>(null)
  const [pendingFrom, setPendingFrom] = useState<number | null>(null)

  const nextId = (vertices.length === 0 ? 1 : Math.max(...vertices.map((v) => v.id)) + 1)

  const addVertex = () => {
    const newV: V = {
      id: nextId,
      x: 60 + Math.random() * (SVG_W - 120),
      y: 60 + Math.random() * (SVG_H - 120),
    }
    setVertices((p) => [...p, newV])
  }

  const removeVertex = (id: number) => {
    setVertices((p) => p.filter((v) => v.id !== id))
    setEdges((p) => p.filter((e) => e.a !== id && e.b !== id))
  }

  const onVertexClick = (id: number) => {
    if (pendingFrom === null) {
      setPendingFrom(id)
    } else if (pendingFrom === id) {
      setPendingFrom(null)
    } else {
      // Add edge pendingFrom -> id (or undirected)
      const exists = edges.some((e) =>
        (e.a === pendingFrom && e.b === id) || (!directed && e.a === id && e.b === pendingFrom)
      )
      if (!exists) setEdges((p) => [...p, { a: pendingFrom, b: id }])
      setPendingFrom(null)
    }
  }

  const removeEdge = (e: E) => {
    setEdges((p) => p.filter((x) => !(x.a === e.a && x.b === e.b)))
  }

  // Drag handlers
  const onPointerDown = (id: number) => (e: React.PointerEvent<SVGGElement>) => {
    e.stopPropagation()
    setDragId(id)
  }
  const onPointerMove = useCallback(
    (e: React.PointerEvent<SVGSVGElement>) => {
      if (dragId === null) return
      const rect = e.currentTarget.getBoundingClientRect()
      const x = ((e.clientX - rect.left) / rect.width) * SVG_W
      const y = ((e.clientY - rect.top) / rect.height) * SVG_H
      setVertices((p) => p.map((v) => (v.id === dragId ? { ...v, x, y } : v)))
    },
    [dragId]
  )
  const onPointerUp = () => setDragId(null)

  // Analysis
  const analysis = useMemo(() => {
    const n = vertices.length
    const m = edges.length
    const degrees = new Map<number, number>()
    vertices.forEach((v) => degrees.set(v.id, 0))
    edges.forEach((e) => {
      degrees.set(e.a, (degrees.get(e.a) || 0) + 1)
      if (!directed) degrees.set(e.b, (degrees.get(e.b) || 0) + 1)
    })
    const allEven = [...degrees.values()].every((d) => d % 2 === 0)
    const oddCount = [...degrees.values()].filter((d) => d % 2 !== 0).length

    // Connectivity via BFS/DFS
    const adj = new Map<number, Set<number>>()
    vertices.forEach((v) => adj.set(v.id, new Set()))
    edges.forEach((e) => {
      adj.get(e.a)!.add(e.b)
      if (!directed) adj.get(e.b)!.add(e.a)
    })
    const visited = new Set<number>()
    const start = vertices[0]?.id
    if (start !== undefined) {
      const stack = [start]
      while (stack.length) {
        const u = stack.pop()!
        if (visited.has(u)) continue
        visited.add(u)
        adj.get(u)!.forEach((v) => stack.push(v))
      }
    }
    const connected = visited.size === vertices.length

    // Euler verdict (connected undirected)
    let eulerCircuit = false
    let eulerTrail = false
    if (!directed && connected) {
      if (allEven) eulerCircuit = true
      else if (oddCount === 2) eulerTrail = true
    }

    // Planarity check (very rough: only flags obvious K5 / K3,3 cases by edge count)
    const maxEdgesPlanar = 3 * n - 6
    const likelyPlanar = m <= maxEdgesPlanar

    return {
      n,
      m,
      degrees,
      allEven,
      oddCount,
      connected,
      components: n - visited.size + 1,
      eulerCircuit,
      eulerTrail,
      likelyPlanar,
    }
  }, [vertices, edges, directed])

  const presets: { name: string; v: V[]; e: E[] }[] = [
    { name: 'Triangle K₃', v: [{id:1,x:190,y:60},{id:2,x:90,y:220},{id:3,x:290,y:220}], e: [{a:1,b:2},{a:2,b:3},{a:3,b:1}] },
    { name: 'Square C₄', v: [{id:1,x:90,y:80},{id:2,x:290,y:80},{id:3,x:290,y:200},{id:4,x:90,y:200}], e: [{a:1,b:2},{a:2,b:3},{a:3,b:4},{a:4,b:1}] },
    { name: 'Complete K₄', v: [{id:1,x:90,y:80},{id:2,x:290,y:80},{id:3,x:290,y:200},{id:4,x:90,y:200}], e: [{a:1,b:2},{a:2,b:3},{a:3,b:4},{a:4,b:1},{a:1,b:3},{a:2,b:4}] },
    { name: 'Star K₁,₄', v: [{id:1,x:190,y:140},{id:2,x:80,y:60},{id:3,x:300,y:60},{id:4,x:80,y:220},{id:5,x:300,y:220}], e: [{a:1,b:2},{a:1,b:3},{a:1,b:4},{a:1,b:5}] },
    { name: 'Petersen-ish', v: [{id:1,x:190,y:50},{id:2,x:300,y:130},{id:3,x:260,y:250},{id:4,x:120,y:250},{id:5,x:80,y:130}], e: [{a:1,b:2},{a:2,b:3},{a:3,b:4},{a:4,b:5},{a:5,b:1},{a:1,b:3},{a:2,b:4},{a:3,b:5},{a:4,b:1},{a:5,b:2}] },
  ]

  return (
    <Card className="border-fuchsia-200 bg-gradient-to-br from-fuchsia-50 to-white">
      <CardHeader>
        <CardTitle className="text-fuchsia-700">Interactive Graph Builder</CardTitle>
        <CardDescription>
          Drag vertices to reposition. Click a vertex then another to add an edge. Watch the live Euler, connectivity and planarity verdicts.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <Button size="sm" onClick={addVertex} className="bg-fuchsia-600 hover:bg-fuchsia-700">
              <Plus className="mr-1 h-4 w-4" /> Vertex
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() => setEdges([])}
              className="border-fuchsia-200 text-fuchsia-700 hover:bg-fuchsia-100"
            >
              <Trash2 className="mr-1 h-4 w-4" /> Clear edges
            </Button>
            <label className="flex items-center gap-2 text-sm">
              <Switch checked={directed} onCheckedChange={setDirected} />
              <span>Directed</span>
            </label>
            <Button
              size="sm"
              variant="ghost"
              onClick={() => {
                setVertices((p) => p.map((v) => ({ ...v, x: 60 + Math.random() * (SVG_W - 120), y: 60 + Math.random() * (SVG_H - 120) })))
              }}
            >
              <Shuffle className="mr-1 h-4 w-4" /> Shuffle layout
            </Button>
          </div>

          <div className="flex flex-wrap gap-2">
            {presets.map((p) => (
              <Button
                key={p.name}
                size="sm"
                variant="outline"
                onClick={() => { setVertices(p.v); setEdges(p.e) }}
                className="border-fuchsia-200 text-fuchsia-700 hover:bg-fuchsia-100"
              >
                {p.name}
              </Button>
            ))}
          </div>

          <svg
            viewBox={`0 0 ${SVG_W} ${SVG_H}`}
            className="w-full touch-none rounded-lg border border-fuchsia-100 bg-white"
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerLeave={onPointerUp}
          >
            {/* edges */}
            {edges.map((e, i) => {
              const a = vertices.find((v) => v.id === e.a)
              const b = vertices.find((v) => v.id === e.b)
              if (!a || !b) return null
              return (
                <g key={i} className="group cursor-pointer" onClick={() => removeEdge(e)}>
                  <line
                    x1={a.x}
                    y1={a.y}
                    x2={b.x}
                    y2={b.y}
                    stroke="rgb(217,70,239)"
                    strokeWidth="2"
                    className="transition-all group-hover:stroke-rose-400"
                  />
                  {directed && <EdgeArrow a={a} b={b} />}
                  <line
                    x1={a.x}
                    y1={a.y}
                    x2={b.x}
                    y2={b.y}
                    stroke="transparent"
                    strokeWidth="14"
                  />
                  <title>Click to remove this edge</title>
                </g>
              )
            })}

            {/* vertices */}
            {vertices.map((v) => {
              const deg = analysis.degrees.get(v.id) || 0
              const isPending = pendingFrom === v.id
              return (
                <g
                  key={v.id}
                  onPointerDown={onVertexDown(v.id)}
                  onClick={(e) => { e.stopPropagation(); onVertexClick(v.id) }}
                  className="cursor-grab active:cursor-grabbing"
                >
                  <circle
                    cx={v.x}
                    cy={v.y}
                    r="16"
                    fill={isPending ? 'rgb(217,70,239)' : 'white'}
                    stroke={isPending ? 'rgb(217,70,239)' : 'rgb(162,28,175)'}
                    strokeWidth="2.5"
                  />
                  <text
                    x={v.x}
                    y={v.y + 4}
                    textAnchor="middle"
                    fontSize="11"
                    fontWeight="700"
                    fill={isPending ? 'white' : 'rgb(162,28,175)'}
                  >
                    {v.id}
                  </text>
                  <text
                    x={v.x + 18}
                    y={v.y - 14}
                    fontSize="10"
                    fill="rgb(120,53,69)"
                    className="font-mono"
                  >
                    deg={deg}
                  </text>
                  <title>Drag to move. Click then click another vertex to add an edge.</title>
                </g>
              )
            })}
          </svg>
          <p className="text-xs text-muted-foreground">
            {pendingFrom === null
              ? 'Tip: click a vertex (turns pink), then click another vertex to add an edge. Click an edge to delete it.'
              : `Selected vertex ${pendingFrom}. Click another vertex to connect them (or click ${pendingFrom} again to cancel).`}
          </p>
        </div>

        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-2">
            <Stat label="Vertices |V|" value={analysis.n} color="text-fuchsia-700" />
            <Stat label="Edges |E|" value={analysis.m} color="text-fuchsia-700" />
            <Stat label="Odd-degree vertices" value={analysis.oddCount} color="text-amber-700" />
            <Stat label="Components" value={analysis.components} color="text-emerald-700" />
          </div>

          <Verdict label="Connected" on={analysis.connected} />
          <Verdict label="Euler circuit (every deg even + connected)" on={analysis.eulerCircuit} />
          <Verdict label="Euler trail (exactly 2 odd deg + connected)" on={analysis.eulerTrail} />
          <Verdict label="Likely planar (E ≤ 3V−6)" on={analysis.likelyPlanar} />

          <div className="rounded-lg bg-white p-3 text-xs shadow-sm">
            <div className="mb-1 font-semibold">Degree sequence</div>
            <div className="flex flex-wrap gap-1.5">
              {vertices.length === 0 ? (
                <span className="text-muted-foreground">No vertices.</span>
              ) : (
                vertices
                  .map((v) => analysis.degrees.get(v.id) || 0)
                  .sort((a, b) => b - a)
                  .map((d, i) => (
                    <Badge key={i} variant="outline" className="font-mono">{d}</Badge>
                  ))
              )}
            </div>
          </div>

          <div className="rounded-lg bg-amber-50 p-3 text-xs text-amber-900">
            {analysis.eulerCircuit
              ? 'This graph is Eulerian — you can traverse every edge exactly once and return to the start.'
              : analysis.eulerTrail
              ? 'This graph has an Euler trail — start at one odd-degree vertex, end at the other.'
              : 'Make all degrees even (Euler circuit) or have exactly two odd degrees (Euler trail) to unlock the corresponding property.'}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function onVertexDown(id: number) {
  return (e: React.PointerEvent<SVGGElement>) => {
    e.stopPropagation()
    // We deliberately don't setDragId here because the click handler does selection.
  }
}

function EdgeArrow({ a, b }: { a: V; b: V }) {
  const dx = b.x - a.x
  const dy = b.y - a.y
  const len = Math.hypot(dx, dy)
  if (len === 0) return null
  const ux = dx / len
  const uy = dy / len
  const ex = b.x - ux * 18
  const ey = b.y - uy * 18
  const angle = Math.atan2(dy, dx)
  const arrowLen = 8
  const arrowAng = Math.PI / 6
  const x1 = ex - arrowLen * Math.cos(angle - arrowAng)
  const y1 = ey - arrowLen * Math.sin(angle - arrowAng)
  const x2 = ex - arrowLen * Math.cos(angle + arrowAng)
  const y2 = ey - arrowLen * Math.sin(angle + arrowAng)
  return <polygon points={`${ex},${ey} ${x1},${y1} ${x2},${y2}`} fill="rgb(217,70,239)" />
}

function Stat({ label, value, color }: { label: string; value: string | number; color: string }) {
  return (
    <div className="rounded-md bg-white p-2 text-center shadow-sm">
      <div className="text-[10px] uppercase tracking-wide text-muted-foreground">{label}</div>
      <div className={`font-mono text-xl font-bold ${color}`}>{value}</div>
    </div>
  )
}

function Verdict({ label, on }: { label: string; on: boolean }) {
  return (
    <div className="flex items-center justify-between rounded-md bg-white px-3 py-2 shadow-sm">
      <span className="text-sm font-medium">{label}</span>
      <Badge variant={on ? 'default' : 'secondary'} className={on ? 'bg-fuchsia-600 text-white' : 'bg-slate-200 text-slate-500'}>
        {on ? '✓ yes' : '✗ no'}
      </Badge>
    </div>
  )
}
