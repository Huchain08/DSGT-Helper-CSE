'use client'

import { useMemo, useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Slider } from '@/components/ui/slider'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'

// Pigeonhole Principle demo — n balls into m holes. Visualise the guaranteed
// minimum occupancy ⌈n / m⌉ and a worst-case distribution.

export function PigeonholeWidget() {
  const [balls, setBalls] = useState(13)
  const [holes, setHoles] = useState(12)

  const guaranteed = Math.ceil(balls / holes)

  // Build a balanced distribution (worst case for the principle)
  const distribution = useMemo(() => {
    const dist: number[] = Array(holes).fill(0)
    for (let i = 0; i < balls; i++) dist[i % holes]++
    return dist
  }, [balls, holes])

  const maxOccupancy = Math.max(...distribution)
  const minOccupancy = Math.min(...distribution)

  return (
    <Card className="border-rose-200 bg-gradient-to-br from-rose-50 to-white">
      <CardHeader>
        <CardTitle className="text-rose-700">Pigeonhole Principle</CardTitle>
        <CardDescription>
          Distribute <span className="font-mono">n</span> balls into <span className="font-mono">m</span> holes. Some hole must contain at least <span className="font-mono">⌈n / m⌉</span> balls.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <div className="flex items-baseline justify-between">
              <Label>Balls (n)</Label>
              <span className="font-mono text-rose-700">{balls}</span>
            </div>
            <Slider min={1} max={50} value={[balls]} onValueChange={([v]) => setBalls(v)} />
          </div>
          <div className="space-y-2">
            <div className="flex items-baseline justify-between">
              <Label>Holes (m)</Label>
              <span className="font-mono text-rose-700">{holes}</span>
            </div>
            <Slider min={1} max={20} value={[holes]} onValueChange={([v]) => setHoles(v)} />
          </div>
        </div>

        <Separator />

        <div className="flex flex-wrap items-center gap-3">
          <span className="text-sm text-muted-foreground">Guaranteed minimum occupancy:</span>
          <Badge className="bg-rose-500 text-white text-base">⌈{balls}/{holes}⌉ = {guaranteed}</Badge>
        </div>

        {/* Visual */}
        <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${Math.min(holes, 8)}, minmax(0, 1fr))` }}>
          {distribution.map((count, i) => (
            <div key={i} className="flex flex-col items-center gap-1">
              <div className="flex h-32 w-full flex-col-reverse items-center justify-start gap-1 rounded-md border border-rose-100 bg-rose-50/50 p-1">
                {Array.from({ length: count }).map((_, j) => (
                  <div
                    key={j}
                    className="h-2 w-2 rounded-full bg-rose-500"
                    style={{ opacity: 0.7 + (j / Math.max(1, count - 1)) * 0.3 }}
                  />
                ))}
              </div>
              <span className="font-mono text-xs text-rose-700">{count}</span>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-2 text-center text-xs">
          <Stat label="Max in a hole" value={maxOccupancy} color="text-rose-700" />
          <Stat label="Min in a hole" value={minOccupancy} color="text-emerald-700" />
          <Stat label="Avg per hole" value={(balls / holes).toFixed(2)} color="text-violet-700" />
        </div>

        <div className="rounded-lg bg-amber-50 p-3 text-xs text-amber-900">
          {balls > holes ? (
            <>
              Since <strong>n ({balls}) &gt; m ({holes})</strong>, by the pigeonhole principle at least one hole contains <strong>{guaranteed}</strong> balls — there's no escape, no matter how you arrange them.
            </>
          ) : balls === holes ? (
            <>When n = m, the best you can do is one ball per hole — no duplicates are forced.</>
          ) : (
            <>When n &lt; m, no duplicates are forced — every ball can take its own hole.</>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

function Stat({ label, value, color }: { label: string; value: string | number; color: string }) {
  return (
    <div className="rounded-md bg-white p-2 shadow-sm">
      <div className="text-[10px] uppercase tracking-wide text-muted-foreground">{label}</div>
      <div className={`font-mono text-lg font-bold ${color}`}>{value}</div>
    </div>
  )
}
