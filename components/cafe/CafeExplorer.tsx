"use client";
import { useMemo, useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { Cafe } from "@/types";
import { CafeCard } from "./CafeCard";

export function CafeExplorer({ cafes, initialQuery = "" }: { cafes: Cafe[]; initialQuery?: string }) {
  const [query, setQuery] = useState(initialQuery);
  const [wait, setWait] = useState("any");
  const [seating, setSeating] = useState("any");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const filtered = useMemo(() => cafes.filter(c => {
    const q = query.toLowerCase();
    return (!q || `${c.name} ${c.neighborhood} ${c.tags.join(" ")}`.toLowerCase().includes(q)) &&
      (wait === "any" || c.avgWaitTime <= Number(wait)) &&
      (seating === "any" || c.seatingTypes.map(s => s.toLowerCase()).includes(seating));
  }), [cafes, query, wait, seating]);
  const filters = <div className="space-y-8"><div><p className="mb-4 text-xs font-bold uppercase tracking-[.18em] text-ink/45">Wait time</p><div className="space-y-2">{[["any","Any wait"],["5","Walk right in"],["10","Under 10 min"],["20","Under 20 min"]].map(([v,l]) => <button onClick={()=>setWait(v)} key={v} className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm ${wait===v?"bg-roast text-white":"hover:bg-latte/50"}`}>{l}<span className={`h-2 w-2 rounded-full ${wait===v?"bg-white":"bg-ink/15"}`}/></button>)}</div></div><div><p className="mb-4 text-xs font-bold uppercase tracking-[.18em] text-ink/45">Seating</p><div className="flex flex-wrap gap-2">{["any","indoor","patio","bar","outdoor"].map(v=><button onClick={()=>setSeating(v)} className={`rounded-full border px-3 py-2 text-xs font-semibold capitalize ${seating===v?"border-roast bg-roast text-white":"border-ink/15"}`} key={v}>{v}</button>)}</div></div><button onClick={()=>{setWait("any");setSeating("any")}} className="text-sm font-bold text-roast underline underline-offset-4">Clear filters</button></div>;
  return <><div className="mb-8 flex gap-3"><label className="flex flex-1 items-center gap-3 rounded-2xl border border-ink/10 bg-white px-5 shadow-sm"><Search size={19} className="text-ink/40"/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search by café, neighbourhood, or vibe" className="w-full bg-transparent py-4 outline-none"/>{query&&<button onClick={()=>setQuery("")}><X size={16}/></button>}</label><button onClick={()=>setFiltersOpen(!filtersOpen)} className="flex items-center gap-2 rounded-2xl border border-ink/10 bg-white px-5 font-bold lg:hidden"><SlidersHorizontal size={18}/><span className="hidden sm:inline">Filters</span></button></div>
    {filtersOpen && <div className="mb-7 rounded-2xl bg-white p-5 lg:hidden">{filters}</div>}
    <div className="grid gap-8 lg:grid-cols-[220px_1fr]"><aside className="hidden lg:block">{filters}</aside><div><div className="mb-5 flex items-center justify-between"><p className="text-sm text-ink/55"><strong className="text-ink">{filtered.length} cafés</strong> around Bengaluru</p><select className="bg-transparent text-sm font-semibold outline-none"><option>Recommended</option><option>Shortest wait</option><option>Highest rated</option></select></div>{filtered.length ? <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">{filtered.map(c=><CafeCard key={c.id} cafe={c}/>)}</div> : <div className="rounded-3xl bg-white p-14 text-center"><h2 className="text-3xl">No cafés found</h2><p className="mt-2 text-ink/55">Try a nearby neighbourhood or loosen your filters.</p></div>}</div></div></>;
}
