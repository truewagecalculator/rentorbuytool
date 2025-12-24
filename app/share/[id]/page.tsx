"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useToast } from "@/components/ToastProvider";

function money(n: number) {
  return n.toLocaleString(undefined, { style: "currency", currency: "USD", maximumFractionDigits: 0 });
}

function formatDate(iso: string) {
  try {
    const d = new Date(iso);
    return d.toLocaleString();
  } catch {
    return iso;
  }
}

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border bg-white px-3 py-1 text-xs text-gray-600 shadow-sm">
      {children}
    </span>
  );
}

function StatCard({
  title,
  value,
  sub
}: {
  title: string;
  value: string;
  sub?: string;
}) {
  return (
    <div className="rounded-3xl border bg-white p-5 shadow-sm">
      <div className="text-xs text-gray-500">{title}</div>
      <div className="mt-1 text-2xl font-semibold tracking-tight">{value}</div>
      {sub ? <div className="mt-1 text-xs text-gray-500">{sub}</div> : null}
    </div>
  );
}

function JsonBlock({ title, obj }: { title: string; obj: any }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="rounded-3xl border bg-white p-5 shadow-sm">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between"
      >
        <div className="text-sm font-semibold">{title}</div>
        <div className="text-xs text-gray-500">{open ? "Hide" : "Show"}</div>
      </button>

      {open && (
        <pre className="mt-3 text-xs overflow-auto rounded-2xl bg-gray-50 p-4">
          {JSON.stringify(obj, null, 2)}
        </pre>
      )}
    </div>
  );
}

export default function SharePage({ params }: { params: { id: string } }) {
  const [payload, setPayload] = useState<any>(null);
  const { pushToast } = useToast();

  useEffect(() => {
    (async () => {
      const res = await fetch(`/api/scenarios/${params.id}`);
      const json = await res.json();
      setPayload(json);
    })();
  }, [params.id]);

  const state = useMemo(() => {
    if (!payload) return { kind: "loading" as const };
    if (payload.error) return { kind: "error" as const, message: payload.error as string };
    return { kind: "ok" as const, scenario: payload.scenario as any };
  }, [payload]);

  if (state.kind === "loading") {
    return (
      <main className="px-4 py-10">
        <div className="mx-auto max-w-5xl">
          <div className="rounded-3xl border bg-white p-8 shadow-sm">
            <div className="text-sm text-gray-600">Loading shared scenario…</div>
          </div>
        </div>
      </main>
    );
  }

  if (state.kind === "error") {
    return (
      <main className="px-4 py-10">
        <div className="mx-auto max-w-5xl space-y-4">
          <div className="rounded-3xl border bg-white p-8 shadow-sm">
            <h1 className="text-2xl font-semibold tracking-tight">Shared Scenario</h1>
            <p className="mt-2 text-sm text-gray-700">
              This link can’t be displayed: <span className="font-medium">{state.message}</span>
            </p>
            <div className="mt-4">
              <Link className="underline text-sm" href="/tool">
                Open the tool
              </Link>
            </div>
          </div>

          <div className="rounded-3xl border bg-white p-6 shadow-sm text-xs text-gray-600">
            Educational scenario modeling only. Not financial, investment, tax, or legal advice.
          </div>
        </div>
      </main>
    );
  }

  const s = state.scenario;
  const inputs = s.inputs ?? {};
  const results = s.results ?? {};

  // Pull “end” values if available (supports your Results shape with min/mid/max)
  const end = results?.summary?.end;
  const midBuy = end?.mid?.buy;
  const midRI = end?.mid?.rentInvest;

  const horizon = inputs?.horizonYears ?? "—";
  const createdAt = s.created_at ? formatDate(s.created_at) : "—";

  const winner =
    typeof midBuy === "number" && typeof midRI === "number"
      ? midBuy > midRI
        ? "Buy"
        : "Rent + Invest"
      : null;

  return (
    <main className="px-4 py-10">
      <div className="mx-auto max-w-5xl space-y-4">
        {/* Header */}
        <div className="rounded-3xl border bg-white p-7 shadow-sm">
          <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
            <div className="space-y-2">
              <div className="flex flex-wrap gap-2">
                <Pill>Shared scenario</Pill>
                <Pill>ID: {params.id}</Pill>
                <Pill>Horizon: {horizon} yrs</Pill>
              </div>

              <h1 className="text-3xl font-semibold tracking-tight">
                {s.title ?? "Untitled Scenario"}
              </h1>

              <div className="text-sm text-gray-600">
                Created: <span className="text-gray-800">{createdAt}</span>
              </div>

              <div className="text-xs text-gray-500 leading-relaxed">
                Educational scenario modeling only. Not financial, investment, tax, or legal advice.
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <Link
                href="/tool"
                className="rounded-xl bg-gray-900 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-gray-800 text-center"
              >
                Open tool
              </Link>
              <button
                className="rounded-xl border bg-white px-4 py-2 text-sm font-semibold text-gray-900 shadow-sm hover:bg-gray-50"
                onClick={() => {
                navigator.clipboard.writeText(window.location.href);
                pushToast({ type: "success", title: "Copied", message: "Link copied to clipboard." });
                }}
              >
                Copy link
              </button>
            </div>
          </div>
        </div>

        {/* Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <StatCard
            title="End value (Base) — Buy"
            value={typeof midBuy === "number" ? money(midBuy) : "—"}
            sub="Saleable equity estimate"
          />
          <StatCard
            title="End value (Base) — Rent + Invest"
            value={typeof midRI === "number" ? money(midRI) : "—"}
            sub="Invests down payment + monthly savings"
          />
          <StatCard
            title="Base winner"
            value={winner ?? "—"}
            sub="Only the base band; not a recommendation"
          />
        </div>

        {/* Notes */}
        <div className="rounded-3xl border bg-white p-6 shadow-sm">
          <div className="text-sm font-semibold">Interpretation notes</div>
          <ul className="mt-2 list-disc ml-5 text-sm text-gray-700 space-y-1">
            <li>Shared outputs reflect the assumptions saved with this scenario.</li>
            <li>Small changes in rates, rent growth, or appreciation can materially change results.</li>
            <li>Ranges (low/base/high) are intended to express uncertainty, not precision.</li>
          </ul>
        </div>

        {/* Raw data */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <JsonBlock title="Inputs (raw)" obj={inputs} />
          <JsonBlock title="Results (raw)" obj={results} />
        </div>

        <div className="rounded-3xl border bg-white p-6 shadow-sm text-xs text-gray-600">
          If you created this scenario, consider sharing only non-sensitive information.
          Public links can be viewed by anyone with the URL.
        </div>
      </div>
    </main>
  );
}
