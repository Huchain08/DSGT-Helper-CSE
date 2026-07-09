'use client'

import { Heart, BookMarked, Github } from 'lucide-react'
import { COURSE_META } from './data'

export function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="grid gap-6 md:grid-cols-3">
          <div>
            <div className="font-semibold text-slate-800">Textbooks referenced</div>
            <ul className="mt-2 space-y-1 text-xs text-muted-foreground">
              {COURSE_META.books.map((b, i) => (
                <li key={i} className="flex gap-1.5">
                  <BookMarked className="mt-0.5 h-3 w-3 flex-none text-emerald-500" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className="font-semibold text-slate-800">About this hub</div>
            <p className="mt-2 text-xs text-muted-foreground">
              Built for B.E. CSE-DS students preparing for Discrete Structures & Graph Theory. Every module comes
              with notes, an interactive widget, and a short quiz — switch tabs to jump between modules.
            </p>
          </div>
          <div>
            <div className="font-semibold text-slate-800">Quick links</div>
            <ul className="mt-2 space-y-1 text-xs">
              <li>
                <a href="#" className="text-emerald-600 hover:underline">Top of page</a>
              </li>
              <li className="text-muted-foreground">Syllabus source: B.E. CSE-DS course plan</li>
              <li>
                <span className="inline-flex items-center gap-1 text-muted-foreground">
                  <Github className="h-3 w-3" /> Built with Next.js + shadcn/ui
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-slate-100 pt-5 text-sm text-slate-600 sm:flex-row">
          <span>© {new Date().getFullYear()} Discrete Structures & Graph Theory — Learning Hub.</span>
          <span className="inline-flex items-center gap-1.5 font-medium text-slate-700">
            Made with <Heart className="h-4 w-4 fill-rose-500 text-rose-500" /> by Hussain Baig
          </span>
        </div>
      </div>
    </footer>
  )
}
