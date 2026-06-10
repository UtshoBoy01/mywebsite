import { Project, BlogPost, Skill, Experience, Education, Certification } from './types';

export const SKILLS_DATA: Skill[] = [
  // Web Development
  { name: 'React.js', category: 'development', subcategory: 'Frontend Frameworks', level: 95, yearsOfExp: 4 },
  { name: 'Next.js', category: 'development', subcategory: 'Frontend Frameworks', level: 92, yearsOfExp: 3 },
  { name: 'Vue.js', category: 'development', subcategory: 'Frontend Frameworks', level: 88, yearsOfExp: 3 },
  { name: 'Nuxt.js', category: 'development', subcategory: 'Frontend Frameworks', level: 85, yearsOfExp: 2 },
  { name: 'Laravel (PHP)', category: 'development', subcategory: 'Backend & APIs', level: 90, yearsOfExp: 4 },
  { name: 'PHP Core', category: 'development', subcategory: 'Backend & APIs', level: 92, yearsOfExp: 5 },
  { name: 'Tailwind CSS', category: 'development', subcategory: 'Styling & Design', level: 96, yearsOfExp: 4 },
  { name: 'Bootstrap', category: 'development', subcategory: 'Styling & Design', level: 94, yearsOfExp: 5 },
  { name: 'JavaScript', category: 'development', subcategory: 'Core Language', level: 95, yearsOfExp: 5 },
  { name: 'CSS & HTML', category: 'development', subcategory: 'Core Language', level: 98, yearsOfExp: 6 },

  // Digital Marketing
  { name: 'SEO (Search Engine Optimization)', category: 'marketing', subcategory: 'Organic Growth', level: 95, yearsOfExp: 4 },
  { name: 'SMM (Social Media Marketing)', category: 'marketing', subcategory: 'Organic Engagement', level: 93, yearsOfExp: 4 },
  { name: 'SEM (Search Engine Marketing)', category: 'marketing', subcategory: 'Paid Search', level: 91, yearsOfExp: 3 },
  { name: 'Facebook Ads (Meta Ads)', category: 'marketing', subcategory: 'Social Paid Ads', level: 96, yearsOfExp: 4 },
  { name: 'Google Ads (Search & Display)', category: 'marketing', subcategory: 'Paid Search', level: 93, yearsOfExp: 4 },
  { name: 'YouTube Ads Campaigning', category: 'marketing', subcategory: 'Social Paid Ads', level: 88, yearsOfExp: 3 },
  { name: 'TikTok Ads Strategy', category: 'marketing', subcategory: 'Social Paid Ads', level: 90, yearsOfExp: 2 },
  { name: 'Twitter/X Ads & Organic', category: 'marketing', subcategory: 'Social Paid Ads', level: 85, yearsOfExp: 3 }
];

