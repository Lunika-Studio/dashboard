import type { ReactNode } from 'react'

const PageLayout = ({ title, children }: { title: string; children: ReactNode }) => (
  <div className="mx-auto min-h-dvh w-full max-w-240 p-6 min-[600px]:p-10">
    <a href="#konten" className="absolute -top-24 bg-card p-3 focus:top-3">Lewati ke konten</a>
    <header className="mb-12 flex w-fit items-center gap-3 rounded-md bg-[#fdf6ee] px-3 py-2 min-[600px]:mb-16">
      <img src="/brand/lunika-horizontal-header.png" alt="Lunika Studio" width={1420} height={430} className="h-auto w-32 min-[380px]:w-40 min-[600px]:w-48" fetchPriority="high" />
      <span className="border-l border-[#433021]/30 pl-3 text-sm font-medium text-[#433021]">Dashboard</span>
    </header>
    <main id="konten" tabIndex={-1} className="max-w-130">
      <p className="mb-4 text-sm">Ruang kerja Lunika</p>
      <h1 className="mb-6 text-[clamp(2rem,6vw,3.1rem)] leading-[1.12] font-extrabold tracking-[-.05em]">{title}</h1>
      {children}
    </main>
    <footer className="mt-12 text-sm text-muted-foreground">Lunika Studio · Panel internal</footer>
  </div>
)

export default PageLayout
