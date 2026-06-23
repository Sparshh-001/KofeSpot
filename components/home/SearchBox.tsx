"use client";
import { Search, MapPin } from "lucide-react";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

export function SearchBox() { const [q,setQ]=useState(""); const router=useRouter(); function submit(e:FormEvent){e.preventDefault(); router.push(`/cafes${q?`?q=${encodeURIComponent(q)}`:""}`)} return <form onSubmit={submit} className="mx-auto flex max-w-2xl items-center gap-3 rounded-2xl bg-white p-2.5 pl-5 shadow-soft"><MapPin className="shrink-0 text-roast" size={20}/><input value={q} onChange={e=>setQ(e.target.value)} aria-label="Search cafés" placeholder="Café or neighbourhood" className="min-w-0 flex-1 bg-transparent py-3 text-sm outline-none placeholder:text-ink/40"/><button className="flex items-center gap-2 rounded-xl bg-roast px-5 py-3.5 text-sm font-bold text-white transition hover:bg-ink"><Search size={17}/><span className="hidden sm:inline">Explore cafés</span></button></form> }
