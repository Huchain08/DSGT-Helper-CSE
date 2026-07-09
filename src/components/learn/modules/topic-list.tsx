'use client'

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Badge } from '@/components/ui/badge'
import { Lightbulb } from 'lucide-react'
import type { Topic } from '../data'

export function TopicList({ topics, accent }: { topics: Topic[]; accent: string }) {
  return (
    <Accordion type="multiple" className="w-full space-y-2">
      {topics.map((t, i) => (
        <AccordionItem
          key={t.id}
          value={t.id}
          className={`overflow-hidden rounded-lg border bg-white shadow-sm transition-all ${accent}`}
        >
          <AccordionTrigger className="px-4 hover:no-underline hover:bg-slate-50">
            <div className="flex flex-1 items-center gap-3 text-left">
              <span className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-slate-100 text-sm font-bold text-slate-600">
                {i + 1}
              </span>
              <div className="flex-1">
                <div className="font-semibold text-slate-800">{t.title}</div>
                <div className="text-xs text-muted-foreground">{t.summary}</div>
              </div>
            </div>
          </AccordionTrigger>
          <AccordionContent className="space-y-3 px-4 pb-4 pt-1 text-sm">
            <ul className="space-y-1.5">
              {t.details.map((d, j) => (
                <li key={j} className="flex gap-2 leading-relaxed text-slate-700">
                  <span className="mt-1.5 h-1.5 w-1.5 flex-none rounded-full bg-slate-400" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
            {t.example && (
              <div className="flex gap-2 rounded-md bg-amber-50 p-3 text-xs text-amber-900">
                <Lightbulb className="h-4 w-4 flex-none text-amber-500" />
                <div>
                  <div className="font-semibold">Example</div>
                  <div className="mt-0.5 font-mono">{t.example}</div>
                </div>
              </div>
            )}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
}

export function SelfLearning({ items }: { items: string[] }) {
  return (
    <div className="rounded-lg border border-violet-200 bg-violet-50/50 p-4">
      <div className="mb-2 flex items-center gap-2">
        <Badge variant="outline" className="border-violet-300 text-violet-700">Self-learning</Badge>
        <span className="text-xs text-muted-foreground">Bonus topics to explore on your own</span>
      </div>
      <ul className="space-y-1.5 text-sm text-slate-700">
        {items.map((s, i) => (
          <li key={i} className="flex gap-2">
            <span className="mt-1.5 h-1.5 w-1.5 flex-none rounded-full bg-violet-400" />
            <span>{s}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
