import portraitImg from '../assets/images/ashish-mehar-bilaspur-engineer.webp';
import swadeshiRaipurImg from '../assets/images/swadeshi_mela_face_ai.webp';
import cbtPlatformImg from '../assets/images/physical_education_cbt.webp';
import swadeshiBilaspurImg from '../assets/images/swadeshi_mela_bilaspur.webp';

export interface CaseStudyDetail {
  slug: string;
  title: string;
  subtitle: string;
  kicker: string;
  timeline: string;
  location: string;
  liveUrl: string;
  repoUrl?: string;
  heroImage?: string;
  heroImageAlt: string;
  overview: string;
  problem: string;
  solution: string;
  keyMetrics: { label: string; value: string; note: string }[];
  pipelineSteps: { step: string; title: string; detail: string }[];
  engineeringDecisions: { title: string; explanation: string }[];
  stack: string[];
}

export interface ProjectItem {
  id: string;
  tier: 'A' | 'B' | 'C';
  title: string;
  shortTitle: string;
  kicker: string;
  summary: string;
  context?: string;
  engineering: string;
  scale?: string;
  stack: string[];
  liveUrl: string;
  liveLabel: string;
  repoUrl?: string;
  repoLabel?: string;
  image?: string;
  imageAlt: string;
  caseStudySlug?: string;
  interactiveDemo?: 'face-ai' | 'cbt' | 'news' | 'kheti' | 'jungletak';
}

export interface ArchitectureFlow {
  id: string;
  index: string;
  title: string;
  domain: string;
  summary: string;
  stages: {
    label: string;
    detail: string;
  }[];
  outcome: string;
}

export interface OpenSourceRepo {
  name: string;
  domain: string;
  description: string;
  url: string;
  language: string;
}

export interface CapabilityTrack {
  index: string;
  title: string;
  audience: string;
  description: string;
  deliverables: string[];
}

export interface TimelineEntry {
  period: string;
  headline: string;
  detail: string;
}

export interface MasteryPillar {
  id: string;
  index: string;
  title: string;
  summary: string;
  skills: string[];
  proofLabel: string;
  proofUrl: string;
  direction: 'left' | 'right' | 'diag-left' | 'diag-right';
}

export interface SocialHub {
  id: string;
  label: string;
  handle: string;
  role: string;
  description: string;
  url: string;
  cta: string;
  external: boolean;
}

export const PROFILE = {
  name: 'Ashish Mehar',
  monogram: 'AM',
  role: 'Full-Stack & AI Systems Engineer',
  studio: 'Founder, Developer Bilaspur',
  availability: 'Available for AI, EdTech & Full-Stack Builds',
  region: 'Bilaspur & Raipur, IN',
  email: 'me@ashishmehar.in',
  githubUrl: 'https://github.com/ashishmehar',
  githubHandle: '@ashishmehar',
  instagramUrl: 'https://www.instagram.com/ashishmehar.in?gwpx=MXRyMW1iZG44dDQxeg==',
  instagramHandle: '@ashishmehar.in',
  linkedinUrl: 'https://www.linkedin.com/in/ashish-mehar-b6aa77266',
  linkedinHandle: 'in/ashish-mehar-b6aa77266',
  studioUrl: 'https://developerbilaspur.in',
  portraitUrl: portraitImg,
  portraitAlt: 'Ashish Mehar — Full-Stack and AI Systems Engineer in Bilaspur',
  specs: [
    { label: 'Role', value: 'Technical Lead & AI Product Builder' },
    { label: 'Location', value: 'Bilaspur, Chhattisgarh (India)' },
    { label: 'Studio', value: 'Developer Bilaspur' },
    { label: 'Core', value: 'React 19 · TypeScript · Supabase · AI Vision' },
  ],
};

export const MARQUEE_ITEMS = [
  'React 19 & TypeScript',
  'NTA-Grade Bilingual EdTech',
  'Autonomous AI Agents',
  '68-Source News Pipelines',
  'UPI Micro-Payment Systems',
  'Multimodal Agri-Tech',
  'Computer Vision & Face AI',
  'Developer Bilaspur',
];

