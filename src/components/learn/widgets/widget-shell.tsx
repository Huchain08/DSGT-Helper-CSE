'use client'

import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'

export function WidgetShell({
  title,
  description,
  accentClass,
  children,
}: {
  title: string
  description: string
  accentClass: string  // e.g. "border-emerald-200 bg-gradient-to-br from-emerald-50 to-white"
  children: React.ReactNode
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
    >
      <Card className={`overflow-hidden border-2 ${accentClass}`}>
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-semibold">🧪 Try it: {title}</CardTitle>
          <CardDescription className="text-xs">{description}</CardDescription>
        </CardHeader>
        <CardContent className="pt-0">{children}</CardContent>
      </Card>
    </motion.div>
  )
}

export function MiniBadge({ on, label, color = 'emerald' }: { on: boolean; label: string; color?: string }) {
  const palette: Record<string, string> = {
    emerald: 'bg-emerald-500 text-white',
    amber: 'bg-amber-500 text-white',
    violet: 'bg-violet-500 text-white',
    rose: 'bg-rose-500 text-white',
    teal: 'bg-teal-500 text-white',
    fuchsia: 'bg-fuchsia-500 text-white',
    slate: 'bg-slate-500 text-white',
    muted: 'bg-slate-200 text-slate-500',
  }
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold ${
        on ? palette[color] : palette.muted
      }`}
    >
      {on ? '✓' : '✗'} {label}
    </span>
  )
}

export function TipBox({ children, color = 'amber' }: { children: React.ReactNode; color?: string }) {
  const palette: Record<string, string> = {
    amber: 'bg-amber-50 text-amber-900',
    emerald: 'bg-emerald-50 text-emerald-900',
    violet: 'bg-violet-50 text-violet-900',
    rose: 'bg-rose-50 text-rose-900',
    teal: 'bg-teal-50 text-teal-900',
    fuchsia: 'bg-fuchsia-50 text-fuchsia-900',
  }
  return <div className={`rounded-lg p-3 text-xs ${palette[color]}`}>{children}</div>
}
