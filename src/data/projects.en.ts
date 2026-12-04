import { projects as es, type Project } from "./projects";

const bySlug = Object.fromEntries(es.map((p) => [p.slug, p]));

export const projects: Project[] = [
  {
    ...bySlug.haven,
    frontendLabel: "Mobile app",
    backendLabel: "Web API",
    imageCaption: "Home screen with health status and the day’s routine, and the emergency screen with the SOS button.",
    category: "Space health · NASA Space Apps 2026",
    subtitle: "Health monitoring for astronauts on long-duration missions",
    description:
      "Platform with an iPhone and Apple Watch app used by the crew and a web view the ground team uses to follow their health, even when the link with Earth is interrupted.",
    headline: "Health countermeasures for a crew that can’t always wait for Earth.",
    narrative: {
      problem:
        "On a mission to Mars, each message can take several minutes to reach Earth.",
      decision:
        "Calculate on board when Earth can respond and, with long delays, guide the crew to act on their own.",
      result:
        "The app and the web view show the communication mode and when each response will arrive.",
    },
    role:
      "On team CODA, during NASA Space Apps 2026, I built the health countermeasures end to end, across the rules engine, the astronaut app and the web view: preparation for reentry and spacewalks, medication and samples, exercise, motion sickness, workload and communication delay. I made 145 of the 201 commits in the repository.",
    highlights: [
      "On-board health assessment, even without a link to Earth",
      "Countermeasures built into the daily routine",
      "Crew monitoring from the web",
    ],
    problem:
      "On a long mission, the crew needs to track their health indicators, follow countermeasures such as exercise or medication and respond to emergencies, even when the link with Earth is down or delayed by minutes.",
    solution:
      "HAVEN assesses health on board with a shared rules engine and versioned thresholds, stores data in a local queue while there is no connection and sends it when the link comes back. From the web, the ground team follows the crew, adjusts medication and exercise plans and sees when their responses will arrive.",
  },
  {
    ...bySlug.lumora,
    imageCaption: "Two app screens: patient detail with access to the medical record, clinical summary and alerts.",
    category: "Healthcare platform · Hackathon",
    subtitle: "Schedule, medical records and prescriptions for healthcare professionals",
    description:
      "Mobile app for healthcare staff to manage appointments, medical records, consultations, diagnoses and prescriptions through a REST API built with FastAPI and PostgreSQL.",
    headline: "A mobile app that gives healthcare staff context when treating patients.",
    narrative: {
      problem:
        "Having the healthcare professional role should not be enough to view or modify any medical record.",
      decision:
        "Require, in the backend, a real relationship between professional and patient, through a prior appointment or consultation.",
      result:
        "The rule applies across the entire medical history and is covered by regression tests.",
    },
    role:
      "At a hackathon with a team of 3, I built the entire Health Staff module on my own, backend and frontend, while my teammates built the patient and caregiver app and the web portal.",
    highlights: [
      "Schedule, appointments and medical records",
      "Consultations, diagnoses and prescriptions",
      "Authorization based on the professional-patient relationship",
    ],
    problem:
      "A healthcare professional needs to see each patient’s schedule, medical record, diagnoses and prescriptions in one place. Because this is clinical data, it should only be available to whoever actually treats that patient.",
    solution:
      "Lumora Health Staff brings those flows together in an Expo app connected to an API built with FastAPI and PostgreSQL. The backend validates the relationship between professional and patient, limits editing of diagnoses and prescriptions to 48 hours and allows emergency registration with only a first and last name.",
  },
  {
    ...bySlug.viajespro,
    imageCaption: "Destination browsing: filters by destination, price and trip type beside a list of packages.",
    category: "Travel booking platform",
    subtitle: "Bookings, agent certification and travel management",
    description:
      "Travel management and booking platform for browsing packages, certifying agents, managing availability and handling bookings through a web frontend and a REST API.",
    headline: "A booking system for certified agencies.",
    narrative: {
      problem: "An agency without certification should not be able to publish trips.",
      decision: "The validation had to be enforced by the API, not left to the client.",
      result: "The rule stays in force even if the frontend changes or a mobile app is added.",
    },
    role:
      "In a team of 4, I implemented agent certification, travel itineraries, and refunds and rescheduling with notifications in the ASP.NET Core API. A teammate built the API’s foundation, authentication and models, and two others built the frontend.",
    highlights: [
      "Agent certification and validation",
      "Management of packages, destinations and availability",
      "Bookings, passengers and status tracking",
    ],
    problem:
      "Managing tour packages, available dates, bookings and customers can become a fragmented process when it relies on manual records or separate tools. That makes it hard to check availability, track booking status and keep information up to date.",
    solution:
      "ViajesPro brings package publishing, availability lookups and the booking process together in one web application. The frontend consumes a REST API that applies the business rules, validates operations and persists the data in SQL Server.",
  },
  {
    ...bySlug["pet-adopt"],
    imageCaption: "Pet catalog: filters by species, size and sex above a list with photos.",
    category: "Pet adoption platform",
    subtitle: "End-to-end management of pets, adopters and requests",
    description:
      "Web application for managing available pets, adopter profiles and adoption requests, secured with JWT and role-based access control.",
    headline: "A platform for organizing adoption processes.",
    narrative: {
      problem: "Adopters, pets and requests had to coexist without losing control over permissions.",
      decision: "Separate responsibilities through roles, JWT and dedicated endpoints.",
      result: "The adoption flow became clearer for both users and administrators.",
    },
    role:
      "In a team of 2, I set up the ASP.NET Core backend and the React frontend, including their connection to the API. In the API I wrote the API Key protection, the central error handling and the approval of adoptions in a single transaction. My teammate built most of the models, endpoints and features.",
    highlights: [
      "Management of pets and adopter profiles",
      "Approval and rejection of requests",
      "Security through JWT, roles and API Key",
    ],
    problem:
      "Adoption processes require organizing pets, adopter profiles and requests, as well as controlling who can approve or reject each operation.",
    solution:
      "Pet Adopt brings these processes together in a web platform with JWT authentication, role management and a REST API connected to a relational database.",
  },
];