export const PROOF_METRICS = [
  {
    value: '7+',
    label: 'Live Platforms Shipped',
    context: 'EdTech, AI, News, Agri-Tech & Events',
  },
  {
    value: '1,333+',
    label: 'Bilingual CBT MCQs',
    context: 'Server-scored EN/HI exams + UPI unlocks',
  },
  {
    value: '68+',
    label: 'Automated Data Sources',
    context: 'AI-deduped & summarized every 15 mins',
  },
  {
    value: '6+',
    label: 'Open-Source AI Repos',
    context: 'Vision, editorial agents & automation',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'the-physical-education',
    tier: 'A',
    title: 'The Physical Education',
    shortTitle: 'NTA-Grade CBT & Micro-Payment Engine',
    kicker: 'EdTech · Revenue Platform · Live in Production',
    summary:
      'Full-stack competitive examination platform featuring authentic NTA exam ergonomics, instant English/हिन्दी switching, server-verified scoring, and automated UPI unlocks.',
    context: 'Built for competitive physical education aspirants across India.',
    engineering:
      'Bilingual English/हिन्दी toggle, authentic NTA exam layout, +3/−1 negative marking, daily coin streak gamification, server-verified test evaluation, Cashfree micro-transactions (₹21 single test / ₹279 all-access).',
    scale: '26+ Live Mock Tests · 1,333+ Bilingual MCQs',
    stack: ['React 19', 'TypeScript', 'Vite', 'Express Serverless', 'Supabase PostgreSQL'],
    liveUrl: 'https://thephysicaleducation.in',
    liveLabel: 'thephysicaleducation.in',
    image: cbtPlatformImg,
    imageAlt: 'The Physical Education NTA-grade bilingual CBT examination platform engineered by Ashish Mehar',
    caseStudySlug: 'the-physical-education-cbt',
    interactiveDemo: 'cbt',
  },
  {
    id: 'local-news-bilaspur',
    tier: 'A',
    title: 'Local News Bilaspur',
    shortTitle: 'Autonomous Hyperlocal News Intelligence',
    kicker: 'AI Automation · 68+ Sources · 15-Min Cycle',
    summary:
      'Automated hyperlocal intelligence engine pulling 68+ verified sources (RSS, government portals, YouTube) every 15 minutes with AI deduplication, neutral summaries, and bilingual UI.',
    context: 'Serving Bilaspur & regional readers with zero manual newsroom triage.',
    engineering:
      'Scheduled ingestion scheduler → fault-isolated RSS/portal/YouTube adapters → semantic duplicate clustering → concise bilingual EN/HI summaries with direct source links.',
    scale: '68+ Verified Sources · 15-Min Auto Refresh',
    stack: ['TypeScript', 'Node.js Pipelines', 'AI Deduplication', 'RSS & Portal Scrapers'],
    liveUrl: 'https://localnews.developerbilaspur.in',
    liveLabel: 'localnews.developerbilaspur.in',
    repoUrl: 'https://github.com/ashishmehar/bilaspur-news-intelligence',
    repoLabel: 'bilaspur-news-intelligence',
    imageAlt: 'Local News Bilaspur autonomous 68-source intelligence pipeline interface built by Ashish Mehar',
    caseStudySlug: 'local-news-ai',
    interactiveDemo: 'news',
  },
  {
    id: 'kheti-ai',
    tier: 'B',
    title: 'Kheti AI',
    shortTitle: 'Multimodal Agri-Tech Platform',
    kicker: 'Multimodal AI · Voice & Vision',
    summary:
      'Multimodal Agri-Tech platform featuring a Voice & Vision AI Crop Doctor, Hindi/English localization, live mandi rates, and farmer marketplace workflows.',
    engineering: 'Image-based crop diagnosis paired with voice guidance tuned for regional growers.',
    stack: ['React', 'Multimodal Vision AI', 'Voice UX', 'EN/HI Localization'],
    liveUrl: 'https://khetiai.developerbilaspur.in',
    liveLabel: 'khetiai.developerbilaspur.in',
    imageAlt: 'Kheti AI multimodal voice and vision crop doctor platform built by Ashish Mehar',
    interactiveDemo: 'kheti',
  },
  {
    id: 'swadeshi-mela-raipur',
    tier: 'B',
    title: 'Swadeshi Mela Raipur 2026',
    shortTitle: 'AI Face Recognition & Event Platform',
    kicker: 'Computer Vision · 350+ Stalls · Live Ops',
    summary:
      'Selfie-driven photo discovery engine and live event operations portal deployed at Science College Ground, Raipur.',
    context: 'Science College Ground, Raipur · 350+ stalls · High public footfall.',
    engineering:
      'Selfie upload → AI face embedding extraction → similarity search across crowd photo database → instant gallery retrieval + live mela management.',
    stack: ['React', 'TypeScript', 'Face Embeddings', 'Vector Search', 'Cloud Storage'],
    liveUrl: 'https://swadeshimelaraipur.developerbilaspur.in',
    liveLabel: 'swadeshimelaraipur.developerbilaspur.in',
    repoUrl: 'https://github.com/ashishmehar/Swadeshi-Mela-Raipur-2026',
    repoLabel: 'Swadeshi-Mela-Raipur-2026',
    image: swadeshiRaipurImg,
    imageAlt: 'Ashish Mehar live AI face recognition kiosk system for Swadeshi Mela Raipur 2026',
    caseStudySlug: 'swadeshi-mela-face-ai',
    interactiveDemo: 'face-ai',
  },
  {
    id: 'jungle-tak',
    tier: 'C',
    title: 'Jungle Tak',
    shortTitle: 'Startup Digital Platform',
    kicker: 'Institutional Build · GGV Koni, Bilaspur',
    summary:
      'Startup platform built for Jungle Tak Multiventure Pvt. Ltd., incubated at DST-iTBI, Guru Ghasidas Vishwavidyalaya (Koni, Bilaspur).',
    engineering: 'Responsive startup web presence structured for institutional credibility and growth.',
    stack: ['React', 'TypeScript', 'Tailwind CSS'],
    liveUrl: 'https://jungletak.in',
    liveLabel: 'jungletak.in',
    imageAlt: 'Jungle Tak Multiventure Pvt. Ltd. startup platform engineered by Ashish Mehar',
    interactiveDemo: 'jungletak',
  },
  {
    id: 'swadeshi-mela-bilaspur',
    tier: 'C',
    title: 'Swadeshi Mela Bilaspur 2026',
    shortTitle: 'Official Event Gallery & Showcase Portal',
    kicker: 'Public Event Infrastructure · Bilaspur',
    summary:
      'Official public event gallery and digital showcase portal built to handle regional visitor browsing and exhibition highlights.',
    engineering: 'Fast gallery delivery, mobile-first layout, and clean public event directory.',
    stack: ['React', 'TypeScript', 'CDN Media Delivery'],
    liveUrl: 'https://swadeshimela.developerbilaspur.in',
    liveLabel: 'swadeshimela.developerbilaspur.in',
    image: swadeshiBilaspurImg,
    imageAlt: 'Swadeshi Mela Bilaspur 2026 official event portal built by Ashish Mehar',
  },
];

