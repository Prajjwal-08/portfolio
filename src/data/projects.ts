export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
  link?: string;
  github?: string;
  role?: string;
  involvement?: string;
  details?: string;
  responsibilities?: string[];
  highlights?: string[];
}

export const projects: Project[] = [
  {
    id: "techbot-ai",
    title: "TechBot – AI Technical Chatbot",
    description:
      "An AI-powered chatbot application integrated with LLM APIs that processes user and technical queries, applies smart query filtering, and returns accurate AI-generated responses.",
    image: "/ai-chatbot.svg",
    tags: ["AI", "LLM API", "Prompt Engineering", "Chatbot"],
    involvement: "Solo Project",
    role: "AI & Full Stack Developer",
    details:
      "Built solely end-to-end as an AI-powered technical assistant integrating LLM APIs with structured prompt engineering and smart query filtering so technical and user questions receive clear, relevant responses.",
    responsibilities: [
      "Designed and built the complete chatbot workflow independently from scratch",
      "Integrated LLM APIs with structured prompt engineering for accurate technical responses",
      "Implemented smart query filtering and response handling for incoming user queries",
    ],
    highlights: [
      "Processes technical and user queries via LLM APIs with structured prompt engineering",
      "Smart query filtering to deliver accurate, context-relevant AI responses",
    ],
  },
  {
    id: "ai-workspace-assistant",
    title: "AI Workspace & Workflow Assistant",
    description:
      "An internal AI-assisted workspace platform built around two primary modules: automated PDF document summarization (with compression, page conversion, and job queues) and attendance management workflows.",
    image: "/ai-docs.svg",
    tags: ["AI", "PDF Processing", "LLM Workflow", "Automation"],
    involvement: "Solo Project",
    role: "AI & Full Stack Workflow Developer",
    details:
      "Built independently end-to-end as an AI-assisted operations and workspace platform centered on two primary functional areas: automated document summarization and attendance management.",
    responsibilities: [
      "Document Summarization: Built the end-to-end PDF preprocessing pipeline (compression and page conversion), background job queues, and LLM prompt workflows for automated content summaries",
      "Attendance Management: Developed and maintained core attendance tracking and management workflows for streamlined workforce record-keeping",
      "Handled backend workflow orchestration, automation logic, and LLM API integration",
    ],
    highlights: [
      "Document Summarization: Automates PDF compression, page conversion, job queues & LLM summaries",
      "Attendance Management: Streamlines workforce attendance tracking and record workflows",
    ],
  },
  {
    id: "omybills",
    title: "OMyBills (Node.js API)",
    description:
      "Backend REST APIs built in Node.js and Express for the OMyBills app—powering JWT-authenticated bill CRUD, dynamic upcoming/past-due filtering, calendar views, and aggregated spending analytics.",
    image: "/omybills.png",
    tags: ["Node.js", "Express", "JWT", "REST API", "Backend"],
    involvement: "Solo Backend Build",
    role: "Backend / API Developer",
    details:
      "Built the backend REST API layer for OMyBills using Node.js and Express—serving structured endpoints for JWT authentication, bill CRUD, query-based upcoming/past-due filtering, calendar views, and yearly/category spending aggregates.",
    responsibilities: [
      "Built Node.js and Express REST endpoints using JWT tokens for authentication, alongside bill CRUD and payment statuses (Paid, Due, Past Due, Autopay)",
      "Implemented query-parameterized Upcoming Bills and Calendar endpoints supporting dynamic day-range filters, date-wise totals, and status filtering",
      "Exposed Dashboard and Category summary endpoints returning monthly/yearly spending aggregates, averages, and linked accounts",
    ],
    highlights: [
      "Node.js & Express APIs with JWT authentication, dynamic query-based Upcoming Bills, and Calendar filters",
      "Yearly/category spending aggregate endpoints and full bill CRUD for the mobile client",
    ],
  },
  {
    id: "your-barber",
    title: "Your Barber (Laravel APIs)",
    description:
      "A team-built mobile barber platform where I provided and managed the backend REST APIs in Laravel to support core workflows and client integrations.",
    image: "/your-barber.jpg",
    tags: ["Laravel", "PHP", "REST API", "Backend"],
    involvement: "Team Project",
    role: "Backend / Laravel API Developer",
    details:
      "Built collaboratively within a development team for the Your Barber platform. My primary focus was providing, maintaining, and managing the backend REST APIs in Laravel so teammates building the client experience had reliable endpoints and consistent data flows.",
    responsibilities: [
      "Provided and managed RESTful backend APIs in Laravel within a collaborative team",
      "Maintained endpoint contracts, backend data handling, and API reliability for client integration",
      "Coordinated with teammates working on frontend/app modules to resolve integration issues",
    ],
    highlights: [
      "Laravel backend REST APIs powering mobile barber booking and service workflows",
      "Structured endpoint contracts and reliable data flows for client app integration",
    ],
  },
  {
    id: "ipl-ecommerce",
    title: "IPL – E-commerce & CRM Platform",
    description:
      "A Laravel e-commerce and CRM platform where I built the customer storefront, integrated PayWay, Airwallex, and GoCardless payment gateways, developed a deals engine and promotional PDF system, and integrated multi-carrier courier booking.",
    image: "/IPL.png",
    tags: ["Laravel", "E-Commerce", "CRM", "Payment Gateways", "Courier APIs", "MySQL"],
    involvement: "Team Project",
    role: "Full Stack Laravel Developer",
    details:
      "Built collaboratively in a Laravel team across the Customer Panel and CRM—covering storefront workflows, multi-gateway payments (PayWay, Airwallex, GoCardless), a rule-based deals engine, month-wise promotional PDFs, and unified multi-carrier shipping directly inside the CRM.",
    responsibilities: [
      "Built the customer panel (login, product catalog, cart, and order management) in Laravel and Bootstrap",
      "Integrated PayWay, Airwallex, and GoCardless payment gateways across both the Customer Panel and CRM",
      "Integrated Team Global Express, Aramex, TNT/FedEx, and Direct Freight APIs into the CRM for live rate quoting from package details, shipment booking, delivery label generation, and tracking",
      "Built an admin-managed Deals & Discount Engine (product discounts, bundle/free-item offers, and group spend thresholds) applied across admin-created and customer-placed orders",
      "Engineered a month-wise Promotional PDF system in the CRM with customizable headers/footers, category-ordered catalogs, tier-based discounts, storefront publishing controls, and direct email dispatch",
    ],
    highlights: [
      "PayWay, Airwallex & GoCardless payments plus unified CRM shipping (Team Global Express, Aramex, TNT/FedEx, Direct Freight)",
      "Rule-based Deals Engine (bundles, free items & spend thresholds) and month-wise Promotional PDF distribution",
    ],
  },
  {
    id: "booking-management-system",
    title: "Booking Management System",
    description:
      "A Laravel scheduling ecosystem with multi-level role hierarchy, featuring meetings, rescheduling, QR-based check-ins, activity logs, calendars, notifications, and retailer–rep workflows.",
    image: "/booking-management-ssytem.png",
    tags: ["Laravel", "QR Check-in", "RBAC", "APIs", "Workflow"],
    involvement: "Team Project",
    role: "Full Stack Laravel Developer",
    details:
      "Built collaboratively in a development team as a multi-level hierarchy Laravel scheduling platform with role-based permissions—supporting meetings, rescheduling, QR-based check-ins, activity logs, calendar views, notifications, and retailer–rep coordination.",
    responsibilities: [
      "Collaborated within a team to build Laravel scheduling workflows across a multi-level user hierarchy with role-based permissions",
      "Contributed across meeting booking, rescheduling, QR check-ins, calendars, and notifications",
      "Worked on backend APIs and activity logging supporting retailer–rep operational workflows",
    ],
    highlights: [
      "Multi-level role hierarchy & permission-controlled scheduling for meetings, rescheduling, calendars, and notifications",
      "Includes QR-based check-ins, activity logs, and retailer–rep coordination APIs",
    ],
  },
  {
    id: "shopify-ecommerce",
    title: "Shopify E-Commerce Solutions",
    description:
      "Storefront customization and e-commerce enhancements including custom theme sections, structured product data handling, optimized product experiences, and seamless cart functionality.",
    image: "/shopify.webp",
    tags: ["Shopify", "E-Commerce", "Data Validation", "UX"],
    involvement: "Solo Project",
    role: "Shopify & Storefront Developer",
    details:
      "Handled independently end-to-end, delivering Shopify storefront customizations, custom theme sections, structured product catalog validation, improved product page UX, and reliable cart behavior.",
    responsibilities: [
      "Built custom Shopify theme sections and storefront layout enhancements independently",
      "Validated and structured product catalog data for clean consistency across collections and listings",
      "Refined product page UX and cart interactions to support smoother purchasing flows",
    ],
    highlights: [
      "Custom Shopify theme sections, optimized product pages, and smooth cart behavior",
      "Structured catalog and product data validation across collections and listings",
    ],
  },
  {
    id: "king-joinery",
    title: "King Joinery",
    description:
      "A Laravel-based joinery CRM platform built around an end-to-end project checklist with step-level employee permissions, payment & notes tracking, lead conversion, and Xero invoice sync.",
    image: "/king joinery.png",
    tags: ["Laravel", "PHP", "CRM", "Xero API", "MySQL"],
    involvement: "Solo Project",
    role: "Full Stack Laravel Developer",
    details:
      "Built in Laravel as a complete joinery business CRM centered on a stage-by-stage Project Checklist that digitizes physical operations—with step-level employee assignment, role-based update permissions, payment logs, internal project notes, lead-to-customer conversion, and Xero accounting sync.",
    responsibilities: [
      "Built an end-to-end Project Checklist in Laravel tracking every physical stage: customer visit & measurements, quote acceptance, invoice conversion, design approval, material ordering, final measurements & installation, and feedback closure",
      "Implemented step-level employee assignment and role-based access control where all project members can view progress, while only the Superadmin or the employee assigned to a step can update it",
      "Added payment history tracking and a collaborative Project Notes section for admin–employee instructions, alongside lead-to-customer conversion upon lead closure",
      "Integrated the Xero API for quotes and invoices, automatically uploading new CRM invoices and syncing subsequent updates to Xero",
    ],
    highlights: [
      "Stage-by-stage Project Checklist with step-level employee assignment, view/update RBAC, payment logs & team notes",
      "Lead-to-customer conversion upon lead closure with automated Xero API quote & invoice sync",
    ],
  },
  {
    id: "astrology-web",
    title: "Astrology Web",
    description:
      "A WordPress-based astrology platform offering horoscope services, appointment booking, structured content management, and a modern responsive UI.",
    image: "/astrologer.jpg",
    tags: ["WordPress", "UI/UX", "PHP", "E-Commerce"],
    involvement: "Solo Project",
    role: "WordPress & UI Developer",
    details:
      "Built independently as a WordPress-based astrology platform offering horoscope services, appointment booking, structured content management, and a clean responsive user experience.",
    responsibilities: [
      "Built and customized the complete WordPress platform independently",
      "Configured horoscope service pages, appointment booking workflows, and structured content management",
      "Implemented responsive UI/UX styling across desktop and mobile viewports",
    ],
    highlights: [
      "WordPress astrology platform featuring horoscope services and appointment booking",
      "Structured content management paired with a clean, responsive UI",
    ],
  },
];
