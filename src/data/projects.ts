export type Project = {
  id: string;
  slug: string;
  title: string;
  category: string;
  subtitle: string;
  description: string;
  headline: string;
  narrative: {
    problem: string;
    decision: string;
    result: string;
  };
  role?: string;
  technologies: string[];
  status: "Live" | "Repository";
  demoUrl?: string;
  frontendUrl: string;
  backendUrl: string;
  frontendLabel?: string;
  backendLabel?: string;
  accent: string;
  highlights: string[];
  image?: string;
  imageCaption?: string;
  problem: string;
  solution: string;
};
export const projects: Project[] = [
  {
    id: "haven",
    slug: "haven",
    title: "HAVEN",
    category: "Salud espacial · NASA Space Apps 2026",
    subtitle:
      "Monitoreo de salud para astronautas en misiones de larga duración",
    description:
      "Plataforma con una app para iPhone y Apple Watch que usa la tripulación y una vista web con la que el equipo en Tierra sigue su salud, incluso cuando se interrumpe el enlace con la Tierra.",
    headline: "Contramedidas de salud para una tripulación que no siempre puede esperar a la Tierra.",
    narrative: {
      problem:
        "En una misión a Marte, cada mensaje puede tardar varios minutos en llegar a la Tierra.",
      decision:
        "Calcular a bordo cuándo puede responder la Tierra y, con retardos largos, guiar a la tripulación para actuar por su cuenta.",
      result:
        "La app y la vista web muestran el modo de comunicación y cuándo llegará cada respuesta.",
    },
    role:
      "En el equipo CODA, durante NASA Space Apps 2026, desarrollé las contramedidas de salud de punta a punta, en el motor de reglas, la app del astronauta y la vista web: preparación para la reentrada y las salidas extravehiculares, medicación y muestras, ejercicio, cinetosis, carga de trabajo y el retardo de las comunicaciones. Hice 145 de los 201 commits del repositorio.",
    technologies: [
      "TypeScript",
      "Next.js",
      "MongoDB",
      "Expo",
      "React Native",
      "SQLite",
    ],
    status: "Repository",
    frontendLabel: "App móvil",
    backendLabel: "API web",
    frontendUrl:
      "https://github.com/Steven-Mendez/haven/tree/main/apps/mobile",
    backendUrl:
      "https://github.com/Steven-Mendez/haven/tree/main/apps/web/src/app/api",
    accent: "from-indigo-500/20 via-slate-500/10 to-transparent",
    highlights: [
      "Evaluación de salud a bordo, aun sin enlace con la Tierra",
      "Contramedidas integradas a la rutina diaria",
      "Seguimiento de la tripulación desde la web",
    ],
    image: "/images/projects/haven/hero.png",
    imageCaption: "Pantalla de inicio con el estado de salud y la rutina del día, y pantalla de emergencia con el botón SOS.",
    problem:
      "En una misión larga, la tripulación necesita seguir sus indicadores de salud, cumplir contramedidas como el ejercicio o la medicación y actuar ante emergencias, aunque el enlace con la Tierra esté caído o tenga minutos de retardo.",

    solution:
      "HAVEN evalúa la salud a bordo con un motor de reglas compartido y umbrales versionados, guarda los datos en una cola local mientras no hay conexión y los envía cuando vuelve el enlace. Desde la web, el equipo en Tierra sigue a la tripulación, ajusta los planes de medicación y ejercicio y ve cuándo llegarán sus respuestas.",
  },
  {
    id: "lumora-health-staff",
    slug: "lumora",
    title: "Lumora Health Staff",
    category: "Plataforma de salud · Hackathon",
    subtitle:
      "Agenda, expediente clínico y recetas para profesionales de salud",
    description:
      "Aplicación móvil para que el personal de salud gestione citas, expedientes, consultas, diagnósticos y recetas mediante una API REST con FastAPI y PostgreSQL.",
    headline: "Una app móvil para que el personal de salud atienda con contexto.",
    narrative: {
      problem:
        "Tener el rol de profesional de salud no debía bastar para ver o modificar cualquier expediente.",
      decision:
        "Exigir desde el backend una relación real entre profesional y paciente, por una cita o consulta previa.",
      result:
        "La regla se aplica en todo el historial clínico y está cubierta por pruebas de regresión.",
    },
    role:
      "En un hackathon con un equipo de 3, desarrollé de forma individual el módulo completo de Health Staff, backend y frontend, mientras mis compañeros construían la app de pacientes y cuidadores y el portal web.",
    technologies: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "React Native",
      "Expo",
      "TypeScript",
    ],
    status: "Repository",
    frontendUrl:
      "https://github.com/bradlygutierrez/Lumora-Hackathon-salud-para-todos/tree/develop/Frontend/lumora-health-staff",
    backendUrl:
      "https://github.com/bradlygutierrez/Lumora-Hackathon-salud-para-todos/tree/develop/Backend",
    accent: "from-sky-500/20 via-cyan-500/10 to-transparent",
    highlights: [
      "Agenda, citas y expediente clínico",
      "Consultas, diagnósticos y recetas",
      "Autorización basada en la relación profesional-paciente",
    ],
    image: "/images/projects/lumora/hero.png",
    imageCaption: "Dos pantallas de la app: detalle del paciente con acceso al expediente médico, resumen clínico y alertas.",
    problem:
      "Un profesional de salud necesita consultar la agenda, el expediente, los diagnósticos y las recetas de cada paciente en un solo lugar. Al tratarse de datos clínicos, esa información solo debe estar disponible para quien realmente atiende a ese paciente.",

    solution:
      "Lumora Health Staff reúne esos flujos en una app Expo conectada a una API con FastAPI y PostgreSQL. El backend valida la relación entre profesional y paciente, limita la edición de diagnósticos y recetas a 48 horas y permite un registro de emergencia con solo nombre y apellido.",
  },
  {
    id: "travel-booking",
    slug: "viajespro",
    title: "ViajesPro",
    category: "Plataforma de reservas de viajes",
    subtitle:
      "Reservas, certificación de agentes y administración de viajes",
    description:
      "Plataforma de gestión y reservas de viajes que permite explorar paquetes, certificar agentes, administrar disponibilidades y gestionar reservaciones mediante un frontend web y una API REST.",
    headline: "Sistema de reservas para agencias certificadas.",
    narrative: {
      problem: "Una agencia sin certificación no debía poder publicar viajes.",
      decision: "La validación debía protegerse desde la API y no depender del cliente.",
      result: "La regla permanece activa aunque cambie el frontend o se agregue una aplicación móvil.",
    },
    role:
      "En un equipo de 4, implementé en la API con ASP.NET Core la certificación de agentes, los itinerarios de viaje y los reembolsos y reagendaciones con notificaciones. Un compañero construyó la base de la API, la autenticación y los modelos, y otros dos, el frontend.",
    technologies: [
      "ASP.NET Core",
      "Next.js",
      "SQL Server",
      "JWT",
      "REST API",
      "C#",
      "Entity Framework Core",
    ],
    status: "Live",
    demoUrl: "https://viajespro-frontend.vercel.app/",
    frontendUrl:
      "https://github.com/Eduardobarrera487/viajespro-frontend",
    backendUrl:
      "https://github.com/bradlygutierrez/ReservasViajesAPI.NET",
    accent: "from-blue-500/20 via-cyan-500/10 to-transparent",
    highlights: [
      "Certificación y validación de agentes",
      "Gestión de paquetes, destinos y disponibilidades",
      "Reservas, pasajeros y control de estados",
    ],
    image: "/images/projects/viajespro/hero.png",
    imageCaption: "Exploración de destinos: filtros por destino, precio y tipo de viaje junto a un listado de paquetes.",
    problem:
      "La gestión de paquetes turísticos, fechas disponibles, reservas y clientes puede convertirse en un proceso fragmentado cuando se utilizan registros manuales o herramientas separadas. Esto dificulta consultar disponibilidad, controlar el estado de las reservas y mantener la información actualizada.",

    solution:
      "ViajesPro centraliza la publicación de paquetes, la consulta de disponibilidad y el proceso de reserva en una aplicación web. El frontend consume una API REST encargada de aplicar las reglas de negocio, validar las operaciones y persistir la información en SQL Server.",
  },
  {
    id: "pet-adoption",
    slug: "pet-adopt",
    title: "Pet Adopt",
    category: "Plataforma de adopción de mascotas",
    subtitle:
      "Gestión integral de mascotas, adoptantes y solicitudes",
    description:
      "Aplicación web para gestionar mascotas disponibles, perfiles de adoptantes y solicitudes de adopción con seguridad basada en JWT y control de roles.",
    headline: "Una plataforma para organizar procesos de adopción.",
    narrative: {
      problem: "Adoptantes, mascotas y solicitudes necesitaban convivir sin perder control de permisos.",
      decision: "Separar responsabilidades mediante roles, JWT y endpoints especializados.",
      result: "El flujo de adopción quedó más claro para usuarios y administradores.",
    },
    role:
      "En un equipo de 2, creé la base del backend con ASP.NET Core y la del frontend con React, con su conexión a la API. En la API escribí la protección con API Key, el manejo central de errores y la aprobación de adopciones en una sola transacción. Mi compañero desarrolló la mayoría de los modelos, endpoints y funciones.",
    technologies: [
      "ASP.NET Core",
      "React",
      "SQL Server",
      "React Query",
      "JWT",
      "C#",
      "Entity Framework Core",
    ],
    status: "Live",
    demoUrl: "https://pet-adopt-tawny.vercel.app/",
    frontendUrl:
      "https://github.com/JoseZapatar/PetAdoptFrontend",
    backendUrl:
      "https://github.com/JoseZapatar/AdopcionDbAPI",
    accent: "from-violet-500/20 via-fuchsia-500/10 to-transparent",
    highlights: [
      "Gestión de mascotas y perfiles de adoptantes",
      "Aprobación y rechazo de solicitudes",
      "Seguridad mediante JWT, roles y API Key",
    ],
    image: "/images/projects/pet-adopt/hero.png",
    imageCaption: "Catálogo de mascotas: filtros por especie, tamaño y género sobre un listado con fotos.",
    problem:
      "Los procesos de adopción requieren organizar mascotas, perfiles de adoptantes y solicitudes, además de controlar quién puede aprobar o rechazar cada operación.",

    solution:
      "Pet Adopt reúne estos procesos en una plataforma web con autenticación JWT, gestión de roles y una API REST conectada a una base de datos relacional.",
  },
];