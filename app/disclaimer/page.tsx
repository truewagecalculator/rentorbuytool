export default function Disclaimer() {
  return (
    <main className="px-4 py-10">
      <div className="mx-auto max-w-4xl space-y-6">
        <header className="rounded-3xl border bg-white p-7 shadow-sm">
          <h1 className="text-3xl font-semibold tracking-tight">Disclaimer</h1>
          <p className="mt-2 text-sm text-gray-700">
            RentOrBuyTool provides educational scenario modeling only. It does not provide financial, investment, tax, or legal advice.
          </p>
        </header>

        <section className="rounded-3xl border bg-white p-7 shadow-sm space-y-4">
          <h2 className="text-lg font-semibold">No advice / no recommendations</h2>
          <p className="text-sm text-gray-700">
            The tool does not recommend actions and does not consider your full financial picture. It helps you explore “what-if”
            outcomes based on your assumptions and optional city baselines.
          </p>

          <h2 className="text-lg font-semibold">Estimates, not guarantees</h2>
          <p className="text-sm text-gray-700">
            Outputs are estimates. Real-world results can differ due to market conditions, financing terms, taxes, fees, repairs,
            vacancy risk, insurance changes, local regulations, and many other factors.
          </p>

          <h2 className="text-lg font-semibold">You are responsible for your inputs</h2>
          <p className="text-sm text-gray-700">
            Always validate inputs (rent, purchase price, rates, taxes, HOA, insurance, etc.) using trusted sources and professional guidance.
          </p>

          <div className="rounded-2xl bg-gray-50 p-4 text-sm text-gray-700">
            <div className="font-semibold">Professional help</div>
            <div className="mt-1">
              Before making a major decision, consult a qualified financial advisor, CPA, lender, attorney, or other professional as appropriate.
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
