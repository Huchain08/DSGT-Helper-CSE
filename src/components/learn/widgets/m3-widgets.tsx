'use client'

import { useState, useMemo } from 'react'
import { WidgetShell, TipBox, MiniBadge } from './widget-shell'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

// Shared core: a function from A={1,2,3,4} to B={a,b,c,d} defined by indices
type Map = number[] // map[i] = index of image in B, or -1 for "no image"

const A_VALS = [1, 2, 3, 4]
const B_VALS = ['a', 'b', 'c', 'd']

function analyze(map: Map) {
  const defined = map.filter((v) => v >= 0)
  const isFn = defined.length === A_VALS.length
  const seen = new Set(defined)
  const injective = isFn && defined.length === seen.size
  const surjective = isFn && new Set(defined).size === B_VALS.length
  const bijective = injective && surjective
  return { isFn, injective, surjective, bijective, defined }
}

function MappingSVG({ map, highlight }: { map: Map; highlight?: { a?: number; b?: number } }) {
  const aX = 50, bX = 270
  const yFor = (i: number, total: number) => 50 + (i * 140) / (total - 1)
  return (
    <svg viewBox="0 0 320 200" className="w-full max-w-md">
      <ellipse cx={aX} cy={100} rx="32" ry="92" fill="rgba(139,92,246,0.08)" stroke="rgb(124,58,237)" strokeWidth="2" />
      <ellipse cx={bX} cy={100} rx="32" ry="92" fill="rgba(244,63,94,0.08)" stroke="rgb(225,29,72)" strokeWidth="2" />
      <text x={aX} y={18} textAnchor="middle" fontSize="12" fontWeight="700" fill="rgb(124,58,237)">A</text>
      <text x={bX} y={18} textAnchor="middle" fontSize="12" fontWeight="700" fill="rgb(225,29,72)">B</text>
      {map.map((bIdx, i) => {
        if (bIdx < 0) return null
        const yA = yFor(i, 4), yB = yFor(bIdx, 4)
        const hot = highlight && (highlight.a === i || highlight.b === bIdx)
        return (
          <g key={i}>
            <path
              d={`M ${aX + 22} ${yA} C ${aX + 90} ${yA}, ${bX - 90} ${yB}, ${bX - 22} ${yB}`}
              fill="none"
              stroke={hot ? 'rgb(5,150,105)' : 'rgb(124,58,237)'}
              strokeWidth={hot ? 3 : 2}
            />
            <polygon points={`${bX - 22},${yB} ${bX - 28},${yB - 4} ${bX - 28},${yB + 4}`} fill={hot ? 'rgb(5,150,105)' : 'rgb(124,58,237)'} />
          </g>
        )
      })}
      {A_VALS.map((v, i) => {
        const y = yFor(i, 4)
        const hot = highlight?.a === i
        return (
          <g key={`a-${i}`}>
            <circle cx={aX} cy={y} r="13" fill={hot ? 'rgb(5,150,105)' : 'white'} stroke="rgb(124,58,237)" strokeWidth="2" />
            <text x={aX} y={y + 4} textAnchor="middle" fontSize="11" fontWeight="700" fill={hot ? 'white' : 'rgb(124,58,237)'}>{v}</text>
          </g>
        )
      })}
      {B_VALS.map((v, i) => {
        const y = yFor(i, 4)
        const used = map.includes(i)
        const hot = highlight?.b === i
        return (
          <g key={`b-${i}`}>
            <circle cx={bX} cy={y} r="13" fill={hot ? 'rgb(5,150,105)' : used ? 'rgb(225,29,72)' : 'white'} stroke="rgb(225,29,72)" strokeWidth="2" />
            <text x={bX} y={y + 4} textAnchor="middle" fontSize="11" fontWeight="700" fill={hot || used ? 'white' : 'rgb(225,29,72)'}>{v}</text>
          </g>
        )
      })}
    </svg>
  )
}

