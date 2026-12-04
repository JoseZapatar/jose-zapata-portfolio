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
    number: "JZ-03",
    rule: {
      es: "Una agencia sin certificación no puede publicar viajes.",
      en: "An uncertified agency cannot publish trips.",
    },
    status: { es: "Demo en línea · equipo de 4", en: "Live demo · team of 4" },
  },
  "pet-adopt": {
    number: "JZ-04",
    rule: {
      es: "Al aprobar una adopción, las demás solicitudes de esa mascota se cancelan en la misma transacción.",
      en: "Approving an adoption cancels the pet's other requests in the same transaction.",
    },
    status: { es: "Demo en línea · equipo de 2", en: "Live demo · team of 2" },
  },
  lumora: {
    number: "JZ-02",
    rule: {
      es: "Sin una cita o consulta previa, un profesional no puede editar un expediente.",
      en: "Without a prior appointment or consultation, a professional cannot edit a record.",
    },
    status: { es: "Hackathon · equipo de 3", en: "Hackathon · team of 3" },
  },
  haven: {
    number: "JZ-01",
    rule: {
      es: "El servidor descarta medicamentos desconocidos o repetidos y horarios no válidos antes de guardar un plan de medicación.",
      en: "The server drops unknown or repeated medications and invalid times before saving a medication plan.",
    },
    status: { es: "NASA Space Apps 2026", en: "NASA Space Apps 2026" },
  },
};
