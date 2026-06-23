"use client";
import Link from "next/link";
import { Bird, Menu, X } from "lucide-react";
import { useState } from "react";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const links = [{ href: "/cafes", label: "Find a café" }, { href: "/#how", label: "How it works" }, { href: "/about", label: "About" }];
  return <header className="sticky top-0 z-50 border-b border-roast/10 bg-cream/90 backdrop-blur-xl">
    <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
      <Link href="/" className="flex items-center gap-2.5 text-xl font-bold tracking-tight"><span className="grid h-10 w-10 place-items-center rounded-full bg-roast text-cream"><Bird size={20}/></span>KOFESPOT</Link>
      <nav className="hidden items-center gap-8 text-sm font-medium md:flex">{links.map(l => <Link key={l.href} className="transition hover:text-roast/60" href={l.href}>{l.label}</Link>)}</nav>
      <div className="hidden items-center gap-3 md:flex"><Link href="/login" className="px-4 py-2 text-sm font-semibold">Sign in</Link><Link href="/cafes" className="rounded-full bg-roast px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-ink">Find your café</Link></div>
      <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X/> : <Menu/>}</button>
    </div>
    {open && <div className="border-t border-roast/10 px-5 py-5 md:hidden">{links.map(l => <Link onClick={() => setOpen(false)} key={l.href} className="block py-3 font-medium" href={l.href}>{l.label}</Link>)}<Link href="/cafes" className="mt-3 block rounded-full bg-roast px-5 py-3 text-center font-semibold text-white">Find your café</Link></div>}
  </header>;
}
