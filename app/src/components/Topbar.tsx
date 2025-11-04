"use client";

import { useState } from "react";
import { Search, Bell, ChevronDown, Command } from "lucide-react";
import CommandMenu from "@/components/command/CommandMenu";

export default function Topbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-white/5 bg-black/30 backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-7xl items-center gap-3 px-4">
        <button
          onClick={() => setOpen(true)}
          className="group flex flex-1 items-center gap-2 rounded-md border border-white/10 bg-white/5 px-3 py-2 text-sm text-zinc-300 transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500/50 md:max-w-md"
        >
          <Search className="h-4 w-4 opacity-80" />
          <span className="hidden sm:block">Pesquisar?</span>
          <span className="sm:hidden">Buscar</span>
          <span className="ml-auto hidden items-center gap-1 rounded bg-white/10 px-1.5 py-0.5 text-[10px] text-zinc-300 md:inline-flex">
            <Command className="h-3 w-3" />K
          </span>
        </button>

        <button className="relative inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/10 bg-white/5 text-zinc-300 transition hover:bg-white/10">
          <Bell className="h-4 w-4" />
          <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-fuchsia-500" />
        </button>

        <button className="inline-flex items-center gap-2 rounded-md border border-white/10 bg-white/5 px-2.5 py-1.5 text-sm text-zinc-200 transition hover:bg-white/10">
          <div className="h-5 w-5 rounded bg-gradient-to-br from-violet-500 to-fuchsia-500" />
          <span className="hidden sm:inline">Voc?</span>
          <ChevronDown className="h-4 w-4 opacity-80" />
        </button>
      </div>

      <CommandMenu open={open} onOpenChange={setOpen} />
    </header>
  );
}