export const PROJECTS_DATA: Project[] = [
  {
    id: '1',
    title: 'Acme SaaS Analytics Platform',
    subtitle: 'Next.js, Laravel API & Google Analytics 4 Custom Integration',
    description: 'A robust and lightning-fast full stack dashboard serving real-time customer intelligence with an optimized Next.js frontend and a secured Laravel backend API.',
    type: 'hybrid',
    tags: ['Next.js', 'Laravel', 'Tailwind CSS', 'Google Ads Tracker', 'SEO Optimized'],
    demoUrl: 'https://github.com/UtshoBoy01',
    githubUrl: 'https://github.com/UtshoBoy01',
    role: 'Lead Architect & Full Stack Engineer',
    outcome: 'Increased client signup conversion rates by 42% and reduced average server-side loading time from 2.4s to 180ms through caching and code-splitting.',
    thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
    highlights: [
      'Engineered an enterprise Laravel JSON API with strict OAuth2 middleware limits and repository-pattern DB queries.',
      'Designed a sleek, hyper-dense React dashboard using Tailwind Utility grids, providing instant widget resize previews.',
      'Integrated server-side tracking using Custom Conversion APIs for Facebook and Google Ads, bypassing cookie blocklists.',
      'Configured automated XML sitemaps generation, JSON-LD structured schema schemas, and localized pre-rendering in Next.js.'
    ],
    fullCaseStudy: 'Acme faced high churn rates on their legacy PHP platform because page responses took over 2.5s and sitemaps were rarely read by Google bots. By completely rewriting the client experience using isolated Next.js micro-frontends backed by Laravel Webhooks, we unified their customer data pipeline. Furthermore, we deployed a custom serverless pixel forwarder to route clean user sessions to TikTok, Twitter, and Facebook Ads managers directly via server-to-server calls, allowing them to achieve 100% advertising match quality score.'
  },
  {
    id: '2',
    title: 'Apex Fit - TikTok & Meta Scaling',
    subtitle: 'High-Impact Storefront & Multi-Channel Paid Ads Blitz',
    description: 'Designed a high-converting Vue.js landing page system for a premium fitness brand, combined with a comprehensive paid ads campaign across TikTok, Meta, and Google Ads.',
    type: 'marketing',
    tags: ['TikTok Ads', 'Meta Ads', 'Vue.js', 'Conversion Rate Optimization', 'SEM'],
    demoUrl: 'https://github.com/UtshoBoy01', // fallback reference
    role: 'Growth Marketing Director',
    outcome: 'Generated $320K in sales over 90 days with a blended ROAS (Return on Ad Spend) of 4.2x from Facebook, TikTok, and YouTube Ads.',
    thumbnail: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
    highlights: [
      'A/B tested over 45 video ad hooks for the TikTok platform matching short-form native content styles.',
      'Coded a lightweight Vue 3 + Tailwind CSS landing page that achieved a 98% Google Lighthouse Performance index.',
      'Engineered a retargeting funnel sequencing Youtube review ads with Meta Carousel dynamic checkouts.',
      'Optimized Search Engine Marketing (SEM) bids on Google to dominate dynamic fit search intents.'
    ],
    fullCaseStudy: 'Many marketers fail because they send expensive ad traffic to slow templates. By combining customized Tailwind styling on Vue.js (no bulky libraries) with short-form native video targeting, we lowered CPA (Cost Per Acquisition) by 34%. We implemented a custom survey system that gathered consumer data immediately upon entrance, allowing meta pixels to map exact conversion triggers.'
  },
  {
    id: '3',
    title: 'EcoMarket Headless E-Commerce Workspace',
    subtitle: 'Laravel back-office, Nuxt.js storefront & Advanced SEO Pipeline',
    description: 'A state-of-the-art headless online grocery store built code-clean with Nuxt.js (Vue.js SSR) and Laravel backend, achieving absolute dominance in local search results.',
    type: 'dev',
    tags: ['Nuxt.js', 'Laravel API', 'Tailwind CSS', 'On-Page SEO', 'Bootstrap Dashboard'],
    demoUrl: 'https://github.com/UtshoBoy01',
    githubUrl: 'https://github.com/UtshoBoy01',
    role: 'Full Stack Web Developer & SEO Specialist',
    outcome: 'Secured #1 ranking on Google for "Organic Groceries Delivery" inside the target country, resulting in a 180% growth in organic search traffic.',
    thumbnail: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80',
    highlights: [
      'Utilized Nuxt Server-Side Rendering (SSR) to render search-accessible product index pages that load in milliseconds.',
      'Optimized Core Web Vitals to score 100/100 on desktop Mobile-Usability audits.',
      'Developed custom admin control panels with Laravel and Bootstrap for lightning fast bulk product editing.',
      'Configured automatic keyword schemas and meta tags based on backend taxonomy categories dynamically.'
    ],
    fullCaseStudy: 'EcoMarket was using a legacy platform with slow queries and bad HTML hierarchy. We migrated their core items to a Tailwind-powered Nuxt storefront that fetches data using an optimized Laravel database cache. By wrapping everything in microdata formats, we gained rich snippets features on Google Search Results globally, drastically scaling natural clicks without paying a dime in advertisements.'
  },
  {
    id: '4',
    title: 'LeadSync - Multi-Channel Advertising Router',
    subtitle: 'Bootstrap Core, PHP CRM & Paid Ads Automated Dashboard',
    description: 'A light, high-performance customer service and leads manager connecting TikTok, Google Ads, and Facebook lead capture forms directly with back-office PHP CRMs.',
    type: 'hybrid',
    tags: ['PHP', 'Bootstrap', 'JavaScript', 'Facebook Conversions API', 'SMM'],
    demoUrl: 'https://github.com/UtshoBoy01',
    githubUrl: 'https://github.com/UtshoBoy01',
    role: 'Lead Developer & Automation Architect',
    outcome: 'Automated 15,000+ lead transfers weekly, dropping average callback speed from 18 minutes to 4.2 seconds.',
    thumbnail: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=800&q=80',
    highlights: [
      'Wrote native PHP cURL client routing dynamic webhook payloads from Facebook lead gen forms.',
      'Designed responsive dashboard using Bootstrap 5, optimized with Vanilla Javascript charts indicating lead health.',
      'Integrated real-time SMS trigger protocols with twilio, notifying sales agents instantly when YouTube hot leads emerge.',
      'Set up SEM campaign conversion trackers to attribute exact revenue to individual paid keywords.'
    ],
    fullCaseStudy: 'Getting leads is only half the battle; speed-to-lead defines actual business survival. We designed LeadSync as a highly reliable PHP integration script that acts as the single pipeline connecting Meta, TikTok, and Twitter Ad APIs. Customers experienced a massive jump in appointment show rates because their sales reps started calling within seconds of ad submissions.'
  }
];

