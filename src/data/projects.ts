export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
  link?: string;
  github?: string;
}

export const projects: Project[] = [
  {
    id: "techbot-ai",
    title: "TechBot – AI Technical Chatbot",
    description:
      "An AI-powered chatbot application integrated with LLM APIs that processes user and technical queries, applies smart query filtering, and returns accurate AI-generated responses.",
    image: "/ai-chatbot.svg",
    tags: ["AI", "LLM API", "Prompt Engineering", "Chatbot"],
  },
  {
    id: "ai-doc-summarization",
    title: "AI-Powered Document Summarization",
    description:
      "An AI-assisted document-processing workflow combining PDF compression, page conversion, and automated content summarization powered by LLM prompts and background job queues.",
    image: "/ai-docs.svg",
    tags: ["AI", "PDF Processing", "LLM Workflow", "Automation"],
  },
  {
    id: "omybills",
    title: "OMyBills (App + API)",
    description:
      "A complete bills management ecosystem: a React Native app for tracking bills, reminders & categories, paired with a secure Node.js API featuring authentication, bill CRUD operations, and organized category endpoints.",
    image: "/omybills.png",
    tags: ["React Native", "Node.js", "Express", "REST API"],
  },
  {
    id: "ipl-ecommerce",
    title: "IPL – E-commerce (Customer Panel)",
    description:
      "A Laravel-based e-commerce system where I built the complete customer interface including login, product listing, cart flow, and order management.",
    image: "/IPL.png",
    tags: ["Laravel", "E-Commerce", "MySQL", "Bootstrap"],
  },
  {
    id: "booking-management-system",
    title: "Booking Management System",
    description:
      "A full Laravel scheduling ecosystem featuring meetings, rescheduling, QR-based check-ins, logs, calendars, notifications, and retailer–rep workflows.",
    image: "/booking-management-ssytem.png",
    tags: ["Laravel", "QR Check-in", "APIs", "Workflow"],
  },
  {
    id: "shopify-ecommerce",
    title: "Shopify E-Commerce Solutions",
    description:
      "Storefront customization and e-commerce enhancements including custom theme sections, structured product data handling, optimized product experiences, and seamless cart functionality.",
    image: "/shopify.webp",
    tags: ["Shopify", "E-Commerce", "Data Validation", "UX"],
  },
  {
    id: "king-joinery",
    title: "King Joinery",
    description:
      "A premium joinery and carpentry service website featuring a clean aesthetic, service showcase, and custom-built responsive layouts.",
    image: "/king joinery.png",
    tags: ["Web Design", "Tailwind CSS", "JavaScript", "Responsive"],
  },
  {
    id: "astrology-web",
    title: "Astrology Web",
    description:
      "A WordPress-based astrology platform offering horoscope services, appointment booking, structured content management, and a modern responsive UI.",
    image: "/astrologer.jpg",
    tags: ["WordPress", "UI/UX", "PHP", "E-Commerce"],
  },
];
