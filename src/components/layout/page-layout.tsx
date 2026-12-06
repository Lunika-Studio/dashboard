import type { ReactNode } from 'react'

const PageLayout = ({ title, children, showPanelLabels = true }: { title: string; children: ReactNode; showPanelLabels?: boolean }) => (
  <div className="flex min-h-dvh flex-col items-center justify-center px-4 py-8 sm:px-6 sm:py-12">
    <a href="#konten" className="absolute -top-24 rounded-md bg-card p-3 focus:top-3">Lewati ke konten</a>
    <div className="w-full max-w-108">
      <header className="mb-7 flex items-center justify-center gap-3">
        <img src="/brand/lunika-horizontal-header.png" alt="Lunika Studio" width={2170} height={725} className="h-auto w-40" fetchPriority="high" />
        {showPanelLabels && <span className="border-l border-border pl-3 text-sm text-muted-foreground">Dashboard</span>}
      </header>
      <main id="konten" tabIndex={-1}>
        <h1 className="mb-5 text-center text-2xl leading-tight font-extrabold tracking-tight sm:text-3xl">{title}</h1>
        {children}
      </main>
      {showPanelLabels && <footer className="mt-6 text-center text-xs text-muted-foreground">Lunika Studio · Panel internal</footer>}
    </div>
  </div>
)

export default PageLayout
