'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { CheckCircle2, XCircle, RotateCcw, Trophy } from 'lucide-react'
import type { QuizQuestion } from '../data'

export function Quiz({ quiz, accent = 'emerald' }: { quiz: QuizQuestion[]; accent?: string }) {
  const [answers, setAnswers] = useState<(number | null)[]>(Array(quiz.length).fill(null))
  const [submitted, setSubmitted] = useState(false)

  const pick = (qIdx: number, optIdx: number) => {
    if (submitted) return
    setAnswers((p) => {
      const next = [...p]
      next[qIdx] = optIdx
      return next
    })
  }

  const submit = () => setSubmitted(true)
  const reset = () => {
    setAnswers(Array(quiz.length).fill(null))
    setSubmitted(false)
  }

  const score = answers.reduce((acc, a, i) => (a === quiz[i].answer ? acc + 1 : acc), 0)
  const allAnswered = answers.every((a) => a !== null)

  const accentBg: Record<string, string> = {
    emerald: 'bg-emerald-600 hover:bg-emerald-700',
    amber: 'bg-amber-600 hover:bg-amber-700',
    violet: 'bg-violet-600 hover:bg-violet-700',
    rose: 'bg-rose-600 hover:bg-rose-700',
    teal: 'bg-teal-600 hover:bg-teal-700',
    fuchsia: 'bg-fuchsia-600 hover:bg-fuchsia-700',
  }

  return (
    <Card className="border-slate-200 bg-gradient-to-br from-slate-50 to-white">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-slate-700">
          <Trophy className="h-5 w-5 text-amber-500" /> Quick Check
        </CardTitle>
        <CardDescription>
          Test your understanding. You can change answers any time before submitting.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-5">
        {quiz.map((q, qi) => (
          <div key={qi} className="space-y-2 rounded-lg border border-slate-100 bg-white p-4 shadow-sm">
            <div className="flex items-start gap-2">
              <span className="mt-0.5 flex h-6 w-6 flex-none items-center justify-center rounded-full bg-slate-700 text-xs font-bold text-white">
                {qi + 1}
              </span>
              <p className="text-sm font-medium">{q.q}</p>
            </div>
            <div className="grid gap-1.5 pl-8">
              {q.options.map((opt, oi) => {
                const selected = answers[qi] === oi
                const correct = q.answer === oi
                let style = 'border-slate-200 hover:border-slate-400 hover:bg-slate-50'
                if (submitted) {
                  if (correct) style = 'border-emerald-400 bg-emerald-50'
                  else if (selected && !correct) style = 'border-rose-400 bg-rose-50'
                  else style = 'border-slate-200 opacity-60'
                } else if (selected) {
                  style = 'border-slate-700 bg-slate-100'
                }
                return (
                  <button
                    key={oi}
                    onClick={() => pick(qi, oi)}
                    disabled={submitted}
                    className={`flex items-center justify-between rounded-md border px-3 py-2 text-left text-sm transition-colors ${style}`}
                  >
                    <span className="font-mono">{opt}</span>
                    {submitted && correct && <CheckCircle2 className="h-4 w-4 text-emerald-600" />}
                    {submitted && selected && !correct && <XCircle className="h-4 w-4 text-rose-600" />}
                  </button>
                )
              })}
            </div>
            {submitted && (
              <div className="ml-8 rounded-md bg-blue-50 p-2 text-xs text-blue-900">
                <strong>Explanation:</strong> {q.explain}
              </div>
            )}
          </div>
        ))}

        <div className="flex flex-wrap items-center justify-between gap-3">
          {submitted ? (
            <>
              <div className="flex items-center gap-2">
                <Badge
                  variant="secondary"
                  className={`text-base ${
                    score === quiz.length ? 'bg-emerald-100 text-emerald-800' : score >= quiz.length / 2 ? 'bg-amber-100 text-amber-800' : 'bg-rose-100 text-rose-800'
                  }`}
                >
                  Score: {score} / {quiz.length}
                </Badge>
                <span className="text-sm text-muted-foreground">
                  {score === quiz.length
                    ? 'Perfect! 🎉'
                    : score >= quiz.length / 2
                    ? 'Good effort — review the misses.'
                    : 'Keep practising — re-read the topic cards above.'}
                </span>
              </div>
              <Button variant="outline" size="sm" onClick={reset}>
                <RotateCcw className="mr-1 h-4 w-4" /> Try again
              </Button>
            </>
          ) : (
            <>
              <span className="text-sm text-muted-foreground">
                {answers.filter((a) => a !== null).length} / {quiz.length} answered
              </span>
              <Button onClick={submit} disabled={!allAnswered} className={accentBg[accent] ?? accentBg.emerald}>
                Submit answers
              </Button>
            </>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
