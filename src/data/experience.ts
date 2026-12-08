export interface TimelineItem {
  title: string;
  organization: string;
  description: string;
  period: string;
  type: "education" | "experience";
}

export const education: TimelineItem[] = [
  {
    title: "Master of Computer Applications (MCA)",
    organization: "Manipal University Jaipur",
    description:
      "Post Graduation in Computer Applications focusing on advanced software engineering, AI workflows, and scalable system architecture.",
    period: "2024 - Present",
    type: "education",
  },
  {
    title: "Bachelor of Computer Applications (BCA)",
    organization: "JECRC University Jaipur",
    description:
      "Specialisation in Data Science, full-stack software development, relational databases, and structured problem-solving.",
    period: "2020 - 2023",
    type: "education",
  },
];

export const experience: TimelineItem[] = [
  {
    title: "Full Stack Developer",
    organization: "Programmates Pvt Ltd, Jaipur",
    description:
      "Building full-stack web applications, RESTful APIs, and third-party/AI integrations with PHP, Laravel (Eloquent ORM, Queues & Jobs, Event Broadcasting), Next.js, and MySQL—while supporting business workflows, data validation, issue investigation, QA testing, and digital documentation.",
    period: "Aug 2023 - Present",
    type: "experience",
  },
  {
    title: "Svelte Developer Intern",
    organization: "TensaX Innovation Labs, Jaipur",
    description:
      "Developed responsive frontend interfaces using Svelte and Tailwind CSS, tested UI functionality for quality and consistency, and collaborated with team members to deliver assigned project tasks.",
    period: "Jan 2023 - Jun 2023",
    type: "experience",
  },
];
