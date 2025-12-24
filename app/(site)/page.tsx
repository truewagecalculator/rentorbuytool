import Link from "next/link";

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border bg-white p-4 shadow-sm">
      <div className="text-xs text-gray-500">{label}</div>
      <div className="mt-1 text-lg font-semibold">{value}</div>
    </div>
  );
}

function Feature({
  title,
  desc
}: {
  title: string;
  desc: string;
}) {
  return (
    <div className="rounded-2xl border bg-white p-5 shadow-sm">
      <div className="text-sm font-semibold">{title}</div>
      <div className="mt-2 text-sm text-gray-700">{desc}</div>
    </div>
  );
}

export default function Home() {
  return (
    <main className="px-4 py-10">
      <div className="mx-auto max-w-6xl">
        {/* HERO */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border bg-white px-3 py-1 text-xs text-gray-600 shadow-sm">
              <span className="font-medium">Location-based</span>
              <span className="text-gray-400">•</span>
              <span>Range modeling</span>
              <span className="text-gray-400">•</span>
              <span>No advice</span>
            </div>

            <h1 className="text-4xl leading-tight font-semibold tracking-tight">
              Rent vs Buy vs <span className="underline decoration-gray-300">Rent + Invest</span>
              <br />
              <span className="text-gray-600">for any city you’re moving to</span>
            </h1>

            <p className="text-gray-700 text-base leading-relaxed">
              Stop arguing “ownership pride” and start comparing opportunity cost.
              Enter a city, adjust assumptions as <b>low / base / high</b> ranges, and see
              where each path could land over time.
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/tool"
                className="rounded-xl bg-gray-900 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-gray-800 text-center"
              >
                Open the Tool
              </Link>
              <Link
                href="/methodology"
                className="rounded-xl border bg-white px-5 py-3 text-sm font-semibold text-gray-900 shadow-sm hover:bg-gray-50 text-center"
              >
                How it works
              </Link>
            </div>

            <div className="text-xs text-gray-500 leading-relaxed">
              Educational scenario modeling only. Not financial, investment, tax, or legal advice.
            </div>
          </div>

          {/* RIGHT CARD */}
          <div className="rounded-3xl border bg-white p-6 shadow-sm">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-sm font-semibold">What you get</div>
                <div className="mt-1 text-xs text-gray-500">
                  Fast, transparent comparisons built on editable assumptions.
                </div>
              </div>
              <div className="rounded-full border bg-gray-50 px-3 py-1 text-xs text-gray-600">
                v1
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
              <Stat label="Scenarios" value="3 paths" />
              <Stat label="Outputs" value="Curves" />
              <Stat label="Uncertainty" value="Ranges" />
            </div>

            <div className="mt-5 rounded-2xl bg-gray-50 p-4">
              <div className="text-xs text-gray-600 font-semibold">Typical questions it answers</div>
              <ul className="mt-2 list-disc ml-5 text-sm text-gray-700 space-y-1">
                <li>How long until buying beats renting + investing?</li>
                <li>What happens if rates drop or rents spike?</li>
                <li>What’s the opportunity cost of the down payment?</li>
              </ul>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-3">
              <Feature
                title="City-aware defaults"
                desc="Start with city snapshots when available (rent bands, home price range, and more). You can override everything."
              />
              <Feature
                title="Range-based modeling"
                desc="Use low / base / high assumptions so you can see uncertainty, not false precision."
              />
              <Feature
                title="Opportunity-cost first"
                desc="The tool focuses on what your money could become — not just what you own."
              />
            </div>

            <div className="mt-5 text-xs text-gray-500">
              Tip: Use conservative ranges first, then widen them to stress-test your decision.
            </div>
          </div>
        </div>

        {/* SECONDARY SECTION */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-4">
          <Feature
            title="Transparent inputs"
            desc="Everything is editable. No black-box scoring. Your assumptions drive the result."
          />
          <Feature
            title="Designed for movers"
            desc="Compare cities side-by-side by rerunning the scenario with a new location."
          />
          <Feature
            title="Shareable scenarios (optional)"
            desc="Save a scenario as a public link so you can send it to a partner or friend."
          />
        </div>

        {/* CTA FOOTER */}
        <div className="mt-12 rounded-3xl border bg-white p-8 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="text-lg font-semibold">Ready to run your city?</div>
            <div className="mt-1 text-sm text-gray-700">
              Enter a city, tune your ranges, and compare outcomes in minutes.
            </div>
          </div>
          <Link
            href="/tool"
            className="rounded-xl bg-gray-900 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-gray-800"
          >
            Open the Tool
          </Link>
        </div>
      </div>
    </main>
  );
}