// ============================================================
// function-injective
// ============================================================
export function FunctionInjectiveWidget() {
  const presets = [
    { name: 'Injective', data: [0, 1, 2, 3] },
    { name: 'Not injective', data: [0, 0, 1, 2] },
    { name: 'All to a', data: [0, 0, 0, 0] },
  ]
  const [map, setMap] = useState<Map>([0, 1, 2, 3])
  const a = analyze(map)
  return (
    <WidgetShell
      title="Injective (one-to-one)"
      description="Distinct inputs must hit distinct outputs. Hover the presets to see how collisions break injectivity."
      accentClass="border-violet-200 bg-gradient-to-br from-violet-50 to-white"
    >
      <div className="space-y-3">
        <div className="flex flex-wrap gap-1">
          {presets.map((p) => (
            <Button key={p.name} size="sm" variant="outline" className="border-violet-200 text-violet-700" onClick={() => setMap(p.data)}>{p.name}</Button>
          ))}
        </div>
        <MappingSVG map={map} />
        <div className="flex flex-wrap gap-2">
          <MiniBadge on={a.isFn} label="function" color="violet" />
          <MiniBadge on={a.injective} label="injective" color="violet" />
        </div>
        <TipBox color="violet">{a.injective ? 'Distinct inputs map to distinct outputs — passes the horizontal-line test.' : 'Two inputs collide on the same output — not injective.'}</TipBox>
      </div>
    </WidgetShell>
  )
}

// ============================================================
// function-surjective
// ============================================================
export function FunctionSurjectiveWidget() {
  const presets = [
    { name: 'Surjective', data: [0, 1, 2, 3] },
    { name: 'Not surjective', data: [0, 1, 0, 1] },
    { name: 'Two miss d', data: [0, 1, 2, 0] },
  ]
  const [map, setMap] = useState<Map>([0, 1, 2, 3])
  const a = analyze(map)
  return (
    <WidgetShell
      title="Surjective (onto)"
      description="Every element of B must be hit by some input. Try the presets to see misses."
      accentClass="border-violet-200 bg-gradient-to-br from-violet-50 to-white"
    >
      <div className="space-y-3">
        <div className="flex flex-wrap gap-1">
          {presets.map((p) => (
            <Button key={p.name} size="sm" variant="outline" className="border-violet-200 text-violet-700" onClick={() => setMap(p.data)}>{p.name}</Button>
          ))}
        </div>
        <MappingSVG map={map} />
        <div className="flex flex-wrap gap-2">
          <MiniBadge on={a.isFn} label="function" color="violet" />
          <MiniBadge on={a.surjective} label="surjective" color="violet" />
        </div>
        <TipBox color="violet">{a.surjective ? 'Every b ∈ B has at least one pre-image.' : 'Some elements of B are not hit by any input.'}</TipBox>
      </div>
    </WidgetShell>
  )
}

// ============================================================
// function-bijective
// ============================================================
export function FunctionBijectiveWidget() {
  const presets = [
    { name: 'Bijective', data: [0, 1, 2, 3] },
    { name: 'Injective only', data: [0, 1, 2, 2] },
    { name: 'Surjective only', data: [0, 1, 0, 1] },
    { name: 'Neither', data: [0, 0, 0, 1] },
  ]
  const [map, setMap] = useState<Map>([0, 1, 2, 3])
  const a = analyze(map)
  return (
    <WidgetShell
      title="Bijective — the perfect pairing"
      description="A bijection is both injective and surjective: every b is hit exactly once. Only bijections have inverses."
      accentClass="border-violet-200 bg-gradient-to-br from-violet-50 to-white"
    >
      <div className="space-y-3">
        <div className="flex flex-wrap gap-1">
          {presets.map((p) => (
            <Button key={p.name} size="sm" variant="outline" className="border-violet-200 text-violet-700" onClick={() => setMap(p.data)}>{p.name}</Button>
          ))}
        </div>
        <MappingSVG map={map} />
        <div className="flex flex-wrap gap-2">
          <MiniBadge on={a.injective} label="injective" color="violet" />
          <MiniBadge on={a.surjective} label="surjective" color="violet" />
          <MiniBadge on={a.bijective} label="BIJECTIVE" color="violet" />
        </div>
        <TipBox color="violet">{a.bijective ? 'Exactly one input per output — invertible!' : 'Need BOTH injective and surjective to be bijective.'}</TipBox>
      </div>
    </WidgetShell>
  )
}

