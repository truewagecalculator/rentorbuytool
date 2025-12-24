"use client";

import React, { createContext, useCallback, useContext, useMemo, useState } from "react";

type ToastType = "success" | "error" | "info";

type Toast = {
  id: string;
  type: ToastType;
  title: string;
  message?: string;
  timeoutMs?: number;
};

type ToastContextValue = {
  pushToast: (t: Omit<Toast, "id">) => void;
};

const ToastContext = createContext<ToastContextValue | null>(null);

function iconFor(type: ToastType) {
  // simple ASCII icons to avoid extra deps
  if (type === "success") return "✓";
  if (type === "error") return "!";
  return "i";
}

function colorClasses(type: ToastType) {
  if (type === "success") return "border-green-200 bg-green-50 text-green-900";
  if (type === "error") return "border-red-200 bg-red-50 text-red-900";
  return "border-gray-200 bg-white text-gray-900";
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const remove = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const pushToast = useCallback(
    (t: Omit<Toast, "id">) => {
      const id = `${Date.now()}_${Math.random().toString(16).slice(2)}`;
      const toast: Toast = { id, timeoutMs: 2800, ...t };

      setToasts((prev) => [toast, ...prev].slice(0, 4)); // cap stack

      const ttl = toast.timeoutMs ?? 2800;
      window.setTimeout(() => remove(id), ttl);
    },
    [remove]
  );

  const value = useMemo(() => ({ pushToast }), [pushToast]);

  return (
    <ToastContext.Provider value={value}>
      {children}

      {/* Toast stack */}
      <div
        aria-live="polite"
        aria-relevant="additions text"
        className="fixed right-4 top-4 z-[100] w-[calc(100%-2rem)] max-w-[380px] space-y-2"
      >
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`rounded-2xl border p-3 shadow-sm ${colorClasses(t.type)}`}
          >
            <div className="flex items-start gap-3">
              <div className="mt-0.5 h-6 w-6 flex items-center justify-center rounded-full border bg-white text-xs font-semibold">
                {iconFor(t.type)}
              </div>

              <div className="flex-1">
                <div className="text-sm font-semibold">{t.title}</div>
                {t.message ? (
                  <div className="mt-0.5 text-xs opacity-80">{t.message}</div>
                ) : null}
              </div>

              <button
                onClick={() => remove(t.id)}
                className="rounded-lg border bg-white px-2 py-1 text-xs hover:bg-gray-50"
                aria-label="Dismiss notification"
              >
                ✕
              </button>
            </div>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within ToastProvider");
  return ctx;
}
