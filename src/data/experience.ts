export interface ExperienceItem {
  id: string;
  date_es: string;
  date_en: string;
  title_es: string;
  title_en: string;
  company_es: string;
  company_en: string;
  desc_es: string;
  desc_en: string;
  link?: string;
  /** Marca el ítem como el actual (punto accent en la timeline del portafolio). */
  current?: boolean;
  /** Posición en el portafolio; lo gestiona el panel de administración. */
  order?: number;
}

export const DEFAULT_EXPERIENCE: ExperienceItem[] = [
  {
    id: "oncorp-frontend",
    date_es: "Septiembre 2024 – Actualidad · Remoto, Honduras",
    date_en: "September 2024 – Present · Remote, Honduras",
    title_es: "Desarrollador Frontend",
    title_en: "Frontend Developer",
    company_es: "Oncorp S. de R.L.",
    company_en: "Oncorp S. de R.L.",
    desc_es:
      "Desarrollé interfaces web dinámicas y modulares con React y TypeScript, garantizando un código fuertemente tipado, escalable y fácil de mantener. Integré microservicios mediante APIs REST para conectar eficientemente la lógica de negocio del backend con la interfaz de usuario. Participé activamente en el análisis técnico y diseño de requerimientos para sistemas empresariales, traduciendo necesidades del negocio en soluciones de software estables. Automaticé flujos administrativos y contables críticos, agilizando el registro de pagos y la facturación automática para más de 6,000 miembros y clientes registrados. Colaboré estrechamente con los equipos de backend para definir contratos de datos (payloads), asegurando consistencia y sincronización de la información.",
    desc_en:
      "Developed dynamic and modular web interfaces using React and TypeScript, ensuring strongly typed, scalable, and easy-to-maintain code. Integrated microservices through REST APIs to efficiently connect backend business logic with the client-side user interface. Actively participated in the technical analysis and design of requirements for enterprise-level systems, translating business needs into stable software solutions. Automated critical administrative and accounting workflows, streamlining payment registration and automated invoicing for over 6,000 registered members and clients. Collaborated closely with backend teams to define data contracts (payloads), ensuring robust data consistency and synchronization.",
    link: "https://oncorp.io/",
    current: true,
  },
  {
    id: "freelance-dev",
    date_es: "Agosto 2025 – Mayo 2026 · Remoto, Honduras",
    date_en: "August 2025 – May 2026 · Remote, Honduras",
    title_es: "Desarrollador de Software Freelance",
    title_en: "Freelance Software Developer",
    company_es: "Contratista Independiente",
    company_en: "Independent Contractor",
    desc_es:
      "Construí flujos de backend serverless con Firebase Cloud Functions (Node.js/TypeScript) para procesamiento de datos en segundo plano, autorización de usuarios y disparadores de eventos de terceros. Diseñé y estructuré esquemas de bases de datos NoSQL en tiempo real en Firebase Firestore, asegurando consultas rápidas y una sincronización de datos fluida. Entregué una aplicación móvil en Flutter, gestionando la integración completa con servicios en la nube y endpoints de backend para clientes locales.",
    desc_en:
      "Built serverless backend workflows using Firebase Cloud Functions (Node.js/TypeScript) to handle background data processing, user authorization, and third-party event triggers. Designed and structured NoSQL real-time database schemas in Firebase Firestore, ensuring fast query performance and seamless data synchronization. Delivered a mobile application using Flutter, managing end-to-end integration with cloud services and backend endpoints for local clients.",
    link: undefined,
    current: false,
  },
];