// ============================================================
// composition — g ∘ f with two functions
// ============================================================
export function CompositionWidget() {
  // f: A -> B, g: B -> C
  const f: number[] = [0, 1, 2, 3] // 1->a, 2->b, 3->c, 4->d
  const g: number[] = [1, 2, 3, 0] // a->β, b->γ, c->δ, d->α
  const C_VALS = ['α', 'β', 'γ', 'δ']
  const aX = 50, bX = 200, cX = 350
  const yFor = (i: number, total: number) => 40 + (i * 100) / (total - 1)
  const gof = f.map((bIdx) => g[bIdx])

  return (
    <WidgetShell
      title="Composition g ∘ f"
      description="f: A → B sends 1→a, 2→b, 3→c, 4→d. g: B → C sends a→β, b→γ, c→δ, d→α. The composition g∘f sends A straight to C."
      accentClass="border-violet-200 bg-gradient-to-br from-violet-50 to-white"
    >
      <div className="space-y-3">
        <svg viewBox="0 0 400 160" className="w-full">
          <text x={aX} y={15} textAnchor="middle" fontSize="12" fontWeight="700" fill="rgb(124,58,237)">A</text>
          <text x={bX} y={15} textAnchor="middle" fontSize="12" fontWeight="700" fill="rgb(225,29,72)">B</text>
          <text x={cX} y={15} textAnchor="middle" fontSize="12" fontWeight="700" fill="rgb(5,150,105)">C</text>
          {/* f arrows */}
          {f.map((bIdx, i) => {
            const yA = yFor(i, 4), yB = yFor(bIdx, 4)
            return <path key={`f-${i}`} d={`M ${aX + 16} ${yA} C ${aX + 80} ${yA}, ${bX - 80} ${yB}, ${bX - 16} ${yB}`} fill="none" stroke="rgb(124,58,237)" strokeWidth="1.5" />
          })}
          {/* g arrows */}
          {g.map((cIdx, i) => {
            const yB = yFor(i, 4), yC = yFor(cIdx, 4)
            return <path key={`g-${i}`} d={`M ${bX + 16} ${yB} C ${bX + 80} ${yB}, ${cX - 80} ${yC}, ${cX - 16} ${yC}`} fill="none" stroke="rgb(225,29,72)" strokeWidth="1.5" />
          })}
          {A_VALS.map((v, i) => (
            <g key={`a-${i}`}>
              <circle cx={aX} cy={yFor(i, 4)} r="12" fill="white" stroke="rgb(124,58,237)" strokeWidth="2" />
              <text x={aX} y={yFor(i, 4) + 4} textAnchor="middle" fontSize="11" fontWeight="700" fill="rgb(124,58,237)">{v}</text>
            </g>
          ))}
          {B_VALS.map((v, i) => (
            <g key={`b-${i}`}>
              <circle cx={bX} cy={yFor(i, 4)} r="12" fill="white" stroke="rgb(225,29,72)" strokeWidth="2" />
              <text x={bX} y={yFor(i, 4) + 4} textAnchor="middle" fontSize="11" fontWeight="700" fill="rgb(225,29,72)">{v}</text>
            </g>
          ))}
          {C_VALS.map((v, i) => (
            <g key={`c-${i}`}>
              <circle cx={cX} cy={yFor(i, 4)} r="12" fill="white" stroke="rgb(5,150,105)" strokeWidth="2" />
              <text x={cX} y={yFor(i, 4) + 4} textAnchor="middle" fontSize="11" fontWeight="700" fill="rgb(5,150,105)">{v}</text>
            </g>
          ))}
        </svg>

        <div className="rounded-md bg-white p-3 text-sm shadow-sm">
          <div className="font-semibold text-violet-700">Resulting composition (g ∘ f):</div>
          <div className="mt-1 font-mono text-xs">
            {A_VALS.map((v, i) => (
              <span key={i} className="mr-3">{v} ↦ {C_VALS[gof[i]]}</span>
            ))}
          </div>
        </div>

        <TipBox color="violet">Order matters: (g ∘ f)(x) = g(f(x)) — apply f first, then g.</TipBox>
      </div>
    </WidgetShell>
  )
}

