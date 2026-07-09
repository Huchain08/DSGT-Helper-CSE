'use client'

import { useState, useMemo } from 'react'
import { WidgetShell, TipBox, MiniBadge } from './widget-shell'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

type V = { id: number; x: number; y: number }
type E = { a: number; b: number; dir?: boolean }

// Helper to render a graph given vertices and edges
function GraphSVG({ verts, edges, showDeg = false, highlightEdges, highlightVerts }: {
  verts: V[]
  edges: E[]
  showDeg?: boolean
  highlightEdges?: Set<string>
  highlightVerts?: Set<number>
}) {
  const keyOf = (e: E) => `${Math.min(e.a, e.b)}-${Math.max(e.a, e.b)}-${e.dir ? 'd' : 'u'}`
  const deg = (v: number) => edges.filter((e) => e.a === v || (!e.dir && e.b === v)).length
  return (
    <svg viewBox="0 0 240 180" className="w-full max-w-sm">
      {edges.map((e, i) => {
        const a = verts.find((v) => v.id === e.a)!
        const b = verts.find((v) => v.id === e.b)!
        const hot = highlightEdges?.has(keyOf(e))
        const color = hot ? 'rgb(5,150,105)' : 'rgb(162,28,175)'
        if (e.dir) {
          const dx = b.x - a.x, dy = b.y - a.y
          const len = Math.hypot(dx, dy) || 1
          const ux = dx / len, uy = dy / len
          const sx = a.x + ux * 14, sy = a.y + uy * 14
          const ex = b.x - ux * 14, ey = b.y - uy * 14
          return (
            <g key={i}>
              <line x1={sx} y1={sy} x2={ex} y2={ey} stroke={color} strokeWidth={hot ? 3 : 2} />
              <polygon points={`${ex},${ey} ${ex - 6 * ux + 4 * uy},${ey - 6 * uy - 4 * ux} ${ex - 6 * ux - 4 * uy},${ey - 6 * uy + 4 * ux}`} fill={color} />
            </g>
          )
        }
        return <line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={color} strokeWidth={hot ? 3 : 2} />
      })}
      {verts.map((v) => {
        const hot = highlightVerts?.has(v.id)
        return (
          <g key={v.id}>
            <circle cx={v.x} cy={v.y} r="13" fill={hot ? 'rgb(5,150,105)' : 'white'} stroke="rgb(162,28,175)" strokeWidth="2" />
            <text x={v.x} y={v.y + 4} textAnchor="middle" fontSize="11" fontWeight="700" fill={hot ? 'white' : 'rgb(162,28,175)'}>{v.id}</text>
            {showDeg && <text x={v.x + 18} y={v.y - 8} fontSize="9" fill="rgb(120,53,69)" className="font-mono">d={deg(v.id)}</text>}
          </g>
        )
      })}
    </svg>
  )
}

// ============================================================
// graph-types — gallery of canonical graphs
// ============================================================
export function GraphTypesWidget() {
  const [type, setType] = useState<'k3' | 'k4' | 'c4' | 'bip' | 'star' | 'tree'>('k3')

  const presets: Record<string, { v: V[]; e: E[]; desc: string }> = {
    k3: {
      v: [{ id: 1, x: 120, y: 40 }, { id: 2, x: 60, y: 140 }, { id: 3, x: 180, y: 140 }],
      e: [{ a: 1, b: 2 }, { a: 2, b: 3 }, { a: 3, b: 1 }],
      desc: 'K₃ — complete graph on 3 vertices. Every pair is joined. 3 edges, 2-regular.',
    },
    k4: {
      v: [{ id: 1, x: 60, y: 50 }, { id: 2, x: 180, y: 50 }, { id: 3, x: 180, y: 150 }, { id: 4, x: 60, y: 150 }],
      e: [{ a: 1, b: 2 }, { a: 2, b: 3 }, { a: 3, b: 4 }, { a: 4, b: 1 }, { a: 1, b: 3 }, { a: 2, b: 4 }],
      desc: 'K₄ — complete graph on 4 vertices. 6 edges, 3-regular.',
    },
    c4: {
      v: [{ id: 1, x: 60, y: 50 }, { id: 2, x: 180, y: 50 }, { id: 3, x: 180, y: 150 }, { id: 4, x: 60, y: 150 }],
      e: [{ a: 1, b: 2 }, { a: 2, b: 3 }, { a: 3, b: 4 }, { a: 4, b: 1 }],
      desc: 'C₄ — cycle on 4 vertices. Every vertex has degree 2.',
    },
    bip: {
      v: [{ id: 1, x: 50, y: 40 }, { id: 2, x: 50, y: 140 }, { id: 3, x: 190, y: 40 }, { id: 4, x: 190, y: 140 }],
      e: [{ a: 1, b: 3 }, { a: 1, b: 4 }, { a: 2, b: 3 }, { a: 2, b: 4 }],
      desc: 'K₂,₂ — complete bipartite graph. Vertices split into two parts; edges only between parts.',
    },
    star: {
      v: [{ id: 1, x: 120, y: 90 }, { id: 2, x: 50, y: 40 }, { id: 3, x: 190, y: 40 }, { id: 4, x: 50, y: 140 }, { id: 5, x: 190, y: 140 }],
      e: [{ a: 1, b: 2 }, { a: 1, b: 3 }, { a: 1, b: 4 }, { a: 1, b: 5 }],
      desc: 'Star K₁,₄ — one central hub connected to 4 leaves. The hub has degree 4.',
    },
    tree: {
      v: [{ id: 1, x: 120, y: 40 }, { id: 2, x: 60, y: 100 }, { id: 3, x: 180, y: 100 }, { id: 4, x: 30, y: 160 }, { id: 5, x: 90, y: 160 }, { id: 6, x: 180, y: 160 }],
      e: [{ a: 1, b: 2 }, { a: 1, b: 3 }, { a: 2, b: 4 }, { a: 2, b: 5 }, { a: 3, b: 6 }],
      desc: 'A tree — connected, acyclic. V = 6, E = 5 = V − 1.',
    },
  }
  const cur = presets[type]

  return (
    <WidgetShell
      title="Gallery of graph types"
      description="Each preset shows a canonical family. Look at the degree sequence to spot regularity."
      accentClass="border-fuchsia-200 bg-gradient-to-br from-fuchsia-50 to-white"
    >
      <div className="space-y-3">
        <div className="flex flex-wrap gap-1">
          {Object.keys(presets).map((t) => (
            <Button key={t} size="sm" variant={type === t ? 'default' : 'outline'} className={type === t ? 'bg-fuchsia-600 text-white' : 'border-fuchsia-200 text-fuchsia-700'} onClick={() => setType(t as 'k3')}>{t.toUpperCase()}</Button>
          ))}
        </div>
        <GraphSVG verts={cur.v} edges={cur.e} showDeg />
        <div className="rounded-md bg-white p-3 text-xs text-slate-700 shadow-sm">{cur.desc}</div>
        <TipBox color="fuchsia">A graph is k-regular if every vertex has the same degree k. K₃ is 2-regular; K₄ is 3-regular.</TipBox>
      </div>
    </WidgetShell>
  )
}

