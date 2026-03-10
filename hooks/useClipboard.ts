"use client";

import { useState, useCallback } from "react";

export function useClipboard(resetDelay = 1500) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const copy = useCallback(
    async (text: string, key: string) => {
      try {
        await navigator.clipboard.writeText(text);
        setCopiedKey(key);
        setTimeout(() => setCopiedKey(null), resetDelay);
      } catch {
        // Fallback: create a temporary textarea
        const el = document.createElement("textarea");
        el.value = text;
        el.style.position = "fixed";
        el.style.opacity = "0";
        document.body.appendChild(el);
        el.select();
        document.execCommand("copy");
        document.body.removeChild(el);
        setCopiedKey(key);
        setTimeout(() => setCopiedKey(null), resetDelay);
      }
    },
    [resetDelay]
  );

  return { copiedKey, copy };
}
