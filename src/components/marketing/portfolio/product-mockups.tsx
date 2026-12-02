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