export const BLOG_POSTS_DATA: BlogPost[] = [
  {
    id: 'b1',
    title: 'Tailwind CSS vs. Bootstrap in 2026: Why Tailwind Wins for Conversion Optimization',
    summary: 'An honest, analytical comparison of design constraints, performance, and how building hyper-custom layouts in Tailwind CSS boosts site speed and landing page ROAS.',
    content: `Choosing a CSS framework is not just a developer preference; it actively affects your business bottom line. After scaling dozens of digital advertising campaigns, we noticed a shocking correlation: legacy Bootstrap sites had a 20% higher bounce rate than Tailwind pages under low-signal mobile connections.

### 1. The Bulky CSS Problem with Legacy Frameworks
Bootstrap operates on standard pre-compiled component paradigms. Although fast to scaffold, it loads a massive utility library containing classes and options your landing page will never use. Tailwind CSS, on the other hand, compiles only the utilities you actually use in production, usually generating CSS files smaller than 10KB.

### 2. Conversions depend on Brand Distinctiveness
When users click an ad on Facebook or Tiktok, they expect a seamless, premium narrative experience. A default Bootstrap grid immediately looks like "just another website", building subconscious skepticism. Tailwind CSS forces custom, modern utility composition, encouraging gorgeous card shadows, exquisite tracking, and spacing structures that boost brand prestige.

### 3. SEO Factor: Core Web Vitals
Site latency is a certified search engine ranking component. By minimizing asset request volumes, Tailwind landing pages load within milliseconds, earning optimal ranks and enabling higher quality scores for Google Ads (CPC reduction).`,
    date: 'June 4, 2026',
    readTime: '6 min read',
    category: 'SEO & Development',
    image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=600&q=80',
    views: 1240,
    likes: 88
  },
  {
    id: 'b2',
    title: 'The Blueprint for a 5x ROAS: Meta Ads & TikTok Pixel Conversion APIs in React',
    summary: 'Browser cookies are dying. Learn how to implement a hybrid React + Server-Side Conversions API (CAPI) to track sales accurately and reduce customer acquisition costs.',
    content: `If you are still relying entirely on standard browser tracking scripts for TikTok and Meta (Facebook) ads, you are actively burning money. Adblockers, Safari Intelligent Tracking Prevention (ITP), and network filters wipe out up to 35% of web browser events.

### The Solution: Server-to-Server Conversions API (CAPI)
Instead of only sending key milestones (like Purchase or Lead) from the client browser, a hybrid system captures events on the client, sends them to your secure Laravel or Node server, and forwards them directly to the Advertising APIs via server-side HTTP posts.

### Step-by-Step React Implementation Plan:
1. **Initialize a server payload tracker**: Assign each visitor a unique, anonymous \`uuid_session_id\` using secure client-side cookies.
2. **Double-trigger key events**: When a user clicks "checkout", dispatch a client-side pixel event while simultaneously sending an API route post carrying the session ID, email hash, and browser metadata.
3. **Deduplicate like a pro**: Send matching \`event_name\` and \`event_id\` strings from both channels. Meta handles the heavy-lifting, merging duplicate entries to guarantee 100% database accuracy.

By reclaiming missed conversions, your campaign optimization algorithm matures twice as fast, directly driving down acquisition budgets.`,
    date: 'May 28, 2026',
    readTime: '8 min read',
    category: 'Paid Social Ads',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80',
    views: 948,
    likes: 72
  },
  {
    id: 'b3',
    title: 'Nuxt.js vs. Next.js Routing Systems for Deep On-Page SEO Domination',
    summary: 'How Server-Side Rendering (SSR) in modern JS frameworks changes the SEO playbook. Exploring slug strategies, dynamic structured metadata schemas, and indexation.',
    content: `Search engines want structured, readable HTML content on initial render. This makes Single Page Applications (SPAs) built with client-rendered React or Vue particularly disadvantageous for deep search indexation. Enter Next.js (React) and Nuxt.js (Vue.js).

Both tools execute Server-Side Rendering (SSR), fetching records from databases and serving complete HTML files to web spiders instantly. But how do their systems stack up for organic growth optimization?

### Dynamic Metadata Management
Next.js offers a nested \`generateMetadata\` export pattern which is great for single pages, while Nuxt.js uses a highly customizable \`useHead()\` hook that allows clean computed mappings.

### Dynamic Slugs & Crawl Budget
Both systems can pre-render thousands of pages into static assets (Static Site Generation - SSG). Having a pre-rendered cache means bots don't waste your crawl quota waiting for API backend delays. For websites with thousands of product reviews, localized SEO architectures, and rapid blog releases, this is the difference between page 1 Google rankings and getting entirely ignored.`,
    date: 'May 12, 2026',
    readTime: '10 min read',
    category: 'SEO & Development',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80',
    views: 1102,
    likes: 115
  },
  {
    id: 'b4',
    title: 'Mastering Google Search Ads Structure for Laser-Targeted Lead Generation',
    summary: 'Quit buying broad keyword matches. A complete strategy to organize Google SEM campaigns with exact intent ad groups and high-converting Laravel landing pages.',
    content: `Google Ads can either represent your highest yielding traffic asset or your quickest liability. Over 80% of newly launched Google search campaigns suffer from "wasteful ad spend", paying for words with zero transactional intent.

### Stop Using Broad Match!
Broad match keywords look helpful because they bring in high traffic volumes. In reality, Google serves your ads to highly irrelevant search variants. Implement **Exact Match** (\`[keyword]\`) and selective **Phrase Match** (\`"keyword"\`) categories strictly.

### Segment with Isolated Ad Groups
If you sell both Web Development and Digital Marketing, do not pool them into the same campaign. Create distinct Ad Groups:
- *Group A*: \`[hire Laravel developer]\`, \`[hire Vue developer]\`
- *Group B*: \`[Facebook ads agency]\`, \`[SEO growth consultant]\`

Each group must point to a specific, unique landing page optimized with matching heading text (H1 matching the search keyword). A Laravel or Next.js layout that dynamically inserts the URL query keyword into the hero header can increase landing page relevance scores instantly!`,
    date: 'April 30, 2026',
    readTime: '7 min read',
    category: 'Search Engine Marketing',
    image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=600&q=80',
    views: 812,
    likes: 64
  }
];

