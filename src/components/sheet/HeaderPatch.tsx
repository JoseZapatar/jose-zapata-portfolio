"use client";

import { useEffect, useId, useState, ViewTransition, type ReactNode } from "react";

// The patch in the case header always carries the shared name. The router keeps visited pages alive but
// hidden, and a hidden copy has its effects cleaned up, which releases the name so only the visible page owns it.
export default function HeaderPatch({ slug, children }: { slug: string; children: ReactNode }) {
  const instance = useId().replace(/[^a-zA-Z0-9]/g, "");
  const [live, setLive] = useState(true);

  useEffect(() => {
    // Becomes visible again when the router reactivates a kept page.
    queueMicrotask(() => setLive(true));
    return () => setLive(false);
  }, []);

  return (
    <ViewTransition name={live ? `patch-${slug}` : `patch-idle-head-${slug}-${instance}`} share="patch-morph" default="none">
      {children}
    </ViewTransition>
  );
}
