export const seedProjects = [
  { id: "ecommerce-platform", title: "E-Commerce Platform & Mobile App", category: "E-Commerce", description: "Built and maintain an e-commerce website and dedicated mobile application integrated with Odoo ERP for inventory and order operations, contributing to 300% sales growth within one year.", tech: ["Laravel", "React Native", "MySQL", "Odoo ERP"], link: "", image: "" },
  { id: "agency-websites", title: "Client Websites for Advertising Agency", category: "Web Development", description: "Designed and developed client websites across multiple industries, with cloud server configuration and CI/CD pipelines.", tech: ["WordPress", "PHP", "React", "DigitalOcean"], link: "", image: "" },
  { id: "fullstack-apps", title: "Full-Stack Web Applications", category: "Full Stack", description: "End-to-end web applications with modern frontends, Laravel APIs, MySQL databases, and cloud deployment on DigitalOcean, Linode, and cPanel.", tech: ["Next.js", "React", "Laravel", "MySQL"], link: "", image: "" }
];
export function loadProjects() {
  if (typeof window === "undefined") return seedProjects;
  try {
    const raw = localStorage.getItem("faiz-projects");
    return raw ? JSON.parse(raw) : seedProjects;
  } catch { return seedProjects; }
}
export function saveProjects(projects) {
  localStorage.setItem("faiz-projects", JSON.stringify(projects));
}
