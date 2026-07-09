'use client'

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Header } from '@/components/learn/header'
import { Footer } from '@/components/learn/footer'
import { ModuleView } from '@/components/learn/modules/module-view'
import { MODULES } from '@/components/learn/data'

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />

      <main className="flex-1">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
          <Tabs defaultValue="m0" className="w-full">
            {/* Tab list — sticky under the header on scroll */}
            <div className="sticky top-0 z-20 -mx-4 mb-6 border-b border-slate-200 bg-background/85 px-4 py-3 backdrop-blur sm:-mx-6 sm:px-6">
              <TabsList
                aria-label="Module navigation"
                className="scroll-area-thin flex h-auto w-full flex-nowrap gap-1 overflow-x-auto rounded-lg border border-slate-200 bg-slate-50 p-1"
              >
                {MODULES.map((m) => (
                  <TabsTrigger
                    key={m.id}
                    value={m.id}
                    data-value={m.id}
                    className="flex flex-none flex-col items-center gap-0.5 rounded-md px-3 py-2 text-xs data-[state=active]:bg-white data-[state=active]:shadow-sm"
                  >
                    <span className="font-mono text-[10px] uppercase text-muted-foreground">Module {m.index}</span>
                    <span className="font-semibold">{m.title}</span>
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>

            {MODULES.map((m) => (
              <TabsContent key={m.id} value={m.id} className="mt-0 focus-visible:outline-none">
                <ModuleView module={m} />
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </main>

      <Footer />
    </div>
  )
}