// ============================================================
// inverse-function — show f and f⁻¹ side by side
// ============================================================
export function InverseFunctionWidget() {
  const [fnStr, setFnStr] = useState('2x + 1')
  // Parse simple linear: ax + b
  const match = fnStr.match(/^\s*(-?\d*\.?\d+)?\s*\*?\s*x\s*([+-]\s*\d*\.?\d+)?\s*$/)
  let fnValid = !!match
  let inverse = ''
  let sample: { x: number; y: number }[] = []
  if (match) {
    const a = match[1] ? parseFloat(match[1]) : 1
    const b = match[2] ? parseFloat(match[2].replace(/\s/g, '')) : 0
    if (a !== 0) {
      inverse = `(x − ${b}) / ${a}`
      sample = [-2, -1, 0, 1, 2].map((x) => ({ x, y: a * x + b }))
    } else {
      fnValid = false
    }
  }

  return (
    <WidgetShell
      title="Inverse function f⁻¹"
      description="Type a linear function f(x) = ax + b (a ≠ 0). The widget solves y = f(x) for x to find f⁻¹."
      accentClass="border-violet-200 bg-gradient-to-br from-violet-50 to-white"
    >
      <div className="space-y-3">
        <div>
          <Label className="text-xs">f(x) = </Label>
          <Input value={fnStr} onChange={(e) => setFnStr(e.target.value)} className="font-mono" />
        </div>

        {fnValid ? (
          <>
            <div className="rounded-md border border-emerald-200 bg-emerald-50 p-3">
              <div className="text-xs font-semibold text-emerald-700">Inverse f⁻¹(x) =</div>
              <div className="font-mono text-lg font-bold text-emerald-800">{inverse}</div>
            </div>

            <div className="rounded-md border border-slate-200 bg-white p-3">
              <div className="mb-2 text-xs font-semibold uppercase text-muted-foreground">Sample points — note (f ∘ f⁻¹)(x) = x</div>
              <table className="w-full text-center font-mono text-sm">
                <thead>
                  <tr className="border-b">
                    <th className="px-2 py-1">x</th>
                    {sample.map((s, i) => <th key={i} className="px-2 py-1">{s.x}</th>)}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="px-2 py-1 font-bold text-violet-700">f(x)</td>
                    {sample.map((s, i) => <td key={i} className="px-2 py-1">{s.y}</td>)}
                  </tr>
                  <tr className="border-t">
                    <td className="px-2 py-1 font-bold text-emerald-700">f⁻¹(f(x))</td>
                    {sample.map((s, i) => <td key={i} className="px-2 py-1">{s.x}</td>)}
                  </tr>
                </tbody>
              </table>
            </div>
          </>
        ) : (
          <div className="rounded-md bg-rose-50 p-3 text-xs text-rose-700">Use the form <span className="font-mono">ax + b</span> (e.g. 3x − 2). a must be non-zero.</div>
        )}

        <TipBox color="violet">Only bijections have inverses. (g ∘ f)⁻¹ = f⁻¹ ∘ g⁻¹ — order reverses.</TipBox>
      </div>
    </WidgetShell>
  )
}

// ============================================================
// function-applications — gallery of real-world examples
// ============================================================
export function FunctionApplicationsWidget() {
  const apps = [
    { icon: '🧠', title: 'Neural networks', body: 'Each layer is f(x) = σ(Wx + b); the whole network is a giant composition of such functions.' },
    { icon: '🛡️', title: 'Insurance risk', body: 'A function maps applicant features (age, history) to a premium bracket.' },
    { icon: '💰', title: 'Tax brackets', body: 'Income → tax owed is a piecewise-linear function with several slopes.' },
    { icon: '🍫', title: 'Vending machine', body: 'Button sequence → product is a deterministic function — same input always yields same output.' },
    { icon: '🔐', title: 'Cryptography', body: 'Encryption is an injective function; decryption is its inverse. RSA, AES all rely on this.' },
    { icon: '🗺️', title: 'Hash tables', body: 'A hash function maps keys to bucket indices — surjective onto the bucket set.' },
  ]
  return (
    <WidgetShell
      title="Where functions quietly run the world"
      description="Six everyday systems that are really just functions in disguise."
      accentClass="border-violet-200 bg-gradient-to-br from-violet-50 to-white"
    >
      <div className="grid gap-2 sm:grid-cols-2">
        {apps.map((a) => (
          <div key={a.title} className="rounded-md border border-violet-100 bg-white p-3">
            <div className="flex items-center gap-2">
              <span className="text-xl">{a.icon}</span>
              <span className="font-semibold text-violet-700">{a.title}</span>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">{a.body}</p>
          </div>
        ))}
      </div>
    </WidgetShell>
  )
}
