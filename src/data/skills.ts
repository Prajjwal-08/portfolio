export interface Skill {
  name: string;
  category:
    | "AI & Automation"
    | "Frontend"
    | "Backend"
    | "CMS & E-commerce"
    | "Operations & Soft Skills"
    | "Tools & Cloud";
  icon: string;
  level?: string;
}

export const skills: Skill[] = [
  // AI & Automation
  { name: "OpenAI / LLM APIs", category: "AI & Automation", icon: "/ai-brain.svg" },
  { name: "Prompt Engineering", category: "AI & Automation", icon: "/ai-prompt.svg" },
  { name: "AI Chatbots & Agents", category: "AI & Automation", icon: "/ai-chatbot.svg" },
  { name: "AI Document Workflows", category: "AI & Automation", icon: "/ai-docs.svg" },

  // Frontend
  { name: "React / React Native", category: "Frontend", icon: "/react.svg" },
  { name: "Next.js", category: "Frontend", icon: "/next.svg" },
  { name: "JavaScript", category: "Frontend", icon: "/js1.png" },
  { name: "Tailwind CSS", category: "Frontend", icon: "/Tailwind.png" },
  { name: "HTML5", category: "Frontend", icon: "/html.png" },

  // Backend
  { name: "Laravel", category: "Backend", icon: "/laravel.png" },
  { name: "PHP", category: "Backend", icon: "/php.png" },
  { name: "Node.js", category: "Backend", icon: "/node.svg" },
  { name: "MySQL", category: "Backend", icon: "/mysql.svg" },

  // CMS & E-commerce
  { name: "WordPress", category: "CMS & E-commerce", icon: "/wordpress.png" },
  { name: "Shopify", category: "CMS & E-commerce", icon: "/shopify.webp" },

  // Operations & Soft Skills
  { name: "Data Validation & QA", category: "Operations & Soft Skills", icon: "/ops-data.svg" },
  { name: "Microsoft Excel", category: "Operations & Soft Skills", icon: "/ops-excel.svg" },
  { name: "Process & Documentation", category: "Operations & Soft Skills", icon: "/ops-docs.svg" },
  { name: "Team Collaboration", category: "Operations & Soft Skills", icon: "/ops-team.svg" },

  // Tools & Cloud
  { name: "Firebase", category: "Tools & Cloud", icon: "/firebase.png" },
  { name: "Figma", category: "Tools & Cloud", icon: "/figma.png" },
];
