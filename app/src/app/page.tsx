export default function Home() {
  return (
    <div className="space-y-6">
      <h1 className="text-xl font-semibold tracking-tight">Dashboard</h1>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        <Card title="Tasks" value="24" trend="+6 this week" gradient="from-violet-500/20 to-fuchsia-500/10" />
        <Card title="Issues" value="8" trend="-2 resolved" gradient="from-emerald-500/20 to-cyan-500/10" />
        <Card title="Projects" value="5" trend="2 active" gradient="from-amber-500/20 to-pink-500/10" />
        <Card title="Velocity" value="34 pts" trend="? steady" gradient="from-blue-500/20 to-indigo-500/10" />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <section className="lg:col-span-2 rounded-xl border border-white/10 bg-white/5 p-5 shadow-xl shadow-black/20">
          <h2 className="mb-4 text-sm font-medium text-zinc-300">Recent Activity</h2>
          <ul className="space-y-3 text-sm text-zinc-300">
            <li className="rounded-md bg-white/5 px-3 py-2">You closed issue LIN-204 "Fix sidebar resize flicker"</li>
            <li className="rounded-md bg-white/5 px-3 py-2">New task created: "Add metrics panel"</li>
            <li className="rounded-md bg-white/5 px-3 py-2">Alice pushed 3 commits to project Nova</li>
          </ul>
        </section>
        <section className="rounded-xl border border-white/10 bg-white/5 p-5 shadow-xl shadow-black/20">
          <h2 className="mb-4 text-sm font-medium text-zinc-300">Quick Actions</h2>
          <div className="grid grid-cols-2 gap-3">
            <button className="rounded-md border border-white/10 bg-white/5 px-3 py-2 text-left text-sm text-zinc-200 transition hover:bg-white/10">New task</button>
            <button className="rounded-md border border-white/10 bg-white/5 px-3 py-2 text-left text-sm text-zinc-200 transition hover:bg-white/10">New issue</button>
            <button className="rounded-md border border-white/10 bg-white/5 px-3 py-2 text-left text-sm text-zinc-200 transition hover:bg-white/10">Invite member</button>
            <button className="rounded-md border border-white/10 bg-white/5 px-3 py-2 text-left text-sm text-zinc-200 transition hover:bg-white/10">Create project</button>
          </div>
        </section>
      </div>
    </div>
  );
}

function Card({ title, value, trend, gradient }: { title: string; value: string; trend: string; gradient: string }) {
  return (
    <div className={`relative overflow-hidden rounded-xl border border-white/10 bg-white/5 p-5 shadow-xl shadow-black/20`}>      
      <div className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${gradient}`} />
      <div className="relative">
        <div className="text-xs text-zinc-400">{title}</div>
        <div className="mt-1 text-2xl font-semibold tracking-tight">{value}</div>
        <div className="mt-3 text-xs text-zinc-400">{trend}</div>
      </div>
    </div>
  );
}
