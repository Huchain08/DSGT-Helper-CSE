'use client'

import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Clock, Target, BookOpen } from 'lucide-react'
import type { Module } from '../data'
import { TopicList, SelfLearning } from './topic-list'
import { Quiz } from '../quiz/quiz'
import { TruthTableWidget } from '../widgets/truth-table'
import { VennWidget } from '../widgets/venn'
import { RelationChecker } from '../widgets/relation-checker'
import { FunctionVisualizer } from '../widgets/function-visualizer'
import { PigeonholeWidget } from '../widgets/pigeonhole'
import { RecurrenceSolver } from '../widgets/recurrence-solver'
import { CayleyTableWidget } from '../widgets/cayley-table'
import { GraphBuilder } from '../widgets/graph-builder'

function WidgetPicker({ moduleId }: { moduleId: string }) {
  switch (moduleId) {
    case 'm0':
      return (
        <Card className="border-slate-200 bg-gradient-to-br from-slate-50 to-white">
          <CardContent className="pt-6 text-sm text-slate-700">
            <p className="mb-3">
              <strong className="text-slate-800">Primer:</strong> every concept in this module gets a fully interactive treatment in the modules that follow — set operations, truth tables, functions, counting, and graphs all return with hands-on widgets. Skim, then dive in!
            </p>
            <div className="grid gap-2 sm:grid-cols-2">
              <a href="#" onClick={(e) => { e.preventDefault(); document.querySelector('[data-value="m1"]')?.dispatchEvent(new MouseEvent('click', { bubbles: true })) }} className="rounded-md border border-emerald-200 bg-emerald-50 p-2 text-emerald-700 hover:bg-emerald-100">→ Module I: Set Theory & Logic</a>
              <a href="#" onClick={(e) => { e.preventDefault(); document.querySelector('[data-value="m3"]')?.dispatchEvent(new MouseEvent('click', { bubbles: true })) }} className="rounded-md border border-violet-200 bg-violet-50 p-2 text-violet-700 hover:bg-violet-100">→ Module III: Functions</a>
              <a href="#" onClick={(e) => { e.preventDefault(); document.querySelector('[data-value="m4"]')?.dispatchEvent(new MouseEvent('click', { bubbles: true })) }} className="rounded-md border border-rose-200 bg-rose-50 p-2 text-rose-700 hover:bg-rose-100">→ Module IV: Counting</a>
              <a href="#" onClick={(e) => { e.preventDefault(); document.querySelector('[data-value="m6"]')?.dispatchEvent(new MouseEvent('click', { bubbles: true })) }} className="rounded-md border border-fuchsia-200 bg-fuchsia-50 p-2 text-fuchsia-700 hover:bg-fuchsia-100">→ Module VI: Graph Theory</a>
            </div>
          </CardContent>
        </Card>
      )
    case 'm1':
      return (
        <div className="space-y-6">
          <TruthTableWidget />
          <VennWidget />
        </div>
      )
    case 'm2':
      return <RelationChecker />
    case 'm3':
      return <FunctionVisualizer />
    case 'm4':
      return (
        <div className="space-y-6">
          <PigeonholeWidget />
          <RecurrenceSolver />
        </div>
      )
    case 'm5':
      return <CayleyTableWidget />
    case 'm6':
      return <GraphBuilder />
    default:
      return null
  }
}

const ACCENT_BORDER: Record<string, string> = {
  m0: 'border-slate-200',
  m1: 'border-emerald-200',
  m2: 'border-amber-200',
  m3: 'border-violet-200',
  m4: 'border-rose-200',
  m5: 'border-teal-200',
  m6: 'border-fuchsia-200',
}

const ACCENT_LABEL: Record<string, string> = {
  m0: 'emerald',
  m1: 'emerald',
  m2: 'amber',
  m3: 'violet',
  m4: 'rose',
  m5: 'teal',
  m6: 'fuchsia',
}

export function ModuleView({ module }: { module: Module }) {
  return (
    <div className="space-y-6">
      {/* Hero overview card */}
      <Card className={`overflow-hidden border-2 ${ACCENT_BORDER[module.id]}`}>
        <div className={`bg-gradient-to-r ${module.color} px-6 py-5`}>
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="space-y-1">
              <div className="flex items-center gap-3">
                <Badge variant="outline" className="border-slate-300 bg-white/70 text-slate-700">
                  Module {module.index}
                </Badge>
                <h2 className="text-2xl font-bold text-slate-800">{module.title}</h2>
              </div>
              <p className="text-sm italic text-slate-600">{module.tagline}</p>
            </div>
            <div className="flex gap-2">
              <Badge variant="outline" className="flex items-center gap-1 border-slate-300 bg-white/70 text-slate-700">
                <Clock className="h-3 w-3" /> {module.hours} hours
              </Badge>
              <Badge variant="outline" className="flex items-center gap-1 border-slate-300 bg-white/70 text-slate-700">
                <Target className="h-3 w-3" /> {module.co}
              </Badge>
            </div>
          </div>
        </div>
        <CardContent className="pt-5">
          <p className="text-sm leading-relaxed text-slate-700">{module.overview}</p>
        </CardContent>
      </Card>

      {/* Topics */}
      <section className="space-y-3">
        <h3 className="flex items-center gap-2 text-lg font-semibold text-slate-800">
          <BookOpen className="h-5 w-5 text-slate-500" /> Topics
        </h3>
        <TopicList topics={module.topics} accent={ACCENT_BORDER[module.id]} />
      </section>

      {/* Interactive widget */}
      <section className="space-y-3">
        <h3 className="flex items-center gap-2 text-lg font-semibold text-slate-800">
          <span aria-hidden>🧪</span> Try it interactively
        </h3>
        <WidgetPicker moduleId={module.id} />
      </section>

      {/* Self-learning */}
      <section className="space-y-3">
        <SelfLearning items={module.selfLearning} />
      </section>

      {/* Quiz */}
      <section className="space-y-3">
        <Quiz quiz={module.quiz} accent={ACCENT_LABEL[module.id]} />
      </section>
    </div>
  )
}
