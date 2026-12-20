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
      "100% solo ownership across prompt design, LLM integration, and query handling",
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
      "Built solely end-to-end as an AI-assisted operations and workspace platform centered on two primary functional areas: automated document summarization and attendance management.",
    responsibilities: [
      "Document Summarization: Built the end-to-end PDF preprocessing pipeline (compression and page conversion), background job queues, and LLM prompt workflows for automated content summaries",
      "Attendance Management: Developed and maintained core attendance tracking and management workflows for streamlined workforce record-keeping",
      "Owned backend workflow orchestration, automation logic, and LLM API integration solo",
    ],
    highlights: [
      "Primary modules delivered solo: AI-powered PDF document summarization and attendance management",
    ],
  },
  {
    id: "omybills",
    title: "OMyBills (Node.js API)",
    description:
      "Backend REST APIs built in Node.js for the OMyBills bills management platform, featuring authentication, bill CRUD operations, reminders support, and organized category endpoints.",
    image: "/omybills.png",
    tags: ["Node.js", "Express", "REST API", "Backend"],
    involvement: "Solo Backend Build",
    role: "Backend / API Developer",
    details:
      "Built and managed the backend REST API layer for OMyBills using Node.js and Express—covering user authentication, bill CRUD operations, reminder data support, and organized category endpoints.",
    responsibilities: [
      "Built the Node.js and Express REST API with authentication and organized category endpoints",
      "Implemented secure bill CRUD operations and structured API endpoints for reminders and categories",
      "Designed clean request/response handling to support client consumption",
    ],
    highlights: [
      "Focused solely on backend REST API architecture and Node.js implementation",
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
      "Built collaboratively within a development team for the Your Barber platform. My primary ownership was providing, maintaining, and managing the backend REST APIs in Laravel so teammates building the client experience had reliable endpoints and consistent data flows.",
    responsibilities: [
      "Provided and managed RESTful backend APIs in Laravel within a collaborative team",
      "Maintained endpoint contracts, backend data handling, and API reliability for client integration",
      "Coordinated with teammates working on frontend/app modules to resolve integration issues",
    ],
    highlights: [
      "Team project with focused ownership of Laravel API development and management",
    ],
  },
  {
    id: "ipl-ecommerce",
    title: "IPL – E-commerce (Customer Panel)",
    description:
      "A Laravel-based e-commerce system where I built the complete customer interface including login, product listing, cart flow, and order management.",
    image: "/IPL.png",
    tags: ["Laravel", "E-Commerce", "MySQL", "Bootstrap"],
    involvement: "Team Project",
    role: "Customer Panel Developer",
    details:
      "Delivered collaboratively within a development team on a Laravel e-commerce platform. While teammates handled other modules, I owned the complete customer-facing experience from login and product browsing through cart and order management.",
    responsibilities: [
      "Owned the complete customer-facing panel within a multi-developer Laravel team",
      "Built customer authentication, product listing pages, shopping cart flow, and order management",
      "Coordinated with teammates working on separate platform modules to keep database and UI flows aligned",
    ],
    highlights: [
      "Clarifies team split: full responsibility for the customer panel and storefront purchase flow",
    ],
  },
  {
    id: "booking-management-system",
    title: "Booking Management System",
    description:
      "A full Laravel scheduling ecosystem featuring meetings, rescheduling, QR-based check-ins, logs, calendars, notifications, and retailer–rep workflows.",
    image: "/booking-management-ssytem.png",
    tags: ["Laravel", "QR Check-in", "APIs", "Workflow"],
    involvement: "Team Project",
    role: "Full Stack Laravel Developer",
    details:
      "Built collaboratively in a development team as a Laravel scheduling platform supporting meetings, rescheduling, QR-based check-ins, activity logs, calendar views, notifications, and retailer–rep coordination.",
    responsibilities: [
      "Collaborated within a team to build and maintain core Laravel scheduling and workflow features",
      "Contributed across meeting booking, rescheduling, QR check-ins, calendars, and notifications",
      "Worked on backend APIs and logging supporting retailer–rep operational workflows",
    ],
    highlights: [
      "Team-built Laravel platform unifying multi-role scheduling, QR check-ins, and operational tracking",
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
      "Handled solely end-to-end, delivering Shopify storefront customizations, custom theme sections, structured product catalog validation, improved product page UX, and reliable cart behavior.",
    responsibilities: [
      "Built custom Shopify theme sections and storefront layout enhancements independently",
      "Validated and structured product catalog data for clean consistency across collections and listings",
      "Refined product page UX and cart interactions to support smoother purchasing flows",
    ],
    highlights: [
      "Solo execution pairing Shopify theme customization with structured product data validation",
    ],
  },
  {
    id: "king-joinery",
    title: "King Joinery",
    description:
      "A premium joinery and carpentry service website featuring a clean aesthetic, service showcase, and custom-built responsive layouts.",
    image: "/king joinery.png",
    tags: ["Web Design", "Tailwind CSS", "JavaScript", "Responsive"],
    involvement: "Solo Project",
    role: "Frontend & Web Developer",
    details:
      "Designed and built solely end-to-end as a modern responsive website for a joinery and carpentry business, highlighting craftsmanship, service offerings, and clean visual presentation.",
    responsibilities: [
      "Built the entire website independently using Tailwind CSS and JavaScript",
      "Created custom responsive layouts tailored to showcase joinery and carpentry services",
      "Handled visual polish, section structure, and cross-device responsiveness",
    ],
    highlights: [
      "100% solo build from layout design to responsive frontend implementation",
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
      "Built solely as a WordPress-based astrology platform offering horoscope services, appointment booking, structured content management, and a clean responsive user experience.",
    responsibilities: [
      "Built and customized the complete WordPress platform independently",
      "Configured horoscope service pages, appointment booking workflows, and structured content management",
      "Implemented responsive UI/UX styling across desktop and mobile viewports",
    ],
    highlights: [
      "Solely delivered end-to-end WordPress implementation, booking setup, and responsive UI",
    ],
  },
];
