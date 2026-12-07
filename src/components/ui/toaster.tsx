"use client";

import { useSyncExternalStore } from "react";
import { dismiss, getToasts, subscribe, type ToastItem } from "@/lib/toast";
import { cn } from "@/lib/utils";

const empty: ToastItem[] = [];

/** Renders toasts queued with toast() from src/lib/toast.ts. Mount once in the root layout. */
export function Toaster() {
  const toasts = useSyncExternalStore(subscribe, getToasts, () => empty);
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-50 flex flex-col items-center gap-2 px-4">
      {/* Two live regions: errors interrupt, everything else waits its turn. */}
      <div role="status" aria-live="polite" className="contents">
        {toasts.filter((t) => t.tone !== "error").map((t) => (
          <ToastRow key={t.id} toast={t} />
        ))}
      </div>
      <div role="alert" aria-live="assertive" className="contents">
        {toasts.filter((t) => t.tone === "error").map((t) => (
          <ToastRow key={t.id} toast={t} />
        ))}
      </div>
    </div>
  );
}

function ToastRow({ toast }: { toast: ToastItem }) {
  return (
    <button
      type="button"
      onClick={() => dismiss(toast.id)}
      className={cn(
        "pointer-events-auto max-w-md rounded-md border px-4 py-3 text-left text-sm font-semibold",
        toast.tone === "error" ? "border-2 border-alert bg-sheet text-alert" : "border-ink bg-ink text-sheet",
      )}
    >
      {toast.message}
    </button>
  );
}
