"use client";

import { useState } from "react";

export function Copy({ text }: { text: string }) {
  const [label, setLabel] = useState("Скопировать пример");
  return (
    <button
      type="button"
      className="cursor-pointer rounded-full bg-zinc-100 px-4 py-2 text-sm font-medium hover:bg-accent"
      aria-live="polite"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setLabel("Скопировано ✓");
        } catch {
          setLabel("Выделите и скопируйте текст вручную");
        }
      }}
    >
      {label}
    </button>
  );
}
