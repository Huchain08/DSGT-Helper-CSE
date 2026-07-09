# Discrete Structures & Graph Theory — Interactive Learning Hub

A single-page Next.js app teaching the B.E. CSE-DS (Mumbai University NEP 2020) syllabus for **Discrete Structures & Graph Theory**, with one interactive widget per topic and a Mumbai University important-questions panel per module.

Built with **Next.js 16**, **TypeScript**, **Tailwind CSS 4**, **shadcn/ui**, **Framer Motion**.

## Run locally

npm install
npm run dev
```

Open http://localhost:3000 in your browser.


```
src/
├── app/
│   ├── layout.tsx           Root layout + metadata
│   ├── page.tsx             Single-page tab UI
│   └── globals.css          Tailwind + theme tokens
├── components/
│   ├── ui/                  shadcn/ui primitives
│   └── learn/
│       ├── data.ts          All module content + quizzes + MU questions
│       ├── header.tsx
│       ├── footer.tsx       "Made with 💖 by Hussain Baig"
│       ├── modules/
│       │   └── module-view.tsx
│       ├── quiz/
│       │   └── quiz.tsx
│       └── widgets/
│           ├── registry.tsx           Maps topic → widget
│           ├── widget-shell.tsx       Shared widget chrome
│           ├── m0-widgets.tsx … m6-widgets.tsx   Per-module widgets
│           ├── truth-table.tsx
│           ├── venn.tsx
│           ├── relation-checker.tsx
│           ├── graph-builder.tsx
│           └── …
└── lib/
    └── utils.ts             cn() helper
```


Made with 💖 by Hussain Baig
