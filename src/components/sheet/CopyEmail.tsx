"use client";

import { useState } from "react";

type CopyEmailProps = {
  email: string;
  labels: { copy: string; copied: string; copyFailed: string };
};

export default function CopyEmail({ email, labels }: CopyEmailProps) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setState("copied");
    } catch {
      setState("failed");
    }
    window.setTimeout(() => setState("idle"), 2400);
  }

  return (
    <>
      <button type="button" onClick={copy} className="action action--small action--ink">
        {state === "copied" ? labels.copied : labels.copy}
      </button>
      <span role="status" className="copy-status">
        {state === "failed" ? labels.copyFailed : state === "copied" ? labels.copied : ""}
      </span>
    </>
  );
}
