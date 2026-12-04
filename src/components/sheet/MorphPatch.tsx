"use client";

import { useEffect, useId, useRef, useState, ViewTransition, type ReactNode } from "react";

type MorphPatchProps = {
  slug: string;
  // Which list this patch lives in; keeps the idle names unique on the page.
  scope: string;
  // CSS selector of the ancestor that arms the shared name (hover, focus, press or tap inside it).
  host: string;
  children: ReactNode;
};

// A view-transition name must exist once per page. The same mission has a patch in the cover and in its
// spread, so a patch only takes the shared name while its own block is hovered, focused, pressed or tapped,
// which always happens just before a click navigates to the case page. Touch has no hover-out before the
// click, so a touch arm is released after a delay or when the page is hidden, never on pointerleave.
export default function MorphPatch({ slug, scope, host, children }: MorphPatchProps) {
  const marker = useRef<HTMLSpanElement>(null);
  const [armed, setArmed] = useState(false);
  // Pages kept alive by the router (after going back) can mount the same list twice, so idle names are per instance.
  const instance = useId().replace(/[^a-zA-Z0-9]/g, "");

  useEffect(() => {
    const block = marker.current?.closest(host);
    if (!block) return;
    let timer: number | undefined;
    const on = () => {
      window.clearTimeout(timer);
      setArmed(true);
    };
    const off = () => {
      window.clearTimeout(timer);
      setArmed(false);
    };
    const leave = (event: Event) => {
      if ((event as PointerEvent).pointerType === "touch") {
        window.clearTimeout(timer);
        timer = window.setTimeout(off, 600);
      } else {
        off();
      }
    };
    block.addEventListener("pointerenter", on);
    block.addEventListener("pointerdown", on);
    block.addEventListener("click", on);
    block.addEventListener("focusin", on);
    block.addEventListener("pointerleave", leave);
    block.addEventListener("focusout", off);
    window.addEventListener("pagehide", off);
    return () => {
      window.clearTimeout(timer);
      block.removeEventListener("pointerenter", on);
      block.removeEventListener("pointerdown", on);
      block.removeEventListener("click", on);
      block.removeEventListener("focusin", on);
      block.removeEventListener("pointerleave", leave);
      block.removeEventListener("focusout", off);
      window.removeEventListener("pagehide", off);
    };
  }, [host]);

  return (
    <>
      <span ref={marker} hidden />
      <ViewTransition name={armed ? `patch-${slug}` : `patch-idle-${scope}-${slug}-${instance}`} share="patch-morph" default="none">
        {children}
      </ViewTransition>
    </>
  );
}
