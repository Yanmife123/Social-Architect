import { resultStats } from "@/lib/data";

function Bar({ label, value, max, dim }: { label: string; value: number; max: number; dim?: boolean }) {
  const pct = Math.round((value / max) * 100);
  return (
    <div className="mt-4 first:mt-0">
      <div className="mb-1.5 flex justify-between text-[13px] text-muted">
        <span>{label}</span>
        <span>{value.toLocaleString()}</span>
      </div>
      <div className="h-2.5 overflow-hidden rounded-full bg-ink-3">
        <div
          className={`h-full rounded-full ${dim ? "bg-muted" : "bg-amber"}`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

export default function ResultsProof() {
  const { before, after } = resultStats;
  const maxViews = after.views;
  const maxReach = after.reach;

  return (
    <section id="work" className="border-y border-line bg-ink-2 py-22">
      <div className="mx-auto max-w-[1180px] px-8">
        <div className="mb-12 max-w-[560px]">
          <span className="text-[13px] font-bold uppercase tracking-wider text-amber">
            Proof
          </span>
          <h2 className="mt-2.5 font-display text-[34px] font-bold">
            Two days of Instagram ads
          </h2>
          <p className="mt-3 text-[15px] text-muted">
            Real account performance, before the campaign and forty-eight
            hours after.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 rounded-xl2 border border-line bg-ink p-8 md:grid-cols-2">
          <div>
            <div className="flex flex-wrap gap-7">
              <div>
                <div className="font-display text-[36px] font-bold text-amber">
                  {after.views.toLocaleString()}
                </div>
                <div className="mt-0.5 text-[13px] text-muted">
                  Views (from {before.views.toLocaleString()})
                </div>
              </div>
              <div>
                <div className="font-display text-[36px] font-bold text-amber">
                  {after.interactions}
                </div>
                <div className="mt-0.5 text-[13px] text-muted">
                  Interactions (from {before.interactions})
                </div>
              </div>
            </div>

            <div className="mt-4">
              <Bar label="Views" value={after.views} max={maxViews} />
              <Bar label="Reach" value={after.reach} max={maxReach} />
            </div>
          </div>

          <div>
            <Bar label="Before · Views" value={before.views} max={maxViews} dim />
            <Bar label="Before · Reach" value={before.reach} max={maxReach} dim />
          </div>
        </div>
      </div>
    </section>
  );
}