export const CASE_STUDIES: Record<string, CaseStudyDetail> = {
  'swadeshi-mela-face-ai': {
    slug: 'swadeshi-mela-face-ai',
    title: 'Swadeshi Mela Raipur 2026',
    subtitle: 'Real-Time AI Face Recognition & Live Event Operations Platform',
    kicker: 'Computer Vision Case Study · Dec 18–25, 2026',
    timeline: 'December 18–25, 2026',
    location: 'Science College Ground, Raipur, Chhattisgarh',
    liveUrl: 'https://swadeshimelaraipur.developerbilaspur.in',
    repoUrl: 'https://github.com/ashishmehar/Swadeshi-Mela-Raipur-2026',
    heroImage: swadeshiRaipurImg,
    heroImageAlt: 'Swadeshi Mela Raipur 2026 AI Face Recognition system by Ashish Mehar',
    overview:
      'Large public exhibitions generate thousands of candid photographs across hundreds of stalls, yet visitors almost never receive their photos. Engineered for Swadeshi Mela Raipur 2026, this system lets any attendee snap a quick selfie on mobile and retrieve every matching crowd photo within seconds—alongside live mela schedule and stall management.',
    problem:
      'Manual folder browsing across thousands of event photographs on patchy outdoor mobile networks creates immediate drop-off. Organizers also needed a single reliable public hub covering 350+ stalls without requiring attendees to download a native app.',
    solution:
      'Built a browser-native selfie capture and embedding pipeline paired with indexed similarity matching. Event photographers upload batches straight into the gallery index, face embeddings are extracted once at ingestion time, and visitor selfies trigger lightweight vector comparisons returning crisp watermarked-free matches immediately.',
    keyMetrics: [
      { label: 'Exhibition Scale', value: '350+ Stalls', note: 'Science College Ground, Raipur' },
      { label: 'Event Window', value: 'Dec 18–25', note: 'Live multi-day production operations' },
      { label: 'Access Friction', value: '0 Installs', note: 'Pure mobile browser selfie search' },
      { label: 'Pipeline Mode', value: 'Real-Time', note: 'Continuous gallery ingestion & lookup' },
    ],
    pipelineSteps: [
      {
        step: '01',
        title: 'Browser Selfie Capture',
        detail: 'Attendees take or upload a single portrait directly inside mobile Safari or Chrome with client-side framing.',
      },
      {
        step: '02',
        title: 'Face Detection & Embedding',
        detail: 'Incoming frames are normalized and transformed into compact numerical facial vectors representing key landmarks.',
      },
      {
        step: '03',
        title: 'Similarity Vector Search',
        detail: 'Distance ranking compares the query vector against pre-indexed multi-face event embeddings using tuned confidence thresholds.',
      },
      {
        step: '04',
        title: 'Sub-Second Matched Gallery',
        detail: 'Matched photos stream back as a responsive grid ready for instant preview, saving, and WhatsApp sharing.',
      },
    ],
    engineeringDecisions: [
      {
        title: 'Index-Once, Query-Lightly Architecture',
        explanation:
          'Separating heavy face extraction during photographer upload from lightweight cosine comparisons during attendee lookup keeps concurrent traffic responsive during peak evening footfall.',
      },
      {
        title: 'Crowd-Safe Multi-Face Indexing',
        explanation:
          'Exhibition photographs rarely contain a single isolated subject. Every frame is segmented so group photos remain discoverable for every participant standing in the shot.',
      },
      {
        title: 'Zero-App Distribution',
        explanation:
          'QR codes placed across entry gates and stalls open straight into the web workflow, cutting attendee onboarding down to seconds on 4G connections.',
      },
    ],
    stack: ['React', 'TypeScript', 'Face Detection & Embeddings', 'Similarity Search', 'Responsive Media CDN', 'Event Ops Dashboard'],
  },
  'the-physical-education-cbt': {
    slug: 'the-physical-education-cbt',
    title: 'The Physical Education',
    subtitle: 'NTA-Grade Bilingual CBT Engine & Automated UPI Micro-Payment Platform',
    kicker: 'EdTech Revenue Case Study · Pan-India Platform',
    timeline: '2025–2026 (Active Production)',
    location: 'Bilaspur, Chhattisgarh · Serving Aspirants Across India',
    liveUrl: 'https://thephysicaleducation.in',
    heroImage: cbtPlatformImg,
    heroImageAlt: 'The Physical Education NTA CBT platform by Ashish Mehar',
    overview:
      'Physical education aspirants preparing for national and state competitive exams lacked an authentic, affordable mock-test platform mirroring the exact National Testing Agency (NTA) interface. The Physical Education pairs a faithful bilingual CBT engine with frictionless ₹21 single-test and ₹279 all-access micro-payments.',
    problem:
      'Off-the-shelf LMS builders take steep commissions, fail to replicate real NTA negative-marking rules (+3/−1), and render clunky English-only interfaces that slow down Hindi-medium candidates.',
    solution:
      'Architected a custom React 19 + TypeScript exam client backed by Express serverless endpoints and Supabase PostgreSQL. Students can flip between English and हिन्दी mid-question without resetting state, track progress via an authentic color-coded question palette, build daily coin streaks, and unlock tests instantly through verified Cashfree webhooks.',
    keyMetrics: [
      { label: 'Live Mock Tests', value: '26+', note: 'Full-length & topic-wise series' },
      { label: 'Question Bank', value: '1,333+', note: 'Verified bilingual EN/HI MCQs' },
      { label: 'Single Test Price', value: '₹21', note: 'Low-friction UPI micro-transaction' },
      { label: 'All-Access Pass', value: '₹279', note: 'Automated webhook entitlement unlock' },
    ],
    pipelineSteps: [
      {
        step: '01',
        title: 'Bilingual Exam UI',
        detail: 'Instant EN/HI question switching paired with the exact NTA palette states (Answered, Not Answered, Marked for Review).',
      },
      {
        step: '02',
        title: 'Persistent Timer & State',
        detail: 'Local and synchronized answer state protects aspirants from accidental refreshes or momentary connection drops.',
      },
      {
        step: '03',
        title: 'Serverless Score Verification',
        detail: 'Final evaluation executes server-side with strict +3/−1 marking logic so answer keys are never exposed to the browser.',
      },
      {
        step: '04',
        title: 'Cashfree / UPI Webhook',
        detail: 'Signed payment verification confirms ₹21 or ₹279 settlement server-side before provisioning access in Supabase.',
      },
      {
        step: '05',
        title: 'Instant Test Unlock & Streaks',
        detail: 'Entitlements activate immediately alongside detailed accuracy breakdowns and daily coin streak tracking.',
      },
    ],
    engineeringDecisions: [
      {
        title: 'Server-Verified Evaluation Integrity',
        explanation:
          'Never shipping correct-option indices to the client ensures genuine mock-test fairness and protects proprietary curated question banks.',
      },
      {
        title: 'Micro-Transaction Economics',
        explanation:
          'Eliminating heavy third-party SaaS commissions makes ₹21 single-test unlocks financially viable while converting cautious first-time visitors into ₹279 full-pass learners.',
      },
      {
        title: 'True Bilingual Rendering',
        explanation:
          'Dual-language data schemas keep English terminology and Devanagari script tightly aligned inside every stem and option without layout shift.',
      },
    ],
    stack: ['React 19', 'TypeScript', 'Vite', 'Express Serverless', 'Supabase PostgreSQL', 'Cashfree UPI Webhooks'],
  },
  'local-news-ai': {
    slug: 'local-news-ai',
    title: 'Local News Bilaspur',
    subtitle: 'Autonomous 68-Source Regional Intelligence & AI Deduplication Engine',
    kicker: 'AI Automation Case Study · 15-Minute Cycle',
    timeline: '2026 (Active Production)',
    location: 'Bilaspur, Chhattisgarh',
    liveUrl: 'https://localnews.developerbilaspur.in',
    repoUrl: 'https://github.com/ashishmehar/bilaspur-news-intelligence',
    heroImageAlt: 'Local News Bilaspur automated 68-source intelligence pipeline',
    overview:
      'Hyperlocal updates in Tier-2 and Tier-3 Indian cities are scattered across official notices, RSS feeds, regional newspapers, and YouTube channels. Local News Bilaspur consolidates 68+ verified sources automatically every 15 minutes into a clean, deduplicated bilingual feed.',
    problem:
      'Residents and students checking civic updates, job alerts, and district advisories face noisy WhatsApp forwards, duplicate headlines across outlets, and fragmented language access.',
    solution:
      'Engineered an autonomous scheduled ingestion pipeline that polls structured feeds and public portals every 15 minutes, clusters overlapping coverage using AI deduplication, produces crisp neutral summaries, tags categories automatically, and publishes straight to an English/Hindi web reader.',
    keyMetrics: [
      { label: 'Verified Sources', value: '68+', note: 'RSS, govt portals & YouTube channels' },
      { label: 'Refresh Cadence', value: '15 min', note: 'Autonomous scheduled polling cycle' },
      { label: 'Noise Reduction', value: 'AI Dedup', note: 'Merges duplicate regional coverage' },
      { label: 'Languages', value: 'EN / HI', note: 'Dual-script readable civic summaries' },
    ],
    pipelineSteps: [
      {
        step: '01',
        title: '15-Minute Scheduler',
        detail: 'Lightweight recurring trigger launches source collection reliably without manual editorial intervention.',
      },
      {
        step: '02',
        title: '68+ Sources Ingestion',
        detail: 'Fault-tolerant adapters parse RSS XML, public government portals, and YouTube feeds into one normalized record format.',
      },
      {
        step: '03',
        title: 'AI Deduplication & Summary',
        detail: 'Overlapping reports of the same event are detected, merged, stripped of clickbait, and distilled into concise summaries.',
      },
      {
        step: '04',
        title: 'Categorized Bilingual Feed',
        detail: 'Verified items publish with source attribution across civic, education, weather, and regional business categories.',
      },
    ],
    engineeringDecisions: [
      {
        title: 'Fault-Isolated Source Adapters',
        explanation:
          'When a single regional portal times out or alters HTML structure, the pipeline logs the issue and completes the remaining 67+ feeds on schedule.',
      },
      {
        title: 'Direct Source Attribution',
        explanation:
          'Every synthesized brief links directly back to the originating official portal or publisher to preserve reader trust and verification transparency.',
      },
    ],
    stack: ['TypeScript', 'Node.js Pipelines', 'AI Deduplication', 'RSS & Portal Scrapers', 'Bilingual UI'],
  },
};

