/**
 * Portfolio content for the landing page.
 *
 * Ported from the standalone gunaseelan.dev landing page, where this lived as a
 * `window.PORTFOLIO` global consumed by a client-side React app. Here it is a
 * typed module read at build time so the page renders server-side.
 */

export interface SkillGroup {
  label: string;
  items: string[];
}

export interface Project {
  name: string;
  pill: string;
  blurb: string;
  stack: string[];
  live?: string;
  repo?: string;
}

export interface ExperienceRole {
  title: string;
  when: string;
  products?: string;
  /** Bullets contain inline <strong> markup and are rendered with `set:html`. */
  bullets: string[];
}

export interface ExperienceEntry {
  when: string;
  company: string;
  current?: boolean;
  roles: ExperienceRole[];
}

export const PROFILE = {
  name: "Gunaseelan",
  domain: "gunaseelan.dev",
  github: "gunaseelan25",
  email: "gunaon2509@gmail.com",
} as const;

export const HERO = {
  // Deliberately undated: a build-derived quarter would keep asserting
  // availability in quarters that are already booked.
  eyebrow: "open to backend, DevOps & select Web3 roles",
  role: "Backend & DevOps Engineer",
  /** Cycled by the typewriter in the h1. */
  typewriterWords: ["payment", "real-time", "event-driven", "production-grade"],
  headlineLead: "Building",
  headlineTail: "backend systems that move real money.",
  lede: "I build payment, trading and transaction systems in TypeScript and Node.js, and run them in production on Docker, Kubernetes, AWS and Cloudflare. Most of it shipped in Web3, where correctness moves real money.",
} as const;

export const NOW =
  "Architecting Vistapex — a prediction-market trading platform with real-time feeds, copy trading and automatic market resolution.";

export const ABOUT_PARAGRAPHS = [
  "<strong>Backend and DevOps engineer</strong> with 5+ years on payment, trading and transaction systems in <strong>TypeScript</strong> and <strong>Node.js</strong>. I own services end to end: API design, third-party integrations, <strong>PostgreSQL</strong> and <strong>Redis</strong> data layers, CI/CD and production operations. I enjoy building products from scratch and making complex systems simple to use.",
  "At <strong>Tradala Trade Solutions</strong> I work on <strong>Xyra Labs</strong> (formerly Kana Labs) and <strong>Vistapex</strong>. I built a merchant payment gateway that settles in under 60 seconds with exact amounts across 10 networks, am a core contributor to a trade-routing API across 10+ liquidity venues, and architected a prediction-market platform on Avalanche. I led the migration from AWS to Hetzner and Cloudflare, running on k3s, GitHub Actions and Prometheus.",
  "Web3 is where most of this shipped, with Move, Solidity and Rust (Anchor) contracts behind the services. Hackathons: ETHIndia · ETHGlobal Singapore · Sui Liquid Staking (shortlisted by the Sui Foundation).",
];

export const SKILLS: SkillGroup[] = [
  { label: "Languages", items: ["TypeScript", "JavaScript", "SQL", "Bash", "Python"] },
  {
    label: "Backend",
    items: [
      "Node.js",
      "Fastify",
      "Express",
      "REST",
      "WebSockets",
      "Webhooks",
      "Job queues",
      "Worker threads",
    ],
  },
  { label: "Data", items: ["PostgreSQL", "Redis", "MongoDB", "Prisma", "TypeORM"] },
  {
    label: "Infrastructure",
    items: [
      "Docker",
      "Kubernetes (k3s, EKS)",
      "AWS",
      "GCP",
      "Hetzner",
      "Cloudflare",
      "Caddy",
      "Traefik",
    ],
  },
  {
    label: "CI/CD & Ops",
    items: ["GitHub Actions", "Trivy", "Prometheus", "Grafana", "Loki", "Sentry", "K6"],
  },
  {
    label: "Web3",
    items: [
      "Solidity",
      "Move",
      "Rust (Anchor)",
      "CCTP",
      "Relay",
      "Across",
      "Polymarket CLOB",
      "wagmi",
    ],
  },
];

