import type { Dictionary } from "@/i18n/dictionaries";

type Category = keyof Dictionary["stack"]["categories"];

export type StackItem = {
  name: string;
  learning?: boolean;
};

// Names match the `technologies` of each project, so "used in" is derived from the projects.
export const stack: { category: Category; items: StackItem[] }[] = [
  {
    category: "backend",
    items: [{ name: "ASP.NET Core" }, { name: "FastAPI" }, { name: "REST API" }, { name: "Entity Framework Core" }],
  },
  {
    category: "data",
    items: [
      { name: "SQL Server" },
      { name: "PostgreSQL" },
      { name: "MongoDB" },
      { name: "SQLite" },
      { name: "MySQL" },
      { name: "Supabase" },
    ],
  },
  {
    category: "web",
    items: [{ name: "Next.js" }, { name: "React" }, { name: "React Query" }, { name: "Tailwind CSS" }],
  },
  { category: "mobile", items: [{ name: "React Native" }, { name: "Expo" }] },
  { category: "security", items: [{ name: "JWT" }] },
  {
    category: "languages",
    items: [
      { name: "C#" },
      { name: "Python" },
      { name: "TypeScript" },
      { name: "JavaScript" },
      { name: "SQL" },
      { name: "PHP" },
    ],
  },
  {
    category: "tools",
    items: [
      { name: "Git" },
      { name: "GitHub" },
      { name: "Swagger" },
      { name: "Postman" },
      { name: "Linux" },
      { name: "Docker", learning: true },
    ],
  },
];
