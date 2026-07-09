'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { Clock, Target, BookOpen, Lightbulb, FileQuestion, ChevronRight } from 'lucide-react'
import type { Module, Topic } from '../data'
import { Quiz } from '../quiz/quiz'
import { WidgetRegistry } from '../widgets/registry'
import { useState } from 'react'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'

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
  const accent = ACCENT_LABEL[module.id]

  return (
    <div className="space-y-8">
      {/* Hero overview card */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <Card className={`overflow-hidden border-2 ${module.border}`}>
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
      </motion.div>

      {/* Topics — each with its own interactive widget */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <BookOpen className="h-5 w-5 text-slate-500" />
          <h3 className="text-xl font-semibold text-slate-800">Topics</h3>
          <Badge variant="outline" className="ml-1">{module.topics.length} topics</Badge>
        </div>
        <div className="space-y-4">
          {module.topics.map((topic, i) => (
            <TopicSection
              key={topic.id}
              topic={topic}
              index={i}
              accent={accent}
              border={module.border}
              chip={module.chip}
            />
          ))}
        </div>
      </section>

      {/* Important questions */}
      <section className="space-y-3">
        <div className="flex items-center gap-2">
          <FileQuestion className="h-5 w-5 text-amber-600" />
          <h3 className="text-xl font-semibold text-slate-800">Important Questions</h3>
          <Badge variant="outline" className="ml-1 border-amber-300 text-amber-700">Mumbai University NEP 2020</Badge>
        </div>
        <div className="grid gap-2 sm:grid-cols-2">
          {module.importantQuestions.map((q, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 6 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.3, delay: Math.min(i * 0.03, 0.3) }}
              className="flex items-start gap-3 rounded-lg border border-amber-200 bg-amber-50/40 p-3"
            >
              <div className="flex h-7 w-7 flex-none items-center justify-center rounded-full bg-amber-500 text-xs font-bold text-white">
                {i + 1}
              </div>
              <div className="flex-1">
                <p className="text-sm text-slate-800">{q.q}</p>
                <div className="mt-2 flex flex-wrap items-center gap-1.5">
                  <Badge variant="outline" className="border-amber-300 text-amber-700">{q.marks} marks</Badge>
                  {q.tags.map((t) => (
                    <Badge key={t} variant="outline" className="border-slate-300 text-slate-600">{t}</Badge>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Self-learning */}
      <section className="space-y-3">
        <div className="rounded-lg border border-violet-200 bg-violet-50/50 p-4">
          <div className="mb-2 flex items-center gap-2">
            <Lightbulb className="h-4 w-4 text-violet-600" />
            <Badge variant="outline" className="border-violet-300 text-violet-700">Self-learning</Badge>
            <span className="text-xs text-muted-foreground">Bonus topics to explore on your own</span>
          </div>
          <ul className="space-y-1.5 text-sm text-slate-700">
            {module.selfLearning.map((s, i) => (
              <li key={i} className="flex gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 flex-none rounded-full bg-violet-400" />
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Quiz */}
      <section className="space-y-3">
        <Quiz quiz={module.quiz} accent={accent} />
      </section>
    </div>
  )
}

function TopicSection({ topic, index, accent, border, chip }: {
  topic: Topic
  index: number
  accent: string
  border: string
  chip: string
}) {
  const [showWidget, setShowWidget] = useState(true)

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.2) }}
      className={`overflow-hidden rounded-xl border ${border} bg-white shadow-sm`}
    >
      {/* Header strip */}
      <div className="flex items-start gap-3 p-4">
        <div className={`flex h-10 w-10 flex-none items-center justify-center rounded-lg text-base font-bold ${chip}`}>
          {index + 1}
        </div>
        <div className="flex-1">
          <h4 className="text-base font-semibold text-slate-800">{topic.title}</h4>
          <p className="text-sm text-muted-foreground">{topic.summary}</p>
        </div>
      </div>

      {/* Details — accordion */}
      <div className="px-4 pb-3">
        <Accordion type="single" collapsible>
          <AccordionItem value="details" className="border-0">
            <AccordionTrigger className="py-2 text-sm hover:no-underline">
              <span className="flex items-center gap-1.5 text-slate-600">
                <BookOpen className="h-4 w-4" /> Detailed notes
              </span>
            </AccordionTrigger>
            <AccordionContent className="space-y-3 pt-1 text-sm text-slate-700">
              <ul className="space-y-1.5">
                {topic.details.map((d, j) => (
                  <li key={j} className="flex gap-2 leading-relaxed">
                    <span className="mt-1.5 h-1.5 w-1.5 flex-none rounded-full bg-slate-400" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
              {topic.example && (
                <div className="flex gap-2 rounded-md bg-amber-50 p-3 text-xs text-amber-900">
                  <Lightbulb className="h-4 w-4 flex-none text-amber-500" />
                  <div>
                    <div className="font-semibold">Example</div>
                    <div className="mt-0.5 font-mono">{topic.example}</div>
                  </div>
                </div>
              )}
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>

      {/* Interactive widget */}
      {topic.widget && (
        <div className="border-t border-slate-100 bg-slate-50/40 p-4">
          <AnimatePresence>
            {showWidget && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <WidgetRegistry widgetKey={topic.widget} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}
    </motion.div>
  )
}
