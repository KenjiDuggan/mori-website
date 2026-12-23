/**
 * Lightweight, pure-markup product previews. They render instantly, scale
 * crisply and avoid image weight. Replace with real screenshots when ready.
 */

export function DashboardMock() {
  const bars = [38, 56, 44, 70, 62, 84, 76, 92, 68, 88, 95, 80];
  return (
    <div aria-hidden className="overflow-hidden rounded-xl border border-ivory/10 bg-charcoal text-ivory shadow-2xl shadow-ink/30">
      <WindowBar />
      <div className="grid grid-cols-12 gap-3 p-4">
        <div className="col-span-3 hidden space-y-2 sm:block">
          {[1, 0.5, 0.5, 0.5, 0.5].map((o, i) => (
            <div key={i} className="h-2 rounded-full bg-ivory" style={{ opacity: o * 0.35, width: `${85 - i * 10}%` }} />
          ))}
        </div>
        <div className="col-span-12 space-y-3 sm:col-span-9">
          <div className="grid grid-cols-3 gap-2">
            {["#a7b59c", "#f3eee3", "#b5482e"].map((c, i) => (
              <div key={i} className="rounded-lg border border-ivory/10 p-2.5">
                <div className="h-1.5 w-1/2 rounded-full bg-ivory/25" />
                <div className="mt-2 h-3 w-3/4 rounded-full" style={{ background: c, opacity: 0.8 }} />
              </div>
            ))}
          </div>
          <div className="flex h-28 items-end gap-1.5 rounded-lg border border-ivory/10 p-3">
            {bars.map((h, i) => (
              <div key={i} className="flex-1 rounded-sm bg-sage" style={{ height: `${h}%`, opacity: 0.35 + (i / bars.length) * 0.6 }} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/** Jinsei: a branching skill map with mastered, in-progress and locked nodes. */
export function SkillTreeMock() {
  const nodes = [
    { x: 50, y: 12, s: "done" }, { x: 26, y: 42, s: "done" }, { x: 74, y: 42, s: "done" },
    { x: 12, y: 74, s: "done" }, { x: 38, y: 74, s: "active" }, { x: 62, y: 74, s: "active" }, { x: 88, y: 74, s: "locked" },
  ];
  const edges = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]];
  return (
    <div aria-hidden className="overflow-hidden rounded-xl border border-ivory/10 bg-charcoal text-ivory shadow-2xl shadow-ink/30">
      <WindowBar />
      <div className="grid grid-cols-12 gap-3 p-4">
        <div className="relative col-span-12 h-40 rounded-lg border border-ivory/10 sm:col-span-8">
          <svg viewBox="0 0 100 90" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
            {edges.map(([a, b]) => (
              <line key={`${a}-${b}`} x1={nodes[a].x} y1={nodes[a].y + 6} x2={nodes[b].x} y2={nodes[b].y + 6}
                stroke="#a7b59c" strokeOpacity={nodes[b].s === "locked" ? 0.2 : 0.55} strokeWidth="0.6" vectorEffect="non-scaling-stroke" />
            ))}
          </svg>
          {nodes.map((n, i) => (
            <span key={i} className={`absolute h-4 w-4 -translate-x-1/2 rounded-full border-2 ${
              n.s === "done" ? "border-sage bg-sage" : n.s === "active" ? "border-seal bg-charcoal" : "border-ivory/20 bg-charcoal"
            }`} style={{ left: `${n.x}%`, top: `${(n.y / 90) * 100}%` }} />
          ))}
        </div>
        <div className="col-span-4 hidden flex-col gap-2 sm:flex">
          <div className="rounded-lg border border-ivory/10 p-2.5">
            <div className="h-1.5 w-1/2 rounded-full bg-ivory/25" />
            <div className="mt-2 font-display text-lg leading-none text-sage">57%</div>
          </div>
          <div className="flex flex-1 items-end gap-1 rounded-lg border border-ivory/10 p-2.5">
            {[30, 45, 40, 60, 55, 72, 80].map((h, i) => (
              <div key={i} className="flex-1 rounded-sm bg-seal/70" style={{ height: `${h}%` }} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/** Kommon: two phones showing building listings and a request thread. */
export function PhoneMock() {
  const items = ["bg-sage/60", "bg-seal/50", "bg-forest/70", "bg-stone"];
  return (
    <div aria-hidden className="flex items-end justify-center gap-4">
      <Phone>
        <div className="h-1.5 w-1/2 rounded-full bg-ink/25" />
        <div className="mt-3 grid grid-cols-2 gap-2">
          {items.map((c, i) => (
            <div key={i} className="rounded-lg border border-ink/10 p-1.5">
              <div className={`aspect-square rounded-md ${c}`} />
              <div className="mt-1.5 h-1 w-3/4 rounded-full bg-ink/20" />
            </div>
          ))}
        </div>
      </Phone>
      <Phone className="hidden translate-y-6 sm:block">
        <div className="h-1.5 w-2/5 rounded-full bg-ink/25" />
        <div className="mt-3 space-y-2">
          <div className="w-4/5 rounded-xl rounded-bl-sm bg-ivory px-2 py-2"><div className="h-1 w-full rounded-full bg-ink/25" /><div className="mt-1 h-1 w-2/3 rounded-full bg-ink/25" /></div>
          <div className="ml-auto w-3/4 rounded-xl rounded-br-sm bg-forest px-2 py-2"><div className="h-1 w-full rounded-full bg-ivory/60" /></div>
          <div className="w-2/3 rounded-xl rounded-bl-sm bg-ivory px-2 py-2"><div className="h-1 w-full rounded-full bg-ink/25" /></div>
          <div className="ml-auto w-1/2 rounded-xl rounded-br-sm bg-forest px-2 py-2"><div className="h-1 w-full rounded-full bg-ivory/60" /></div>
        </div>
      </Phone>
    </div>
  );
}

/** Odoru: a move card with two dancers, its beat count and the skip and save buttons. */
export function DanceMock() {
  return (
    <div aria-hidden className="mx-auto max-w-sm overflow-hidden rounded-t-3xl border border-b-0 border-ink/10 bg-paper text-ink shadow-2xl shadow-ink/20">
      <div className="bg-stone/60">
        <svg viewBox="0 0 320 170" className="block w-full" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="160" cy="172" rx="150" ry="52" className="fill-sage/50" />
          <g className="stroke-seal" strokeWidth="11">
            <path d="M128 58 L126 92" strokeWidth="19" />
            <path d="M124 98 L110 122 L104 148" />
            <path d="M129 98 L138 122 L134 150" />
            <path d="M130 58 L146 74 L160 68" strokeWidth="7" />
            <path d="M124 58 L110 74 L118 88" strokeWidth="7" />
          </g>
          <circle cx="130" cy="32" r="12" className="fill-seal" />
          <circle cx="119" cy="22" r="6" className="fill-seal" />
          <g className="stroke-forest" strokeWidth="11">
            <path d="M192 54 L194 90" strokeWidth="20" />
            <path d="M190 97 L180 122 L186 148" />
            <path d="M197 97 L208 121 L214 146" />
            <path d="M190 54 L176 74 L160 68" strokeWidth="7" />
            <path d="M197 54 L212 70 L204 86" strokeWidth="7" />
          </g>
          <circle cx="190" cy="27" r="12" className="fill-forest" />
        </svg>
      </div>
      <div className="px-5 pb-10 pt-4">
        <div className="h-2.5 w-2/5 rounded-full bg-ink/60" />
        <div className="mt-3 flex items-center gap-1.5">
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className={`h-2.5 w-2.5 rounded-full border-2 border-ink/50 ${i < 3 ? "bg-ink/50" : ""}`} />
          ))}
          <span className="ml-2 h-1.5 w-12 rounded-full bg-ink/20" />
          <span className="h-1.5 w-10 rounded-full bg-ink/20" />
        </div>
        <div className="mt-4 flex justify-center gap-4">
          <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-ink">
            <svg viewBox="0 0 16 16" className="h-4 w-4 stroke-ink" strokeWidth="2" strokeLinecap="round"><path d="M3 3 L13 13 M13 3 L3 13" /></svg>
          </span>
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-seal">
            <svg viewBox="0 0 16 16" className="h-4 w-4 fill-ivory"><path d="M4 2 H12 V14 L8 11 L4 14 Z" /></svg>
          </span>
        </div>
      </div>
    </div>
  );
}

function Phone({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`w-40 rounded-[1.75rem] border-[5px] border-ink bg-paper p-3 pt-5 shadow-2xl shadow-ink/25 ${className}`}>
      <div className="mx-auto -mt-3 mb-3 h-1.5 w-10 rounded-full bg-ink" />
      <div className="h-56">{children}</div>
    </div>
  );
}

export function AssistantMock() {
  return (
    <div aria-hidden className="overflow-hidden rounded-xl border border-ink/10 bg-paper text-ink shadow-2xl shadow-ink/20">
      <WindowBar light />
      <div className="grid grid-cols-5 gap-3 p-4">
        <div className="col-span-2 space-y-2 rounded-lg border border-ink/10 p-3">
          {[90, 70, 85, 60, 75, 50].map((w, i) => (
            <div key={i} className="h-1.5 rounded-full bg-ink/15" style={{ width: `${w}%` }} />
          ))}
          <div className="!mt-3 h-6 rounded bg-sage/40" />
          {[80, 65].map((w, i) => (
            <div key={i} className="h-1.5 rounded-full bg-ink/15" style={{ width: `${w}%` }} />
          ))}
        </div>
        <div className="col-span-3 flex flex-col gap-2">
          <div className="ml-auto w-4/5 rounded-xl rounded-br-sm bg-forest px-3 py-2">
            <div className="h-1.5 w-full rounded-full bg-ivory/60" />
            <div className="mt-1.5 h-1.5 w-2/3 rounded-full bg-ivory/60" />
          </div>
          <div className="w-11/12 rounded-xl rounded-bl-sm border border-ink/10 bg-ivory px-3 py-2.5">
            {[100, 92, 70].map((w, i) => (
              <div key={i} className="mt-1.5 h-1.5 rounded-full bg-ink/25 first:mt-0" style={{ width: `${w}%` }} />
            ))}
            <div className="mt-2.5 flex gap-1.5">
              <span className="rounded-full border border-seal/40 px-2 py-0.5 text-[0.55rem] text-seal">p. 14</span>
              <span className="rounded-full border border-seal/40 px-2 py-0.5 text-[0.55rem] text-seal">p. 32</span>
            </div>
          </div>
          <div className="mt-auto h-7 rounded-full border border-ink/15" />
        </div>
      </div>
    </div>
  );
}

function WindowBar({ light = false }: { light?: boolean }) {
  return (
    <div className={`flex items-center gap-1.5 border-b px-4 py-2.5 ${light ? "border-ink/10" : "border-ivory/10"}`}>
      {[0, 1, 2].map((i) => (
        <span key={i} className={`h-2 w-2 rounded-full ${light ? "bg-ink/15" : "bg-ivory/20"}`} />
      ))}
    </div>
  );
}