export const ARCHITECTURE_FLOWS: ArchitectureFlow[] = [
  {
    id: 'cbt-pipeline',
    index: '01',
    title: 'High-Trust EdTech CBT & Micro-Payment Architecture',
    domain: 'The Physical Education',
    summary: 'Combines NTA examination fidelity with server-verified scoring and zero-commission UPI unlocks.',
    stages: [
      { label: 'Bilingual Exam UI', detail: 'EN / HI instant toggle' },
      { label: 'Persistent Timer & State', detail: 'Resilient attempt sync' },
      { label: 'Serverless Score Verification', detail: 'Protected +3 / −1 logic' },
      { label: 'Cashfree / UPI Webhook', detail: 'Signed payment confirmation' },
      { label: 'Instant Test Unlock', detail: 'Supabase entitlement grant' },
    ],
    outcome: 'Supports ₹21 single-test and ₹279 all-access purchases across 26+ live mocks and 1,333+ MCQs.',
  },
  {
    id: 'intelligence-pipeline',
    index: '02',
    title: 'Autonomous Intelligence & Scraping Engine',
    domain: 'Local News Bilaspur',
    summary: 'Continuously turns fragmented regional outlets and official notices into structured bilingual reporting.',
    stages: [
      { label: '15-Min Scheduler', detail: 'Automated recurring poll' },
      { label: '68+ Sources Ingestion', detail: 'RSS, govt portals & YouTube' },
      { label: 'AI Deduplication & Summary', detail: 'Cluster & neutral synthesis' },
      { label: 'Categorized Bilingual Feed', detail: 'Attributed EN / HI reader' },
    ],
    outcome: 'Delivers continuous hyperlocal coverage with minimal manual moderation overhead.',
  },
  {
    id: 'vision-pipeline',
    index: '03',
    title: 'Computer Vision & AI Photo Search Pipeline',
    domain: 'Swadeshi Mela Raipur 2026',
    summary: 'Built for high-footfall public venues where instant browser retrieval replaces manual album browsing.',
    stages: [
      { label: 'Visitor Selfie', detail: 'Mobile browser capture' },
      { label: 'Face Detection & Embedding', detail: 'Landmark vector extraction' },
      { label: 'Similarity Matching', detail: 'Indexed distance ranking' },
      { label: 'Sub-Second Matched Gallery', detail: 'Instant preview & download' },
    ],
    outcome: 'Eliminates app installs while serving crisp matched galleries from 350+ stall event coverage.',
  },
];

