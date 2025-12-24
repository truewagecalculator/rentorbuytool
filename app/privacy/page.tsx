export default function Privacy() {
  return (
    <main className="px-4 py-10">
      <div className="mx-auto max-w-4xl space-y-6">
        <header className="rounded-3xl border bg-white p-7 shadow-sm">
          <h1 className="text-3xl font-semibold tracking-tight">Privacy Policy</h1>
          <p className="mt-2 text-sm text-gray-700">
            This Privacy Policy explains how RentOrBuyTool collects, uses, and protects your information.
          </p>
        </header>

        <section className="rounded-3xl border bg-white p-7 shadow-sm space-y-4">
          <h2 className="text-lg font-semibold">1. Information we collect</h2>
          <p className="text-sm text-gray-700">
            We aim to collect the minimum information necessary to operate the service.
          </p>

          <ul className="list-disc ml-5 text-sm text-gray-700 space-y-1">
            <li>
              <b>Scenario data:</b> Inputs and results you choose to save or share.
            </li>
            <li>
              <b>Technical data:</b> Basic, non-identifying information such as browser type or approximate usage metrics
              (for performance and reliability).
            </li>
          </ul>

          <h2 className="text-lg font-semibold">2. What we do not collect</h2>
          <ul className="list-disc ml-5 text-sm text-gray-700 space-y-1">
            <li>No government IDs or sensitive personal data</li>
            <li>No bank account or payment details (unless added in future paid features)</li>
            <li>No sale of personal data to third parties</li>
          </ul>

          <h2 className="text-lg font-semibold">3. How your data is used</h2>
          <p className="text-sm text-gray-700">
            Data is used only to:
          </p>
          <ul className="list-disc ml-5 text-sm text-gray-700 space-y-1">
            <li>Render calculations and charts</li>
            <li>Enable optional scenario saving and sharing</li>
            <li>Improve performance, reliability, and usability</li>
          </ul>

          <h2 className="text-lg font-semibold">4. Shared scenarios</h2>
          <p className="text-sm text-gray-700">
            If you choose to make a scenario public, anyone with the link can view it. Do not include personal or sensitive
            information in public scenarios.
          </p>

          <h2 className="text-lg font-semibold">5. Data storage and security</h2>
          <p className="text-sm text-gray-700">
            Reasonable technical measures are used to protect stored data. However, no system is completely secure, and
            we cannot guarantee absolute security.
          </p>

          <h2 className="text-lg font-semibold">6. Cookies</h2>
          <p className="text-sm text-gray-700">
            We may use minimal cookies or local storage for basic functionality (such as remembering preferences). We do
            not use cookies for advertising or cross-site tracking.
          </p>

          <h2 className="text-lg font-semibold">7. Changes to this policy</h2>
          <p className="text-sm text-gray-700">
            This Privacy Policy may be updated periodically. Continued use of the site after changes constitutes acceptance
            of the updated policy.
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