export const PROJECTS: Project[] = [
  {
    name: "Xyra Payment Gateway",
    pill: "Production",
    blurb:
      "Merchant payment gateway that settles in under 60 seconds with exact output amounts, orchestrating CCTP, Relay and Across across 10 networks behind one TypeScript backend. QR deposits and per-user deposit addresses on Alchemy webhooks.",
    stack: ["TypeScript", "Node.js", "Webhooks", "CCTP", "Relay", "Across"],
    live: "https://xyra.trade/swap",
  },
  {
    name: "Vistapex",
    pill: "Building",
    blurb:
      "Prediction-market trading platform on Avalanche that routes orders to Polymarket's order book. Market resolution service, per-user WebSocket feed, copy trading with risk limits, and k3s deploys with automatic rollback.",
    stack: ["TypeScript", "WebSockets", "k3s", "GitHub Actions", "Prometheus", "Grafana"],
    live: "https://www.vistapex.trade",
  },
  {
    name: "Trade-Routing API (KanaAggregator)",
    pill: "Production",
    blurb:
      "Path-finding and order-splitting engine across 10+ liquidity venues with reverse pricing math for exact-output trades. Redis cache layer, worker-thread quote pool with a priority queue, API keys, integrator fees and rate limiting.",
    stack: ["TypeScript", "Redis", "Worker Threads"],
    live: "https://xyra.trade/swap",
    repo: "https://github.com/kanalabs",
  },
  {
    name: "EthosX OPerps",
    pill: "Shipped",
    blurb:
      "Perpetual options trading platform: trade execution backend in Node.js, full-stack React frontend with wagmi, and Solidity contract integration on Arbitrum and BSC.",
    stack: ["Node.js", "React", "wagmi", "Solidity", "Arbitrum"],
    live: "https://operps.ethosx.finance",
    repo: "https://github.com/ethosX",
  },
  {
    name: "OBLIQ",
    pill: "Open source",
    blurb:
      "Gasless SDK for Solana with 1-click onboarding, sponsored transactions and USDC gas payments.",
    stack: ["TypeScript", "Solana", "SDK"],
    live: "https://obliq-demo.vercel.app",
    repo: "https://github.com/gunaseelan25/OBLIQ",
  },
  {
    name: "Sui Liquid Staking — Hackathon",
    pill: "Shortlisted",
    blurb:
      "Liquid staking primitive for Sui submitted to the Sui Foundation hackathon. Shortlisted from a global field; shipped end-to-end in a weekend.",
    // Repo is private; only the Sui Foundation write-up is linkable.
    stack: ["Sui Move", "TypeScript", "React"],
    live: "https://blog.sui.io/liquid-staking-hackathon-winners",
  },
];

export const EXPERIENCE: ExperienceEntry[] = [
  {
    when: "Dec 2021 — Present",
    company: "Tradala Trade Solutions",
    current: true,
    roles: [
      {
        title: "Senior Blockchain Developer",
        when: "Apr 2024 — Present",
        products: "Xyra Labs (formerly Kana Labs) and Vistapex",
        bullets: [
          "<strong>Payment gateway</strong> (live): settles in under 60s with exact amounts across 10 networks via CCTP, Relay and Across; QR deposits and an Alchemy-webhook deposit-address backend.",
          "<strong>Trade-routing API</strong>: order splitting across 10+ venues, Redis cache layer, worker-thread quote pool, API keys, integrator fees and rate limiting. Wrote the initial transfer relay service (Fastify, PostgreSQL, TypeORM).",
          "<strong>Vistapex</strong> (Jun 2026 — Present): architected the prediction-market platform: resolution service, WebSocket social feed, copy trading, settlement, PnL and leaderboards.",
          "<strong>DevOps</strong>: Docker, k3s, GitHub Actions CI/CD with image scanning and automatic rollback, Prometheus and Grafana; led the migration from AWS to Hetzner and Cloudflare.",
        ],
      },
      {
        title: "Software Developer",
        when: "Dec 2021 — Mar 2024",
        products: "Kana Labs (now Xyra Labs)",
        bullets: [
          "Built backend services for a DeFi trading platform that processed <strong>2M+ transactions</strong>, served 100K+ users and facilitated $8B+ in volume.",
          "<strong>KanaAggregator</strong>: production trade-routing engine splitting orders across 10+ venues, with reverse pricing math for exact-output trades and worker-thread TypeScript services.",
          "Unified TypeScript SDKs over CCTP, Relay and Across across 7+ networks; staking and lending backend (TypeScript, PostgreSQL, Rust with Anchor) with multi-tier referrals.",
          "<strong>EthosX OPerps</strong> (client project, Aug 2023 — Sep 2024): perpetual options platform with a Node.js trade execution backend, React and wagmi frontend, and Solidity integration on Arbitrum and BSC.",
        ],
      },
    ],
  },
];

export const RESUME = {
  href: "/resume.pdf",
  label: "resume",
} as const;

export const CONTACT = {
  heading: "Backend work and DevOps.",
  blurb:
    "I enjoy building products from scratch and making complex systems simple to use. Open to backend, DevOps and select Web3 roles in payments and infrastructure.",
} as const;
