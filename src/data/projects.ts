import type { LocalizedText, MaybeLocalized } from '@/types/content'

export type ProjectIcon = 'donations' | 'restaurant' | 'cluster' | 'os' | 'automata'

export interface ProjectMetric {
  value: MaybeLocalized
  label: LocalizedText
}

export interface ApiDemoStep {
  method: string
  path: string
  body?: string
  status: number
  response: string
}

export interface CompilerDemoStep {
  command: string
  output: string[]
}

export interface ArchitectureDiagramData {
  hub: { title: string; parts: MaybeLocalized[]; highlight?: boolean }
  nodes: { title: string; caption: LocalizedText }[]
  connectorLabel: LocalizedText
}

export interface LayeredDiagramData {
  layers: { label: LocalizedText; nodes: { title: MaybeLocalized; highlight?: boolean }[] }[]
}

export interface FlowData {
  title: LocalizedText
  steps: {
    title: LocalizedText
    caption: LocalizedText
    tag?: MaybeLocalized
    highlight?: boolean
  }[]
}

export interface ProjectStage {
  period: LocalizedText
  title: LocalizedText
  items: LocalizedText[]
}

export interface ProjectCase {
  title: LocalizedText
  story: LocalizedText
  lesson?: LocalizedText
}

export interface StackGroup {
  label: LocalizedText
  items: string[]
}

export interface ProjectDetails {
  problem: LocalizedText
  role: LocalizedText
  /** Aportes concretos en forma de lista, cuando un párrafo no alcanza. */
  contributions?: LocalizedText[]
  architecture: LocalizedText
  challenges: LocalizedText[]
  decisions: LocalizedText[]
  learnings: LocalizedText
  /** Recorrido por etapas o entregas (se muestra colapsado). */
  stages?: ProjectStage[]
  /** Bugs reales y lecciones: material para entrevistas. */
  cases?: ProjectCase[]
  stackGroups?: StackGroup[]
  concepts?: LocalizedText[]
  /** Demo de terminal con requests HTTP (backends sin UI). */
  apiDemo?: ApiDemoStep[]
  /** Demo de consola: comando + líneas de salida. */
  compilerDemo?: CompilerDemoStep[]
  /** Módulo central conectado a módulos satélite. */
  architectureDiagram?: ArchitectureDiagramData
  /** Arquitectura por capas (front, servicios, datos, infraestructura). */
  layeredDiagram?: LayeredDiagramData
  /** Pasos de un flujo, con la parte propia resaltada si corresponde. */
  flow?: FlowData
}

export interface Project {
  id: string
  title: LocalizedText
  /** Materia, período y equipo, en una sola línea. */
  context?: LocalizedText
  description: LocalizedText
  technologies: string[]
  icon: ProjectIcon
  /** Ocupa el ancho completo de la grilla. */
  featured?: boolean
  metrics?: ProjectMetric[]
  /** Alcance de las métricas (por ejemplo, si incluyen aportes del equipo). */
  metricsNote?: LocalizedText
  details?: ProjectDetails
}

