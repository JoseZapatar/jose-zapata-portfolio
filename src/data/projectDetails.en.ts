import { projectDetails as es, type ProjectDetail } from "./projectDetails";

const bySlug = Object.fromEntries(es.map((d) => [d.slug, d]));

export const projectDetails: ProjectDetail[] = [
    {
        ...bySlug.viajespro,

        architecture: {
            title: "Separation of concerns in ViajesPro",
            description:
                "The solution separates the interface, business operations, entities and persistence to keep the system organized and make it easier to evolve.",
            layers: [
                {
                    name: "Presentation layer",
                    responsibility:
                        "Displays trips, bookings, admin dashboards and certification forms. It also captures and validates information before sending it to the API.",
                    technologies: [
                        "Next.js",
                        "React",
                        "TypeScript",
                        "Tailwind CSS",
                    ],
                    type: "presentation",
                },
                {
                    name: "Application layer",
                    responsibility:
                        "Exposes endpoints, processes HTTP requests, checks permissions and coordinates operations related to trips, bookings and agents.",
                    technologies: [
                        "ASP.NET Core",
                        "Controllers",
                        "DTOs",
                        "JWT",
                    ],
                    type: "application",
                },
                {
                    name: "Domain layer",
                    responsibility:
                        "Represents the system’s core entities and rules, including users, agents, trips, availability, bookings, payments and statuses.",
                    technologies: [
                        "C# Models",
                        "Business Rules",
                        "Enums",
                        "Validation",
                    ],
                    type: "domain",
                },
                {
                    name: "Infrastructure layer",
                    responsibility:
                        "Implements authentication, document uploads, service configuration, authorization and communication with external services.",
                    technologies: [
                        "Middleware",
                        "File Upload",
                        "Dependency Injection",
                        "Authorization",
                    ],
                    type: "infrastructure",
                },
                {
                    name: "Persistence layer",
                    responsibility:
                        "Handles queries, relationships and transactions on the relational database.",
                    technologies: [
                        "Entity Framework Core",
                        "DbContext",
                        "SQL Server",
                        "LINQ",
                    ],
                    type: "persistence",
                },
            ],
        },

        databaseModel: {
            title: "Core entities in ViajesPro",
            description:
                "The relational model separates identity, certification, the trip catalog, availability, bookings, payments and traceability.",
            entities: [
                {
                    name: "Usuarios",
                    description:
                        "Stores the accounts that access the platform.",
                    fields: [
                        "UsuarioId",
                        "RolId",
                        "Nombre",
                        "Email",
                        "PasswordHash",
                        "Activo",
                    ],
                },
                {
                    name: "AgenteCertificaciones",
                    description:
                        "Stores a user’s certification request to publish trips: legal data, documents and the review result.",
                    fields: [
                        "AgenteCertificacionId",
                        "UsuarioId",
                        "Cedula",
                        "NumeroLicencia",
                        "DocumentoCedulaUrl",
                        "DocumentoLicenciaUrl",
                        "Estado",
                    ],
                    mine: true,
                },
                {
                    name: "Viajes",
                    description:
                        "Represents the packages published by certified agents.",
                    fields: [
                        "ViajeId",
                        "PublicadoPorUsuarioId",
                        "DestinoId",
                        "TipoViajeId",
                        "Titulo",
                        "Descripcion",
                        "Precio",
                        "EstadoPublicacion",
                    ],
                },
                {
                    name: "Disponibilidades",
                    description:
                        "Defines the dates, seats and conditions available for each trip.",
                    fields: [
                        "DisponibilidadId",
                        "ViajeId",
                        "Fecha",
                        "FechaRetorno",
                        "CuposDisponibles",
                        "Activo",
                    ],
                },
                {
                    name: "Reservas",
                    description:
                        "Records a booking made by a customer for a given availability.",
                    fields: [
                        "ReservaId",
                        "UsuarioId",
                        "DisponibilidadId",
                        "EstadoReservaId",
                        "FechaReserva",
                        "CantidadPersonas",
                        "PrecioUnitario",
                        "Total",
                    ],
                },
                {
                    name: "PasajerosReserva",
                    description:
                        "Stores the people associated with a booking.",
                    fields: [
                        "PasajeroId",
                        "ReservaId",
                        "NombreCompleto",
                        "Documento",
                        "FechaNacimiento",
                    ],
                },
                {
                    name: "Pagos",
                    description:
                        "Keeps the financial transactions associated with a booking.",
                    fields: [
                        "PagoId",
                        "ReservaId",
                        "Monto",
                        "EstadoPagoId",
                        "FechaPago",
                        "Referencia",
                    ],
                },
                {
                    name: "SolicitudesReembolso",
                    description:
                        "Records each refund request for a booking, with the requested amount, the approved amount and the resolution.",
                    fields: [
                        "SolicitudReembolsoId",
                        "ReservaId",
                        "Estado",
                        "MontoSolicitado",
                        "MontoAprobado",
                        "FechaResolucion",
                    ],
                    mine: true,
                },
                {
                    name: "ReagendamientosReserva",
                    description:
                        "Stores each time a booking was moved from one date to another of the same trip.",
                    fields: [
                        "ReagendamientoReservaId",
                        "ReservaId",
                        "DisponibilidadAnteriorId",
                        "DisponibilidadNuevaId",
                        "FechaReagendamiento",
                    ],
                    mine: true,
                },
                {
                    name: "HistorialEstadoReserva",
                    description:
                        "Records every status transition made on the booking.",
                    fields: [
                        "HistorialId",
                        "ReservaId",
                        "EstadoAnteriorId",
                        "EstadoNuevoId",
                        "UsuarioId",
                        "Motivo",
                        "FechaCambio",
                    ],
                },
            ],
            relationships: [
                {
                    from: "Usuarios",
                    to: "AgenteCertificaciones",
                    label:
                        "A user requests certification to become an authorized agent.",
                },
                {
                    from: "Usuarios",
                    to: "Viajes",
                    label:
                        "A certified agent can publish and manage multiple trips.",
                },
                {
                    from: "Viajes",
                    to: "Disponibilidades",
                    label:
                        "A trip can offer several dates, each with its own seats.",
                },
                {
                    from: "Usuarios",
                    to: "Reservas",
                    label:
                        "A customer can make multiple bookings.",
                },
                {
                    from: "Disponibilidades",
                    to: "Reservas",
                    label:
                        "Each booking uses seats from a specific availability.",
                },
                {
                    from: "Reservas",
                    to: "PasajerosReserva",
                    label:
                        "A booking contains one or more passengers.",
                },
                {
                    from: "Reservas",
                    to: "Pagos",
                    label:
                        "A booking can record one or more payment transactions.",
                },
                {
                    from: "Reservas",
                    to: "HistorialEstadoReserva",
                    label:
                        "Each status change creates a traceability record.",
                },
                {
                    from: "Reservas",
                    to: "SolicitudesReembolso",
                    label:
                        "A paused or rescheduled booking can have refund requests; only one active at a time.",
                },
                {
                    from: "Reservas",
                    to: "ReagendamientosReserva",
                    label:
                        "Each time a booking is rescheduled, the previous and the new date are stored.",
                },
            ],
        },

        apiEndpoints: [
            {
                group: "Authentication",
                description:
                    "Endpoints for registration, sign-in, retrieving the authenticated user and looking up permissions.",
                endpoints: [
                    {
                        method: "POST",
                        path: "/api/Auth/login",
                        description:
                            "Validates credentials, generates the JWT and returns the user’s data along with their permissions.",
                        access: "Público",
                    },
                    {
                        method: "POST",
                        path: "/api/Auth/registro",
                        description:
                            "Registers a new account and automatically assigns the customer role.",
                        access: "Público",
                    },
                    {
                        method: "GET",
                        path: "/api/Auth/me",
                        description:
                            "Gets the profile of the user identified by the JWT.",
                        access: "Autenticado",
                    },
                    {
                        method: "GET",
                        path: "/api/Auth/permisos/{usuarioId}",
                        description:
                            "Looks up the screens and permissions assigned to a user’s role.",
                        access: "Autenticado",
                    },
                ],
            },
            {
                group: "Agent certification",
                description:
                    "Process through which a user submits their legal information and documents to be authorized as a travel agent.",
                endpoints: [
                    {
                        method: "GET",
                        path: "/api/Agentes/certificacion/estado",
                        description:
                            "Checks whether the user has a certification request and returns its status, the submitted data and the rejection reason.",
                        access: "Autenticado",
                        mine: true,
                    },
                    {
                        method: "POST",
                        path: "/api/Agentes/certificacion",
                        description:
                            "Submits a request with legal name, national ID, license number and attached documents via multipart/form-data.",
                        access: "Autenticado",
                        mine: true,
                    },
                ],
            },
            {
                group: "Trips",
                description:
                    "Operations to query, filter and manage the trips published on the platform.",
                endpoints: [
                    {
                        method: "GET",
                        path: "/api/Viajes",
                        description:
                            "Gets trips and supports filtering by status, type, destination or search text.",
                        access: "Autenticado",
                    },
                    {
                        method: "GET",
                        path: "/api/Viajes/{viajeId}",
                        description:
                            "Gets the details of a trip along with its destination and availability.",
                        access: "Autenticado",
                    },
                    {
                        method: "POST",
                        path: "/api/Viajes",
                        description:
                            "Creates a new trip after validating the type, destination and possible duplicates.",
                        access: "Administrador",
                    },
                    {
                        method: "PUT",
                        path: "/api/Viajes/{viajeId}",
                        description:
                            "Updates a trip’s information, price, seats and status.",
                        access: "Administrador",
                    },
                    {
                        method: "PUT",
                        path: "/api/Viajes/{viajeId}/desactivar",
                        description:
                            "Deactivates a trip without deleting its historical data.",
                        access: "Administrador",
                    },
                ],
            },
            {
                group: "Bookings",
                description:
                    "Endpoints that handle creating, querying and updating the status of bookings.",
                endpoints: [
                    {
                        method: "GET",
                        path: "/api/Reservas",
                        description:
                            "Gets bookings with user, trip, availability and status information.",
                        access: "Autenticado",
                    },
                    {
                        method: "GET",
                        path: "/api/Reservas/{reservaId}",
                        description:
                            "Gets the details of a booking, including passengers, payments and status history.",
                        access: "Autenticado",
                    },
                    {
                        method: "POST",
                        path: "/api/Reservas",
                        description:
                            "Creates a booking, registers its passengers, deducts seats and creates the initial history entry.",
                        access: "Autenticado",
                    },
                    {
                        method: "PUT",
                        path: "/api/Reservas/{reservaId}/estado",
                        description:
                            "Changes a booking’s status and adjusts seats when it is canceled or reactivated.",
                        access: "Autenticado",
                    },
                ],
            },
            {
                group: "Rescheduling and refunds",
                description:
                    "When a trip is paused, a traveler with a booking can move it to another date of the same trip or ask for a refund, and an administrator reviews each request.",
                endpoints: [
                    {
                        method: "POST",
                        path: "/api/Reservas/{reservaId}/reagendar",
                        description:
                            "Moves a paused booking to another date of the same trip: returns the seats to the previous date, deducts them from the new one, records the move and notifies the traveler.",
                        access: "Autenticado",
                        mine: true,
                    },
                    {
                        method: "POST",
                        path: "/api/Reservas/{reservaId}/reembolso",
                        description:
                            "Creates a refund request for a paused or rescheduled booking, using the amount paid as the reference, and notifies the traveler.",
                        access: "Autenticado",
                        mine: true,
                    },
                    {
                        method: "GET",
                        path: "/api/Reembolsos",
                        description:
                            "Lists refund requests for the administrator to review.",
                        access: "Administrador",
                        mine: true,
                    },
                    {
                        method: "GET",
                        path: "/api/Reembolsos/{solicitudId}",
                        description:
                            "Gets the detail of a refund request.",
                        access: "Administrador",
                        mine: true,
                    },
                    {
                        method: "PUT",
                        path: "/api/Reembolsos/{solicitudId}/resolver",
                        description:
                            "Approves, rejects or processes a refund request inside a transaction.",
                        access: "Administrador",
                        mine: true,
                    },
                    {
                        method: "PUT",
                        path: "/api/PublicacionesViajes/{viajeId}/estado",
                        description:
                            "Pauses or reactivates a trip; when pausing, it notifies the travelers with a booking.",
                        access: "Autenticado",
                        mine: true,
                    },
                ],
            },
            {
                group: "Availability",
                description:
                    "Operations related to the dates and seats available for each trip.",
                endpoints: [
                    {
                        method: "GET",
                        path: "/api/Disponibilidades",
                        description:
                            "Gets the availability records for trips.",
                        access: "Público",
                    },
                    {
                        method: "GET",
                        path: "/api/Disponibilidades/{disponibilidadId}",
                        description:
                            "Gets a specific availability by its identifier.",
                        access: "Público",
                    },
                    {
                        method: "POST",
                        path: "/api/Disponibilidades",
                        description:
                            "Registers a new date and number of seats for a trip.",
                        access: "Administrador",
                    },
                ],
            },
        ],

        challenges: [
            {
                title: "Preventing duplicate bookings",
                problem:
                    "A user could try to book the same trip date more than once, creating repeated records and an inconsistent experience.",
                solution:
                    "Before creating the booking, the API checks whether the user already has an active booking for the same availability. Canceled bookings do not block a new one.",
                technologies: [
                    "Entity Framework Core",
                    "Validaciones de negocio",
                    "LINQ",
                ],
            },
            {
                title: "Validating agent certification",
                mine: true,
                problem:
                    "The platform must not let just any user publish and sell trips without proving they have a legal identity and a license to operate as an agent.",
                solution:
                    "I implemented a certification process that asks for legal information, national ID, license number and supporting documents. The API prevents duplicate documents, tracks review statuses and keeps the reason when a request is rejected.",
                technologies: [
                    "ASP.NET Core",
                    "Multipart Form Data",
                    "File Upload",
                    "Entity Framework Core",
                    "Role Authorization",
                ],
            },
            {
                title: "Keeping seat counts consistent",
                problem:
                    "The number of available seats must stay in sync with bookings that are created, canceled, reactivated or rescheduled.",
                solution:
                    "The API checks seats before confirming each operation and updates availability according to the change. Canceling returns the seats and reactivating deducts them again.",
                technologies: [
                    "SQL Server",
                    "Entity Framework Core",
                    "Transacciones",
                ],
            },
            {
                title: "Creating bookings atomically",
                problem:
                    "A booking involves several operations: saving the header, registering passengers, deducting seats and creating the status history.",
                solution:
                    "All operations run inside a transaction. If any of them fails, it rolls back to avoid incomplete bookings or incorrectly modified seat counts.",
                technologies: [
                    "Database Transactions",
                    "Entity Framework Core",
                    "SQL Server",
                ],
            },
            {
                title: "Managing the booking lifecycle",
                problem:
                    "Bookings can go through different statuses, and each change must keep the previous status, the new status, the responsible user and the reason.",
                solution:
                    "Each change records an entry in the status history. This preserves traceability and makes it possible to see how a booking evolved.",
                technologies: [
                    "Historial de estados",
                    "Modelo relacional",
                    "Auditoría",
                ],
            },
            {
                title: "Rescheduling without losing consistency",
                mine: true,
                problem:
                    "Moving a booking to another date requires returning the previous seats, validating the new availability and deducting seats from the new date.",
                solution:
                    "Rescheduling checks that the new date belongs to the same trip, is active, has not passed and has enough seats. It then updates both availabilities, records the change and generates a notification.",
                technologies: [
                    "Transacciones",
                    "Autorización",
                    "Notificaciones",
                    "Validaciones",
                ],
            },
            {
                title: "Controlling refund requests",
                mine: true,
                problem:
                    "A booking must not generate multiple active refund requests or request invalid amounts.",
                solution:
                    "The API checks the booking’s status, prevents duplicate requests and calculates the amount from the approved payments associated with the booking.",
                technologies: [
                    "Entity Framework Core",
                    "Reglas de negocio",
                    "Estados de pago",
                ],
            },
        ],

        decisions: [
            {
                question:
                    "Which states can a refund go through?",
                answer:
                    "Only Pendiente to Aprobada or Rechazada, and Aprobada to Procesada; Procesada is final. The approved amount must be greater than zero and cannot exceed the requested one. When resolving, the request, the booking, the history and the notification are saved in a single transaction and, if anything fails, everything is rolled back; the seats are returned (never above the total seats) when the refund moves to Procesada. An invalid transition returns 400.",
            },
            {
                question:
                    "When can a refund be requested?",
                answer:
                    "Only if the booking is paused or rescheduled and has no other pending, approved or processed request; a rejected one does not block a new request. If no payment was recorded, the reference amount is the booking total. It returns 400 with a code for each case (RESERVA_NO_VALIDA, REEMBOLSO_DUPLICADO, MONTO_REEMBOLSO_INVALIDO).",
            },
            {
                question:
                    "Where is an agent’s certification checked?",
                answer:
                    "On the server, when publishing: even before validating the form, the API requires an approved, active certification and returns 403 (AGENTE_NO_CERTIFICADO); the administrator is exempt. When requesting certification, the ID number and the license cannot belong to another user (a check in code plus unique indexes in the database) and documents are limited by extension and to 5 MB.",
            },
            {
                question:
                    "What happens to the seats when a trip is paused?",
                answer:
                    "Pausing does not touch the seats: a paused booking keeps them on its original date, so the traveler does not lose their place if the trip is reactivated. Seats move when rescheduling, inside a transaction: they return to the previous date and are deducted from the new one, which must belong to the same trip, be in the future, be active and have enough seats.",
            },
        ],

        gallery: [
            {
                title: "Destination browsing",
                image: "/images/projects/viajespro/hero.png",
                description:
                    "Main screen with filters by destination, price and trip type, plus direct access to each package’s details.",
            },
            {
                title: "Trip details",
                image: "/images/projects/viajespro/detail.png",
                description:
                    "View with destination information, included services, price, available dates and access to the booking process.",
            },
            {
                title: "Booking process",
                image: "/images/projects/viajespro/booking.png",
                description:
                    "Form to select availability and number of people and confirm the booking details.",
            },
            {
                title: "Booking history",
                image: "/images/projects/viajespro/reservations.png",
                description:
                    "Section where customers can view their bookings and check the status of each one.",
            },
            {
                title: "Trip management",
                image: "/images/projects/viajespro/management.png",
                description:
                    "Tools for managing tour packages, prices, destinations, content and availability.",
            },
            {
                title: "Admin dashboard",
                image: "/images/projects/viajespro/admin.png",
                description:
                    "Control view for managing users, agents, bookings and the platform’s administrative processes.",
            },
        ],

        lessons: [
            "Properly separating the frontend, API and database.",
            "Designing relationships for bookings, users and availability.",
            "Implementing authentication and authorization with JWT.",
            "Consuming a REST API from a React application.",
            "Applying validation on both the frontend and the backend.",
            "Modeling business processes that involve multiple statuses.",
        ],
    },

    {
        ...bySlug["pet-adopt"],

        architecture: {
            title: "Separation of concerns in Pet Adopt",
            description:
                "The application separates navigation, data fetching, adoption process rules and persistence to avoid unnecessary dependencies.",
            layers: [
                {
                    name: "Presentation layer",
                    responsibility:
                        "Handles the catalog, forms, role-based dashboards and the platform’s visual experience.",
                    technologies: [
                        "React",
                        "Vite",
                        "React Router",
                        "Tailwind CSS",
                    ],
                    type: "presentation",
                },
                {
                    name: "State and communication",
                    responsibility:
                        "Centralizes API consumption, the remote cache and the authentication state used by the interface.",
                    technologies: [
                        "React Query",
                        "Axios",
                        "Zustand",
                        "API Modules",
                    ],
                    type: "application",
                },
                {
                    name: "Application layer",
                    responsibility:
                        "Exposes endpoints and coordinates operations for pets, users, requests, recommendations and administrative processes.",
                    technologies: [
                        "ASP.NET Core",
                        "Controllers",
                        "DTOs",
                        "JWT",
                    ],
                    type: "application",
                },
                {
                    name: "Domain layer",
                    responsibility:
                        "Contains the entities and rules of the adoption process, including availability checks and duplicate request validation.",
                    technologies: [
                        "C# Models",
                        "Validation",
                        "Role Rules",
                        "Adoption Rules",
                    ],
                    type: "domain",
                },
                {
                    name: "Infrastructure and security",
                    responsibility:
                        "Protects the API through JWT authentication, role-based authorization and API Key validation.",
                    technologies: [
                        "Middleware",
                        "API Key",
                        "JWT Bearer",
                        "Authorization",
                    ],
                    type: "infrastructure",
                },
                {
                    name: "Persistence",
                    responsibility:
                        "Manages the relationships between users, profiles, pets, catalogs and requests.",
                    technologies: [
                        "Entity Framework Core",
                        "DbContext",
                        "SQL Server",
                        "LINQ",
                    ],
                    type: "persistence",
                },
            ],
        },

        databaseModel: {
            title: "Core entities in Pet Adopt",
            description:
                "The model separates accounts, adoption profiles, the pet catalog and the request review process.",
            entities: [
                {
                    name: "Users",
                    description:
                        "Stores accounts, credentials and access roles.",
                    fields: [
                        "UserId",
                        "RoleId",
                        "Name",
                        "Email",
                        "PasswordHash",
                        "IsActive",
                    ],
                },
                {
                    name: "Adopters",
                    description:
                        "Represents the profile of a person interested in adopting.",
                    fields: [
                        "AdopterId",
                        "UserId",
                        "Phone",
                        "Address",
                        "HousingType",
                        "HasOtherPets",
                    ],
                },
                {
                    name: "Pets",
                    description:
                        "Holds the general, medical and descriptive information for each pet.",
                    fields: [
                        "PetId",
                        "SpeciesId",
                        "BreedId",
                        "PetStatusId",
                        "Name",
                        "Age",
                        "Size",
                        "Description",
                    ],
                },
                {
                    name: "Species",
                    description:
                        "Catalog used to classify pets by species.",
                    fields: [
                        "SpeciesId",
                        "Name",
                        "Description",
                    ],
                },
                {
                    name: "Breeds",
                    description:
                        "Catalog of breeds associated with a species.",
                    fields: [
                        "BreedId",
                        "SpeciesId",
                        "Name",
                        "Description",
                    ],
                },
                {
                    name: "AdoptionRequests",
                    description:
                        "Records the request an adopter submits for a pet.",
                    fields: [
                        "AdoptionRequestId",
                        "AdopterId",
                        "PetId",
                        "StatusId",
                        "RequestDate",
                        "ReviewDate",
                        "ReviewedByUserId",
                        "Observations",
                    ],
                },
                {
                    name: "Recommendations",
                    description:
                        "Stores recommendations or comments submitted by users.",
                    fields: [
                        "RecommendationId",
                        "UserId",
                        "StatusId",
                        "Content",
                        "CreatedAt",
                        "ReviewedAt",
                    ],
                },
                {
                    name: "AuditLogs",
                    description:
                        "Keeps records of administrative actions and relevant changes.",
                    fields: [
                        "AuditLogId",
                        "UserId",
                        "Action",
                        "EntityName",
                        "EntityId",
                        "CreatedAt",
                    ],
                },
            ],
            relationships: [
                {
                    from: "Users",
                    to: "Adopters",
                    label:
                        "A user account can have an adopter profile.",
                },
                {
                    from: "Species",
                    to: "Breeds",
                    label:
                        "A species can contain multiple breeds.",
                },
                {
                    from: "Species",
                    to: "Pets",
                    label:
                        "Each pet belongs to a species.",
                },
                {
                    from: "Breeds",
                    to: "Pets",
                    label:
                        "Each pet can be associated with a breed.",
                },
                {
                    from: "Adopters",
                    to: "AdoptionRequests",
                    label:
                        "An adopter can submit several adoption requests.",
                },
                {
                    from: "Pets",
                    to: "AdoptionRequests",
                    label:
                        "A pet can receive multiple requests before being adopted.",
                },
                {
                    from: "Users",
                    to: "Recommendations",
                    label:
                        "Authenticated users can submit recommendations.",
                },
                {
                    from: "Users",
                    to: "AuditLogs",
                    label:
                        "Relevant actions are linked to the user who performed them.",
                },
            ],
        },

        apiEndpoints: [
            {
                group: "Authentication",
                description:
                    "Endpoints for user registration, sign-in and retrieving the authenticated session through JWT.",
                endpoints: [
                    {
                        method: "POST",
                        path: "/api/Auth/register",
                        description:
                            "Registers an adopter account or creates a request to become a publisher. It also validates the email, account type and documentation.",
                        access: "Público",
                    },
                    {
                        method: "POST",
                        path: "/api/Auth/login",
                        description:
                            "Validates the user’s credentials and returns a JWT along with the account information and role.",
                        access: "Público",
                    },
                    {
                        method: "GET",
                        path: "/api/Auth/me",
                        description:
                            "Gets the authenticated user’s data using the identifier stored in the JWT.",
                        access: "Autenticado",
                    },
                ],
            },

            {
                group: "Pets",
                description:
                    "Public operations for browsing pets and administrative operations for managing their information.",
                endpoints: [
                    {
                        method: "GET",
                        path: "/api/Pets",
                        description:
                            "Gets the pet catalog and supports filtering by species, breed, size, status or name.",
                        access: "Público",
                    },
                    {
                        method: "GET",
                        path: "/api/Pets/{id}",
                        description:
                            "Gets a pet’s details, including medical information, status, characteristics and main image.",
                        access: "Público",
                    },
                    {
                        method: "POST",
                        path: "/api/Pets",
                        description:
                            "Registers a new pet after validating species, breed, size and status.",
                        access: "Administrador",
                    },
                    {
                        method: "PUT",
                        path: "/api/Pets/{id}",
                        description:
                            "Updates a pet’s general, medical and descriptive information.",
                        access: "Administrador",
                    },
                    {
                        method: "DELETE",
                        path: "/api/Pets/{id}",
                        description:
                            "Deletes a pet registered in the system.",
                        access: "Administrador",
                    },
                ],
            },

            {
                group: "Adoption requests",
                description:
                    "Endpoints that handle creating, querying, approving and rejecting requests submitted by adopters.",
                endpoints: [
                    {
                        method: "GET",
                        path: "/api/AdoptionRequests",
                        description:
                            "Gets adoption requests and supports filtering by adopter, pet or status.",
                        access: "Administrador",
                    },
                    {
                        method: "GET",
                        path: "/api/AdoptionRequests/{id}",
                        description:
                            "Gets the details of a specific adoption request.",
                        access: "Autenticado",
                    },
                    {
                        method: "GET",
                        path: "/api/AdoptionRequests/my-requests/{adopterId}",
                        description:
                            "Gets the history of requests submitted by an adopter.",
                        access: "Autenticado",
                    },
                    {
                        method: "POST",
                        path: "/api/AdoptionRequests",
                        description:
                            "Creates a request for an available pet and prevents the same adopter from creating duplicate pending requests.",
                        access: "Público",
                    },
                    {
                        method: "PUT",
                        path: "/api/AdoptionRequests/{id}/approve",
                        description:
                            "Approves a request, marks the pet as adopted and cancels the other related pending requests.",
                        access: "Administrador",
                        mine: true,
                    },
                    {
                        method: "PUT",
                        path: "/api/AdoptionRequests/{id}/reject",
                        description:
                            "Rejects a pending request and records the reviewer, the review date and the notes.",
                        access: "Administrador",
                    },
                ],
            },

            {
                group: "Recommendations",
                description:
                    "Module that lets users submit recommendations or comments and lets administrators review them.",
                endpoints: [
                    {
                        method: "POST",
                        path: "/api/Recommendations",
                        description:
                            "Registers a recommendation automatically linked to the authenticated user.",
                        access: "Autenticado",
                    },
                    {
                        method: "GET",
                        path: "/api/Recommendations",
                        description:
                            "Gets the submitted recommendations and supports filtering by status.",
                        access: "Administrador",
                    },
                    {
                        method: "PUT",
                        path: "/api/Recommendations/{id}/review",
                        description:
                            "Updates a recommendation’s status and allows saving administrative notes.",
                        access: "Administrador",
                    },
                    {
                        method: "DELETE",
                        path: "/api/Recommendations/{id}",
                        description:
                            "Deletes a submitted recommendation.",
                        access: "Administrador",
                    },
                ],
            },
        ],

        challenges: [
            {
                title: "Preventing duplicate requests",
                problem:
                    "The same adopter could submit multiple pending requests for the same pet, creating duplicates and making the review process harder.",
                solution:
                    "Before registering a new request, the API checks whether the same adopter already has a pending request for that pet. If one exists, the operation is rejected.",
                technologies: [
                    "Entity Framework Core",
                    "LINQ",
                    "Validaciones de negocio",
                ],
            },

            {
                title: "Keeping pet availability accurate",
                mine: true,
                problem:
                    "A pet cannot be adopted by more than one user, even when there are several pending requests.",
                solution:
                    "When a request is approved, the pet automatically changes to the Adopted status and all other pending requests are canceled within the same operation.",
                technologies: [
                    "Database Transactions",
                    "SQL Server",
                    "Entity Framework Core",
                ],
            },

            {
                title: "Decoupling entities from the API",
                problem:
                    "Exposing database entities directly increases coupling between the API and the client.",
                solution:
                    "A DTO layer controls the data sent and received, making it easier to evolve the model without affecting the frontend.",
                technologies: [
                    "DTO Pattern",
                    "ASP.NET Core",
                    "Entity Framework Core",
                ],
            },

            {
                title: "Controlling permissions by role",
                problem:
                    "Not every user can manage pets or approve adoptions.",
                solution:
                    "The API uses JWT authentication and role-based authorization to restrict administrative operations to authorized users only.",
                technologies: [
                    "JWT",
                    "Role Authorization",
                    "ASP.NET Core",
                ],
            },

            {
                title: "Optimizing API consumption",
                problem:
                    "Repeated queries could trigger many unnecessary requests to the server.",
                solution:
                    "The frontend uses TanStack React Query to cache fetched data, reuse responses and keep information in sync automatically.",
                technologies: [
                    "React Query",
                    "Caching",
                    "Axios",
                ],
            },

            {
                title: "Managing the user’s global state",
                problem:
                    "The authenticated user’s information had to be available across the whole application without prop drilling.",
                solution:
                    "Zustand serves as a global store that keeps the session, role and user data accessible from any module.",
                technologies: [
                    "Zustand",
                    "React",
                    "Global State",
                ],
            },

            {
                title: "Protecting the API from external access",
                mine: true,
                problem:
                    "External applications had to be prevented from consuming the API without authorization.",
                solution:
                    "In addition to JWT for users, the API includes an API Key–based middleware that validates requests before processing them.",
                technologies: [
                    "API Key",
                    "Middleware",
                    "ASP.NET Core",
                ],
            },
        ],

        decisions: [
            {
                question:
                    "Why is approving a request a single transaction?",
                answer:
                    "Approving changes three things: the request becomes Aprobada with who reviewed it and when, the pet becomes adopted, and the other pending requests for that pet are cancelled with a note that explains why. They run in one transaction so a pet is never left adopted with open requests; the response says how many were cancelled. Only a pending request can be approved.",
            },
            {
                question:
                    "Why an API Key on top of the JWT?",
                answer:
                    "The API Key (X-API-KEY header) is checked before authentication, so only the project’s frontend can call the API, and the JWT then decides what each user can do. The CORS preflight, Swagger, the public catalog of available pets and image reads are exempt. Without a key it returns 401; with a wrong key, 403.",
            },
            {
                question:
                    "How does the API respond to an unhandled error?",
                answer:
                    "A middleware wraps the rest of the pipeline: any unhandled exception returns 500 with a JSON { message } holding the exception message, and never the stack trace, so internal details do not leak.",
            },
        ],

        gallery: [],

        lessons: [
            "I learned to properly separate remote state from global state in the frontend.",
            "I understood how to design API contracts with DTOs without exposing database entities directly.",
            "I strengthened my implementation of JWT authentication and role-based authorization.",
            "I learned to use middleware to add an extra layer of protection through an API Key.",
            "I understood the importance of validating critical adoption rules in the backend.",
            "I improved how I organize a SPA using API modules, pages, components, routes and stores.",
            "I learned to keep the frontend’s UI state in sync after approving, rejecting or creating requests.",
            "I strengthened my relational database design with catalogs, statuses and relationships between users, pets and requests.",
        ],
    },

    {
        ...bySlug.lumora,

        architecture: {
            title: "Separation of concerns in Lumora Health Staff",
            description:
                "The mobile app consumes an API that separates routers, services, repositories and the database, so clinical rules live in the backend and do not depend on the client.",
            layers: [
                {
                    name: "Presentation layer",
                    responsibility:
                        "Displays the schedule, patients, medical records and prescriptions, organized into functional modules.",
                    technologies: ["React Native", "Expo Router", "TanStack Query", "Zod"],
                    type: "presentation",
                },
                {
                    name: "API layer",
                    responsibility:
                        "Exposes the REST endpoints and defines the HTTP contracts for each operation.",
                    technologies: ["FastAPI", "Pydantic", "JWT"],
                    type: "application",
                },
                {
                    name: "Service layer",
                    responsibility:
                        "Applies the business rules, such as the professional-patient relationship and the 48-hour editing window.",
                    technologies: ["Python"],
                    type: "domain",
                },
                {
                    name: "Repository layer",
                    responsibility:
                        "Encapsulates queries and access to the data models.",
                    technologies: ["SQLAlchemy"],
                    type: "infrastructure",
                },
                {
                    name: "Persistence layer",
                    responsibility:
                        "Stores clinical data and manages schema changes through migrations.",
                    technologies: ["PostgreSQL", "Neon", "Alembic"],
                    type: "persistence",
                },
            ],
        },

        decisions: [
            {
                question: "Who can modify a medical record?",
                answer:
                    "A permission is not enough. The backend requires a real relationship with the patient, through a prior appointment or consultation, and checks it again on every operation in the medical history.",
            },
            {
                question: "How long can a diagnosis or prescription be edited?",
                answer:
                    "For 48 hours. After that, the API rejects the change with a 409 response.",
            },
            {
                question: "How do you register a patient who arrives with no information?",
                answer:
                    "Emergency registration only requires a first and last name, because nothing else may be known at that moment. The rest of the medical record is completed later.",
            },
            {
                question: "What happens when you sign in on another device?",
                answer:
                    "Each sign-in revokes the account’s other active sessions, so only one stays open.",
            },
        ],

        gallery: [
            {
                title: "Medical record tracking",
                image: "/images/projects/lumora/expediente.png",
                description:
                    "A patient’s timeline, diagnoses and clinical alerts. Screenshots with fictional data.",
            },
            {
                title: "Consultation care",
                image: "/images/projects/lumora/consultas.png",
                description:
                    "Consultation history and the form to record a new one. Screenshots with fictional data.",
            },
            {
                title: "Prescriptions and emergency registration",
                image: "/images/projects/lumora/recetas-emergencia.png",
                description:
                    "Active prescriptions, the prescribing form and minimal patient registration. Screenshots with fictional data.",
            },
        ],

        lessons: [
            "A feature can exist in the backend and still never reach the user: the schedules endpoint was already built, but no screen called it, so the patient never saw their medication.",
            "Restricting permissions piece by piece leaves gaps, so I had to review the entire medical history to apply the same rule to every operation.",
            "A regression test gives more confidence when you confirm it fails without the fix.",
            "Dates break in the details, such as times shown in UTC or a date picker that selected one day earlier.",
        ],

        databaseModel: {
            title: "Core entities in Lumora",
            description: "PostgreSQL tables of the clinical module: records, consultations, diagnoses and prescriptions.",
            entities: [
                {
                    name: "expedientes",
                    description: "One record per patient, with soft delete. A partial unique index allows only one active record per patient.",
                    fields: [
                        "id",
                        "paciente_id",
                        "numero_expediente",
                        "estado_expediente_id",
                        "deleted_at"
                    ]
                },
                {
                    name: "consultas_medicas",
                    description: "A patient’s consultations with a professional. Soft delete.",
                    fields: [
                        "id",
                        "expediente_id",
                        "paciente_id",
                        "profesional_id",
                        "fecha_consulta"
                    ]
                },
                {
                    name: "diagnosticos",
                    description: "Diagnoses that come out of a consultation.",
                    fields: [
                        "id",
                        "consulta_id",
                        "expediente_id",
                        "profesional_id",
                        "descripcion",
                        "created_at"
                    ]
                },
                {
                    name: "recetas",
                    description: "Prescriptions issued by a professional. The consultation is optional.",
                    fields: [
                        "id",
                        "paciente_id",
                        "profesional_id",
                        "consulta_id",
                        "fecha_emision"
                    ]
                },
                {
                    name: "detalles_receta",
                    description: "Lines of a prescription.",
                    fields: [
                        "id",
                        "receta_id",
                        "medicamento_id",
                        "dosis",
                        "frecuencia",
                        "duracion_dias"
                    ]
                },
                {
                    name: "medicamentos",
                    description: "Medication catalog.",
                    fields: [
                        "id",
                        "nombre",
                        "nombre_generico",
                        "concentracion"
                    ]
                }
            ],
            relationships: [
                {
                    from: "expedientes",
                    to: "consultas_medicas",
                    label: "A record gathers the patient’s consultations."
                },
                {
                    from: "consultas_medicas",
                    to: "diagnosticos",
                    label: "Each diagnosis comes from a consultation."
                },
                {
                    from: "consultas_medicas",
                    to: "recetas",
                    label: "A prescription can be linked to the consultation that originated it, for the same patient and professional."
                },
                {
                    from: "recetas",
                    to: "detalles_receta",
                    label: "A prescription has several lines, which are deleted with it."
                },
                {
                    from: "medicamentos",
                    to: "detalles_receta",
                    label: "Each line points to a medication in the catalog."
                }
            ]
        },

        apiEndpoints: [
            {
                group: "Records",
                description: "Creating and editing the medical record. They require the clinica:manage permission and an active affiliation with a verified license.",
                endpoints: [
                    {
                        method: "POST",
                        path: "/api/v1/expedientes",
                        description: "Creates the record. Only one can be active per patient.",
                        access: "Personal clínico"
                    },
                    {
                        method: "PATCH",
                        path: "/api/v1/expedientes/{id}",
                        description: "Updates the record. Requires a relationship with the patient.",
                        access: "Personal clínico"
                    }
                ]
            },
            {
                group: "Consultations and diagnoses",
                description: "Consultations, clinical notes and diagnoses. They require the clinica:manage permission and an active affiliation with a verified license.",
                endpoints: [
                    {
                        method: "POST",
                        path: "/api/v1/consultas",
                        description: "Creates the consultation in the professional’s own name. Requires a relationship with the patient.",
                        access: "Personal clínico"
                    },
                    {
                        method: "POST",
                        path: "/api/v1/consultas/{id}/notas",
                        description: "Adds a clinical note. Requires a relationship with the patient.",
                        access: "Personal clínico"
                    },
                    {
                        method: "POST",
                        path: "/api/v1/consultas/{id}/diagnosticos",
                        description: "Records a diagnosis. The patient must be assigned to the professional.",
                        access: "Personal clínico"
                    },
                    {
                        method: "PATCH",
                        path: "/api/v1/diagnosticos/{id}",
                        description: "Edits a diagnosis. Only possible for 48 hours.",
                        access: "Personal clínico"
                    }
                ]
            },
            {
                group: "Prescriptions",
                description: "Issuing, editing and reading prescriptions. Issuing and editing require the clinica:manage permission and an active affiliation with a verified license.",
                endpoints: [
                    {
                        method: "POST",
                        path: "/api/v1/prescriptions",
                        description: "Issues the prescription.",
                        access: "Personal clínico"
                    },
                    {
                        method: "PATCH",
                        path: "/api/v1/prescriptions/{id}",
                        description: "Edits the prescription. Only the person who issued it, within 48 hours.",
                        access: "Personal clínico"
                    },
                    {
                        method: "GET",
                        path: "/api/v1/prescriptions/{id}/pdf",
                        description: "Exports the prescription as a PDF and leaves an audit record. It has the same authorization as reading the prescription.",
                        access: "Autenticado"
                    },
                    {
                        method: "GET",
                        path: "/api/v1/prescriptions/patient/{paciente_id}",
                        description: "A patient’s prescriptions. They are visible to the patient, a caregiver with an active relationship or clinical staff.",
                        access: "Autenticado"
                    }
                ]
            }
        ],

        challenges: [
            {
                title: "No relationship, no writing",
                problem: "A professional with the right role could write to any patient’s record.",
                solution: "A professional can only create consultations, notes, diagnoses or prescriptions, or edit a record, if they have a real appointment or consultation with that patient. The server checks it in a single place (ensure_patient_is_assigned_to_professional) and responds 403. There is one test for each kind of write: diagnosis, prescription, consultation, note, medical history and record.",
                technologies: [
                    "FastAPI",
                    "SQLAlchemy",
                    "pytest"
                ]
            },
            {
                title: "48-hour window",
                problem: "A diagnosis or a prescription should not change long after it was created.",
                solution: "It can only be edited or deleted within 48 hours of creation; after that it responds 409. A real problem: some dates were stored with a time zone and others without. The check normalizes everything to UTC before comparing. It is covered by tests.",
                technologies: [
                    "FastAPI",
                    "SQLAlchemy",
                    "pytest"
                ]
            },
            {
                title: "The prescription belongs to whoever issues it",
                problem: "A prescription tied to someone else or to another consultation would break traceability.",
                solution: "Only the professional who issued it can edit it, and nobody can issue one in another person’s name (403). A prescription linked to a consultation must be for the same patient (409) and from the same professional (403). On edit the relationship is checked again: if the only consultation that linked them is deleted, the professional loses permission.",
                technologies: [
                    "FastAPI",
                    "SQLAlchemy",
                    "pytest"
                ]
            },
            {
                title: "One active record per patient",
                problem: "Two simultaneous requests could create two active records for the same patient.",
                solution: "Besides the prior check, a partial unique index in PostgreSQL guarantees it even if two requests arrive at the same time. The integrity error is translated to 409 and the transaction is rolled back.",
                technologies: [
                    "PostgreSQL",
                    "SQLAlchemy",
                    "FastAPI"
                ]
            }
        ],
    },

    {
        ...bySlug.haven,

        architecture: {
            title: "Separation of concerns in HAVEN",
            description:
                "A monorepo brings together the astronaut app, the Apple Watch, the web view with its API and a shared package with the health rules, so the app and the web evaluate with the same logic.",
            layers: [
                {
                    name: "Astronaut app",
                    responsibility:
                        "Shows indicators, the daily routine, tests and SOS, and stores data in a local queue when there is no link.",
                    technologies: ["Expo", "Expo Router", "NativeWind", "SQLite"],
                    type: "presentation",
                },
                {
                    name: "Apple Watch",
                    responsibility:
                        "Shows live heart rate and lets the user trigger the SOS alarm.",
                    technologies: ["SwiftUI"],
                    type: "presentation",
                },
                {
                    name: "Ground view and API",
                    responsibility:
                        "Receives the crew’s packets, serves plans and rules, and displays missions, KPIs and the Orion assistant.",
                    technologies: ["Next.js", "shadcn/ui", "AI SDK"],
                    type: "application",
                },
                {
                    name: "Rules engine",
                    responsibility:
                        "Evaluates indicators against versioned thresholds and defines the logic of each countermeasure, shared by the app and the web.",
                    technologies: ["TypeScript", "Vitest"],
                    type: "domain",
                },
                {
                    name: "Persistence",
                    responsibility:
                        "Stores missions, crew, packets and plans.",
                    technologies: ["MongoDB Atlas", "Docker"],
                    type: "persistence",
                },
            ],
        },

        decisions: [
            {
                question: "What happens when the link with Earth goes down?",
                answer:
                    "The app keeps assessing health on board, stores each packet in a local queue and sends them when the connection comes back, so the crew is not left without assessment while there is no link.",
            },
            {
                question: "How do the app and the web share logic?",
                answer:
                    "The rules and thresholds live in a shared package used by both the astronaut app and the web view, so both evaluate the same way.",
            },
            {
                question: "What happens with long delays, like on Mars?",
                answer:
                    "The app calculates when Earth can respond and, if the delay is long, guides the crew to act on their own, because a response can take minutes to arrive. The web shows this in the header and in each emergency.",
            },
        ],

        gallery: [
            {
                title: "Ground view",
                image: "/images/projects/haven/ground-view.png",
                description:
                    "The ground team follows each crew member’s status, alerts and routine. Demo data.",
            },
            {
                title: "Emergencies on the Apple Watch",
                image: "/images/projects/haven/watch.png",
                description:
                    "SOS alarm and emergency screen with live heart rate. Demo data.",
            },
        ],

        lessons: [
            "A countermeasure only works if it shows up at the right moment, so each one is built into the daily routine with reminders.",
            "Designing for communication delay forces you to decide what gets resolved on board and what can wait for Earth.",
            "Preparing a demo mission for each feature made it easier to test and explain.",
        ],

        databaseModel: {
            title: "Core entities in HAVEN",
            description: "MongoDB collections. Readings are embedded in each packet and are not a collection of their own.",
            entities: [
                {
                    name: "packets",
                    description: "Packets sent by the astronaut app, routine or emergency. Unique index on id.",
                    fields: [
                        "id",
                        "type (routine / emergency)",
                        "mission",
                        "crewMember",
                        "readings",
                        "receivedAt"
                    ]
                },
                {
                    name: "missions",
                    description: "Missions. The code is unique.",
                    fields: [
                        "code",
                        "environment",
                        "day",
                        "currentDelayMin",
                        "crew"
                    ]
                },
                {
                    name: "readings",
                    description: "Readings embedded in each packet.",
                    fields: [
                        "id",
                        "indicator",
                        "value",
                        "unit",
                        "takenAt",
                        "source"
                    ]
                },
                {
                    name: "plans",
                    description: "A crew member’s medication plan. One per crew member and mission; saved with an upsert.",
                    fields: [
                        "mission + crewMember",
                        "medications"
                    ],
                    mine: true
                },
                {
                    name: "sampleResults",
                    description: "Sample results.",
                    fields: [
                        "id",
                        "mission",
                        "crewMember"
                    ]
                },
                {
                    name: "rules",
                    description: "Rule versions sent to the mission.",
                    fields: [
                        "id",
                        "mission",
                        "sentAt",
                        "appliedAt",
                        "appliedBy"
                    ]
                }
            ],
            relationships: [
                {
                    from: "missions",
                    to: "packets",
                    label: "Each packet belongs to a mission through its code."
                },
                {
                    from: "packets",
                    to: "readings",
                    label: "Each routine packet repeats the readings of the last 24 hours."
                },
                {
                    from: "missions",
                    to: "plans",
                    label: "One plan per crew member in each mission."
                },
                {
                    from: "missions",
                    to: "rules",
                    label: "The mission keeps each rule version it receives."
                }
            ]
        },

        apiEndpoints: [
            {
                group: "Telemetry and countermeasures",
                description: "Receives the crew’s packets and returns their plan. It is a hackathon demo: the API has no authentication.",
                endpoints: [
                    {
                        method: "POST",
                        path: "/api/packets",
                        description: "Receives the packets from the astronaut app. A repeated packet gets 200 with duplicate: true and its original reception time; a new one gets 201.",
                        access: "Público"
                    },
                    {
                        method: "GET",
                        path: "/api/plan",
                        description: "Returns a crew member’s medication and exercise plan.",
                        access: "Público",
                        mine: true
                    }
                ]
            }
        ],

        challenges: [
            {
                title: "Each reading counts once",
                problem: "Routine packets repeat the last 24 hours, so a reading arrives several times.",
                solution: "The store discards repeated packets with a unique index on packets.id and, if two arrive at the same time, it recovers the original after the duplicate key error. That part is by Steven Mendez. In my countermeasure aggregation (EVA, medication, samples, motion, workload and exercise) each reading is counted once by its id before evaluating.",
                technologies: [
                    "MongoDB",
                    "TypeScript"
                ]
            },
            {
                title: "A dose is not recorded twice",
                mine: true,
                problem: "Recording a dose twice, or one far from its schedule, would distort adherence.",
                solution: "The medication engine (packages/core) does not allow recording a dose that is already recorded or one too far from its schedule, and it calculates adherence from the recorded doses. It is covered by unit tests.",
                technologies: [
                    "TypeScript",
                    "Vitest"
                ]
            },
            {
                title: "The server cleans the medication plan",
                mine: true,
                problem: "A plan with unknown or repeated medications or invalid times would reach the crew as is.",
                solution: "Before saving it, the server discards unknown or repeated medications and invalid times, and limits the note to 200 characters. The plan is saved with an upsert, one per crew member and mission. It is covered by tests.",
                technologies: [
                    "Next.js",
                    "MongoDB",
                    "Vitest"
                ]
            }
        ],
    },
];

export function getProjectDetail(slug: string) {
    return projectDetails.find((p) => p.slug === slug);
}