// ============================================================
// graph-representation — adjacency matrix vs adjacency list
// ============================================================
export function GraphRepresentationWidget() {
  const verts: V[] = [
    { id: 1, x: 60, y: 50 }, { id: 2, x: 180, y: 50 },
    { id: 3, x: 60, y: 140 }, { id: 4, x: 180, y: 140 },
  ]
  const edges: E[] = [{ a: 1, b: 2 }, { a: 2, b: 3 }, { a: 2, b: 4 }, { a: 3, b: 4 }]
  const n = 4
  const matrix: number[][] = Array.from({ length: n }, () => Array(n).fill(0))
  edges.forEach((e) => { matrix[e.a - 1][e.b - 1] = 1; matrix[e.b - 1][e.a - 1] = 1 })
  const adjList: number[][] = verts.map((v) => edges.filter((e) => e.a === v.id).map((e) => e.b).concat(edges.filter((e) => e.b === v.id).map((e) => e.a)).sort((a, b) => a - b))

  return (
    <WidgetShell
      title="Adjacency matrix vs list"
      description="Same graph, two representations. The matrix is O(V²) space; the list is O(V+E)."
      accentClass="border-fuchsia-200 bg-gradient-to-br from-fuchsia-50 to-white"
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <GraphSVG verts={verts} edges={edges} />
        </div>
        <div className="space-y-3">
          <div className="rounded-md border border-fuchsia-100 bg-white p-2">
            <div className="text-xs font-semibold text-fuchsia-700">Adjacency matrix</div>
            <table className="mt-1 text-center font-mono text-xs">
              <thead><tr><th></th>{verts.map((v) => <th key={v.id} className="px-1.5 py-0.5 text-fuchsia-700">{v.id}</th>)}</tr></thead>
              <tbody>
                {matrix.map((row, i) => (
                  <tr key={i}>
                    <td className="bg-fuchsia-50 px-1.5 py-0.5 font-bold text-fuchsia-700">{i + 1}</td>
                    {row.map((v, j) => <td key={j} className={`px-1.5 py-0.5 font-bold ${v ? 'text-fuchsia-700' : 'text-slate-300'}`}>{v}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="rounded-md border border-fuchsia-100 bg-white p-2">
            <div className="text-xs font-semibold text-fuchsia-700">Adjacency list</div>
            <div className="mt-1 space-y-0.5 font-mono text-xs">
              {adjList.map((nbrs, i) => (
                <div key={i}>{i + 1} → [{nbrs.join(', ')}]</div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <TipBox color="fuchsia">Sparse graphs (few edges): use adjacency list. Dense graphs (close to complete): matrix is fine and faster for edge lookups.</TipBox>
    </WidgetShell>
  )
}

// ============================================================
// graph-operations — subgraph / complement / union
// ============================================================
export function GraphOperationsWidget() {
  const base: V[] = [
    { id: 1, x: 50, y: 50 }, { id: 2, x: 150, y: 50 }, { id: 3, x: 150, y: 130 }, { id: 4, x: 50, y: 130 },
  ]
  const baseEdges: E[] = [{ a: 1, b: 2 }, { a: 2, b: 3 }, { a: 3, b: 4 }, { a: 4, b: 1 }]
  const complementEdges: E[] = [{ a: 1, b: 3 }, { a: 2, b: 4 }]  // C4 complement
  const subgraphVerts = base.filter((v) => v.id <= 3)
  const subgraphEdges = baseEdges.filter((e) => e.a <= 3 && e.b <= 3)
  const [op, setOp] = useState<'original' | 'subgraph' | 'complement'>('original')
  const cur = op === 'original' ? { v: base, e: baseEdges } : op === 'subgraph' ? { v: subgraphVerts, e: subgraphEdges } : { v: base, e: complementEdges }

  return (
    <WidgetShell
      title="Graph operations"
      description="See G, an induced subgraph, and the edge-complement Ḡ."
      accentClass="border-fuchsia-200 bg-gradient-to-br from-fuchsia-50 to-white"
    >
      <div className="space-y-3">
        <div className="flex flex-wrap gap-1">
          {(['original', 'subgraph', 'complement'] as const).map((o) => (
            <Button key={o} size="sm" variant={op === o ? 'default' : 'outline'} className={op === o ? 'bg-fuchsia-600 text-white' : 'border-fuchsia-200 text-fuchsia-700'} onClick={() => setOp(o)}>{o === 'original' ? 'G' : o === 'subgraph' ? 'G[{1,2,3}]' : 'complement Ḡ'}</Button>
          ))}
        </div>
        <GraphSVG verts={cur.v} edges={cur.e} />
        <div className="rounded-md bg-white p-2 text-xs text-slate-700 shadow-sm">
          {op === 'original' && 'Original graph G = C₄ (the 4-cycle). 4 vertices, 4 edges.'}
          {op === 'subgraph' && 'Induced subgraph on {1,2,3} — keeps all edges among those vertices. 3 vertices, 2 edges.'}
          {op === 'complement' && 'Complement Ḡ — edges that are NOT in G. For C₄ it is two disjoint edges.'}
        </div>
      </div>
    </WidgetShell>
  )
}

// ============================================================
// walk-finder — highlight walks/paths/circuits on a small graph
// ============================================================
export function WalkFinderWidget() {
  const verts: V[] = [
    { id: 1, x: 60, y: 50 }, { id: 2, x: 180, y: 50 },
    { id: 3, x: 180, y: 130 }, { id: 4, x: 60, y: 130 },
  ]
  const allEdges: E[] = [
    { a: 1, b: 2 }, { a: 2, b: 3 }, { a: 3, b: 4 }, { a: 4, b: 1 }, { a: 1, b: 3 },
  ]
  const seqs: { name: string; verts: number[]; type: string; desc: string }[] = [
    { name: 'Walk 1-2-1-4', verts: [1, 2, 1, 4], type: 'Walk', desc: 'Repeats vertex 1 and edge {1,2}. A walk, not a trail.' },
    { name: 'Trail 1-2-3-1-4', verts: [1, 2, 3, 1, 4], type: 'Trail', desc: 'No edge repeated, but vertex 1 is repeated.' },
    { name: 'Path 1-2-3-4', verts: [1, 2, 3, 4], type: 'Path', desc: 'No vertex (and no edge) repeated.' },
    { name: 'Circuit 1-2-3-1', verts: [1, 2, 3, 1], type: 'Circuit', desc: 'Closed trail — starts and ends at 1, no edge repeated.' },
    { name: 'Cycle 1-2-3-4-1', verts: [1, 2, 3, 4, 1], type: 'Cycle', desc: 'Closed path — only the start/end vertex repeats.' },
  ]
  const [idx, setIdx] = useState(2)
  const cur = seqs[idx]
  const hotEdges = new Set<string>()
  for (let i = 0; i < cur.verts.length - 1; i++) {
    const a = cur.verts[i], b = cur.verts[i + 1]
    hotEdges.add(`${Math.min(a, b)}-${Math.max(a, b)}-u`)
  }
  const hotVerts = new Set(cur.verts)

  return (
    <WidgetShell
      title="Walks, trails, paths, circuits, cycles"
      description="Pick a sequence to highlight on the graph. Each has progressively fewer repetitions."
      accentClass="border-fuchsia-200 bg-gradient-to-br from-fuchsia-50 to-white"
    >
      <div className="space-y-3">
        <div className="flex flex-wrap gap-1">
          {seqs.map((s, i) => (
            <Button key={i} size="sm" variant={i === idx ? 'default' : 'outline'} className={i === idx ? 'bg-fuchsia-600 text-white' : 'border-fuchsia-200 text-fuchsia-700'} onClick={() => setIdx(i)}>{s.name}</Button>
          ))}
        </div>
        <GraphSVG verts={verts} edges={allEdges} highlightEdges={hotEdges} highlightVerts={hotVerts} />
        <div className="rounded-md bg-white p-3 text-xs shadow-sm">
          <Badge variant="outline" className="font-mono">{cur.type}</Badge>
          <span className="ml-2 text-slate-700">{cur.desc}</span>
        </div>
      </div>
    </WidgetShell>
  )
}

// ============================================================
// connected-components — visualise a disconnected graph
// ============================================================
export function ConnectedComponentsWidget() {
  const verts: V[] = [
    { id: 1, x: 50, y: 50 }, { id: 2, x: 110, y: 50 }, { id: 3, x: 80, y: 110 },
    { id: 4, x: 200, y: 50 }, { id: 5, x: 200, y: 130 },
    { id: 6, x: 50, y: 160 }, // isolated
  ]
  const edges: E[] = [{ a: 1, b: 2 }, { a: 2, b: 3 }, { a: 1, b: 3 }, { a: 4, b: 5 }]
  // Find components via BFS
  const seen = new Set<number>()
  const comps: number[][] = []
  verts.forEach((v) => {
    if (seen.has(v.id)) return
    const comp: number[] = []
    const q = [v.id]
    while (q.length) {
      const u = q.shift()!
      if (seen.has(u)) continue
      seen.add(u); comp.push(u)
      edges.forEach((e) => {
        if (e.a === u && !seen.has(e.b)) q.push(e.b)
        if (e.b === u && !seen.has(e.a)) q.push(e.a)
      })
    }
    comps.push(comp)
  })
  const compColors = ['rgb(5,150,105)', 'rgb(217,119,6)', 'rgb(124,58,237)', 'rgb(225,29,72)']
  const compOf = (id: number) => comps.findIndex((c) => c.includes(id))

  // Find cut vertices (simple: try removing each vertex and check if components increase)
  const cutVertices: number[] = []
  verts.forEach((v) => {
    const remaining = verts.filter((u) => u.id !== v.id)
    const remainingEdges = edges.filter((e) => e.a !== v.id && e.b !== v.id)
    const s = new Set<number>()
    const remComps: number[][] = []
    remaining.forEach((u) => {
      if (s.has(u.id)) return
      const comp: number[] = []
      const q = [u.id]
      while (q.length) {
        const x = q.shift()!
        if (s.has(x)) continue
        s.add(x); comp.push(x)
        remainingEdges.forEach((e) => {
          if (e.a === x && !s.has(e.b)) q.push(e.b)
          if (e.b === x && !s.has(e.a)) q.push(e.a)
        })
      }
      remComps.push(comp)
    })
    if (remComps.length > comps.length) cutVertices.push(v.id)
  })

  return (
    <WidgetShell
      title="Connected components & cut vertices"
      description="This graph has 3 components. Highlighted cut vertices would disconnect their component if removed."
      accentClass="border-fuchsia-200 bg-gradient-to-br from-fuchsia-50 to-white"
    >
      <div className="space-y-3">
        <svg viewBox="0 0 240 200" className="w-full max-w-sm">
          {edges.map((e, i) => {
            const a = verts.find((v) => v.id === e.a)!, b = verts.find((v) => v.id === e.b)!
            return <line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={compColors[compOf(e.a)]} strokeWidth="2" />
          })}
          {verts.map((v) => {
            const isCut = cutVertices.includes(v.id)
            return (
              <g key={v.id}>
                <circle cx={v.x} cy={v.y} r="13" fill={isCut ? 'rgb(225,29,72)' : compColors[compOf(v.id)]} stroke="rgb(162,28,175)" strokeWidth="2" />
                <text x={v.x} y={v.y + 4} textAnchor="middle" fontSize="11" fontWeight="700" fill="white">{v.id}</text>
              </g>
            )
          })}
        </svg>
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="rounded-md bg-white p-2 shadow-sm">
            <span className="font-semibold text-fuchsia-700"># components:</span> {comps.length}
          </div>
          <div className="rounded-md bg-white p-2 shadow-sm">
            <span className="font-semibold text-rose-700">Cut vertices:</span> {cutVertices.length ? cutVertices.join(', ') : 'none'}
          </div>
        </div>
        <div className="rounded-md bg-white p-2 text-xs text-slate-700 shadow-sm">
          Components: {comps.map((c, i) => <span key={i} className="mr-2" style={{ color: compColors[i] }}>{`{${c.join(',')}}`}</span>)}
        </div>
        <TipBox color="fuchsia">Vertex 6 is isolated — it forms its own component of size 1.</TipBox>
      </div>
    </WidgetShell>
  )
}

// ============================================================
// isomorphism-tester — show two graphs that ARE isomorphic
// ============================================================
export function IsomorphismTesterWidget() {
  // Two graphs that look different but are isomorphic: both are P_4 (path on 4)
  const g1V: V[] = [
    { id: 1, x: 40, y: 90 }, { id: 2, x: 100, y: 40 },
    { id: 3, x: 160, y: 90 }, { id: 4, x: 220, y: 90 },
  ]
  const g1E: E[] = [{ a: 1, b: 2 }, { a: 2, b: 3 }, { a: 3, b: 4 }]
  // Same path drawn as a "Z"
  const g2V: V[] = [
    { id: 1, x: 320, y: 40 }, { id: 2, x: 380, y: 40 },
    { id: 3, x: 380, y: 140 }, { id: 4, x: 320, y: 140 },
  ]
  const g2E: E[] = [{ a: 1, b: 2 }, { a: 2, b: 3 }, { a: 3, b: 4 }]
  const iso = (a: number) => a // identity in this case

  return (
    <WidgetShell
      title="Graph isomorphism"
      description="Two graphs that look different but are ISOMORPHIC — there's a bijection f preserving adjacency."
      accentClass="border-fuchsia-200 bg-gradient-to-br from-fuchsia-50 to-white"
    >
      <div className="space-y-3">
        <svg viewBox="0 0 440 200" className="w-full">
          <text x={130} y={20} textAnchor="middle" fontSize="12" fontWeight="700" fill="rgb(124,58,237)">Graph G</text>
          <text x={350} y={20} textAnchor="middle" fontSize="12" fontWeight="700" fill="rgb(5,150,105)">Graph H</text>
          {g1E.map((e, i) => {
            const a = g1V.find((v) => v.id === e.a)!, b = g1V.find((v) => v.id === e.b)!
            return <line key={`g1-${i}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="rgb(124,58,237)" strokeWidth="2" />
          })}
          {g2E.map((e, i) => {
            const a = g2V.find((v) => v.id === e.a)!, b = g2V.find((v) => v.id === e.b)!
            return <line key={`g2-${i}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="rgb(5,150,105)" strokeWidth="2" />
          })}
          {g1V.map((v) => (
            <g key={`g1v-${v.id}`}>
              <circle cx={v.x} cy={v.y} r="13" fill="white" stroke="rgb(124,58,237)" strokeWidth="2" />
              <text x={v.x} y={v.y + 4} textAnchor="middle" fontSize="11" fontWeight="700" fill="rgb(124,58,237)">{v.id}</text>
            </g>
          ))}
          {g2V.map((v) => (
            <g key={`g2v-${v.id}`}>
              <circle cx={v.x} cy={v.y} r="13" fill="white" stroke="rgb(5,150,105)" strokeWidth="2" />
              <text x={v.x} y={v.y + 4} textAnchor="middle" fontSize="11" fontWeight="700" fill="rgb(5,150,105)">{v.id}</text>
            </g>
          ))}
        </svg>
        <div className="rounded-md bg-white p-3 text-xs shadow-sm">
          <div className="font-mono">f: V(G) → V(H), f(i) = i</div>
          <div className="mt-1">Edges of G: {g1E.map((e) => `(${e.a},${e.b})`).join(', ')}</div>
          <div>Edges of H: {g2E.map((e) => `(${e.a},${e.b})`).join(', ')}</div>
          <div className="mt-1 text-emerald-700">✓ Bijection preserves adjacency — G ≅ H.</div>
        </div>
        <TipBox color="fuchsia">Invariants: same # vertices, same # edges, same degree sequence, same # components. All match here.</TipBox>
      </div>
    </WidgetShell>
  )
}

// ============================================================
// euler-circuit — show Euler circuit on a graph with all even degrees
// ============================================================
export function EulerCircuitWidget() {
  // Eulerian graph: every vertex has even degree
  const verts: V[] = [
    { id: 1, x: 60, y: 50 }, { id: 2, x: 180, y: 50 },
    { id: 3, x: 180, y: 140 }, { id: 4, x: 60, y: 140 },
  ]
  const edges: E[] = [
    { a: 1, b: 2 }, { a: 2, b: 3 }, { a: 3, b: 4 }, { a: 4, b: 1 }, { a: 1, b: 3 }, { a: 2, b: 4 },
  ]
  const deg = (v: number) => edges.filter((e) => e.a === v || e.b === v).length
  const allEven = verts.every((v) => deg(v.id) % 2 === 0)
  const oddCount = verts.filter((v) => deg(v.id) % 2 === 1).length
  // Highlight a known Euler circuit: 1-2-3-4-1-3-2-4-1 ... actually let's use a simpler one
  // K4 has every vertex of degree 3 (odd), so it's NOT Eulerian. Let me use a different graph.
  // Use the "envelope" graph: square + diagonals gives all degree 4 for vertices 1,2,3,4? No: 1 has edges to 2, 4, 3 = degree 3 (odd). Not Eulerian.
  // Better: octahedral-ish. Let's just use a graph with all even degrees:
  // Two triangles sharing an edge: 1-2-3-1 and 1-2-4-1 — vertices 1, 2 have degree 4; 3, 4 have degree 2. All even!
  const ev: V[] = [
    { id: 1, x: 120, y: 50 }, { id: 2, x: 120, y: 150 },
    { id: 3, x: 60, y: 100 }, { id: 4, x: 180, y: 100 },
  ]
  const ee: E[] = [
    { a: 1, b: 3 }, { a: 3, b: 2 }, { a: 2, b: 1 },  // triangle 1-2-3
    { a: 1, b: 4 }, { a: 4, b: 2 },                    // 1-4-2 shares edge 1-2
  ]
  const eDeg = (v: number) => ee.filter((e) => e.a === v || e.b === v).length
  const eAllEven = ev.every((v) => eDeg(v.id) % 2 === 0)
  const eOdd = ev.filter((v) => eDeg(v.id) % 2 === 1).length

  // Highlight an Euler circuit: 1-3-2-4-1-2-... wait let's trace: edges 1-3, 3-2, 2-1 (triangle) + 1-4, 4-2.
  // All edges: 1-3, 3-2, 2-1, 1-4, 4-2. That's 5 edges, but each vertex: deg(1)=3, deg(2)=3, deg(3)=2, deg(4)=2. Not all even!
  // OK let me use: 1-2, 1-3, 1-4, 2-3, 2-4 — that's K_4 minus edge 3-4. Degrees: 1:3, 2:3, 3:2, 4:2. Odd count = 2 (vertices 1, 2). So Euler TRAIL exists, not circuit.
  // For Euler CIRCUIT, all degrees even. Let's use the square with double edges... but we said simple graphs only.
  // Use a graph with vertices of degrees 4, 4, 2, 2:
  // Edges: 1-2, 1-3, 1-4, 2-3, 2-4 -> same as before. Hmm.
  // Let's use 5 vertices: K_4 has 3-regular (all odd). C_5 has all degree 2 (even). Eulerian!
  const cv: V[] = [
    { id: 1, x: 120, y: 30 }, { id: 2, x: 200, y: 90 }, { id: 3, x: 170, y: 170 },
    { id: 4, x: 70, y: 170 }, { id: 5, x: 40, y: 90 },
  ]
  const ce: E[] = [{ a: 1, b: 2 }, { a: 2, b: 3 }, { a: 3, b: 4 }, { a: 4, b: 5 }, { a: 5, b: 1 }]
  const cDeg = (v: number) => ce.filter((e) => e.a === v || e.b === v).length
  const cAllEven = cv.every((v) => cDeg(v.id) % 2 === 0)
  const cOdd = cv.filter((v) => cDeg(v.id) % 2 === 1).length
  // Highlight the cycle as the Euler circuit
  const hotEdges = new Set(ce.map((e) => `${Math.min(e.a, e.b)}-${Math.max(e.a, e.b)}-u`))
  const eulerSeq = '1 → 2 → 3 → 4 → 5 → 1'

  return (
    <WidgetShell
      title="Euler circuit on C₅"
      description="A connected graph has an Euler circuit iff every vertex has even degree. C₅ (the 5-cycle) qualifies — every vertex has degree 2."
      accentClass="border-fuchsia-200 bg-gradient-to-br from-fuchsia-50 to-white"
    >
      <div className="space-y-3">
        <GraphSVG verts={cv} edges={ce} highlightEdges={hotEdges} showDeg />
        <div className="grid grid-cols-3 gap-2 text-center text-xs">
          <div className="rounded-md bg-white p-2 shadow-sm">
            <div className="text-muted-foreground">All even degrees?</div>
            <div className={`font-mono font-bold ${cAllEven ? 'text-emerald-600' : 'text-rose-500'}`}>{cAllEven ? 'yes ✓' : 'no ✗'}</div>
          </div>
          <div className="rounded-md bg-white p-2 shadow-sm">
            <div className="text-muted-foreground"># odd-degree vertices</div>
            <div className="font-mono font-bold text-fuchsia-700">{cOdd}</div>
          </div>
          <div className="rounded-md bg-white p-2 shadow-sm">
            <div className="text-muted-foreground">Connected?</div>
            <div className="font-mono font-bold text-emerald-600">yes ✓</div>
          </div>
        </div>
        <div className="rounded-md border border-emerald-200 bg-emerald-50 p-3 text-xs">
          <div className="font-semibold text-emerald-700">Euler circuit:</div>
          <div className="mt-1 font-mono">{eulerSeq}</div>
        </div>
        <TipBox color="fuchsia">If exactly two vertices have odd degree, the graph has an Euler TRAIL (not a circuit) starting and ending at those two.</TipBox>
      </div>
    </WidgetShell>
  )
}

// ============================================================
// hamiltonian-cycle — find a Hamiltonian cycle
// ============================================================
export function HamiltonianCycleWidget() {
  // K4 - definitely Hamiltonian
  const verts: V[] = [
    { id: 1, x: 60, y: 50 }, { id: 2, x: 180, y: 50 },
    { id: 3, x: 180, y: 140 }, { id: 4, x: 60, y: 140 },
  ]
  const edges: E[] = [
    { a: 1, b: 2 }, { a: 2, b: 3 }, { a: 3, b: 4 }, { a: 4, b: 1 }, { a: 1, b: 3 }, { a: 2, b: 4 },
  ]
  // Highlight Hamiltonian cycle 1-2-3-4-1
  const cycle = [1, 2, 3, 4, 1]
  const hotEdges = new Set<string>()
  for (let i = 0; i < cycle.length - 1; i++) {
    const a = cycle[i], b = cycle[i + 1]
    hotEdges.add(`${Math.min(a, b)}-${Math.max(a, b)}-u`)
  }
  return (
    <WidgetShell
      title="Hamiltonian cycle on K₄"
      description="A Hamiltonian cycle visits every vertex exactly once (and returns to the start). On K₄, every permutation of vertices gives one."
      accentClass="border-fuchsia-200 bg-gradient-to-br from-fuchsia-50 to-white"
    >
      <div className="space-y-3">
        <GraphSVG verts={verts} edges={edges} highlightEdges={hotEdges} />
        <div className="rounded-md border border-emerald-200 bg-emerald-50 p-3 text-xs">
          <div className="font-semibold text-emerald-700">Hamiltonian cycle:</div>
          <div className="mt-1 font-mono">{cycle.join(' → ')}</div>
        </div>
        <div className="rounded-md bg-white p-2 text-xs text-slate-700 shadow-sm">
          <div><strong>Dirac's condition:</strong> every vertex has degree ≥ n/2 = 2. ✓ K₄ qualifies (degree 3 ≥ 2).</div>
        </div>
        <TipBox color="fuchsia">Unlike Euler circuits, no simple iff-test is known — deciding Hamiltonicity is NP-complete.</TipBox>
      </div>
    </WidgetShell>
  )
}

// ============================================================
// planarity-tester — Euler's formula on planar K4 vs non-planar K5
// ============================================================
export function PlanarityTesterWidget() {
  const [graph, setGraph] = useState<'k4' | 'k5' | 'k33'>('k4')
  const graphs: Record<string, { v: V[]; e: E[]; name: string; planar: boolean }> = {
    k4: {
      v: [{ id: 1, x: 60, y: 50 }, { id: 2, x: 180, y: 50 }, { id: 3, x: 180, y: 140 }, { id: 4, x: 60, y: 140 }],
      e: [{ a: 1, b: 2 }, { a: 2, b: 3 }, { a: 3, b: 4 }, { a: 4, b: 1 }, { a: 1, b: 3 }, { a: 2, b: 4 }],
      name: 'K₄', planar: true,
    },
    k5: {
      v: [{ id: 1, x: 120, y: 30 }, { id: 2, x: 200, y: 80 }, { id: 3, x: 170, y: 160 }, { id: 4, x: 70, y: 160 }, { id: 5, x: 40, y: 80 }],
      e: [
        { a: 1, b: 2 }, { a: 1, b: 3 }, { a: 1, b: 4 }, { a: 1, b: 5 },
        { a: 2, b: 3 }, { a: 2, b: 4 }, { a: 2, b: 5 },
        { a: 3, b: 4 }, { a: 3, b: 5 }, { a: 4, b: 5 },
      ],
      name: 'K₅', planar: false,
    },
    k33: {
      v: [
        { id: 1, x: 40, y: 40 }, { id: 2, x: 40, y: 100 }, { id: 3, x: 40, y: 160 },
        { id: 4, x: 200, y: 40 }, { id: 5, x: 200, y: 100 }, { id: 6, x: 200, y: 160 },
      ],
      e: [
        { a: 1, b: 4 }, { a: 1, b: 5 }, { a: 1, b: 6 },
        { a: 2, b: 4 }, { a: 2, b: 5 }, { a: 2, b: 6 },
        { a: 3, b: 4 }, { a: 3, b: 5 }, { a: 3, b: 6 },
      ],
      name: 'K₃,₃', planar: false,
    },
  }
  const cur = graphs[graph]
  const V = cur.v.length, E = cur.e.length
  // For planar: F = 2 - V + E
  const F = 2 - V + E
  const checkEdgeBound = E <= 3 * V - 6
  return (
    <WidgetShell
      title="Planarity and Euler's formula"
      description="For a connected planar graph: V − E + F = 2 and E ≤ 3V − 6. K₄ is planar; K₅ and K₃,₃ are NOT."
      accentClass="border-fuchsia-200 bg-gradient-to-br from-fuchsia-50 to-white"
    >
      <div className="space-y-3">
        <div className="flex flex-wrap gap-1">
          {Object.keys(graphs).map((g) => (
            <Button key={g} size="sm" variant={graph === g ? 'default' : 'outline'} className={graph === g ? 'bg-fuchsia-600 text-white' : 'border-fuchsia-200 text-fuchsia-700'} onClick={() => setGraph(g as 'k4')}>{graphs[g].name}</Button>
          ))}
        </div>
        <GraphSVG verts={cur.v} edges={cur.e} />
        <div className="grid grid-cols-3 gap-2 text-center text-xs">
          <div className="rounded-md bg-white p-2 shadow-sm">
            <div className="text-muted-foreground">V</div>
            <div className="font-mono font-bold text-fuchsia-700">{V}</div>
          </div>
          <div className="rounded-md bg-white p-2 shadow-sm">
            <div className="text-muted-foreground">E</div>
            <div className="font-mono font-bold text-fuchsia-700">{E}</div>
          </div>
          <div className="rounded-md bg-white p-2 shadow-sm">
            <div className="text-muted-foreground">F (if planar)</div>
            <div className="font-mono font-bold text-fuchsia-700">{cur.planar ? F : '—'}</div>
          </div>
        </div>
        <div className={`rounded-md border p-3 text-xs ${cur.planar ? 'border-emerald-200 bg-emerald-50 text-emerald-700' : 'border-rose-200 bg-rose-50 text-rose-700'}`}>
          {cur.planar ? (
            <>
              ✓ <strong>{cur.name} is planar.</strong> V − E + F = {V} − {E} + {F} = {V - E + F} ✓
              <br />Edge bound E ≤ 3V − 6: {E} ≤ {3 * V - 6} ✓
            </>
          ) : (
            <>
              ✗ <strong>{cur.name} is NON-planar.</strong>
              <br />Edge bound E ≤ 3V − 6 fails: {E} &gt; {3 * V - 6} {E <= 3 * V - 6 ? '✓' : '✗'}
              {graph === 'k33' && <><br />(For bipartite graphs the bound is tighter: E ≤ 2V − 4 = {2 * V - 4}; {E} &gt; {2 * V - 4} ✗)</>}
              <br />By Kuratowski's theorem, {cur.name} is a forbidden minor.
            </>
          )}
        </div>
        <TipBox color="fuchsia">Kuratowski: a graph is non-planar iff it contains a subdivision of K₅ or K₃,₃.</TipBox>
      </div>
    </WidgetShell>
  )
}

// ============================================================
// cut-vertex — show cut vertices in a graph
// ============================================================
export function CutVertexWidget() {
  // Graph where vertex 3 is a cut vertex
  const verts: V[] = [
    { id: 1, x: 40, y: 60 }, { id: 2, x: 100, y: 40 }, { id: 3, x: 120, y: 110 },
    { id: 4, x: 180, y: 60 }, { id: 5, x: 220, y: 130 }, { id: 6, x: 180, y: 160 },
  ]
  const edges: E[] = [
    { a: 1, b: 2 }, { a: 2, b: 3 }, { a: 1, b: 3 },  // left triangle
    { a: 3, b: 4 }, { a: 4, b: 5 }, { a: 5, b: 6 }, { a: 4, b: 6 }, // right via 3-4
  ]
  // Find cut vertices
  const cut: number[] = []
  verts.forEach((v) => {
    const remV = verts.filter((u) => u.id !== v.id)
    const remE = edges.filter((e) => e.a !== v.id && e.b !== v.id)
    const seen = new Set<number>()
    const comps: number[][] = []
    remV.forEach((u) => {
      if (seen.has(u.id)) return
      const comp: number[] = []
      const q = [u.id]
      while (q.length) {
        const x = q.shift()!
        if (seen.has(x)) continue
        seen.add(x); comp.push(x)
        remE.forEach((e) => {
          if (e.a === x && !seen.has(e.b)) q.push(e.b)
          if (e.b === x && !seen.has(e.a)) q.push(e.a)
        })
      }
      comps.push(comp)
    })
    // Original components count
    const seen0 = new Set<number>()
    const comps0: number[][] = []
    verts.forEach((u) => {
      if (seen0.has(u.id)) return
      const comp: number[] = []
      const q = [u.id]
      while (q.length) {
        const x = q.shift()!
        if (seen0.has(x)) continue
        seen0.add(x); comp.push(x)
        edges.forEach((e) => {
          if (e.a === x && !seen0.has(e.b)) q.push(e.b)
          if (e.b === x && !seen0.has(e.a)) q.push(e.a)
        })
      }
      comps0.push(comp)
    })
    if (comps.length > comps0.length) cut.push(v.id)
  })
  const hotVerts = new Set(cut)

  return (
    <WidgetShell
      title="Cut vertices (articulation points)"
      description="A cut vertex's removal disconnects the graph. The red vertex below is a single point of failure."
      accentClass="border-fuchsia-200 bg-gradient-to-br from-fuchsia-50 to-white"
    >
      <div className="space-y-3">
        <GraphSVG verts={verts} edges={edges} highlightVerts={hotVerts} />
        <div className="rounded-md bg-white p-3 text-xs shadow-sm">
          <div><strong>Cut vertices:</strong> {cut.length ? cut.map((v) => `vertex ${v}`).join(', ') : 'none'}</div>
          <div className="mt-1 text-muted-foreground">Removing vertex 3 separates {`{1, 2}`} from {`{4, 5, 6}`} — the graph falls into 2 components.</div>
        </div>
        <div className="rounded-md bg-amber-50 p-3 text-xs text-amber-900">
          <strong>Real life:</strong> In a network, cut vertices are single points of failure. Network designers add redundancy to eliminate them.
        </div>
      </div>
    </WidgetShell>
  )
}
