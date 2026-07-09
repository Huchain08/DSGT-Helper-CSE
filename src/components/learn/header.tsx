'use client'

import { Sigma, BookOpen, Clock, Layers } from 'lucide-react'
import { COURSE_META } from './data'

export function Header() {
  return (
    <header className="relative overflow-hidden border-b border-slate-200 bg-white">
      <div className="bg-grid-pattern absolute inset-0 opacity-60" aria-hidden />
      <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-emerald-200/40 blur-3xl" aria-hidden />
      <div className="absolute -left-24 top-12 h-72 w-72 rounded-full bg-amber-200/40 blur-3xl" aria-hidden />

      <div className="relative mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-lg">
            <Sigma className="h-7 w-7" />
          </div>
          <div>
            <div className="text-xs font-semibold uppercase tracking-widest text-emerald-600">
              Interactive Learning Hub
            </div>
            <div className="text-sm text-slate-500">{COURSE_META.subtitle}</div>
          </div>
        </div>

        <h1 className="mt-5 text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl text-balance">
          {COURSE_META.title}
        </h1>
        <p className="mt-3 max-w-2xl text-base text-slate-600 sm:text-lg text-balance">
          A single-page companion that walks you through every module of the syllabus — with detailed notes,
          worked examples, interactive widgets, and a quick quiz at the end of each tab.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <StatCard icon={<Layers className="h-4 w-4" />} value={COURSE_META.totalModules} label="Modules" />
          <StatCard icon={<Clock className="h-4 w-4" />} value={`${COURSE_META.totalHours} h`} label="Total hours" />
          <StatCard icon={<BookOpen className="h-4 w-4" />} value={COURSE_META.totalCOs} label="Course outcomes" />
          <StatCard icon={<Sigma className="h-4 w-4" />} value="7" label="Interactive widgets" />
        </div>
      </div>
    </header>
  )
}

function StatCard({ icon, value, label }: { icon: React.ReactNode; value: string | number; label: string }) {
  return (
    <div className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white/80 px-4 py-2 shadow-sm backdrop-blur">
      <div className="flex h-8 w-8 items-center justify-center rounded-md bg-emerald-100 text-emerald-700">
        {icon}
      </div>
      <div>
        <div className="text-lg font-bold leading-none text-slate-800">{value}</div>
        <div className="text-xs text-muted-foreground">{label}</div>
      </div>
    </div>
  )
}
