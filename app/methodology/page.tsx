export default function Methodology() {
  return (
    <main className="px-4 py-10">
      <div className="mx-auto max-w-4xl space-y-6">
        <header className="rounded-3xl border bg-white p-7 shadow-sm">
          <h1 className="text-3xl font-semibold tracking-tight">Methodology</h1>
          <p className="mt-2 text-sm text-gray-700">
            RentOrBuyTool models three paths using your inputs as <b>low / base / high</b> ranges.
            It’s designed to make opportunity cost visible — not to recommend decisions.
          </p>
          <p className="mt-2 text-xs text-gray-500">
            Educational scenario modeling only. Not financial, investment, tax, or legal advice.
          </p>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card
            title="Rent"
            body="Tracks the renting path without assuming you invest. In charts, net worth is shown as 0 by design (rent is a consumption expense)."
          />
          <Card
            title="Buy"
            body="Models mortgage amortization and estimates saleable equity over time. It includes recurring ownership costs (tax, insurance, maintenance, utilities, HOA)."
          />
          <Card
            title="Rent + Invest"
            body="Models investing the down payment + closing costs, and then investing any monthly savings from renting when renting is cheaper than owning."
          />
        </section>

        <section className="rounded-3xl border bg-white p-7 shadow-sm space-y-5">
          <h2 className="text-lg font-semibold">What’s modeled</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-700">
            <div>
              <div className="font-semibold">Rent path</div>
              <ul className="mt-2 list-disc ml-5 space-y-1">
                <li>Starting rent (city baseline if available)</li>
                <li>Annual rent growth</li>
              </ul>
            </div>

            <div>
              <div className="font-semibold">Buy path</div>
              <ul className="mt-2 list-disc ml-5 space-y-1">
                <li>Home price + down payment</li>
                <li>Mortgage rate + term (amortization)</li>
                <li>Home appreciation</li>
                <li>Property tax, insurance, utilities, HOA</li>
                <li>Maintenance (% of home value annually)</li>
                <li>Selling costs at exit (% of sale)</li>
              </ul>
            </div>
          </div>

          <div className="rounded-2xl bg-gray-50 p-4 text-sm text-gray-700">
            <div className="font-semibold">Saleable equity (Buy net worth)</div>
            <div className="mt-1">
              Approximated as: <b>home value − remaining mortgage − selling costs</b>.
              This is an estimate and does not account for taxes, complex deductions, or special financing scenarios.
            </div>
          </div>

          <div className="rounded-2xl bg-gray-50 p-4 text-sm text-gray-700">
            <div className="font-semibold">Invested balance (Rent + Invest)</div>
            <div className="mt-1">
              Starts by investing: <b>down payment + closing costs</b>. Each month, it also invests
              <b> (owning monthly cost − rent)</b> when renting is cheaper than owning. Growth compounds monthly.
            </div>
          </div>
        </section>

        <section className="rounded-3xl border bg-white p-7 shadow-sm space-y-2">
          <h2 className="text-lg font-semibold">Why ranges</h2>
          <p className="text-sm text-gray-700">
            Single-number forecasts create false certainty. Ranges show how outcomes change under
            conservative and aggressive assumptions — and help you see what variables matter most.
          </p>
          <p className="text-xs text-gray-500">
            If you want more realism later: add taxes, investment fees, vacancy risk, repairs shock events, refinancing, and property tax reassessments.
          </p>
        </section>
      </div>
    </main>
  );
}

function Card({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-3xl border bg-white p-6 shadow-sm">
      <div className="text-sm font-semibold">{title}</div>
      <div className="mt-2 text-sm text-gray-700">{body}</div>
    </div>
  );
}
