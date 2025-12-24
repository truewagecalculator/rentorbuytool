"use client";

import { useEffect, useRef, useState } from "react";

type Props = { onSelectSlug: (slug: string) => void };

export default function CitySearch({ onSelectSlug }: Props) {
  const [q, setQ] = useState("");
  const [results, setResults] = useState<{ slug: string; name: string; state?: string }[]>([]);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const boxRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (boxRef.current && !boxRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);

  useEffect(() => {
    const t = setTimeout(async () => {
      const query = q.trim();
      if (!query) {
        setResults([]);
        return;
      }
      setLoading(true);
      try {
        const res = await fetch(`/api/cities/search?q=${encodeURIComponent(query)}`);
        const json = await res.json();
        setResults(json.results ?? []);
        setOpen(true);
      } finally {
        setLoading(false);
      }
    }, 250);

    return () => clearTimeout(t);
  }, [q]);

  return (
    <div ref={boxRef} className="relative w-full md:w-[360px]">
      <div className="flex items-center gap-2 rounded-xl border bg-white px-3 py-2 shadow-sm">
        <span className="text-sm text-gray-500">City</span>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onFocus={() => setOpen(true)}
          placeholder="Search Detroit, Austin, Phoenix..."
          className="w-full bg-transparent outline-none text-sm"
        />
        {loading ? <span className="text-xs text-gray-500">…</span> : null}
      </div>

      {open && results.length > 0 && (
        <div className="absolute z-20 mt-2 w-full overflow-hidden rounded-xl border bg-white shadow-lg">
          {results.map((r) => (
            <button
              key={r.slug}
              onClick={() => {
                onSelectSlug(r.slug);
                setQ(`${r.name}${r.state ? `, ${r.state}` : ""}`);
                setOpen(false);
              }}
              className="w-full text-left px-3 py-2 hover:bg-gray-50"
            >
              <div className="text-sm font-medium">{r.name}{r.state ? `, ${r.state}` : ""}</div>
              <div className="text-xs text-gray-500">{r.slug}</div>
            </button>
          ))}
        </div>
      )}

      {open && q.trim() && results.length === 0 && !loading && (
        <div className="absolute z-20 mt-2 w-full rounded-xl border bg-white p-3 text-sm text-gray-600 shadow-lg">
          No cities found. Add more rows in Supabase table <code>cities</code>.
        </div>
      )}
    </div>
  );
}
