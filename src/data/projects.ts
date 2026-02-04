export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  longDescription: string;
  gradient: string;
  features: string[];
  technologies: string[];
}

export const projects: Project[] = [
  {
    id: "nova-bank",
    title: "Nova Bank App",
    category: "Fintech",
    description: "Reimagining mobile banking for Gen Z.",
    longDescription: "Nova Bank App is a revolutionary mobile banking platform designed specifically for the digital-native generation. We focused on creating an intuitive, frictionless user experience that simplifies financial management. From instant peer-to-peer transfers to AI-driven spending insights, every feature was crafted to empower users to take control of their finances.",
    gradient: "linear-gradient(45deg, #1a1a1a, #2a2a2a)",
    features: [
      "Instant P2P Payments",
      "AI Spending Insights",
      "Virtual Cards",
      "Savings Goals",
      "Crypto Integration"
    ],
    technologies: ["React Native", "Node.js", "PostgreSQL", "AWS"]
  },
  {
    id: "luxe-fashion",
    title: "Luxe Fashion",
    category: "E-Commerce",
    description: "High-performance headless storefront.",
    longDescription: "Luxe Fashion is a premium e-commerce experience built on a headless architecture. We decoupled the frontend from the backend to deliver lightning-fast page loads and a highly customizable user interface. The design emphasizes visual storytelling, allowing the products to shine through immersive imagery and smooth interactions.",
    gradient: "linear-gradient(45deg, #0f172a, #1e293b)",
    features: [
      "Headless Architecture",
      "Real-time Inventory",
      "AI Recommendations",
      "Visual Search",
      "Global Shipping"
    ],
    technologies: ["Next.js", "Shopify", "Tailwind CSS", "Vercel"]
  },
  {
    id: "taskflow-pro",
    title: "TaskFlow Pro",
    category: "SaaS",
    description: "Enterprise project management dashboard.",
    longDescription: "TaskFlow Pro is a comprehensive project management solution for enterprise teams. It addresses the complexity of managing large-scale projects with a clean, organized dashboard. Key features include advanced Gantt charts, resource allocation tools, and real-time collaboration capabilities, all wrapped in a modern, responsive interface.",
    gradient: "linear-gradient(45deg, #312e81, #4338ca)",
    features: [
      "Advanced Gantt Charts",
      "Resource Allocation",
      "Real-time Collaboration",
      "Automated Workflows",
      "Custom Reporting"
    ],
    technologies: ["Vue.js", "Firebase", "D3.js", "Docker"]
  },
  {
    id: "vital-stats",
    title: "Vital Stats",
    category: "HealthTech",
    description: "Patient monitoring platform.",
    longDescription: "Vital Stats connects patients and healthcare providers through a secure, real-time monitoring platform. We prioritized data security and ease of use, ensuring that critical health information is accessible when needed. The platform integrates with wearable devices to track vital signs and alert medical professionals to any anomalies.",
    gradient: "linear-gradient(45deg, #022c22, #064e3b)",
    features: [
      "Real-time Monitoring",
      "Wearable Integration",
      "Secure Data Transfer",
      "Telehealth Video",
      "Appointment Scheduling"
    ],
    technologies: ["Angular", "Python (Django)", "WebRTC", "Azure"]
  }
];