export const OPEN_SOURCE_REPOS: OpenSourceRepo[] = [
  {
    name: 'Swadeshi-Mela-Raipur-2026',
    domain: 'Computer Vision & Event Tech',
    description: 'AI face recognition photo search and live operations web platform deployed at Swadeshi Mela Raipur.',
    url: 'https://github.com/ashishmehar/Swadeshi-Mela-Raipur-2026',
    language: 'TypeScript',
  },
  {
    name: 'bilaspur-news-intelligence',
    domain: 'Automated Intelligence Pipeline',
    description: 'Multi-source regional ingestion, deduplication, and bilingual summary pipeline aggregating 68+ feeds.',
    url: 'https://github.com/ashishmehar/bilaspur-news-intelligence',
    language: 'TypeScript',
  },
  {
    name: 'News-Agent',
    domain: 'Autonomous Editorial AI Agent',
    description: 'Automated editorial research and structured drafting agent tuned for rapid regional reporting.',
    url: 'https://github.com/ashishmehar/News-Agent',
    language: 'TypeScript',
  },
  {
    name: 'Marketing-Agent',
    domain: 'AI Marketing Automation Agent',
    description: 'Workflow automation agent for campaign planning, structured messaging, and distribution tasks.',
    url: 'https://github.com/ashishmehar/Marketing-Agent',
    language: 'TypeScript',
  },
  {
    name: 'Arkivex',
    domain: 'Archive & Systems Tooling',
    description: 'Focused software repository supporting structured indexing and archival data workflows.',
    url: 'https://github.com/ashishmehar/Arkivex',
    language: 'TypeScript',
  },
  {
    name: 'localnewsautopost-',
    domain: 'Distribution Automation',
    description: 'Automated publishing utility bridging aggregated local news intelligence to outbound channels.',
    url: 'https://github.com/ashishmehar/localnewsautopost-',
    language: 'JavaScript',
  },
];

