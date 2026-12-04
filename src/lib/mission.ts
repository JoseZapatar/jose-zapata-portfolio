// Mission helpers shared by the home, the selector and the 404.

export type StatusKind = "live" | "hackathon";

// "Demo en línea · equipo de 4" -> chip "Demo en línea", team "equipo de 4".
export function splitStatus(status: string): { label: string; team: string | null } {
  const [label, ...rest] = status.split(" · ");
  return { label, team: rest.length ? rest.join(" · ") : null };
}

// Status palette law: hackathons (including NASA) are gold thread, everything live is a solid ink chip (inverted in dark).
export function statusKind(slug: string): StatusKind {
  return slug === "haven" || slug === "lumora" ? "hackathon" : "live";
}
