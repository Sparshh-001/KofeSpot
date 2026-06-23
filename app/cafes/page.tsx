import { CafeExplorer } from "@/components/cafe/CafeExplorer";
import { cafes } from "@/lib/data";

export default function CafesPage({ searchParams }: { searchParams: { q?: string } }) { return <div className="min-h-screen px-5 py-12 lg:py-16"><div className="mx-auto max-w-7xl"><p className="mb-4 text-xs font-bold uppercase tracking-[.2em] text-roast">Live availability</p><div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end"><h1 className="max-w-2xl text-5xl font-medium tracking-tight sm:text-6xl">Find your next favourite table.</h1><p className="max-w-sm text-sm leading-6 text-ink/55">Wait times refresh as cafés seat guests, so what you see is what’s actually happening.</p></div><CafeExplorer cafes={cafes} initialQuery={searchParams.q}/></div></div> }
