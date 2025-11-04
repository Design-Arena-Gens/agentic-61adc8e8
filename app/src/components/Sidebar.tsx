"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  FolderKanban,
  ListTodo,
  Map,
  Bug,
  Settings,
  Plus,
} from "lucide-react";
import clsx from "clsx";

const navItems = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/projects", label: "Projects", icon: FolderKanban },
  { href: "/tasks", label: "Tasks", icon: ListTodo },
  { href: "/roadmap", label: "Roadmap", icon: Map },
  { href: "/issues", label: "Issues", icon: Bug },
  { href: "/settings", label: "Settings", icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden md:flex sticky top-0 h-screen w-[260px] shrink-0 flex-col border-r border-white/5 bg-black/40 backdrop-blur-xl">
      <div className="px-4 pt-5 pb-4 border-b border-white/5">
        <Link href="/" className="group inline-flex items-center gap-2">
          <div className="h-6 w-6 rounded-md bg-gradient-to-br from-violet-500 to-fuchsia-500" />
          <span className="text-sm font-semibold text-zinc-100 tracking-tight">
            Nova Linear
          </span>
        </Link>
      </div>

      <nav className="flex-1 overflow-y-auto px-2 py-4 space-y-1 custom-scroll">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href || (item.href !== "/" && pathname?.startsWith(item.href));
          return (
            <Link
              key={item.href}
              href={item.href}
              className={clsx(
                "group flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors",
                "hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500/50",
                isActive ? "bg-white/10 text-white" : "text-zinc-300"
              )}
            >
              <Icon className="h-4 w-4 opacity-90" />
              <span className="truncate">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-3 border-t border-white/5">
        <Link
          href="/new"
          className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-white/10 px-3 py-2 text-sm font-medium text-white transition hover:bg-white/20"
        >
          <Plus className="h-4 w-4" /> New
        </Link>
      </div>
    </aside>
  );
}
