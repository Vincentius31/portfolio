export const personalInfo = {
  name: "Vincentius Dwi Prasetyo",
  title: "Full-Stack Developer",
  tagline: "Architecting responsive frontends and resilient backends for modern web applications.",
  email: "vincentius74@gmail.com",
  github: "https://github.com/Vincentius31",
  linkedin: "https://www.linkedin.com/in/vincentiusdwiprasetyo/",
  location: "Bandung, West Java, Indonesia",
  available: true,
}

export const skills = [
  {
    category: "Frontend",
    items: ["HTML", "CSS", "PHP", "Javascript", "React", "Tailwind CSS", "JQuery", "Bootstrap"],
  },
  {
    category: "Backend",
    items: ["Java", "Node.js", "Express", "Go-Gin", "PostgreSQL", "MySQL", "Redis"],
  },
  {
    category: "DevOps & Cloud",
    items: ["Docker", "Docker-Compose", "CI/CD", "GitHub Actions"],
  },
  {
    category: "Tools & Practices",
    items: ["Git", "REST APIs", "RESTful APIs", "Figma", "Linux", "JWT", "CI/CD", "Github Workflows"],
  },
]

export const projects = [
  {
    id: 1,
    title: "Shortlink URL",
    description:
      "A URL shortener that makes sharing links easy. Built with a Go-Gin backend, PostgreSQL and Redis for database management, a React-Vite frontend, and Tailwind CSS for styling.",
    tags: ["React", "Go-Gin", "PostgreSQL", "Redis", "Tailwind CSS", "Docker", "Github Workflows"],
    year: "2026",
    link: "#",
    github: "https://github.com/Vincentius31/Shortlink-App",
    featured: true,
  },
  {
    id: 2,
    title: "Coffee Shop Application",
    description:
      "A complete food ordering application featuring an admin dashboard. Built with a Go-Gin backend, PostgreSQL and Redis for database management, a React-Vite frontend, and Tailwind CSS for styling.",
    tags: ["React", "Go-Gin", "PostgreSQL", "Redis", "Tailwind CSS", "Docker", "Github Workflows"],
    year: "2026",
    link: "#",
    github: "https://github.com/Vincentius31/koda-b6-react",
    featured: true,
  },
  {
    id: 3,
    title: "Coffee Shop RESTful API Backend",
    description:
      "A RESTful backend API for managing coffee shop operations and handling database transactions efficiently. Developed using Go-Gin, JWT for authentication, and robust CORS configuration for seamless frontend integration.",
    tags: ["Go", "Go-Gin" , "JWT", "CORS", "PostgreSQL", "Redis"],
    year: "2026",
    link: "#",
    github: "https://github.com/Vincentius31/koda-b6-backend",
    featured: false,
  },
  {
    id: 4,
    title: "To Do List Application",
    description:
      "A to-do list application to maintain your daily activities, utilizing local storage for persistent memory. Built using React for the frontend, Tailwind CSS for styling, and Redux for state management.",
    tags: ["React", "Tailwind css", "Redux", "Redux Persist"],
    year: "2025",
    link: "https://to-do-list-seven-roan-49.vercel.app/",
    github: "https://github.com/Vincentius31/koda-b6-react10",
    featured: false,
  },
]

export const experience = [
  {
    id: 1,
    role: "Trainee",
    company: "Koda Academy",
    period: "Dec 2025 — Apr 2026",
    description:
      "Graduated from an intensive fullstack development bootcamp focused on modern web technologies, software engineering best practices, and agile collaboration. Built and deployed full-scale web applications, including a comprehensive coffee shop management system, taking projects from initial concept to production.",
    tech: ["Javascript", "HTML", "CSS", "React", "Redux", "Linux", "CI/CD", "Deployment", "Go", "PostgreSQL", "Redis", "JWT"],
  },
  {
    id: 2,
    role: "Kitchen Staff",
    company: "Namu Shabu and Grill",
    period: "Jun 2020 — Des 2025",
    description:
      "Founded and managed the end-to-end operations of an F&B business, taking full ownership of the business lifecycle from initial concept to daily service delivery.",
    tech: ["Business Operations", "Leadership", "Problem Solving", "Customer Experience", "Business Strategy", "Data Analysis", "Management"],
  },
  {
    id: 3,
    role: "Undergraduate Student, Computer Science",
    company: "Parahyangan Catholic University",
    period: "Aug 2017 — Aug 2020",
    description:
      "Focused on building a strong foundation in software development and web technologies. During my studies, I worked with several programming languages and tools.",
    tech: ["Java", "HTML", "CSS", "Javascript", "PhpMyAdmin", "MySQL", "Laravel"],
  },
]