export const CAPABILITIES: CapabilityTrack[] = [
  {
    index: '01',
    title: 'Custom EdTech & Coaching Platforms',
    audience: 'For coaching directors & educators',
    description:
      'Own your entire test-series and student experience without giving up commissions to third-party app marketplaces.',
    deliverables: [
      'Bilingual (English / हिन्दी) NTA-grade CBT test engines',
      'Anti-cheat UX, persistent timers & server-verified scoring',
      'UPI micro-payments (₹21 single tests to full course passes)',
      'Automated current affairs & student streak workflows',
    ],
  },
  {
    index: '02',
    title: 'AI Automation & Computer Vision',
    audience: 'For event organizers & operators',
    description:
      'Replace repetitive manual sorting, photo distribution, and content monitoring with resilient automated systems.',
    deliverables: [
      'Live event face-recognition photo finder platforms',
      'Automated regional news, tender & job alert scrapers',
      'Custom autonomous editorial & marketing AI agents',
      'Voice and vision assistants for field & mobile workflows',
    ],
  },
  {
    index: '03',
    title: 'Startup MVPs & Event Infrastructure',
    audience: 'For founders & institutions',
    description:
      'Rapid zero-to-production product engineering built directly under Developer Bilaspur with clean ownership.',
    deliverables: [
      'End-to-end React 19, TypeScript & Supabase architectures',
      'Public event directories, exhibitor portals & galleries',
      'Search-first SEO, OpenGraph & structured entity setup',
      'Direct technical leadership from prototype to launch day',
    ],
  },
];

