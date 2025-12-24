export default function Terms() {
  return (
    <main className="px-4 py-10">
      <div className="mx-auto max-w-4xl space-y-6">
        <header className="rounded-3xl border bg-white p-7 shadow-sm">
          <h1 className="text-3xl font-semibold tracking-tight">Terms of Service</h1>
          <p className="mt-2 text-sm text-gray-700">
            These Terms govern your use of RentOrBuyTool. By accessing or using the site, you agree to these Terms.
          </p>
        </header>

        <section className="rounded-3xl border bg-white p-7 shadow-sm space-y-4">
          <h2 className="text-lg font-semibold">1. Educational use only</h2>
          <p className="text-sm text-gray-700">
            RentOrBuyTool is an educational scenario-modeling tool. It does not provide financial, investment, tax,
            legal, or real-estate advice. Nothing on this site should be interpreted as a recommendation or endorsement
            of any decision.
          </p>

          <h2 className="text-lg font-semibold">2. No guarantees</h2>
          <p className="text-sm text-gray-700">
            All outputs are estimates based on user-provided assumptions, optional city-level baselines, and simplified
            modeling. Actual outcomes may differ materially due to market conditions, fees, taxes, financing terms,
            regulations, and other real-world factors.
          </p>

          <h2 className="text-lg font-semibold">3. User responsibility</h2>
          <p className="text-sm text-gray-700">
            You are solely responsible for verifying the accuracy and suitability of any inputs you enter into the tool
            and for evaluating the results. You should consult qualified professionals before making significant financial
            or housing decisions.
          </p>

          <h2 className="text-lg font-semibold">4. No professional relationship</h2>
          <p className="text-sm text-gray-700">
            Your use of RentOrBuyTool does not create a fiduciary, advisory, or professional relationship of any kind.
          </p>

          <h2 className="text-lg font-semibold">5. Availability and changes</h2>
          <p className="text-sm text-gray-700">
            We may modify, suspend, or discontinue the site or any feature at any time without notice. We may also update
            these Terms from time to time. Continued use of the site constitutes acceptance of the updated Terms.
          </p>

          <h2 className="text-lg font-semibold">6. Limitation of liability</h2>
          <p className="text-sm text-gray-700">
            To the fullest extent permitted by law, RentOrBuyTool and its operators shall not be liable for any direct,
            indirect, incidental, consequential, or special damages arising out of or related to your use of the site.
          </p>

          <h2 className="text-lg font-semibold">7. Governing law</h2>
          <p className="text-sm text-gray-700">
            These Terms are governed by the laws of the United States and the applicable laws of the state in which the
            operator is based, without regard to conflict-of-law principles.
          </p>
        </section>

        <section className="rounded-3xl border bg-white p-7 shadow-sm">
          <p className="text-xs text-gray-500">
            Last updated: {new Date().toISOString().slice(0, 10)}
          </p>
        </section>
      </div>
    </main>
  );
}
