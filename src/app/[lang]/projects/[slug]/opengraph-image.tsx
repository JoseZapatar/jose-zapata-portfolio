import { getPart, getProject } from "@/data";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { ogSize, sheetCard } from "@/lib/og";

export const alt = "José Zapata — case study";
export const size = ogSize;
export const contentType = "image/png";

export default async function ProjectOpenGraphImage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang: raw, slug } = await params;
  const lang = hasLocale(raw) ? raw : "es";
  const t = getDictionary(lang);
  const project = getProject(slug, lang);
  const part = getPart(slug);

  return sheetCard({
    reference: part ? `${t.case.sheet} ${part.number}` : t.case.sheet,
    title: project?.title ?? t.meta.notFoundTitle,
    subtitle: project?.subtitle ?? "",
    rows: part
      ? [
          [t.parts.columns.rule, part.rule[lang]],
          [t.parts.columns.status, part.status[lang]],
        ]
      : [],
  });
}