export const MASTERY_PILLARS: MasteryPillar[] = [
  {
    id: 'frontend-ui',
    index: '01',
    title: 'Frontend & Interactive UI Systems',
    summary: 'Fast, mobile-first React interfaces engineered for real outdoor networks, bilingual typography, and fluid scroll choreography.',
    skills: ['React 19', 'TypeScript', 'Tailwind CSS', 'Vite', 'Framer Motion', 'Mobile-First UX'],
    proofLabel: 'The Physical Education CBT',
    proofUrl: 'https://thephysicaleducation.in',
    direction: 'left',
  },
  {
    id: 'backend-payments',
    index: '02',
    title: 'Backend, APIs & UPI Micro-Payments',
    summary: 'Server-verified scoring, PostgreSQL schemas, resilient webhook handlers, and zero-commission direct checkout pipelines.',
    skills: ['Node.js & Express', 'Supabase PostgreSQL', 'Cashfree UPI Webhooks', 'Serverless APIs', 'Auth & Entitlements'],
    proofLabel: '₹21 / ₹279 Automated Unlocks',
    proofUrl: 'https://thephysicaleducation.in',
    direction: 'right',
  },
  {
    id: 'ai-automation',
    index: '03',
    title: 'AI Agents & Data Automation',
    summary: 'Autonomous research agents, multi-source RSS/portal scrapers, semantic deduplication, and scheduled publishing pipelines.',
    skills: ['AI Summarization', 'Cron Pipelines', 'RSS & Web Scraping', 'Editorial Agents', 'Marketing Automation'],
    proofLabel: '68-Source News Engine',
    proofUrl: 'https://localnews.developerbilaspur.in',
    direction: 'diag-left',
  },
  {
    id: 'vision-localization',
    index: '04',
    title: 'Vision, Voice, Localization & SEO',
    summary: 'Multimodal crop diagnostics, browser-native face embedding search, English/हिन्दी script ergonomics, and structured search visibility.',
    skills: ['Face Embeddings', 'Vector Similarity Search', 'Multimodal Vision & Voice', 'EN / HI Localization', 'Technical SEO & JSON-LD'],
    proofLabel: 'Kheti AI & Face Search',
    proofUrl: 'https://khetiai.developerbilaspur.in',
    direction: 'diag-right',
  },
];

