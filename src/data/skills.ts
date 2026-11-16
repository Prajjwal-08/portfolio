export interface Skill {
  name: string;
  category: "Frontend" | "Backend" | "CMS & E-commerce" | "Tools & Cloud";
  icon: string;
  level?: string;
}

export const skills: Skill[] = [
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

  // Tools & Cloud
  { name: "Firebase", category: "Tools & Cloud", icon: "/firebase.png" },
  { name: "Figma", category: "Tools & Cloud", icon: "/figma.png" },
];
