export interface Project {
  id: string
  title: string
  tagline: string
  description: string
  problem: string
  solution: string
  contribution: string
  tech: string[]
  challenges: string
  implementation: string
  github?: string
  demo?: string
  status: 'completed' | 'in-progress'
  category: string
  highlight?: string
}

export const projects: Project[] = [
  {
    id: 'concord',
    title: 'CONCORD',
    tagline: 'Bridging the gap between Confluence requirements and Jira development work',
    description:
      'Built for Atlassian Codegeist 2026, CONCORD tackles a common engineering problem: the gap between what teams document as requirements and what actually gets tracked as development work. It connects Confluence specifications with Jira issues to identify conflicting requirements, missing task coverage, and potential specification drift.',
    problem:
      'Teams frequently fall out of sync between what is documented in Confluence specifications and what actually gets tracked in Jira issues. Relying on manual cross-checking makes it easy to miss conflicting numeric constraints, overlooked requirements, and silent specification drift before release.',
    solution:
      'Built for Atlassian Codegeist 2026, CONCORD connects Confluence specifications with Jira issues to surface evidence-backed findings on contradictions, missing task coverage, and potential specification drift. The goal is to help developers catch inconsistencies earlier, reduce overlooked requirements, and build with greater confidence that their work aligns with the original specifications.',
    contribution:
      'Designed and built the read-only Atlassian Forge application end-to-end: a Confluence macro, Jira global and project pages, a Rovo-powered Auditor agent (`CONCORD Auditor`), an Atlassian MCP integration exposing `analyze-spec-drift`, a deterministic detection engine with unit normalization and inequality comparison, and an 8-workspace UI built with `@forge/react`.',
    tech: ['Atlassian Forge', 'Node.js', 'React', 'Confluence API', 'Jira API', 'Rovo Agent', 'Atlassian MCP'],
    challenges:
      'Making drift detection explainable and trustworthy without hallucinated findings required building a deterministic rule-based engine rather than relying on opaque LLM guesses. Handling numeric constraints across different units, discrete inequality bounds, API cursor/token pagination, and transient rate limits (`429`/`5xx`) with bounded retries were key engineering challenges.',
    implementation:
      'Runs on Atlassian Forge (`nodejs22.x`) in strictly read-only mode with least-privilege scopes (`read:jira-work`, `read:page:confluence`, `read:content-details:confluence`, `read:space:confluence`). Queries Confluence REST API v2 and Jira enhanced JQL search with pagination and deduplication, runs deterministic constraint extraction and weighted concept matching, and delivers reconciled findings across Overview, Intelligence, Requirements, Traceability, Change Impact, Governance, Reports, and Settings workspaces — plus the Rovo Auditor and MCP action.',
    highlight: 'Atlassian Codegeist 2026',
    status: 'completed',
    category: 'Atlassian Forge · Rovo',
  },
  {
    id: 'socialprotect',
    title: 'SocialProtect',
    tagline: 'AI-assisted scam intelligence & digital safety platform',
    description:
      'SocialProtect is an intelligent platform that helps users identify and avoid digital scams. It leverages Gemini AI for analysis, integrates Bright Data Scraper Studio for real-time web scraping, and provides actionable risk indicators with user guidance.',
    problem:
      'Digital scams have grown exponentially — phishing links, fraudulent e-commerce sites, and social-engineering attacks are increasingly sophisticated. Most users lack technical tools to quickly evaluate whether a URL, message, or digital entity is trustworthy.',
    solution:
      'A web platform where users can submit suspicious links, messages, or social profiles. The platform scrapes public data via Bright Data, passes it through Gemini AI for multi-factor analysis, and returns a structured risk report with confidence scores and guidance.',
    contribution:
      'Full-stack development including Python FastAPI backend, Gemini API integration for semantic scam pattern detection, Bright Data Scraper Studio wiring with retry and fallback scraping logic, and a React + JavaScript frontend for intuitive UX.',
    tech: ['Python', 'FastAPI', 'Gemini API', 'Bright Data', 'React', 'JavaScript'],
    challenges:
      'Scraping reliability was the primary challenge — many scam sites actively block bots. Implemented a multi-layer fallback mechanism using Bright Data\'s residential proxies and introduced retry logic with exponential back-off. Ensuring Gemini\'s analysis stayed focused on structured risk output required careful prompt engineering.',
    implementation:
      'Backend: FastAPI exposes REST endpoints. Each submission triggers an async scraping job via Bright Data API. The scraped HTML and metadata are chunked and sent to Gemini API with a structured prompt requesting JSON risk indicators. The frontend polls for the result and renders an interactive risk card with expandable detail.',
    highlight: 'Into the Scrape-Verse Hackathon',
    status: 'completed',
    category: 'AI · Web · Security',
  },
  {
    id: 'pujago',
    title: 'PujaGo',
    tagline: 'Durga Puja crowd companion — smart festival navigation',
    description:
      'PujaGo is a mobile-first companion application designed to help festival-goers navigate Durga Puja celebrations more effectively. It integrates Map APIs for real-time route planning and focuses on making the festival experience genuinely useful for visitors.',
    problem:
      'Durga Puja in West Bengal brings millions of visitors to cities that temporarily transform into open-air art galleries. Navigation during peak festival hours is chaotic — most mapping tools don\'t account for crowd density, temporary pandal structures, or themed routes.',
    solution:
      'An application that layers crowd intelligence on top of standard map data, allows users to discover pandals by proximity and theme, and provides estimated walking times adjusted for crowd conditions during peak hours.',
    contribution:
      'Map API integration, debugging and optimization of rendering performance for dense POI layers, database design for pandal metadata and user-submitted crowd reports, and overall product thinking for the visitor experience.',
    tech: ['Map API', 'React', 'Firebase', 'JavaScript', 'Node.js'],
    challenges:
      'Managing large amounts of POI (Points of Interest) data without degrading map performance was non-trivial. Implemented clustering and viewport-aware loading. Database schema needed to handle time-sensitive crowd data while remaining queryable in near-real-time.',
    implementation:
      'The app uses a tile-based map layer with custom marker clustering. Pandal data is stored in Firestore with geohash indexing for proximity queries. Crowd density is estimated from user reports aggregated every 15 minutes. The routing engine adjusts suggested paths based on density scores.',
    status: 'completed',
    category: 'Mobile · Maps · Community',
  },
]
