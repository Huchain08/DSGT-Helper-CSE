'use client'

import { useMemo, useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'

// Truth Table Builder — pick any combination of p, q, r and the connectives
// NOT p, p AND q, p OR q, p → q, p ↔ q. The table updates live.

type TriBool = 'T' | 'F'

const NOT = (p: TriBool): TriBool => (p === 'T' ? 'F' : 'T')
const AND = (p: TriBool, q: TriBool): TriBool => (p === 'T' && q === 'T' ? 'T' : 'F')
const OR = (p: TriBool, q: TriBool): TriBool => (p === 'T' || q === 'T' ? 'T' : 'F')
const IMPLIES = (p: TriBool, q: TriBool): TriBool => (p === 'T' && q === 'F' ? 'F' : 'T')
const IFF = (p: TriBool, q: TriBool): TriBool => (p === q ? 'T' : 'F')

const T: TriBool = 'T'
const F: TriBool = 'F'

export function TruthTableWidget() {
  const [useR, setUseR] = useState(false)
  const [showNot, setShowNot] = useState(true)
  const [showAnd, setShowAnd] = useState(true)
  const [showOr, setShowOr] = useState(true)
  const [showImplies, setShowImplies] = useState(true)
  const [showIff, setShowIff] = useState(true)

  const rows = useMemo<TriBool[][]>(() => {
    const base: TriBool[][] = []
    const vars: TriBool[] = useR ? [T, F] : [T, F]
    for (const p of [T, F]) {
      for (const q of vars) {
        if (useR) {
          for (const r of [T, F]) base.push([p, q, r])
        } else {
          base.push([p, q])
        }
      }
    }
    return base
  }, [useR])

  const columns = useMemo(() => {
    const cols: { key: string; label: string; fn: (r: TriBool[]) => TriBool }[] = []
    if (showNot) cols.push({ key: 'not', label: '¬p', fn: (r) => NOT(r[0]) })
    if (showAnd) cols.push({ key: 'and', label: 'p ∧ q', fn: (r) => AND(r[0], r[1]) })
    if (showOr) cols.push({ key: 'or', label: 'p ∨ q', fn: (r) => OR(r[0], r[1]) })
    if (showImplies) cols.push({ key: 'imp', label: 'p → q', fn: (r) => IMPLIES(r[0], r[1]) })
    if (showIff) cols.push({ key: 'iff', label: 'p ↔ q', fn: (r) => IFF(r[0], r[1]) })
    return cols
  }, [showNot, showAnd, showOr, showImplies, showIff])

  // Detect tautology / contradiction / contingency
  const formulaType = useMemo(() => {
    if (columns.length === 0) return null
    // Look at the right-most selected column
    const lastCol = columns[columns.length - 1]
    const values = rows.map((r) => lastCol.fn(r))
    if (values.every((v) => v === 'T')) return { kind: 'tautology', col: lastCol.label }
    if (values.every((v) => v === 'F')) return { kind: 'contradiction', col: lastCol.label }
    return { kind: 'contingency', col: lastCol.label }
  }, [columns, rows])

  return (
    <Card className="border-emerald-200 bg-gradient-to-br from-emerald-50 to-white">
      <CardHeader>
        <CardTitle className="text-emerald-700">Truth Table Builder</CardTitle>
        <CardDescription>
          Toggle variables and connectives. The last selected column is analysed for tautology, contradiction, or contingency.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex flex-wrap gap-4 text-sm">
          <label className="flex items-center gap-2">
            <Switch checked={useR} onCheckedChange={setUseR} />
            <span>Use third variable <span className="font-mono">r</span></span>
          </label>
          <label className="flex items-center gap-2">
            <Switch checked={showNot} onCheckedChange={setShowNot} />
            <span className="font-mono">¬p</span>
          </label>
          <label className="flex items-center gap-2">
            <Switch checked={showAnd} onCheckedChange={setShowAnd} />
            <span className="font-mono">p ∧ q</span>
          </label>
          <label className="flex items-center gap-2">
            <Switch checked={showOr} onCheckedChange={setShowOr} />
            <span className="font-mono">p ∨ q</span>
          </label>
          <label className="flex items-center gap-2">
            <Switch checked={showImplies} onCheckedChange={setShowImplies} />
            <span className="font-mono">p → q</span>
          </label>
          <label className="flex items-center gap-2">
            <Switch checked={showIff} onCheckedChange={setShowIff} />
            <span className="font-mono">p ↔ q</span>
          </label>
        </div>

        <Separator />

        <div className="overflow-x-auto rounded-lg border border-emerald-100 bg-white">
          <table className="w-full text-center text-sm font-mono">
            <thead className="bg-emerald-100/70">
              <tr>
                <th className="px-3 py-2">p</th>
                <th className="px-3 py-2">q</th>
                {useR && <th className="px-3 py-2">r</th>}
                {columns.map((c) => (
                  <th key={c.key} className="px-3 py-2 text-emerald-800">
                    {c.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={i} className="border-t border-emerald-50 hover:bg-emerald-50/50">
                  <td className="px-3 py-1.5">{r[0]}</td>
                  <td className="px-3 py-1.5">{r[1]}</td>
                  {useR && <td className="px-3 py-1.5">{r[2]}</td>}
                  {columns.map((c) => {
                    const v = c.fn(r)
                    return (
                      <td
                        key={c.key}
                        className={`px-3 py-1.5 font-semibold ${
                          v === 'T' ? 'text-emerald-600' : 'text-rose-500'
                        }`}
                      >
                        {v}
                      </td>
                    )
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {formulaType && (
          <div className="flex items-center gap-2 text-sm">
            <span className="text-muted-foreground">Analysis of</span>
            <code className="rounded bg-emerald-100 px-2 py-0.5 text-emerald-800">
              {formulaType.col}
            </code>
            <span className="text-muted-foreground">:</span>
            <Badge
              variant="secondary"
              className={
                formulaType.kind === 'tautology'
                  ? 'bg-emerald-100 text-emerald-800'
                  : formulaType.kind === 'contradiction'
                  ? 'bg-rose-100 text-rose-800'
                  : 'bg-amber-100 text-amber-800'
              }
            >
              {formulaType.kind}
            </Badge>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
