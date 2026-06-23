import { CafeExplorer } from "@/components/cafe/CafeExplorer";

export default function CafesPage({ searchParams }: { searchParams: { q?: string } }) {
  return (
    <div className="min-h-screen px-5 py-12 lg:py-16">
      <div className="mx-auto max-w-7xl">
        <p className="mb-4 text-xs font-bold uppercase tracking-[.2em] text-roast">Nearby cafes</p>
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h1 className="max-w-2xl text-5xl font-medium tracking-tight sm:text-6xl">Find your next favourite table.</h1>
          <p className="max-w-sm text-sm leading-6 text-ink/55">
            Share your location to discover cafes within 2 km using free OpenStreetMap data.
          </p>
        </div>
        <CafeExplorer initialQuery={searchParams.q} />
      </div>
    </div>
  );
}
