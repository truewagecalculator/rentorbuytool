"use client";

export default function DisclaimerStrip() {
  return (
    <div className="rounded-2xl border bg-white p-4 shadow-sm text-xs text-gray-600">
      <div className="font-semibold">Disclaimer</div>
      <div className="mt-1">
        Educational scenario modeling only. Not financial, investment, tax, or legal advice.
        Estimates use city baselines (where available), ranges, and user assumptions. Actual outcomes can differ.
      </div>
    </div>
  );
}
