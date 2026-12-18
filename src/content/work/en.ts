import type { WorkContent } from "@/features/work/types";

export const enWork: WorkContent = {
  eyebrow: "Professional engagements",
  title: "Work with me",
  description: "I help founders, individuals and organizations develop digital products, improve software systems and explore collaborations in technology and digital media.",
  offerings: {
    web: {
      title: "Web & Digital Experiences",
      description: "Build a website or online store that presents your business clearly, makes content manageable and helps visitors take the next step.",
      capabilities: [
        "Website development",
        "E-commerce",
        "Content management systems",
        "SEO and accessibility",
        "Internationalization",
        "Digital experience design",
      ],
    },
    product: {
      title: "Software & Product Development",
      description: "Turn a defined product idea into a working MVP or application, with the features and workflows your users need.",
      capabilities: [
        "MVP development",
        "SaaS platforms",
        "Custom applications",
        "Customer portals",
        "Community platforms",
        "Internal business tools",
      ],
    },
    infrastructure: {
      title: "Infrastructure & Automation",
      description: "Connect services, structure data and automate recurring tasks to make your digital systems easier to operate and maintain.",
      capabilities: [
        "APIs and integrations",
        "Database architecture",
        "Authentication and access control",
        "Workflow automation",
        "Analytics and measurement",
        "Deployment and reliability",
      ],
    },
    sponsorships: {
      title: "Media & Sponsorships",
      description: "Introduce relevant products and brands to my audience through sponsored content and individually scoped collaborations.",
      capabilities: [
        "Sponsored content",
        "Product introductions",
        "Brand campaigns",
        "Content collaborations",
        "Audience distribution",
        "Affiliate collaborations",
      ],
    },
    partnerships: {
      title: "Strategic Partnerships",
      description: "Explore ongoing collaborations around a shared product, audience or commercial opportunity, with responsibilities agreed together.",
      capabilities: [
        "Long-term collaborations",
        "Joint ventures",
        "Referral partnerships",
        "Brand ambassadorships",
        "Product partnerships",
        "Entrepreneurial collaborations",
      ],
    },
    advisory: {
      title: "Advisory & Consulting",
      description: "Clarify technical decisions, define project requirements and identify practical improvements through a separately scoped advisory engagement.",
      capabilities: [
        "Technical strategy",
        "Software architecture",
        "Product planning",
        "Technical audits",
        "Digital transformation",
        "Project scoping",
      ],
    },
  },
  process: {
    "title": "How we work together",
    "steps": [
      {
        "id": "define",
        "title": "Define",
        "description": "Understand the objectives, requirements and constraints. The Project Builder can help prepare an initial brief."
      },
      {
        "id": "scope",
        "title": "Scope",
        "description": "Agree on deliverables, trade-offs, timeline and commercial terms before development begins."
      },
      {
        "id": "build",
        "title": "Build",
        "description": "Develop and validate the agreed solution in manageable iterations."
      },
      {
        "id": "deliver",
        "title": "Deliver",
        "description": "Prepare the agreed deliverables, deployment and handoff. Ongoing support is scoped separately."
      }
    ]
  },
  inquire: "Inquire",
  builder: {
    title: "Turn your idea into a project",
    description: "Define what you want to build, select the capabilities you need and explore different design directions. Prepare a structured project brief before we discuss the details.",
    action: "Configure your project",
  },
  correspondence: {
    title: "Start a conversation",
    description: "Every project and partnership is different. Get in touch to discuss your ideas, requirements or opportunities.",
    action: "Get in touch",
  },
};
