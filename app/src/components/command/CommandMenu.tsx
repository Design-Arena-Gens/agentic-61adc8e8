"use client";

import * as React from "react";
import * as Command from "cmdk";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Search, LayoutDashboard, FolderKanban, ListTodo, Map, Bug, Settings } from "lucide-react";

interface CommandMenuProps {
  open: boolean;
  onOpenChange: (v: boolean) => void;
}

export default function CommandMenu({ open, onOpenChange }: CommandMenuProps) {
  const router = useRouter();

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        onOpenChange(true);
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [onOpenChange]);

  function navigate(to: string) {
    router.push(to);
    onOpenChange(false);
  }

  return (
    <div className="fixed inset-0 z-50" style={{ pointerEvents: open ? "auto" : "none" }}>
      <div
        className={`absolute inset-0 bg-black/50 transition-opacity ${open ? "opacity-100" : "opacity-0"}`}
        onClick={() => onOpenChange(false)}
      />
      <Command.Command
        value={open ? "open" : ""}
        onValueChange={() => {}}
        className={`absolute left-1/2 top-24 w-[92vw] max-w-xl -translate-x-1/2 overflow-hidden rounded-xl border border-white/10 bg-zinc-950 text-zinc-100 shadow-2xl ring-1 ring-black/50 transition-all ${open ? "opacity-100 translate-y-0" : "pointer-events-none -translate-y-2 opacity-0"}`}
      >
        <div className="flex items-center gap-2 border-b border-white/5 bg-white/5 px-3 py-2">
          <Search className="h-4 w-4 opacity-80" />
          <Command.CommandInput placeholder="Buscar?" className="flex-1 bg-transparent py-1 text-sm outline-none placeholder:text-zinc-500" />
        </div>
        <Command.CommandList className="max-h-72 overflow-y-auto p-2 custom-scroll">
          <Command.CommandEmpty className="px-2 py-4 text-sm text-zinc-400">
            Nada encontrado.
          </Command.CommandEmpty>
          <Command.CommandGroup heading="Navega??o" className="text-xs text-zinc-400">
            <Item icon={<LayoutDashboard className="h-4 w-4" />} onSelect={() => navigate("/")}>Dashboard</Item>
            <Item icon={<FolderKanban className="h-4 w-4" />} onSelect={() => navigate("/projects")}>Projects</Item>
            <Item icon={<ListTodo className="h-4 w-4" />} onSelect={() => navigate("/tasks")}>Tasks</Item>
            <Item icon={<Map className="h-4 w-4" />} onSelect={() => navigate("/roadmap")}>Roadmap</Item>
            <Item icon={<Bug className="h-4 w-4" />} onSelect={() => navigate("/issues")}>Issues</Item>
            <Item icon={<Settings className="h-4 w-4" />} onSelect={() => navigate("/settings")}>Settings</Item>
          </Command.CommandGroup>
        </Command.CommandList>
      </Command.Command>
    </div>
  );
}

function Item({ children, icon, onSelect }: { children: React.ReactNode; icon: React.ReactNode; onSelect: () => void }) {
  return (
    <Command.CommandItem
      onSelect={onSelect}
      className="group flex cursor-pointer items-center gap-3 rounded-md px-2 py-2 text-sm text-zinc-200 data-[selected=true]:bg-white/10"
    >
      <span className="text-zinc-400">{icon}</span>
      <span className="truncate">{children}</span>
    </Command.CommandItem>
  );
}
