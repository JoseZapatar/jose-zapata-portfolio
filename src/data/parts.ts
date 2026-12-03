import type { Locale } from "@/i18n/config";

type Localized = Record<Locale, string>;

export type Part = {
  number: string;
  rule: Localized;
  status: Localized;
};

// Datasheet facts per project: its part number, the rule the server enforces and its status.
export const parts: Record<string, Part> = {
  viajespro: {
    number: "JZ-01",
    rule: {
      es: "Una agencia sin certificación no puede publicar viajes.",
      en: "An uncertified agency cannot publish trips.",
    },
    status: { es: "En producción · equipo de 4", en: "Live · team of 4" },
  },
  "pet-adopt": {
    number: "JZ-02",
    rule: {
      es: "Solo un administrador aprueba o rechaza una solicitud de adopción.",
      en: "Only an administrator can approve or reject an adoption request.",
    },
    status: { es: "En producción · equipo de 2", en: "Live · team of 2" },
  },
  lumora: {
    number: "JZ-03",
    rule: {
      es: "Sin una cita o consulta previa, un profesional no puede editar un expediente.",
      en: "Without a prior appointment or consultation, a professional cannot edit a record.",
    },
    status: { es: "Hackathon · equipo de 3", en: "Hackathon · team of 3" },
  },
  haven: {
    number: "JZ-04",
    rule: {
      es: "Cada lectura cuenta una sola vez, aunque los paquetes repitan las últimas 24 horas.",
      en: "Each reading counts once, even though packets repeat the last 24 hours.",
    },
    status: { es: "NASA Space Apps 2026", en: "NASA Space Apps 2026" },
  },
};
