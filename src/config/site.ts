export const siteConfig = {
  name: "José Zapata",
  url:
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
    "https://jose-zapata-portfolio.vercel.app",
  openGraphLocale: { es: "es_NI", en: "en_US" },
  email: "joseangelzapatarosales@gmail.com",
  github: "https://github.com/JoseZapatar",
  linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL?.trim() || "",
  resume: { es: "/cv.pdf", en: "/cv-en.pdf" },
  keywords: [
    "José Zapata",
    "desarrollador full stack junior",
    "junior full stack developer",
    "ASP.NET Core",
    "FastAPI",
    "C#",
    "Python",
    "SQL Server",
    "PostgreSQL",
    "React",
    "Next.js",
    "Expo",
    "TypeScript",
    "REST API",
    "Nicaragua",
  ],
} as const;