export const SOCIAL_HUBS: SocialHub[] = [
  {
    id: 'github',
    label: 'GitHub',
    handle: '@ashishmehar',
    role: 'Open Source & Agents',
    description: 'Inspect 6+ public repositories spanning newsroom pipelines, AI editorial agents, marketing automation, and computer vision.',
    url: 'https://github.com/ashishmehar',
    cta: 'Open GitHub Profile',
    external: true,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'ashish-mehar-b6aa77266',
    role: 'Professional Profile',
    description: 'Connect for engineering roles, founder collaborations, technical leadership, and AI product partnerships.',
    url: 'https://www.linkedin.com/in/ashish-mehar-b6aa77266',
    cta: 'Connect on LinkedIn',
    external: true,
  },
  {
    id: 'instagram',
    label: 'Instagram',
    handle: '@ashishmehar.in',
    role: 'Builds & Updates',
    description: 'Behind-the-scenes launches, quick product reels, live event deployments, and builder updates from Bilaspur.',
    url: 'https://www.instagram.com/ashishmehar.in?gwpx=MXRyMW1iZG44dDQxeg==',
    cta: 'Follow on Instagram',
    external: true,
  },
  {
    id: 'studio',
    label: 'Developer Bilaspur',
    handle: 'developerbilaspur.in',
    role: 'Engineering Studio',
    description: 'My independent product studio delivering custom EdTech platforms, AI tools, startup MVPs, and regional digital infrastructure.',
    url: 'https://developerbilaspur.in',
    cta: 'Visit Studio',
    external: true,
  },
  {
    id: 'portfolio',
    label: 'Personal Hub',
    handle: 'ashishmehar.in',
    role: 'Direct Portfolio',
    description: 'Central index for my technical breakdowns, shipped systems, architecture notes, and latest production releases.',
    url: 'https://ashishmehar.in',
    cta: 'Bookmark Hub',
    external: true,
  },
  {
    id: 'email',
    label: 'Direct Email',
    handle: 'me@ashishmehar.in',
    role: 'Collaborations & Builds',
    description: 'Fastest way to start a project brief, technical consultation, or engineering partnership with zero middlemen.',
    url: 'mailto:me@ashishmehar.in',
    cta: 'Send Email',
    external: false,
  },
];

export const TIMELINE: TimelineEntry[] = [
  {
    period: '2025–2026',
    headline: 'The Physical Education CBT & Developer Bilaspur',
    detail:
      'Architected a revenue-generating bilingual NTA CBT platform (26+ mocks, 1,333+ MCQs, UPI unlocks) and scaled Developer Bilaspur into an active product studio.',
  },
  {
    period: '2026',
    headline: 'Autonomous Newsrooms & Multimodal Agri-Tech',
    detail:
      'Shipped Local News Bilaspur AI (68+ sources every 15 mins), open-source AI agents (News-Agent, Marketing-Agent), and Kheti AI voice/vision crop doctor.',
  },
  {
    period: '2026',
    headline: 'Startup Platforms & Live Event Infrastructure',
    detail:
      'Delivered Jungle Tak (incubated at DST-iTBI, GGV Koni) alongside public event portals and live AI face-recognition deployments for Raipur & Bilaspur exhibitions.',
  },
];

export const AUTHORITY_NETWORK = [
  { label: 'Developer Bilaspur', url: 'https://developerbilaspur.in', role: 'Studio' },
  { label: 'The Physical Education', url: 'https://thephysicaleducation.in', role: 'EdTech CBT' },
  { label: 'Local News Bilaspur', url: 'https://localnews.developerbilaspur.in', role: 'News AI' },
  { label: 'Kheti AI', url: 'https://khetiai.developerbilaspur.in', role: 'Agri-Tech' },
  { label: 'Jungle Tak', url: 'https://jungletak.in', role: 'Startup Build' },
  { label: 'Swadeshi Mela Raipur', url: 'https://swadeshimelaraipur.developerbilaspur.in', role: 'Face AI' },
  { label: 'Swadeshi Mela Bilaspur', url: 'https://swadeshimela.developerbilaspur.in', role: 'Event Portal' },
];
