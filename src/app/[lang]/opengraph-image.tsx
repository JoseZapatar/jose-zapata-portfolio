import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { ogSize, sheetCard } from "@/lib/og";

export const alt = "José Zapata — full stack junior";
export const size = ogSize;
export const contentType = "image/png";

export default async function OpenGraphImage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const t = getDictionary(hasLocale(lang) ? lang : "es");

  return sheetCard({
    reference: t.ref.sheet,
    title: "José Zapata",
    subtitle: t.title.role,
    rows: t.title.spec.slice(0, 3) as [string, string][],
  });
}
