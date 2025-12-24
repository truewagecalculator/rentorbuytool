export default function Sources() {
  return (
    <main className="px-4 py-10">
      <div className="mx-auto max-w-4xl space-y-6">
        <header className="rounded-3xl border bg-white p-7 shadow-sm">
          <h1 className="text-3xl font-semibold tracking-tight">Sources & Data Transparency</h1>
          <p className="mt-2 text-sm text-gray-700">
            City baselines are optional starting points. They improve convenience, but the model remains
            fully editable so you can reflect your actual situation.
          </p>
          <p className="mt-2 text-xs text-gray-500">
            Educational tool. Not advice. Always validate key inputs before making decisions.
          </p>
        </header>

        <section className="rounded-3xl border bg-white p-7 shadow-sm space-y-5">
          <h2 className="text-lg font-semibold">What the tool may preload (when available)</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-700">
            <div className="rounded-2xl bg-gray-50 p-4">
              <div className="font-semibold">Rent baselines</div>
              <ul className="mt-2 list-disc ml-5 space-y-1">
                <li>Studio / 1BR / 2BR / 3BR rent ranges</li>
                <li>Snapshot “as-of” date</li>
              </ul>
            </div>

            <div className="rounded-2xl bg-gray-50 p-4">
              <div className="font-semibold">Ownership baselines</div>
              <ul className="mt-2 list-disc ml-5 space-y-1">
                <li>Home value ranges</li>
                <li>Property tax rate range</li>
                <li>Typical insurance/utilities/HOA ranges</li>
              </ul>
            </div>
          </div>

          <div className="rounded-2xl bg-gray-50 p-4 text-sm text-gray-700">
            <div className="font-semibold">Rate anchors</div>
            <div className="mt-1">
              If stored, the tool can preload a mortgage rate range. If not, you can set it manually.
              Rate anchors are snapshots — they are not live quotes.
            </div>
          </div>
        </section>

        <section className="rounded-3xl border bg-white p-7 shadow-sm space-y-3">
          <h2 className="text-lg font-semibold">How to interpret confidence</h2>
          <p className="text-sm text-gray-700">
            Each city snapshot can include a confidence label (low/medium/high). This is an internal indicator of completeness
            and consistency — not a guarantee of accuracy. Always adjust assumptions to match your situation.
          </p>
        </section>

        <section className="rounded-3xl border bg-white p-7 shadow-sm space-y-3">
          <h2 className="text-lg font-semibold">Want more cities?</h2>
          <p className="text-sm text-gray-700">
            Add records in the <code className="rounded bg-gray-100 px-1 py-0.5">cities</code> table and optionally add monthly snapshots
            to <code className="rounded bg-gray-100 px-1 py-0.5">city_metrics_monthly</code>. If a city has no snapshot, the tool uses fallback defaults.
          </p>
        </section>
      </div>
    </main>
  );
}