export const projects: Project[] = [
  {
    id: 'donatrack',
    featured: true,
    title: {
      es: 'DonaTrack: gestión y trazabilidad de donaciones',
      en: 'DonaTrack: donation management and traceability',
    },
    context: {
      es: 'Diseño de Sistemas · UTN · jun–dic 2026 · Equipo de 8 · 7 entregas',
      en: 'Systems Design · UTN · Jun–Dec 2026 · Team of 8 · 7 deliveries',
    },
    description: {
      es: 'Sistema distribuido de 7 microservicios Spring Boot que conecta personas donantes con entidades beneficiarias. Fui responsable del servicio de Donaciones, el núcleo del dominio: modelo, persistencia, API REST, mensajería, tests y observabilidad.',
      en: 'A distributed system of 7 Spring Boot microservices that connects donors with beneficiary organizations. I owned the Donations service, the core of the domain: model, persistence, REST API, messaging, tests and observability.',
    },
    technologies: [
      'Java 21',
      'Spring Boot',
      'JPA / Hibernate',
      'PostgreSQL',
      'RabbitMQ',
      'Docker',
      'Prometheus / Grafana',
      'JUnit 5',
    ],
    icon: 'donations',
    metrics: [
      { value: '7', label: { es: 'microservicios', en: 'microservices' } },
      { value: '50', label: { es: 'endpoints REST', en: 'REST endpoints' } },
      { value: '988', label: { es: 'casos de test', en: 'test cases' } },
      { value: { es: '16.000+', en: '16,000+' }, label: { es: 'líneas de Java', en: 'lines of Java' } },
    ],
    metricsNote: {
      es: 'Endpoints, tests y líneas corresponden al servicio de Donaciones e incluyen aportes de compañeros en las últimas entregas.',
      en: "Endpoints, tests and lines refer to the Donations service and include teammates' contributions in the latest deliveries.",
    },
    details: {
      problem: {
        es: 'Las personas donantes y las entidades beneficiarias (comedores, hogares, etc.) necesitan una forma ordenada de encontrarse. DonaTrack registra las donaciones, las asigna a las entidades con más necesidad, coordina la entrega con proveedores de logística y avisa a cada parte por distintos canales, siguiendo el estado de cada donación en todo el recorrido.',
        en: 'Donors and beneficiary organizations (soup kitchens, shelters, etc.) need an orderly way to find each other. DonaTrack records donations, assigns them to the organizations with the greatest need, coordinates delivery with logistics providers and notifies each party through different channels, tracking the state of every donation along the way.',
      },
      role: {
        es: 'Fui responsable del Servicio de Donaciones, el núcleo de dominio del sistema, a partir de la base que armamos entre todo el equipo en las primeras entregas: modelo, persistencia, API REST, integración con los demás servicios, tests, observabilidad y documentación de diseño. También hice las pantallas del front de mi módulo y participé en la integración del sistema completo antes de cada entrega: merges entre ramas, levantar el stack entero y revisarlo. El despliegue en Azure lo hicieron compañeros.',
        en: 'I owned the Donations service, the domain core of the system, building on the foundation the whole team set up in the first deliveries: model, persistence, REST API, integration with the other services, tests, observability and design documentation. I also built the front-end screens for my module and took part in integrating the whole system before every delivery: merging branches, bringing up the full stack and reviewing it. The Azure deployment was done by teammates.',
      },
      architecture: {
        es: '7 microservicios Spring Boot —Donaciones, Incentivos, Notificaciones, Logística, Logística externa, Broker de logística y Autenticación— más un front web con Spring MVC y Thymeleaf. Usa PostgreSQL y MongoDB, mensajería con RabbitMQ y observabilidad con Prometheus, Grafana, Loki, Zipkin y Alertmanager; todo se orquesta con Docker Compose y se desplegó en una VM de Azure detrás de un proxy HTTPS. Donaciones persiste en PostgreSQL con JPA/Hibernate y migraciones Flyway versionadas, avisa a Notificaciones e Incentivos a través de una fachada con dos transportes intercambiables por configuración (REST o AMQP) y pide los envíos al broker de logística con un cliente HTTP.',
        en: '7 Spring Boot microservices —Donations, Incentives, Notifications, Logistics, External Logistics, Logistics Broker and Authentication— plus a web front end with Spring MVC and Thymeleaf. It uses PostgreSQL and MongoDB, RabbitMQ for messaging and an observability stack with Prometheus, Grafana, Loki, Zipkin and Alertmanager; everything is orchestrated with Docker Compose and was deployed on an Azure VM behind an HTTPS proxy. Donations persists to PostgreSQL with JPA/Hibernate and versioned Flyway migrations, notifies Notifications and Incentives through a facade with two transports swappable by configuration (REST or AMQP), and requests shipments from the logistics broker through an HTTP client.',
      },
      challenges: [
        {
          es: 'Construir la red de seguridad que no existía: el módulo tenía sus tests 100% comentados y el CI corría sin verificar nada. Armé desde cero una suite automatizada en cuatro capas —modelo, servicios con dobles de prueba, validadores y controllers con @WebMvcTest— que arrancó con 439 tests; hoy el servicio tiene 988 casos y más líneas de test que de código productivo.',
          en: "Building the safety net that didn't exist: the module had 100% of its tests commented out and CI ran without verifying anything. I built an automated suite from scratch in four layers —model, services with test doubles, validators and controllers with @WebMvcTest— that started with 439 tests; today the service has 988 test cases and more lines of test code than production code.",
        },
        {
          es: 'Pasar a persistencia real con JPA/Hibernate sobre PostgreSQL sin romper nada: los 501 tests existentes siguieron pasando sin tocarlos, y lo que los dobles de prueba no podían ver apareció recién contra la base real (ver los casos más abajo).',
          en: "Moving to real persistence with JPA/Hibernate on PostgreSQL without breaking anything: the 501 existing tests kept passing untouched, and what test doubles couldn't see only showed up against the real database (see the cases below).",
        },
        {
          es: 'Llevar la verificación más allá de mi servicio: agregué tests de carga de contexto en los demás servicios y tests de persistencia en Incentivos y Notificaciones, que destaparon fallas reales que nadie había notado.',
          en: 'Taking verification beyond my own service: I added context-loading tests to the other services and persistence tests to Incentives and Notifications, which uncovered real failures nobody had noticed.',
        },
        {
          es: 'Hacer observable y resiliente un sistema de varios contenedores: métricas propias en Prometheus, tablero en Grafana, trazas distribuidas en Zipkin, logs en Loki, healthchecks de liveness y readiness separados, reinicio automático de contenedores colgados y reglas de alerta.',
          en: 'Making a multi-container system observable and resilient: custom Prometheus metrics, a Grafana dashboard, distributed tracing in Zipkin, logs in Loki, separate liveness and readiness health checks, automatic restart of hung containers and alert rules.',
        },
      ],
      decisions: [
        {
          es: 'Patrón State persistido por nombre: el estado de la donación y del donante se guarda como texto y se rehidrata en @PostLoad, así las reglas de transición siguen viviendo en cada clase de estado en lugar de un switch sobre un enum.',
          en: 'State pattern persisted by name: the state of each donation and donor is stored as text and rehydrated in @PostLoad, so transition rules keep living in each state class instead of a switch over an enum.',
        },
        {
          es: 'Herencia JPA elegida caso por caso: SINGLE_TABLE para Bien y MedioDeContacto, porque las subclases casi no agregan campos; JOINED para PersonaDonante y Necesidad, porque tienen datos propios y una tabla única permitiría estados imposibles.',
          en: 'JPA inheritance chosen case by case: SINGLE_TABLE for Bien and MedioDeContacto, since the subclasses barely add fields; JOINED for PersonaDonante and Necesidad, since they have their own data and a single table would allow impossible states.',
        },
        {
          es: 'Mensajería detrás de una fachada con dos transportes intercambiables por configuración (REST o AMQP), verificada de punta a punta contra un RabbitMQ real.',
          en: 'Messaging behind a facade with two transports swappable by configuration (REST or AMQP), verified end to end against a real RabbitMQ.',
        },
        {
          es: 'Un cliente HTTP hacia el broker de logística que sí propaga los errores: si el envío no sale, la donación no se marca como lista.',
          en: "An HTTP client to the logistics broker that does propagate errors: if the shipment fails, the donation isn't marked as ready.",
        },
        {
          es: 'El proceso nocturno calcula rankings de entidades candidatas pero no asigna solo: la persona administradora confirma el destino, como pide el enunciado.',
          en: "The nightly job ranks candidate organizations but doesn't assign on its own: an administrator confirms the destination, as the requirements ask.",
        },
        {
          es: 'Convenciones de test explícitas: JUnit 5 y AssertJ, @Nested por comportamiento, @DisplayName en español y un comentario con el porqué de cada caso, atado al enunciado.',
          en: 'Explicit test conventions: JUnit 5 and AssertJ, @Nested per behavior, @DisplayName in Spanish and a comment explaining why each case exists, tied to the requirements.',
        },
      ],
      learnings: {
        es: 'Que un test esté en verde no significa que el sistema funcione: los dobles de prueba no prueban la persistencia, ningún test levantaba el contexto de Spring y varios bugs aparecieron recién contra infraestructura real. Aprendí a probar en cada capa y también de punta a punta, a confirmar de qué lado vive cada pieza de integración antes de construirla y a sostener la calidad de un servicio mientras el sistema crece alrededor.',
        en: "A green test doesn't mean the system works: test doubles don't prove persistence, no test loaded the Spring context, and several bugs only appeared against real infrastructure. I learned to test at every layer and end to end, to confirm which side each integration piece lives on before building it, and to keep a service's quality up while the system grows around it.",
      },
      stages: [
        {
          period: { es: 'Jun – Ago', en: 'Jun – Aug' },
          title: { es: 'Entregas 1 a 3', en: 'Deliveries 1–3' },
          items: [
            {
              es: 'Completé el CRUD de personas donantes, donaciones y entidades beneficiarias y el primer algoritmo de asignación (matchmaking) donación → entidad, sobre la base que arrancamos entre todo el equipo.',
              en: 'Completed the CRUD for donors, donations and beneficiary organizations and the first donation → organization matchmaking algorithm, on top of the foundation the whole team had started.',
            },
            {
              es: 'Integración inicial con Notificaciones.',
              en: 'Initial integration with Notifications.',
            },
            {
              es: 'Unifiqué el despliegue de todo el sistema en un único docker-compose y documenté las APIs con Swagger/OpenAPI.',
              en: "Unified the whole system's deployment into a single docker-compose and documented the APIs with Swagger/OpenAPI.",
            },
            {
              es: 'Diagramas UML de modelo y de servicios en PlantUML, y alineé el código con los diagramas corregidos.',
              en: 'UML model and service diagrams in PlantUML, and aligned the code with the corrected diagrams.',
            },
          ],
        },
        {
          period: { es: 'Septiembre', en: 'September' },
          title: { es: 'Calidad', en: 'Quality' },
          items: [
            {
              es: 'El módulo tenía sus tests 100% comentados: el CI corría sin verificar nada.',
              en: 'The module had 100% of its tests commented out: CI was running without verifying anything.',
            },
            {
              es: 'Construí desde cero la suite automatizada (439 tests en el primer paso) en cuatro capas: modelo, servicios con dobles de prueba, validadores y controllers con @WebMvcTest.',
              en: 'Built the automated suite from scratch (439 tests in the first pass) in four layers: model, services with test doubles, validators and controllers with @WebMvcTest.',
            },
            {
              es: 'Con el tiempo la suite creció hasta cerca de 1.000 casos.',
              en: 'Over time the suite grew to almost 1,000 cases.',
            },
          ],
        },
        {
          period: { es: 'Octubre', en: 'October' },
          title: {
            es: 'Entrega 4: persistencia, mensajería y broker',
            en: 'Delivery 4: persistence, messaging and broker',
          },
          items: [
            {
              es: 'Persistencia relacional con JPA/Hibernate sobre PostgreSQL (H2 en tests), con objetos de valor como @Embeddable (Subcategoría, Dirección, Localidad, Provincia); los 501 tests existentes siguieron pasando sin tocarlos.',
              en: 'Relational persistence with JPA/Hibernate on PostgreSQL (H2 in tests), with value objects as @Embeddable (Subcategoría, Dirección, Localidad, Provincia); the 501 existing tests kept passing untouched.',
            },
            {
              es: 'Mensajería con RabbitMQ hacia Notificaciones e Incentivos, verificada de punta a punta contra un broker real.',
              en: 'Messaging with RabbitMQ to Notifications and Incentives, verified end to end against a real broker.',
            },
            {
              es: 'Integración con logística: reemplacé el broker que había construido dentro de Donaciones por un cliente HTTP al servicio de broker, que elige entre proveedores y hace fallback si uno está caído.',
              en: 'Logistics integration: replaced the broker I had built inside Donations with an HTTP client to the broker service, which picks among providers and falls back if one is down.',
            },
            {
              es: 'Reintentos de entregas fallidas (ENTREGA_FALLIDA → EN_TRASLADO).',
              en: 'Retries for failed deliveries (ENTREGA_FALLIDA → EN_TRASLADO).',
            },
            {
              es: 'Tests de carga de contexto en los demás servicios y de persistencia en Incentivos y Notificaciones.',
              en: 'Context-loading tests in the other services and persistence tests in Incentives and Notifications.',
            },
            {
              es: 'Primer stack completo verificado en Docker: 8 contenedores sin errores, con datos que sobreviven a reinicios.',
              en: 'First full stack verified in Docker: 8 containers with no errors and data that survives restarts.',
            },
          ],
        },
        {
          period: { es: 'Entrega 5', en: 'Delivery 5' },
          title: { es: 'Revisión general final del equipo', en: 'Final team-wide review' },
          items: [],
        },
        {
          period: { es: 'Noviembre', en: 'November' },
          title: {
            es: 'Entrega 6: API para el front y pantallas',
            en: 'Delivery 6: API for the front end and screens',
          },
          items: [
            {
              es: 'Back: filtros por email en donantes y entidades, filtro por rango de fechas en donaciones, reparación de migraciones Flyway sobre bases creadas en entregas anteriores y timeout configurable hacia el broker.',
              en: 'Back end: email filters for donors and organizations, a date-range filter for donations, a fix for Flyway migrations on databases created in earlier deliveries, and a configurable timeout to the broker.',
            },
            {
              es: 'Front: lectura paginada y pantallas de administración de donaciones, donantes y entidades.',
              en: 'Front end: paginated reads and admin screens for donations, donors and organizations.',
            },
          ],
        },
        {
          period: { es: 'Diciembre', en: 'December' },
          title: {
            es: 'Entrega 7: observabilidad, resiliencia y seguridad',
            en: 'Delivery 7: observability, resilience and security',
          },
          items: [
            {
              es: 'Métricas propias del servicio en Prometheus, tablero en Grafana, trazas distribuidas en Zipkin y logs centralizados en Loki.',
              en: 'Custom service metrics in Prometheus, a Grafana dashboard, distributed traces in Zipkin and centralized logs in Loki.',
            },
            {
              es: 'Healthchecks (liveness y readiness separados), reinicio automático de contenedores colgados (autoheal) y reglas de alerta.',
              en: 'Health checks (separate liveness and readiness), automatic restart of hung containers (autoheal) and alert rules.',
            },
            {
              es: 'Límite de solicitudes por IP y por cuenta autenticada, y autenticación entre servicios por clave en el endpoint que recibe eventos del broker.',
              en: 'Rate limiting per IP and per authenticated account, and key-based service-to-service authentication on the endpoint that receives broker events.',
            },
            {
              es: 'Colección Postman del servicio: 69 de 69 casos OK.',
              en: "The service's Postman collection: 69 out of 69 cases passing.",
            },
            {
              es: 'Diagramas de componentes y de despliegue de Donaciones.',
              en: 'Component and deployment diagrams for Donations.',
            },
          ],
        },
        {
          period: { es: 'Diciembre', en: 'December' },
          title: { es: 'Correcciones finales', en: 'Final fixes' },
          items: [
            {
              es: 'Unidades válidas por categoría de bien, filtro por categoría, endpoint público de categorías y formularios del front que recuerdan lo cargado (back y front).',
              en: 'Valid units per goods category, a category filter, a public categories endpoint and front-end forms that remember what was entered (back and front end).',
            },
            {
              es: 'Puesta al día de los diagramas de Donaciones (modelo, servicios, DER, componentes y despliegue) junto al equipo, con justificación escrita de cada decisión y reorganizados en vistas por tema porque los diagramas completos costaban de leer.',
              en: 'Brought the Donations diagrams (model, services, ER, components and deployment) up to date together with the team, with a written justification for each decision, reorganized into topic views because the full diagrams were hard to read.',
            },
          ],
        },
      ],
      cases: [
        {
          title: { es: 'Cambios que se perdían en silencio', en: 'Changes that were silently lost' },
          story: {
            es: 'Al pasar a JPA, 8 operaciones modificaban entidades fuera de una transacción y el cambio no se guardaba. Los 501 tests no lo detectaban porque simulaban el repositorio: apareció recién contra PostgreSQL real. Lo corregí, agregué tests que verifican el guardado en cada operación y moví a la entidad una regla de dominio que estaba en el repositorio.',
            en: "When moving to JPA, 8 operations modified entities outside a transaction and the change was never saved. The 501 tests didn't catch it because they faked the repository: it only showed up against real PostgreSQL. I fixed it, added tests that verify the save in every operation, and moved a domain rule that lived in the repository into the entity.",
          },
          lesson: {
            es: 'Un test con repositorio simulado nunca prueba que algo se persista.',
            en: 'A test with a faked repository never proves that anything gets persisted.',
          },
        },
        {
          title: {
            es: 'Un servicio que respondía 201 pero no guardaba nada',
            en: 'A service that returned 201 but saved nothing',
          },
          story: {
            es: 'Incentivos devolvía 201 pero la base quedaba vacía: la clase tenía dos constructores sin @Autowired y Spring elegía el del modo en memoria. Lo encontré escribiendo tests de persistencia para todo el sistema.',
            en: 'Incentives returned 201 but the database stayed empty: the class had two constructors without @Autowired and Spring picked the in-memory one. I found it while writing persistence tests for the whole system.',
          },
          lesson: {
            es: 'Con más de un constructor, Spring tiene que saber explícitamente cuál usar.',
            en: 'With more than one constructor, Spring has to be told explicitly which one to use.',
          },
        },
        {
          title: { es: 'Dos servicios que no arrancaban', en: "Two services that wouldn't start" },
          story: {
            es: 'Dos servicios no podían arrancar y nadie lo había notado, porque ningún test levantaba el contexto de Spring. Agregué tests de carga de contexto a cada servicio.',
            en: "Two services couldn't start and nobody had noticed, because no test ever loaded the Spring context. I added context-loading tests to every service.",
          },
          lesson: {
            es: 'Si ningún test levanta la aplicación, puede estar rota sin que nadie se entere.',
            en: 'If no test boots the application, it can be broken without anyone knowing.',
          },
        },
        {
          title: {
            es: 'Bugs que solo aparecieron con datos reales',
            en: 'Bugs that only showed up with real data',
          },
          story: {
            es: 'Al probar contra infraestructura real aparecieron, entre otros: un @Embedded que Hibernate devolvía null cuando todas sus columnas estaban vacías; un canal de notificación (Discord) sin mapear que explotaba al leer; un id asignado a mano sobre un campo autogenerado; la falta del conversor JSON en la configuración de RabbitMQ, que impedía leer mensajes de otro servicio; y un healthcheck de RabbitMQ que daba "sano" antes de aceptar conexiones.',
            en: 'Testing against real infrastructure surfaced, among others: an @Embedded that Hibernate returned as null when all its columns were empty; an unmapped notification channel (Discord) that blew up on read; an id assigned by hand on an auto-generated field; a missing JSON converter in the RabbitMQ configuration that prevented reading another service\'s messages; and a RabbitMQ health check that reported "healthy" before it accepted connections.',
          },
        },
        {
          title: {
            es: 'Rehacer una pieza por un supuesto de arquitectura',
            en: 'Redoing a piece because of an architecture assumption',
          },
          story: {
            es: 'Construí el broker de logística dentro de Donaciones. Al confirmar la arquitectura con el equipo de logística vi que era un servicio aparte: había detectado la ambigüedad pero avancé igual, y tuve que rehacer la fase reemplazándolo por un cliente HTTP.',
            en: 'I built the logistics broker inside Donations. When I confirmed the architecture with the logistics team, I saw it was a separate service: I had spotted the ambiguity but moved ahead anyway, and had to redo the phase, replacing it with an HTTP client.',
          },
          lesson: {
            es: 'Confirmar de qué lado vive cada pieza de integración antes de construirla.',
            en: 'Confirm which side each integration piece lives on before building it.',
          },
        },
        {
          title: { es: 'Alcance y trabajo en equipo', en: 'Scope and teamwork' },
          story: {
            es: 'Cada integrante era dueño de su servicio. Mi foco fue Donaciones y lo que lo configura, y además participé en integrar las ramas de todos y en revisar el stack completo antes de cada entrega.',
            en: "Each team member owned their service. My focus was Donations and what configures it, and I also helped merge everyone's branches and review the full stack before every delivery.",
          },
        },
      ],
      stackGroups: [
        {
          label: { es: 'Lenguaje y frameworks', en: 'Language & frameworks' },
          items: [
            'Java 21',
            'Spring Boot 3',
            'Spring Data JPA',
            'Spring AMQP',
            'Actuator',
            'Hibernate',
            'Spring MVC',
            'Thymeleaf',
          ],
        },
        {
          label: { es: 'Datos y mensajería', en: 'Data & messaging' },
          items: ['PostgreSQL', 'Flyway', 'H2', 'RabbitMQ'],
        },
        {
          label: { es: 'DevOps y observabilidad', en: 'DevOps & observability' },
          items: ['Docker', 'Docker Compose', 'Prometheus', 'Grafana', 'Loki', 'Zipkin', 'Micrometer'],
        },
        {
          label: { es: 'Testing', en: 'Testing' },
          items: ['JUnit 5', 'AssertJ', 'Mockito', '@WebMvcTest', 'Postman'],
        },
        {
          label: { es: 'Herramientas', en: 'Tools' },
          items: ['Git / GitHub', 'Maven', 'Swagger / OpenAPI', 'PlantUML', 'IntelliJ IDEA'],
        },
      ],
      concepts: [
        { es: 'Arquitectura de microservicios', en: 'Microservices architecture' },
        { es: 'APIs REST', en: 'REST APIs' },
        { es: 'Mensajería asíncrona', en: 'Asynchronous messaging' },
        {
          es: 'Patrones State, Strategy y Facade/Adapter',
          en: 'State, Strategy and Facade/Adapter patterns',
        },
        { es: 'UML y DER con PlantUML', en: 'UML and ER diagrams with PlantUML' },
      ],
      layeredDiagram: {
        layers: [
          {
            label: { es: 'Front', en: 'Front end' },
            nodes: [
              {
                title: {
                  es: 'Front web (Spring MVC + Thymeleaf)',
                  en: 'Web front end (Spring MVC + Thymeleaf)',
                },
              },
            ],
          },
          {
            label: { es: 'Microservicios Spring Boot', en: 'Spring Boot microservices' },
            nodes: [
              { title: { es: 'Donaciones', en: 'Donations' }, highlight: true },
              { title: { es: 'Incentivos', en: 'Incentives' } },
              { title: { es: 'Notificaciones', en: 'Notifications' } },
              { title: { es: 'Logística', en: 'Logistics' } },
              { title: { es: 'Logística externa', en: 'External logistics' } },
              { title: { es: 'Broker de logística', en: 'Logistics broker' } },
              { title: { es: 'Autenticación', en: 'Authentication' } },
            ],
          },
          {
            label: { es: 'Datos y mensajería', en: 'Data & messaging' },
            nodes: [{ title: 'PostgreSQL' }, { title: 'MongoDB' }, { title: 'RabbitMQ' }],
          },
          {
            label: { es: 'Observabilidad', en: 'Observability' },
            nodes: [
              { title: 'Prometheus' },
              { title: 'Grafana' },
              { title: 'Loki' },
              { title: 'Zipkin' },
              { title: 'Alertmanager' },
            ],
          },
          {
            label: { es: 'Despliegue', en: 'Deployment' },
            nodes: [
              { title: 'Docker Compose' },
              { title: { es: 'VM de Azure', en: 'Azure VM' } },
              { title: { es: 'Proxy HTTPS', en: 'HTTPS proxy' } },
            ],
          },
        ],
      },
      flow: {
        title: { es: 'Recorrido de una donación', en: "A donation's journey" },
        steps: [
          {
            title: { es: 'Registro', en: 'Registration' },
            tag: { es: 'Donaciones', en: 'Donations' },
            caption: {
              es: 'La donación queda registrada y su estado se sigue con el patrón State.',
              en: 'The donation is recorded and its state is tracked with the State pattern.',
            },
          },
          {
            title: { es: 'Ranking nocturno', en: 'Nightly ranking' },
            tag: { es: 'Donaciones', en: 'Donations' },
            caption: {
              es: 'Un proceso programado calcula las entidades candidatas con más necesidad.',
              en: 'A scheduled job ranks the candidate organizations with the greatest need.',
            },
          },
          {
            title: { es: 'Confirmación del destino', en: 'Destination confirmed' },
            tag: { es: 'Donaciones', en: 'Donations' },
            caption: {
              es: 'La persona administradora elige el destino: el sistema propone, no asigna solo.',
              en: "An administrator picks the destination: the system suggests, it doesn't assign on its own.",
            },
          },
          {
            title: { es: 'Pedido de envío', en: 'Shipping request' },
            tag: { es: 'Broker de logística', en: 'Logistics broker' },
            caption: {
              es: 'Donaciones llama al broker por HTTP; si el envío no sale, la donación no se marca como lista.',
              en: "Donations calls the broker over HTTP; if the shipment fails, the donation isn't marked as ready.",
            },
          },
          {
            title: { es: 'Elección de proveedor', en: 'Provider selection' },
            tag: { es: 'Broker de logística', en: 'Logistics broker' },
            caption: {
              es: 'El broker elige entre proveedores de logística y hace fallback si uno está caído.',
              en: 'The broker chooses among logistics providers and falls back if one is down.',
            },
          },
          {
            title: { es: 'Entrega y reintentos', en: 'Delivery and retries' },
            tag: { es: 'Donaciones', en: 'Donations' },
            caption: {
              es: 'Si la entrega falla pasa a ENTREGA_FALLIDA y se puede reintentar (→ EN_TRASLADO).',
              en: 'If delivery fails it moves to ENTREGA_FALLIDA and can be retried (→ EN_TRASLADO).',
            },
          },
          {
            title: { es: 'Avisos a cada parte', en: 'Notifying every party' },
            tag: { es: 'Notificaciones · Incentivos', en: 'Notifications · Incentives' },
            caption: {
              es: 'A lo largo del recorrido, Donaciones avisa por mensajería (RabbitMQ o REST, según configuración).',
              en: 'Throughout the journey, Donations sends updates via messaging (RabbitMQ or REST, depending on configuration).',
            },
          },
        ],
      },
    },
  },
  {
    id: 'restaurant',
    title: {
      es: 'Sistema de Gestión para Restaurante',
      en: 'Restaurant Management System',
    },
    description: {
      es: 'Migración de un POS de escritorio (JavaFX/SQLite) a una API REST con Spring Boot y JPA, preservando toda la lógica de negocio original.',
      en: 'Migration of a desktop POS (JavaFX/SQLite) to a Spring Boot + JPA REST API, preserving all the original business logic.',
    },
    technologies: ['Java', 'Spring Boot', 'JPA / Hibernate', 'H2', 'JUnit 5', 'Mockito'],
    icon: 'restaurant',
    metrics: [
      { value: '39', label: { es: 'endpoints REST', en: 'REST endpoints' } },
      { value: '7', label: { es: 'entidades JPA', en: 'JPA entities' } },
      { value: '11', label: { es: 'tests unitarios', en: 'unit tests' } },
    ],
    details: {
      problem: {
        es: 'El restaurante gestionaba las comandas con una app de escritorio en JavaFX conectada directamente a SQLite: cualquier cambio de lógica implicaba tocar la interfaz y el acceso a datos al mismo tiempo, y no había forma de probarla de manera automática. La migré a una API REST para separar la lógica de negocio de la interfaz, permitir que cualquier cliente la consuma (web, mobile, otro sistema) y poder testearla de verdad.',
        en: 'The restaurant managed orders with a JavaFX desktop app wired directly to SQLite: any logic change meant touching the UI and the data access at the same time, with no way to test it automatically. I migrated it to a REST API to separate business logic from the interface, let any client consume it (web, mobile, another system), and make it properly testable.',
      },
      role: {
        es: 'Diseñé e implementé toda la migración en solitario: modelado de entidades, lógica de negocio en la capa de servicios, controllers REST, manejo global de errores y la suite de tests.',
        en: 'I designed and implemented the entire migration solo: entity modeling, business logic in the service layer, REST controllers, global error handling, and the test suite.',
      },
      architecture: {
        es: 'Arquitectura en capas clásica — Controller → Service → Repository → Entity — con DTOs propios para validar cada request (@Valid) y una jerarquía de excepciones de negocio (PosException, RecursoNoEncontradoException) capturada por un @RestControllerAdvice central que siempre devuelve el mismo formato de error JSON.',
        en: 'Classic layered architecture — Controller → Service → Repository → Entity — with dedicated DTOs validating each request (@Valid) and a business exception hierarchy (PosException, RecursoNoEncontradoException) caught by a central @RestControllerAdvice that always returns the same JSON error shape.',
      },
      challenges: [
        {
          es: 'Modelar la subdivisión de mesas (la mesa "5" puede partirse en "5a", "5b", "5c" y volver a unirse) con una relación auto-referenciada en JPA, sin duplicar mesas ni perder pedidos activos en el camino.',
          en: 'Modeling table subdivision (table "5" can split into "5a", "5b", "5c" and merge back) with a self-referencing JPA relationship, without duplicating tables or losing active orders along the way.',
        },
        {
          es: 'Migrar la máquina de estados de Mesa, Pedido y Presupuesto (reglas como "no se puede subdividir una mesa ocupada") preservando exactamente la misma lógica de negocio que la versión JavaFX original, ahora con Spring gestionando las transacciones.',
          en: 'Migrating the Mesa, Pedido and Presupuesto state machines (rules like "an occupied table can\'t be subdivided") while preserving the exact same business logic as the original JavaFX version, now with Spring managing transactions.',
        },
        {
          es: 'Diseñar el flujo Presupuesto → Pedido: un presupuesto puede convertirse en un pedido real sin perder sus items, cambiando de estado sin duplicar estructuras.',
          en: 'Designing the Presupuesto → Pedido (quote-to-order) flow: a quote can become a real order without losing its items, changing state without duplicating structures.',
        },
      ],
      decisions: [
        {
          es: 'H2 en modo archivo en vez de pedir un MySQL o Postgres externo: el proyecto corre con "mvn spring-boot:run" sin instalar nada más.',
          en: 'File-based H2 instead of requiring an external MySQL or Postgres: the project runs with "mvn spring-boot:run" with nothing else to install.',
        },
        {
          es: 'Excepciones de negocio propias en vez de devolver null o booleanos: cada regla rota lanza una excepción específica que el GlobalExceptionHandler traduce a un JSON consistente con el código HTTP correcto (400 para reglas de negocio, 404 para recursos).',
          en: 'Custom business exceptions instead of returning null or booleans: every broken rule throws a specific exception that GlobalExceptionHandler translates into a consistent JSON body with the right HTTP status (400 for business rules, 404 for missing resources).',
        },
        {
          es: 'Tests con Mockito mockeando los repositorios, enfocados en la lógica de negocio de los services: no dependen de una base de datos real y corren en milisegundos.',
          en: "Tests use Mockito to mock repositories, focused on the services' business logic: they don't depend on a real database and run in milliseconds.",
        },
      ],
      learnings: {
        es: 'Fue el primer proyecto donde apliqué JPA/Hibernate y testing con Mockito en profundidad — pasar de JDBC manual a un ORM cambia por completo cómo pensás el modelado de relaciones y las transacciones.',
        en: 'This was the first project where I applied JPA/Hibernate and Mockito-based testing in depth — moving from manual JDBC to an ORM completely changes how you think about modeling relationships and transactions.',
      },
      apiDemo: [
        {
          method: 'POST',
          path: '/api/pedidos',
          body: '{"idMesa": 3}',
          status: 201,
          response: 'Pedido #14 creado (ABIERTO)',
        },
        {
          method: 'POST',
          path: '/api/pedidos/14/items',
          body: '{"idProducto": 5, "cantidad": 2}',
          status: 200,
          response: 'Pizza Margherita x2 · Total: $2400.00',
        },
        {
          method: 'POST',
          path: '/api/mesas/5/subdividir',
          body: '{"cantidadSubdivisiones": 3}',
          status: 200,
          response: 'Mesa 5 → [5a, 5b, 5c] (SUBDIVIDIDA)',
        },
        {
          method: 'GET',
          path: '/api/reportes/exportar-pdf?fecha=2024-05-26',
          status: 200,
          response: 'reporte-2024-05-26.pdf generado',
        },
      ],
    },
  },
  {
    id: 'entrenados',
    title: {
      es: 'EntrenadOS: simulador distribuido de un sistema operativo',
      en: 'EntrenadOS: a distributed operating system simulator',
    },
    context: {
      es: 'Sistemas Operativos · UTN FRBA · 2º cuatrimestre 2026 · Equipo de 5',
      en: 'Operating Systems · UTN FRBA · 2nd semester 2026 · Team of 5',
    },
    description: {
      es: 'Simulación de un cluster para entrenar modelos de IA, armada como 4 procesos en C que se comunican por sockets TCP. Desarrollé el módulo Planificador: planificación de largo plazo, syscalls, servicios de E/S y checkpoints.',
      en: 'A simulated cluster for training AI models, built as 4 C processes communicating over TCP sockets. I developed the Scheduler module: long-term scheduling, syscalls, I/O services and checkpoints.',
    },
    technologies: ['C', 'pthreads', 'Sockets TCP', 'so-commons-library', 'Valgrind', 'Make'],
    icon: 'cluster',
    metrics: [
      { value: '4', label: { es: 'procesos distribuidos', en: 'distributed processes' } },
      { value: '3', label: { es: 'servicios de E/S concurrentes', en: 'concurrent I/O services' } },
      {
        value: '3',
        label: { es: 'algoritmos de corto plazo integrados', en: 'short-term algorithms integrated' },
      },
    ],
    details: {
      problem: {
        es: 'Simular un cluster para entrenar modelos de IA como lo haría un sistema operativo: Jobs que se admiten, se planifican y se ejecutan en Cores, usan memoria virtual y guardan checkpoints en un filesystem propio. Todo repartido en 4 procesos independientes que se coordinan por sockets TCP.',
        en: 'Simulating a cluster for training AI models the way an operating system would run it: Jobs that get admitted, scheduled and executed on Cores, use virtual memory and save checkpoints to their own filesystem. All of it split across 4 independent processes that coordinate over TCP sockets.',
      },
      role: {
        es: 'Desarrollé el módulo Planificador dentro de un equipo de 5: la planificación de largo plazo, las syscalls de los Jobs, los servicios de E/S y los checkpoints. Además lo integré con la planificación de corto plazo, el manejo de page faults y el servidor multihilo de Cores, que hizo un compañero.',
        en: 'I developed the Scheduler module (Planificador) in a team of 5: long-term scheduling, Job syscalls, I/O services and checkpoints. I also integrated it with short-term scheduling, page fault handling and the multithreaded Core server, built by a teammate.',
      },
      contributions: [
        {
          es: 'Planificación de largo plazo: creación de Jobs, admisión FIFO de NEW a READY limitada por el grado de multiprogramación (con semáforos) y finalización con liberación de recursos y cálculo de estadísticas por Job.',
          en: 'Long-term scheduling: Job creation, FIFO admission from NEW to READY bounded by the degree of multiprogramming (with semaphores), and termination with resource release and per-Job statistics.',
        },
        {
          es: 'Syscalls de Jobs: EXIT e INIT_JOB, que crea un Job nuevo sin bloquear al que la pide.',
          en: 'Job syscalls: EXIT and INIT_JOB, which creates a new Job without blocking the one that requests it.',
        },
        {
          es: 'Servicios de E/S —Loader, Labeler y Logger—, cada uno con su cola FIFO y su hilo; bloquean al Job mientras leen y escriben su memoria en la Placa.',
          en: 'I/O services —Loader, Labeler and Logger—, each with its own FIFO queue and thread; they block the Job while reading and writing its memory on the Placa (the memory process).',
        },
        {
          es: 'Checkpoints: guardar, cargar y borrar el estado de un Job en el Storage, con reconexión automática si el Storage se cae.',
          en: "Checkpoints: saving, loading and deleting a Job's state on the Storage, with automatic reconnection if the Storage goes down.",
        },
        {
          es: 'Integración con la planificación de corto plazo (FIFO, RR y HRRN), los page faults y el servidor multihilo de Cores, que hizo un compañero.',
          en: 'Integration with short-term scheduling (FIFO, RR and HRRN), page faults and the multithreaded Core server, built by a teammate.',
        },
      ],
      architecture: {
        es: '4 procesos en C que corren por separado y se comunican por sockets TCP con una serialización binaria propia. El Planificador administra la cola de Jobs y decide cuál corre y en qué Core. El Core es la CPU: ciclo Fetch-Decode-Execute-Check Interrupt con MMU. La Placa es la memoria: paginación bajo demanda, swap (Offload) y reemplazo LRU o Clock modificado. El Storage es un filesystem tipo FAT32 con journaling que guarda los checkpoints de los Jobs.',
        en: "4 C processes that run separately and communicate over TCP sockets with a custom binary serialization. The Planificador (scheduler) manages the Job queue and decides which Job runs and on which Core. The Core is the CPU: a Fetch-Decode-Execute-Check Interrupt cycle with an MMU. The Placa is the memory: demand paging, swap (Offload) and LRU or modified Clock replacement. The Storage is a FAT32-style filesystem with journaling that keeps the Jobs' checkpoints.",
      },
      challenges: [
        {
          es: 'Coordinar varios hilos sobre estado compartido: cada servicio de E/S consume su propia cola FIFO en un hilo aparte (productor-consumidor) y la admisión a READY está acotada por el grado de multiprogramación con semáforos, con mutex y variables de condición cuidando las colas compartidas.',
          en: 'Coordinating several threads over shared state: each I/O service consumes its own FIFO queue on a separate thread (producer-consumer) and admission to READY is bounded by the degree of multiprogramming with semaphores, with mutexes and condition variables guarding the shared queues.',
        },
        {
          es: 'Que INIT_JOB cree un Job nuevo sin bloquear al Job que la invoca, manteniendo consistente el ciclo de vida de los dos.',
          en: 'Making INIT_JOB create a new Job without blocking the Job that invokes it, while keeping both lifecycles consistent.',
        },
        {
          es: 'Tolerar la caída del Storage: las operaciones de checkpoint (guardar, cargar y borrar) se reconectan automáticamente.',
          en: 'Tolerating a Storage crash: checkpoint operations (save, load and delete) reconnect automatically.',
        },
        {
          es: 'Integrar el Planificador con piezas de un compañero —planificación de corto plazo (FIFO, RR y HRRN), page faults y servidor multihilo de Cores— respetando el modelo de 5 estados de los Jobs.',
          en: "Integrating the scheduler with a teammate's pieces —short-term scheduling (FIFO, RR and HRRN), page faults and the multithreaded Core server— while respecting the Jobs' 5-state model.",
        },
      ],
      decisions: [
        {
          es: 'Un hilo y una cola FIFO por cada servicio de E/S: solo se bloquea el Job que pidió el servicio, mientras se lee o escribe su memoria en la Placa.',
          en: 'One thread and one FIFO queue per I/O service: only the Job that requested the service is blocked, while its memory is read or written on the Placa.',
        },
        {
          es: 'Admisión de NEW a READY en orden FIFO, con semáforos que representan el grado de multiprogramación.',
          en: 'FIFO admission from NEW to READY, with semaphores representing the degree of multiprogramming.',
        },
        {
          es: 'INIT_JOB como syscall no bloqueante: el Job que la pide sigue su curso mientras se crea el nuevo.',
          en: 'INIT_JOB as a non-blocking syscall: the requesting Job keeps going while the new one is created.',
        },
        {
          es: 'Reconexión automática con el Storage en las operaciones de checkpoint.',
          en: 'Automatic reconnection to the Storage in checkpoint operations.',
        },
      ],
      learnings: {
        es: 'Llevar la teoría de sistemas operativos a código que corre de verdad: concurrencia con hilos, semáforos, mutex y variables de condición en C, y pensar mi módulo en función del contrato con los procesos que construyeron otros.',
        en: 'Turning operating systems theory into code that actually runs: concurrency with threads, semaphores, mutexes and condition variables in C, and designing my module around its contract with the processes others built.',
      },
      stackGroups: [
        {
          label: { es: 'Stack', en: 'Stack' },
          items: ['C', 'pthreads', 'Sockets TCP', 'so-commons-library', 'Valgrind', 'Make', 'Git'],
        },
      ],
      concepts: [
        { es: 'Planificación de procesos', en: 'Process scheduling' },
        { es: 'Modelo de 5 estados', en: '5-state process model' },
        { es: 'Concurrencia con hilos', en: 'Multithreaded concurrency' },
        {
          es: 'Semáforos, mutex y variables de condición',
          en: 'Semaphores, mutexes and condition variables',
        },
        { es: 'Productor-consumidor', en: 'Producer-consumer' },
        { es: 'Memoria virtual y page locking', en: 'Virtual memory and page locking' },
        { es: 'Sistemas de archivos', en: 'File systems' },
        { es: 'Serialización binaria propia', en: 'Custom binary serialization' },
      ],
      architectureDiagram: {
        hub: {
          title: 'Planificador',
          parts: [
            { es: 'Largo plazo', en: 'Long term' },
            'Syscalls',
            { es: 'Servicios de E/S', en: 'I/O services' },
            'Checkpoints',
          ],
          highlight: true,
        },
        connectorLabel: { es: 'sockets TCP', en: 'TCP sockets' },
        nodes: [
          {
            title: 'Core',
            caption: {
              es: 'CPU: Fetch-Decode-Execute-Check Interrupt y MMU',
              en: 'CPU: Fetch-Decode-Execute-Check Interrupt and MMU',
            },
          },
          {
            title: 'Placa',
            caption: {
              es: 'Memoria: paginación bajo demanda, swap y LRU / Clock modificado',
              en: 'Memory: demand paging, swap and LRU / modified Clock',
            },
          },
          {
            title: 'Storage',
            caption: {
              es: 'Filesystem tipo FAT32 con journaling',
              en: 'FAT32-style filesystem with journaling',
            },
          },
        ],
      },
      flow: {
        title: { es: 'Ciclo de vida de un Job y mi parte', en: "A Job's lifecycle and my part" },
        steps: [
          {
            title: { es: 'Creación', en: 'Creation' },
            tag: 'NEW',
            highlight: true,
            caption: {
              es: 'Alta del Job, también desde la syscall INIT_JOB sin bloquear al Job que la pide.',
              en: 'The Job is created, also from the INIT_JOB syscall without blocking the requesting Job.',
            },
          },
          {
            title: { es: 'Admisión', en: 'Admission' },
            tag: 'READY',
            highlight: true,
            caption: {
              es: 'Orden FIFO, limitada por el grado de multiprogramación (semáforos).',
              en: 'FIFO order, bounded by the degree of multiprogramming (semaphores).',
            },
          },
          {
            title: { es: 'Ejecución en un Core', en: 'Running on a Core' },
            tag: 'EXEC',
            caption: {
              es: 'Corto plazo (FIFO, RR, HRRN), page faults y servidor de Cores los hizo un compañero; yo integré el Planificador con ellos.',
              en: 'Short-term scheduling (FIFO, RR, HRRN), page faults and the Core server were built by a teammate; I integrated the scheduler with them.',
            },
          },
          {
            title: { es: 'Servicios de E/S', en: 'I/O services' },
            tag: 'BLOCKED',
            highlight: true,
            caption: {
              es: 'Loader, Labeler y Logger leen y escriben la memoria del Job en la Placa mientras el Job queda bloqueado.',
              en: "Loader, Labeler and Logger read and write the Job's memory on the Placa while the Job stays blocked.",
            },
          },
          {
            title: { es: 'Finalización', en: 'Termination' },
            tag: 'EXIT',
            highlight: true,
            caption: {
              es: 'Syscall EXIT: liberación de recursos y estadísticas por Job.',
              en: 'EXIT syscall: resource release and per-Job statistics.',
            },
          },
        ],
      },
    },
  },
  {
    id: 'os',
    title: {
      es: 'Desarrollo de SO basado en Linux',
      en: 'Linux-Based OS Development',
    },
    description: {
      es: 'Trabajo práctico integrador de la facultad: un sistema operativo simulado, distribuido en 7 módulos en C que se comunican por sockets, con planificación multinivel real y memoria segmentada.',
      en: 'University capstone project: a simulated operating system distributed across 7 C modules communicating over sockets, with real multilevel scheduling and segmented memory.',
    },
    technologies: ['C', 'Sockets TCP', 'pthreads', 'Makefile', 'Linux'],
    icon: 'os',
    metrics: [
      { value: { es: '6.671', en: '6,671' }, label: { es: 'líneas de C', en: 'lines of C' } },
      { value: '7', label: { es: 'módulos distribuidos', en: 'distributed modules' } },
      { value: '3', label: { es: 'algoritmos de planificación', en: 'scheduling algorithms' } },
    ],
    details: {
      problem: {
        es: 'Implementar, en equipo, un sistema operativo simplificado pero realista: procesos que se planifican, memoria que se asigna y se libera, y dispositivos de entrada/salida — todo repartido en módulos independientes que corren como procesos separados y se coordinan por red, tal como lo haría un SO real con sus subsistemas.',
        en: 'Implementing, as a team, a simplified but realistic operating system: processes that get scheduled, memory that gets allocated and freed, and I/O devices — all split across independent modules that run as separate processes and coordinate over the network, the way a real OS coordinates its subsystems.',
      },
      role: {
        es: 'Participé activamente en todas las partes del proyecto: desarrollo del Kernel Scheduler (planificador) y también en la unión final y revisión de cada módulo, verificando que el protocolo entre Kernel, CPU, Memoria y Memory Sticks funcionara de punta a punta.',
        en: 'I was actively involved in every part of the project: developing the Kernel Scheduler, plus the final integration and review of every module, verifying that the protocol between Kernel, CPU, Memory and Memory Sticks worked end to end.',
      },
      architecture: {
        es: 'El sistema se divide en 7 módulos que corren como procesos independientes y se comunican por sockets TCP usando la librería de la cátedra: Kernel (Scheduler + Memory), CPU, IO, Memory Stick y Swap. El Kernel Scheduler implementa la teoría clásica de planificación en 3 niveles (largo, mediano y corto plazo) como threads reales, sincronizados con mutex y variables de condición sobre las colas NEW → READY → EXEC → BLOCKED → SUSPENDIDA → EXIT. El Kernel Memory maneja segmentación con Best/Worst Fit configurable, huecos libres, swap y compactación. La CPU simula un ciclo de instrucción fetch-decode-execute real sobre un set de instrucciones propio (SET, SUM, SUB, JNZ, MUTEX_*, MEM_ALLOC, STDOUT/STDIN, EXIT).',
        en: "The system is split into 7 modules running as independent processes, communicating over TCP sockets using the course's shared library: Kernel (Scheduler + Memory), CPU, IO, Memory Stick and Swap. The Kernel Scheduler implements classic 3-level scheduling theory (long, medium and short term) as real threads, synchronized with mutexes and condition variables across the NEW → READY → EXEC → BLOCKED → SUSPENDED → EXIT queues. Kernel Memory handles segmentation with configurable Best/Worst Fit, free-hole tracking, swap and compaction. The CPU simulates a real fetch-decode-execute instruction cycle over a custom instruction set (SET, SUM, SUB, JNZ, MUTEX_*, MEM_ALLOC, STDOUT/STDIN, EXIT).",
      },
      challenges: [
        {
          es: 'Mantener consistente el protocolo de red entre 5 módulos desarrollados en paralelo por distintas personas del equipo — la mayoría de los bugs reales aparecían en los límites entre módulos, no dentro de uno solo.',
          en: 'Keeping the network protocol consistent across 5 modules developed in parallel by different teammates — most real bugs showed up at the boundaries between modules, not inside a single one.',
        },
        {
          es: 'Implementar el planificador de 3 niveles con hilos reales (largo/mediano/corto plazo) sincronizados sobre colas compartidas sin condiciones de carrera ni deadlocks, soportando FIFO, Round Robin y Colas Multinivel detrás de la misma interfaz.',
          en: 'Implementing the 3-level scheduler with real threads (long/medium/short term) synchronized over shared queues without race conditions or deadlocks, supporting FIFO, Round Robin and Multilevel Queues behind the same interface.',
        },
        {
          es: 'Compactar memoria mientras potencialmente hay una instrucción en ejecución: hubo que coordinar con una señal explícita (¿la CPU está ejecutando?) para no tocar memoria a mitad de una instrucción.',
          en: 'Compacting memory while an instruction might be executing: this required an explicit signal (is the CPU currently executing?) so memory was never touched mid-instruction.',
        },
      ],
      decisions: [
        {
          es: 'Algoritmo de planificación seleccionable por archivo de configuración (FIFO / Round Robin con quantum / Multinivel con prioridades) en vez de codificar uno solo — permite demostrar tres estrategias distintas sin recompilar.',
          en: 'Scheduling algorithm selectable via config file (FIFO / Round Robin with quantum / Multilevel with priorities) instead of hardcoding one — lets you demo three different strategies without recompiling.',
        },
        {
          es: 'Backend de memoria "enchufable" (punteros a función para leer/escribir): la lógica de segmentación y compactación no sabe si los bytes están en un buffer local o en un Memory Stick remoto por socket.',
          en: 'A "pluggable" memory backend (function pointers for read/write): the segmentation and compaction logic doesn\'t know whether bytes live in a local buffer or on a remote Memory Stick over a socket.',
        },
        {
          es: 'Cada cambio de contexto se etiqueta con un "motivo de desalojo" explícito (quantum agotado, syscall, segfault, mutex, etc.) en vez de un cambio de estado opaco — hace que el comportamiento del planificador sea trazable al debuggear.',
          en: 'Every context switch is tagged with an explicit "deallocation reason" (quantum expired, syscall, segfault, mutex, etc.) instead of an opaque state change — makes the scheduler\'s behavior traceable when debugging.',
        },
      ],
      learnings: {
        es: 'Coordinar un sistema distribuido construido en paralelo por varias personas enseña algo que un proyecto individual no enseña: la mayoría de los problemas reales no están en la lógica de un módulo, sino en el contrato entre módulos — y ahí es donde más valió la pena invertir tiempo revisando.',
        en: "Coordinating a distributed system built in parallel by several people teaches something a solo project doesn't: most real problems aren't in a single module's logic, but in the contract between modules — and that's where reviewing time paid off the most.",
      },
      architectureDiagram: {
        hub: { title: 'Kernel', parts: ['Scheduler', 'Memory'] },
        connectorLabel: { es: 'sockets TCP', en: 'TCP sockets' },
        nodes: [
          {
            title: 'CPU',
            caption: {
              es: 'Ciclo fetch-decode-execute',
              en: 'Fetch-decode-execute cycle',
            },
          },
          {
            title: 'IO',
            caption: { es: 'Simula dispositivos', en: 'Simulates devices' },
          },
          {
            title: 'Memory Stick',
            caption: { es: 'Memoria física distribuida', en: 'Distributed physical memory' },
          },
          {
            title: 'Swap',
            caption: { es: 'Área de intercambio', en: 'Swap area' },
          },
        ],
      },
    },
  },
  {
    id: 'automata',
    title: {
      es: 'Compilador para un Lenguaje Educativo',
      en: 'Compiler for an Educational Language',
    },
    description: {
      es: 'Compilador completo con Flex + Bison en C++: análisis léxico, sintáctico y semántico con tabla de símbolos, más ejecución real de un lenguaje con asignaciones, lectura y escritura.',
      en: 'A complete Flex + Bison compiler in C++: lexical, syntactic and semantic analysis with a symbol table, plus real execution of a language with assignments, reads and writes.',
    },
    technologies: ['C++', 'Flex', 'Bison', 'Teoría de Lenguajes'],
    icon: 'automata',
    metrics: [
      { value: '14', label: { es: 'tokens reconocidos', en: 'recognized tokens' } },
      { value: '3', label: { es: 'tipos de error detectados', en: 'kinds of errors detected' } },
      { value: '281', label: { es: 'líneas de C++', en: 'lines of C++' } },
    ],
    details: {
      problem: {
        es: 'Construir, en grupo, un compilador completo para un lenguaje mínimo ("Micro"): que reconozca su vocabulario (léxico), valide su gramática (sintáctico), verifique que las variables existan antes de usarlas (semántico), y finalmente lo ejecute de verdad — no que solo diga si el programa es válido.',
        en: 'Building, as a team, a complete compiler for a minimal language ("Micro"): recognizing its vocabulary (lexical), validating its grammar (syntactic), checking that variables exist before they\'re used (semantic), and actually executing it — not just reporting whether the program is valid.',
      },
      role: {
        es: 'Tuve una participación activa en casi todo el desarrollo: fue un codesarrollo entre 2 personas, trabajando en conjunto sobre el analizador léxico, el sintáctico y el análisis semántico.',
        en: 'I was actively involved in almost the entire development: it was a co-development between 2 people, working together on the lexical, syntactic and semantic analyzers.',
      },
      architecture: {
        es: 'Compilador de 3 etapas construido con Flex (léxico) y Bison (sintáctico + semántico) en C++. El léxico reconoce 14 tokens y arma la gramática del lenguaje "Micro": asignaciones, lectura (leer) y escritura (escribir), y expresiones aritméticas con precedencia correcta entre suma/resta y multiplicación. El sintáctico construye una tabla de símbolos en tiempo de análisis: cada identificador se valida contra ella antes de usarse, y cada sentencia ejecuta su acción real al reconocerse — leer pide el valor por teclado y escribir lo imprime.',
        en: 'A 3-stage compiler built with Flex (lexical) and Bison (syntactic + semantic) in C++. The lexer recognizes 14 tokens and builds the grammar for the "Micro" language: assignments, reads (leer) and writes (escribir), and arithmetic expressions with correct precedence between addition/subtraction and multiplication. The parser builds a symbol table during analysis: every identifier is checked against it before use, and each statement runs its real action as soon as it\'s recognized — leer prompts for a value, escribir prints it.',
      },
      challenges: [
        {
          es: 'Que las expresiones respeten la precedencia matemática (2 + 3 * 4 tiene que dar 14, no 20) sin ambigüedad en la gramática — resuelto con dos niveles de producciones (una para +/-, otra anidada para *) en vez de declarar precedencia a mano.',
          en: 'Making expressions respect math precedence (2 + 3 * 4 must be 14, not 20) without grammar ambiguity — solved with two nested production levels (one for +/-, one for *) instead of hand-declared precedence.',
        },
        {
          es: 'Detectar errores semánticos (identificador no declarado, palabra reservada usada como variable) en el mismo momento en que Bison reduce la regla, sin un paso de análisis separado.',
          en: 'Detecting semantic errors (undeclared identifier, reserved word used as a variable) at the exact moment Bison reduces the rule, without a separate analysis pass.',
        },
        {
          es: 'Traducir los mensajes de error de Bison (en inglés, con "unexpected"/"expecting"/"or") a mensajes en español con número de línea, para que el compilador hable el mismo idioma que el resto del proyecto.',
          en: 'Translating Bison\'s error messages (in English, with "unexpected"/"expecting"/"or") into Spanish messages with a line number, so the compiler speaks the same language as the rest of the project.',
        },
      ],
      decisions: [
        {
          es: 'Tabla de símbolos como un mapa poblado con las palabras reservadas al iniciar (con un valor centinela), para reusar la misma estructura al detectar "palabra reservada usada como identificador" sin una lista aparte.',
          en: 'Symbol table as a map pre-populated with reserved words at startup (with a sentinel value), reusing the same structure to detect "reserved word used as identifier" without a separate list.',
        },
        {
          es: 'Ejecución real en vez de solo validación: leer/escribir interactúan con la entrada/salida durante el propio parseo, así el compilador también sirve como intérprete simple.',
          en: 'Real execution instead of just validation: leer/escribir interact with input/output during parsing itself, so the compiler also works as a simple interpreter.',
        },
        {
          es: 'Longitud máxima de identificador (32 caracteres) validada en el léxico, apenas se arma el token, en vez de más adelante — el error se reporta lo antes posible.',
          en: 'Maximum identifier length (32 characters) validated right in the lexer, as soon as the token is built, instead of later — the error gets reported as early as possible.',
        },
      ],
      learnings: {
        es: 'Entender cómo un archivo de gramática de Bison se traduce en un parser real, y que las acciones semánticas corren intercaladas con el propio parseo (no en un paso aparte), fue el salto más grande respecto a los autómatas más simples de ejercicios anteriores.',
        en: 'Understanding how a Bison grammar file turns into a real parser, and that semantic actions run interleaved with parsing itself (not as a separate pass), was the biggest jump from the simpler automata in earlier exercises.',
      },
      compilerDemo: [
        {
          command: 'cat programa.micro',
          output: ['inicio', '  leer(a, b);', '  c := a * b;', '  escribir(c);', 'fin'],
        },
        {
          command: './compilador programa.micro',
          output: [
            'Ingrese valor de a: 6',
            'Ingrese valor de b: 7',
            'Leída sentencia de entrada, en línea 2.',
            'Leída sentencia de asignación, en línea 3.',
            'Leída sentencia de salida, en línea 4.',
            '42',
            'Entrada correcta!',
          ],
        },
        {
          command: "echo 'inicio escribir(z); fin' | ./compilador",
          output: ['Error semántico: "z" no es un identificador declarado, en línea 1.'],
        },
      ],
    },
  },
]
