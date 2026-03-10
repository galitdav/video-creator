"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Key, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";

const STORAGE_KEY = "vc_anthropic_key";

export function getStoredKey(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(STORAGE_KEY);
}

export function clearStoredKey() {
  localStorage.removeItem(STORAGE_KEY);
}

interface KeyGateProps {
  onKeySet: (key: string) => void;
}

export function KeyGate({ onKeySet }: KeyGateProps) {
  const [value, setValue] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");

  function handleSave() {
    const trimmed = value.trim();
    if (!trimmed.startsWith("sk-ant-")) {
      setError("Key should start with sk-ant-");
      return;
    }
    localStorage.setItem(STORAGE_KEY, trimmed);
    onKeySet(trimmed);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 280, damping: 26 }}
      className="rounded-xl border border-border bg-surface p-6 space-y-4"
    >
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent/10">
          <Key className="h-4 w-4 text-accent" />
        </div>
        <div>
          <p className="text-sm font-semibold text-text-primary">Anthropic API Key</p>
          <p className="text-xs text-text-muted">Saved to your browser only — never sent anywhere except Anthropic.</p>
        </div>
      </div>

      <div className="relative">
        <input
          type={show ? "text" : "password"}
          value={value}
          onChange={(e) => { setValue(e.target.value); setError(""); }}
          onKeyDown={(e) => e.key === "Enter" && handleSave()}
          placeholder="sk-ant-api03-..."
          className="w-full rounded-lg border border-border bg-surface-raised px-4 py-2.5 pr-10 font-mono text-sm text-text-primary placeholder:text-text-muted/40 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
        />
        <button
          type="button"
          onClick={() => setShow((s) => !s)}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-primary"
        >
          {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>
      </div>

      {error && <p className="text-xs text-error">{error}</p>}

      <Button
        onClick={handleSave}
        disabled={value.trim().length < 10}
        className="w-full bg-accent text-white hover:bg-accent/90 disabled:opacity-40"
      >
        Save & Continue
      </Button>

      <p className="text-center text-xs text-text-muted">
        Get a key at{" "}
        <span className="text-accent">console.anthropic.com</span>
      </p>
    </motion.div>
  );
}
