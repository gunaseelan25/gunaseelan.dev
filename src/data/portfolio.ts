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

export interface ExperienceEntry {
  when: string;
  company: string;
  role: string;
  current?: boolean;
  /** Bullets contain inline <strong> markup and are rendered with `set:html`. */
  bullets: string[];
}

export const PROFILE = {
  name: "Gunaseelan",
  domain: "gunaseelan.dev",
  github: "gunaseelan25",
  email: "hello@gunaseelan.dev",
} as const;

export const HERO = {
  // Deliberately undated: a build-derived quarter would keep asserting
  // availability in quarters that are already booked.
  eyebrow: "available for select contracts",
  role: "Blockchain Engineer",
  /** Cycled by the typewriter in the h1. */
  typewriterWords: ["cross-chain", "Move-native", "exact-output", "production-grade"],
  headlineLead: "Building",
  headlineTail: "infrastructure at the edges of consensus.",
  lede: "I build production-grade decentralized infrastructure across Aptos, Solana, and EVM — DEX aggregators, bridge tooling, and payment rails that settle in under a minute.",
} as const;

export const NOW =
  "Building HashPay — a cross-chain payment gateway that settles to any chain in <60s with exact output amounts. QR-based deposits funded from any chain.";

export const ABOUT_PARAGRAPHS = [
  "<strong>Blockchain engineer</strong> with 5+ years building production-grade decentralized infrastructure across <strong>Aptos</strong>, <strong>Solana</strong>, and <strong>EVM</strong>. I write Move and Solidity, ship TypeScript backends that don't fall over, and care a lot about the parts of finance that look boring until they're not — settlement, routing, and determinism.",
  "At <strong>KanaLabs</strong> I've shipped a cross-chain DEX aggregator with multi-path split routing in Move, integrated 10+ DEXs, and built bridge infrastructure across 7+ chains using CCTP v1/v2, Relay, and Across. Before that, derivatives infra at <strong>EthosX</strong> on Arbitrum and BSC — contracts, backend, and the whole frontend.",
  "Hackathons: ETHIndia · ETHGlobal Singapore · Sui Liquid Staking (shortlisted by the Sui Foundation).",
];

export const SKILLS: SkillGroup[] = [
  { label: "Smart Contracts", items: ["Move", "Solidity", "Rust", "Anchor"] },
  {
    label: "Chains",
    items: [
      "Aptos",
      "Solana",
      "Ethereum",
      "Arbitrum",
      "Base",
      "BSC",
      "Polygon",
      "Avalanche",
      "Sui",
    ],
  },
  { label: "Cross-Chain", items: ["CCTP v1/v2", "Relay", "Across", "Wormhole"] },
  {
    label: "DEX & DeFi",
    items: ["Uniswap V3", "0x", "Paraswap", "ThalaSwap", "Cellana", "Pontem", "Hyperion"],
  },
  { label: "Frontend", items: ["TypeScript", "React", "Next.js", "wagmi", "viem"] },
  { label: "Tooling", items: ["Hardhat", "Foundry", "GCP/GKE", "Docker", "PostgreSQL"] },
];

export const PROJECTS: Project[] = [
  {
    name: "HashPay",
    pill: "Building",
    blurb:
      "Cross-chain payment gateway that settles to any chain in under 60 seconds with exact output amounts. QR-based deposits let users fund from any chain instantly.",
    // No links yet: hashpay.xyz still serves a registrar parking page and the
    // repo is private. Both 404'd/dead-ended for visitors.
    stack: ["CCTP v2", "Solana PDAs", "0x", "Paraswap", "Move", "TypeScript"],
  },
  {
    name: "KanaAggregator — Aptos DEX Aggregator",
    pill: "Production",
    blurb:
      "Move smart contracts for multi-path split routing across 10+ Aptos DEXs. Reverse AMM math for exact-output swaps. Parallelized TS aggregator using worker threads.",
    stack: ["Move", "Aptos", "TypeScript", "Worker Threads"],
    live: "https://app.kanalabs.io/swap",
    repo: "https://github.com/kanalabs",
  },
  {
    name: "Cross-Chain Aggregator",
    pill: "Production",
    blurb:
      "Bridge infrastructure across 7+ chains using CCTP v1/v2, Relay, and Across. Unified TypeScript interfaces over Solana, Aptos, and EVM transaction shapes.",
    stack: ["CCTP", "Relay", "Across", "Solana", "Aptos", "EVM"],
    live: "https://app.kanalabs.io",
    repo: "https://github.com/kanalabs",
  },
  {
    name: "EthosX OperPS",
    pill: "Shipped",
    blurb:
      "Derivatives trading platform across TradFi & crypto. Led smart contract integration on Arbitrum and BSC, backend trade execution, and full frontend with wagmi.",
    stack: ["Solidity", "Arbitrum", "BSC", "wagmi", "Node"],
    live: "https://operps.ethosx.finance",
    repo: "https://github.com/ethosX",
  },
  {
    name: "Solana Staking & Lending Backend",
    pill: "Shipped",
    blurb:
      "Aggregation backend for stake/unstake and lending/borrowing on Solana. Designed and shipped a multi-tier referral system for the Kana product surface.",
    stack: ["Solana", "Anchor", "TypeScript", "PostgreSQL"],
    repo: "https://github.com/kanalabs",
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
    when: "Jan 2022 — Present",
    company: "KanaLabs",
    role: "Blockchain Engineer",
    current: true,
    bullets: [
      "<strong>HashPay</strong> — payment gateway settling to any chain in &lt;60s. CCTP v1/v2 across ETH, Polygon, Avalanche, Base, BSC, Arbitrum, Aptos, Sui, Solana. Exact-out swap logic via 0x buyAmount and Paraswap side=BUY.",
      "<strong>KanaAggregator</strong> — Move contracts for multi-path split routing across 10+ DEXs (ThalaSwap, Cellana, Pontem, Hyperion, Amnis, Earnium, Cetus, Tappstable). Reverse AMM math for exact-output swaps.",
      "<strong>Cross-chain aggregator</strong> integrating CCTP, Relay, and Across across 7+ chains. Unified TS interfaces over Solana, Aptos, and EVM.",
      "<strong>Solana backend</strong> — staking, lending, and a shipped multi-tier referral system.",
    ],
  },
  {
    when: "2021 — 2022",
    company: "EthosX",
    role: "Blockchain & Full-Stack Engineer",
    bullets: [
      "Led smart contract integration for derivatives trading on <strong>Arbitrum</strong> and <strong>BSC</strong>.",
      "Built the backend server for trade execution and position management.",
      "Developed the full frontend UI with wallet connect and real-time contract interaction using <strong>wagmi</strong>.",
    ],
  },
];

export const RESUME = {
  href: "/gunaseelan-resume.pdf",
  label: "resume",
} as const;

export const CONTACT = {
  heading: "Let's build something settle-able.",
  blurb: "I'm taking on a small number of contracts and audits. Move, Solidity, or backend.",
} as const;
