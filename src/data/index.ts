import type { Locale } from "@/i18n/config";

import { projectDetails as detailsEn } from "./projectDetails.en";
import { projectDetails as detailsEs } from "./projectDetails";
import { projects as projectsEn } from "./projects.en";
import { projects as projectsEs } from "./projects";
import { parts } from "./parts";

export function getProjects(locale: Locale) {
  return locale === "en" ? projectsEn : projectsEs;
}

export function getProject(slug: string, locale: Locale) {
  return getProjects(locale).find((project) => project.slug === slug);
}

export function getDetail(slug: string, locale: Locale) {
  return (locale === "en" ? detailsEn : detailsEs).find((detail) => detail.slug === slug);
}

export function getPart(slug: string) {
  return parts[slug];
}

export const projectSlugs = projectsEs.map((project) => project.slug);
