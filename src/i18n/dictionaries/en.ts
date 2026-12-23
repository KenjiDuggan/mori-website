/**
 * English copy. This object's shape is the source of truth for every locale:
 * fr.ts is typed as `Dictionary`, so a missing key fails the type check.
 *
 * Items marked PLACEHOLDER are illustrative and must be replaced with real,
 * approved content before launch (see docs/IMPLEMENTATION_PLAN.md §7).
 */
const en = {
  meta: {
    title: "Mori Technologies — Software engineering studio in Montréal",
    description:
      "Mori Technologies is an independent software engineering studio in Montréal building custom web applications, mobile apps, AI integrations and business software.",
    pages: {
      services: {
        title: "Services",
        description:
          "Custom web applications, mobile development, AI integration, business automation and product development from Mori Technologies.",
      },
      work: {
        title: "Our work",
        description: "Selected case studies and software products engineered by Mori Technologies.",
      },
      about: {
        title: "About",
        description: "An independent software engineering studio in Montréal, built on craft, clarity and long-term partnership.",
      },
      contact: {
        title: "Start a project",
        description: "Tell us about your project. We reply to every inquiry within two business days.",
      },
    },
  },

  nav: {
    services: "Services",
    work: "Our Work",
    products: "Products",
    about: "About",
    contact: "Contact",
    experience: "The Mori Experience",
    cta: "Start a Project",
    menu: "Menu",
    close: "Close",
    skip: "Skip to content",
    home: "Mori Technologies home",
    language: "Language",
    switchTo: "Français",
  },

  hero: {
    eyebrow: "Independent software engineering studio · Montréal, Canada",
    headline: "We build software that moves your business forward.",
    description:
      "Mori Technologies is an independent software engineering studio specializing in custom web applications, mobile development, AI integration and technical consulting.",
    primaryCta: "Start a Project",
    secondaryCta: "Explore Our Work",
    highlights: [
      "Senior engineers on every engagement",
      "Bilingual, English and French",
      "Fixed-scope or ongoing partnerships",
    ],
  },

  expertise: {
    eyebrow: "Engineering expertise",
    title: "Senior engineering, without the agency overhead.",
    intro:
      "You work directly with the people who design and write your software. No account managers, no hand-offs, no surprises.",
    pillars: [
      {
        title: "Built to last",
        body: "Typed, tested and documented code your team can own. We design for the second year of a product, not just the launch.",
      },
      {
        title: "Fast by default",
        body: "Performance budgets, accessibility and SEO are part of the definition of done, not a phase at the end.",
      },
      {
        title: "Clear communication",
        body: "Weekly demos, written decisions and a shared roadmap. You always know what is shipping and why.",
      },
      {
        title: "Modern, proven stack",
        body: "TypeScript, React, Next.js, React Native, Node, Python, PostgreSQL and the major clouds. Chosen for your problem, not our habits.",
      },
    ],
    stackLabel: "Technologies we work with",
    stack: [
      "TypeScript",
      "React",
      "Next.js",
      "React Native",
      "Node.js",
      "Python",
      "PostgreSQL",
      "AWS",
      "Vercel",
      "OpenAI & Anthropic APIs",
    ],
  },

  services: {
    eyebrow: "Services",
    title: "What we build",
    intro: "Five ways we help companies turn complex problems into dependable software.",
    learnMore: "All services",
    items: [
      {
        id: "web",
        title: "Web applications",
        problem: "You need a professional digital presence and a platform you can rely on.",
        summary:
          "Fast, accessible and secure web applications, from marketing sites to customer portals and internal platforms.",
        deliverables: ["Next.js and React applications", "Customer portals and dashboards", "Headless CMS and e-commerce", "Accessibility (WCAG 2.2 AA)"],
      },
      {
        id: "mobile",
        title: "Mobile applications",
        problem: "You have a mobile product idea and need the expertise to bring it to market.",
        summary:
          "Cross-platform iOS and Android apps with native quality, built once and maintained as one codebase.",
        deliverables: ["React Native and Expo", "Offline-first data sync", "App Store and Play Store release", "Push notifications and analytics"],
      },
      {
        id: "automation",
        title: "Business automation",
        problem: "Your team relies on spreadsheets, manual data entry and repetitive admin work.",
        summary:
          "Custom business software that centralizes your information and automates the workflows that slow you down.",
        deliverables: ["Internal tools and back-offices", "Workflow and approval automation", "Integrations with your existing systems", "Reporting and data pipelines"],
      },
      {
        id: "ai",
        title: "AI integration",
        problem: "You have valuable information but struggle to turn it into actionable insight.",
        summary:
          "Practical AI features grounded in your data: search, summarization, document processing and assistants your team will actually use.",
        deliverables: ["Retrieval over your documents", "LLM features in existing products", "Document and data extraction", "Evaluation and guardrails"],
      },
      {
        id: "product",
        title: "Product development",
        problem: "You need to turn an early-stage concept into a working product.",
        summary:
          "End-to-end MVP development, from discovery and architecture through to deployment and your first users.",
        deliverables: ["Discovery and technical scoping", "Architecture and prototyping", "MVP build and launch", "Technical consulting and audits"],
      },
    ],
  },

  work: {
    eyebrow: "Products & case studies",
    title: "Software we have engineered",
    intro: "Proprietary products we build and operate, alongside selected client engagements.",
    productsLabel: "Mori products",
    caseStudiesLabel: "Case studies",
    viewAll: "See all work",
    placeholderNote: "Sample content. Final products and case studies coming soon.",
    products: [
      {
        id: "jinsei",
        name: "Jinsei",
        nameJa: "人生",
        tagline: "Life is a skill tree. Turn anything you want to learn into a personalized skill map, log your practice and watch your mastery grow.",
        tags: ["Web", "Learning"],
        status: "Private beta",
        url: "https://jinsei.moritechnologies.com/",
        cta: "Visit Jinsei",
      },
      {
        id: "kommon",
        name: "Kommon",
        tagline: "Borrow, share, connect. A neighbourhood lending app where condo and apartment residents lend, borrow and help each other within their building.",
        tags: ["iOS", "Community"],
        status: "On iOS · Android in development",
        nameJa: "",
        url: "https://apps.apple.com/us/app/kommon/id6767947675",
        cta: "View on the App Store",
      },
      {
        id: "odoru",
        name: "Odoru",
        nameJa: "",
        tagline: "Learn bachata and salsa moves, combine them into sequences, and practise on the beat.",
        tags: ["Web", "Dance"],
        status: "Public beta",
        url: "https://odoru.moritechnologies.com/app/discover",
        cta: "Try Odoru",
      },
    ],
    caseStudies: [
      {
        id: "logistics-portal",
        client: "Regional logistics company", // PLACEHOLDER
        title: "Replacing twelve spreadsheets with one dispatch platform",
        summary: "A web platform that centralizes orders, routes and invoicing for a distributed operations team.",
        service: "Business automation",
        outcome: "Manual data entry removed from daily dispatch",
      },
      {
        id: "health-app",
        client: "Health and wellness startup", // PLACEHOLDER
        title: "From prototype to App Store in one product cycle",
        summary: "A cross-platform mobile app with offline journaling, reminders and a secure sync backend.",
        service: "Mobile applications",
        outcome: "Launched on iOS and Android from one codebase",
      },
      {
        id: "knowledge-search",
        client: "Professional services firm", // PLACEHOLDER
        title: "Making twenty years of documents answerable",
        summary: "An internal AI search tool over contracts and reports, with citations and access controls.",
        service: "AI integration",
        outcome: "Research that took hours now takes minutes",
      },
    ],
  },

  process: {
    eyebrow: "How we work",
    title: "A calm, deliberate process",
    intro: "Every engagement follows the same four steps, so you always know where things stand.",
    steps: [
      {
        title: "Discover",
        body: "We learn your business, users and constraints, then agree on goals and what success looks like.",
      },
      {
        title: "Design",
        body: "Architecture, scope and interface design, delivered as a clear plan with estimates you can budget against.",
      },
      {
        title: "Build",
        body: "Short iterations with weekly demos. You see working software early and steer it as we go.",
      },
      {
        title: "Launch & grow",
        body: "Deployment, monitoring and handover, followed by ongoing support or a roadmap for what comes next.",
      },
    ],
  },

  engagement: {
    eyebrow: "Engagement models",
    title: "Work with us the way that fits",
    items: [
      {
        title: "Fixed-scope project",
        body: "A defined outcome, timeline and price. Best for MVPs, new platforms and clearly scoped builds.",
        bestFor: "New products and well-defined projects",
      },
      {
        title: "Dedicated team",
        body: "Mori engineers embedded with your team on a monthly basis, working from your backlog and rituals.",
        bestFor: "Ongoing product development",
      },
      {
        title: "Technical consulting",
        body: "Architecture reviews, code audits, AI strategy and hiring support, billed by the day or week.",
        bestFor: "Decisions, audits and second opinions",
      },
    ],
    cta: "Discuss your project",
  },

  experiencePromo: {
    eyebrow: "Beyond the interface",
    title: "Discover what we build, differently.",
    description:
      "Step inside an interactive digital forest and explore how Mori transforms complex business challenges into thoughtfully engineered software.",
    cta: "Enter the Mori Experience",
    secondary: "An interactive engineering showcase built by Mori Technologies.",
    imageAlt: "A misty Japanese-inspired forest path at dawn, preview of the Mori Experience.",
  },

  about: {
    eyebrow: "About Mori",
    title: "Small by design. Serious about craft.",
    body: [
      "Mori means forest in Japanese. A forest grows slowly, is built to last and is stronger as a connected whole. That is how we think about software.",
      "We are an independent studio based in Montréal, working with founders, growing businesses and agencies across Canada and beyond, in English and in French.",
    ],
    values: [
      { title: "Craft", body: "We take pride in the details users never notice because they just work." },
      { title: "Clarity", body: "Plain language, honest estimates and written decisions." },
      { title: "Longevity", body: "Software and relationships that last beyond the first release." },
    ],
    cta: "More about us",
  },

  partnerships: {
    eyebrow: "Agency partnerships",
    title: "An engineering partner for agencies and studios",
    body: "Design and marketing agencies bring us in when a project needs serious engineering. We work under your brand or alongside it, follow your process and protect your client relationship.",
    points: ["White-label development", "Overflow capacity for busy periods", "Technical scoping for proposals", "Long-term maintenance of delivered sites"],
    cta: "Partner with Mori",
  },

  contact: {
    eyebrow: "Start a project",
    title: "Tell us what you are building.",
    intro: "Share a few details and we will reply within two business days with next steps. No sales sequences, just a conversation.",
    emailLabel: "Prefer email?",
    locationLabel: "Studio",
    location: "Montréal, Québec, Canada",
    form: {
      name: "Name",
      email: "Work email",
      company: "Company (optional)",
      service: "What do you need?",
      servicePlaceholder: "Select a service",
      serviceOther: "Something else",
      budget: "Estimated budget (optional)",
      budgetPlaceholder: "Select a range",
      budgets: ["Under $15k", "$15k – $50k", "$50k – $150k", "$150k+", "Not sure yet"],
      message: "Project details",
      messageHint: "Goals, timeline, anything we should know.",
      consent: "Mori may use this information to respond to your inquiry. We never share it.",
      submit: "Send inquiry",
      sending: "Sending…",
      success: "Thank you. Your inquiry is on its way, and we will be in touch within two business days.",
      error: "Something went wrong. Please try again or email us directly.",
      required: "Required",
      invalidEmail: "Enter a valid email address",
      tooShort: "Please add a little more detail (at least 20 characters)",
    },
  },

  footer: {
    tagline: "Rooted in engineering. Built for growth.",
    description: "Independent software engineering studio in Montréal.",
    company: "Company",
    servicesHeading: "Services",
    connect: "Connect",
    rights: "All rights reserved.",
    madeIn: "Designed and engineered in Montréal.",
    backToTop: "Back to top",
  },

  pages: {
    services: {
      title: "Services",
      intro:
        "We design, build and maintain software for companies that care about quality. Each service can stand alone or combine into one engagement.",
      problemLabel: "The challenge",
      deliverablesLabel: "What we deliver",
    },
    work: {
      title: "Our work",
      intro: "A selection of the products we build and the problems we have solved for clients.",
    },
    about: {
      title: "About Mori",
      intro: "An independent studio for companies that want senior engineering and a long-term partner.",
      valuesTitle: "What we value",
    },
    contact: {
      title: "Start a project",
    },
    notFound: {
      title: "This path leads nowhere.",
      body: "The page you are looking for does not exist or has moved.",
      cta: "Back to home",
    },
  },
};

export type Dictionary = typeof en;
export default en;
