import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin, Star, Users } from "lucide-react";
import { Cafe } from "@/types";

export function CafeCard({ cafe }: { cafe: Cafe }) {
  const status = cafe.avgWaitTime <= 5 ? "No wait" : `${cafe.avgWaitTime} min`;
  const tone = cafe.avgWaitTime <= 5 ? "bg-emerald-50 text-emerald-800" : cafe.avgWaitTime <= 15 ? "bg-amber-50 text-amber-800" : "bg-red-50 text-red-700";
  return <Link href={`/cafes/${cafe.id}`} className="group block overflow-hidden rounded-[1.75rem] bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-soft">
    <div className="relative h-64 overflow-hidden"><Image src={cafe.image} alt={cafe.name} fill className="object-cover transition duration-700 group-hover:scale-105"/><div className={`absolute left-4 top-4 rounded-full px-3 py-1.5 text-xs font-bold ${tone}`}><span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-current"/>{status}</div><div className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-white/90 opacity-0 transition group-hover:opacity-100"><ArrowUpRight size={18}/></div></div>
    <div className="p-5"><div className="mb-2 flex items-start justify-between gap-3"><h3 className="text-2xl font-semibold">{cafe.name}</h3><span className="flex items-center gap-1 text-sm font-bold"><Star size={14} fill="currentColor"/> {cafe.rating}</span></div><p className="mb-4 flex items-center gap-1.5 text-sm text-ink/55"><MapPin size={14}/>{cafe.neighborhood} · {cafe.price}</p><div className="flex items-center justify-between border-t border-ink/10 pt-4"><div className="flex gap-2">{cafe.tags.slice(0,2).map(t => <span key={t} className="rounded-full bg-cream px-3 py-1 text-xs font-medium">{t}</span>)}</div><span className="flex items-center gap-1 text-xs text-ink/55"><Users size={14}/>{cafe.availableTables} tables</span></div></div>
  </Link>;
}
