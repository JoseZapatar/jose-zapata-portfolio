"use client";

// Runs render-blocking in <head> on the server render; the client render emits an inert type so React
// does not warn about rendering a <script> (see "Preventing Flash" in the Next.js docs).
export default function ThemeScript() {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{
        __html: `try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`,
      }}
    />
  );
}