export const EXPERIENCES_DATA: Experience[] = [
  {
    id: 'exp1',
    company: 'eShikhon (Online)',
    role: 'Digital Marketing Trainer',
    period: '25/10/2024 - Present',
    points: [
      'Deliver comprehensive live online training on Digital Marketing, organic growth strategies, and strategic search engine optimization (SEO).',
      'Train student cohorts in deploying strategic, high-ROI promotional campaigns across TikTok, Meta (Facebook), and Google Ads platforms.',
      'Provide practical website audit simulations and interactive bid strategies to equip modern marketers with analytical skills.'
    ]
  },
  {
    id: 'exp2',
    company: 'Desh Polytechnic College',
    role: 'Digital Marketing Trainer',
    period: '17/03/2024 - 22/09/2024',
    points: [
      'Instructed academic groups on search engine marketing (SEM), on-page and technical SEO, and conversion optimization.',
      'Conducted practical workshops illustrating tracking pixel setup, user search intent matching, and audience funneling frameworks.',
      'Guided students in designing localized search campaigns and digital assets to achieve higher search layout prominence.'
    ]
  },
  {
    id: 'exp3',
    company: 'Deen IT Institute',
    role: 'Trainer & Admin',
    period: '01/01/2020 - 31/01/2024',
    points: [
      'Facilitated curriculum design for core digital marketing programs while leading administration operations and student mentorship.',
      'Educated professional trainees in organic search ranking factors, meta ads optimization, and social media brand positioning.',
      'Structured institutional systems, student performance scoring rubrics, and educational milestone tracking.'
    ]
  }
];

export const EDUCATIONS_DATA: Education[] = [
  {
    id: 'edu1',
    examName: 'MBA',
    institute: 'City University',
    department: 'Marketing',
    passingYear: '2023'
  },
  {
    id: 'edu2',
    examName: 'BBA',
    institute: 'City University',
    department: 'Marketing',
    passingYear: '2022'
  },
  {
    id: 'edu3',
    examName: 'HSC',
    institute: 'Doshaid A.K Collage',
    department: 'Business Studies',
    passingYear: '2017'
  }
];

export const CERTIFICATIONS_DATA: Certification[] = [
  {
    id: 'cert1',
    name: 'Digital Marketing Level-4',
    issuer: 'Bangladesh Technical Education Board (BTEB)'
  },
  {
    id: 'cert2',
    name: 'Digital Marketing Level-3',
    issuer: 'National Skills Development Authority (NSDA)'
  }
];

