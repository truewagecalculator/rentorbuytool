"use client";

import { Range } from "@/lib/model/types";

type Props = {
  label: string;
  value: Range;
  onChange: (v: Range) => void;
  step?: number;
  min?: number;
  max?: number;
  suffix?: string;
  format?: (n: number) => string;
};

export default function RangeSlider({
  label,
  value,
  onChange,
  step = 1,
  min = 0,
  max = 1000000,
  suffix = "",
  format
}: Props) {
  const fmt = (n: number) => (format ? format(n) : `${n}${suffix}`);

  const update = (key: keyof Range, raw: string) => {
    const n = Number(raw);
    onChange({ ...value, [key]: Number.isFinite(n) ? n : 0 });
  };

  return (
    <div className="rounded-xl border bg-white p-3 shadow-sm">
      <div className="flex items-center justify-between">
        <div className="text-sm font-medium">{label}</div>
        <div className="text-xs text-gray-500">
          {fmt(value.min)} / {fmt(value.mid)} / {fmt(value.max)}
        </div>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2">
        {(["min", "mid", "max"] as const).map((k) => (
          <div key={k}>
            <div className="text-[11px] text-gray-500">
              {k === "min" ? "Low" : k === "mid" ? "Base" : "High"}
            </div>
            <input
              type="number"
              value={value[k]}
              min={min}
              max={max}
              step={step}
              onChange={(e) => update(k, e.target.value)}
              className="mt-1 w-full rounded-lg border px-2 py-1 text-sm"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
