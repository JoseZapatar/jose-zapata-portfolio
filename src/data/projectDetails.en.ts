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
                        "Correo",
                        "PasswordHash",
                        "Activo",
                    ],
                },
                {
                    name: "Agentes",
                    description:
                        "Holds the legal information of a user who requests authorization to offer trips.",
                    fields: [
                        "AgenteId",
                        "UsuarioId",
                        "NombreLegal",
                        "NumeroCedula",
                        "NumeroLicencia",
                        "EstadoCertificacionId",
                    ],
                },
                {
                    name: "DocumentosAgente",
                    description:
                        "Records the files used to verify the agent’s identity and license.",
                    fields: [
                        "DocumentoAgenteId",
                        "AgenteId",
                        "TipoDocumento",
                        "RutaArchivo",
                        "FechaCarga",
                    ],
                },
                {
                    name: "Viajes",
                    description:
                        "Represents the packages published by certified agents.",
                    fields: [
                        "ViajeId",
                        "AgenteId",
                        "DestinoId",
                        "TipoViajeId",
                        "Titulo",
                        "Descripcion",
                        "Precio",
                        "EstadoViajeId",
                    ],
                },
                {
                    name: "Disponibilidades",
                    description:
                        "Defines the dates, seats and conditions available for each trip.",
                    fields: [
                        "DisponibilidadId",
                        "ViajeId",
                        "FechaSalida",
                        "FechaRegreso",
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
                        "PrecioTotal",
                    ],
                },
                {
                    name: "Pasajeros",
                    description:
                        "Stores the people associated with a booking.",
                    fields: [
                        "PasajeroId",
                        "ReservaId",
                        "NombreCompleto",
                        "DocumentoIdentidad",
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
                    name: "HistorialReserva",
                    description:
                        "Records every status transition made on the booking.",
                    fields: [
                        "HistorialReservaId",
                        "ReservaId",
                        "EstadoAnteriorId",
                        "EstadoNuevoId",
                        "UsuarioResponsableId",
                        "Motivo",
                        "FechaCambio",
                    ],
                },
            ],
            relationships: [
                {
                    from: "Usuarios",
                    to: "Agentes",
                    label:
                        "A user can request certification and become an authorized agent.",
                },
                {
                    from: "Agentes",
                    to: "DocumentosAgente",
                    label:
                        "Each agent can attach several supporting documents.",
                },
                {
                    from: "Agentes",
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
                    to: "Pasajeros",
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
                    to: "HistorialReserva",
                    label:
                        "Each status change creates a traceability record.",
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
                    },
                    {
                        method: "POST",
                        path: "/api/Agentes/certificacion",
                        description:
                            "Submits a request with legal name, national ID, license number and attached documents via multipart/form-data.",
                        access: "Autenticado",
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
                question: "Why React?",
                answer:
                    "It made it possible to build a modular, reusable interface, splitting navigation, forms, trip cards and booking processes into independent components.",
            },
            {
                question: "Why ASP.NET Core?",
                answer:
                    "It provides a solid foundation for building REST APIs, applying dependency injection, validation and authentication, and keeping a clear separation between controllers, services and data access.",
            },
            {
                question: "Why SQL Server?",
                answer:
                    "The system needs consistent relationships between users, trips, availability, bookings and statuses. SQL Server enforces referential integrity and supports structured queries.",
            },
            {
                question: "Why JWT?",
                answer:
                    "JWT protects the endpoints and keeps authentication decoupled between the deployed frontend and the API.",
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
                        access: "Autenticado",
                    },
                    {
                        method: "PUT",
                        path: "/api/AdoptionRequests/{id}/approve",
                        description:
                            "Approves a request, marks the pet as adopted and cancels the other related pending requests.",
                        access: "Administrador",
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
                    "I implemented a DTO layer to control the data sent and received, making it easier to evolve the model without affecting the frontend.",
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
                    "I implemented Zustand as a global store to keep the session, role and user data accessible from any module.",
                technologies: [
                    "Zustand",
                    "React",
                    "Global State",
                ],
            },

            {
                title: "Protecting the API from external access",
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
                    "Why split the frontend and backend into separate repositories?",
                answer:
                    "The split allows independent development and deployment cycles, reduces coupling and makes it easier for other clients to consume the API in the future.",
            },
            {
                question:
                    "Why use React Query to handle remote data?",
                answer:
                    "React Query centralizes queries, caching, revalidation and loading states, avoiding duplicated API-fetching logic on every page.",
            },
            {
                question:
                    "Why use Zustand alongside React Query?",
                answer:
                    "React Query handles server state, while Zustand holds global client information, mainly the session and the authenticated user’s data.",
            },
            {
                question:
                    "Why implement DTOs in the API?",
                answer:
                    "DTOs avoid exposing persistence entities directly, control the data sent and received and keep contracts with the frontend more stable.",
            },
            {
                question:
                    "Why combine JWT with an API Key?",
                answer:
                    "JWT identifies and authorizes the user, while the API Key limits which applications can consume the service. The two measures protect different levels of access.",
            },
            {
                question:
                    "Why are adoption rules validated in the backend?",
                answer:
                    "Critical validations must run in the API to prevent duplicate requests, conflicting adoptions or invalid status changes, even though the frontend also validates for the user experience.",
            },
            {
                question:
                    "Why split the controllers by module?",
                answer:
                    "Separating authentication, pets, adoptions, catalogs, recommendations and auditing makes maintenance easier and lets each module evolve with less impact on the others.",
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
                    "The app keeps assessing health on board, stores each packet in a local queue and sends them when the connection comes back.",
            },
            {
                question: "How do the app and the web share logic?",
                answer:
                    "The rules and thresholds live in a shared package used by both the astronaut app and the web view, so both evaluate the same way.",
            },
            {
                question: "What happens with long delays, like on Mars?",
                answer:
                    "The app calculates when Earth can respond and, if the delay is long, guides the crew to act on their own. The web shows this in the header and in each emergency.",
            },
            {
                question: "How do you avoid counting a reading twice?",
                answer:
                    "Each packet repeats the last 24 hours, so the web counts each reading only once.",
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
            "Data repeated across packets distorts the indicators unless each reading is counted only once.",
            "Preparing a demo mission for each feature made it easier to test and explain.",
        ],
    },
];

export function getProjectDetail(slug: string) {
    return projectDetails.find((p) => p.slug === slug);
}
