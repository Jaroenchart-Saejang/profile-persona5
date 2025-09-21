export const PROFILE = {
  name: "<YOUR_NAME>",
  role: "<YOUR_ROLE>",
  location: "<CITY, COUNTRY>",
  email: "<YOUR_EMAIL>",
  github: "<GITHUB_URL>",
  cvUrl: "<CV_URL_PDF>",
  avatarSrc: "/assets/avatar.jpg",
  tagline: "Short, punchy tagline."
};

export const SKILLS = {
  frontend: ["React", "Tailwind CSS", "JavaScript"],
  backend: ["Node.js", "Express"],
  tools: ["Git", "Vite", "Docker"]
};

export const EXPERIENCE = [
  { company: "<Company A>", role: "<Role>", period: "2023–Present", summary: "One-line impact." },
  { company: "<Company B>", role: "<Role>", period: "2022–2023", summary: "One-line impact." }
];

export const PROJECTS = [
  { title: "Project One", image: "/assets/p1.jpg", desc: "What it does / value.", tech: ["React","Tailwind"], live: "#", code: "#" },
  { title: "Project Two", image: "/assets/p2.jpg", desc: "What it does / value.", tech: ["Node","Express"], live: "#", code: "#" },
  { title: "Project Three", image: "/assets/p3.jpg", desc: "What it does / value.", tech: ["JS","Vite"], live: "#", code: "#" }
];

export const POSTS = Array.from({ length: 6 }).map((_, i) => ({
  id: i + 1,
  title: `Post Title ${i + 1}`,
  date: "2025-01-01",
  excerpt: "Short placeholder summary for this post.",
  href: "#"
}));