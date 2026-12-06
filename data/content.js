// Single source of truth for Jasmine Nalda's Unified Web Dev & AI Solutions Portfolio
// To add a new Web Dev or AI project later, just add a new object to the `projects` array below!
const realContent = {
  personal: {
    name: "Jasmine Nalda",
    title: "Web Developer & AI Solutions Builder",
    oneLiner: "Practical Systems. Smarter Workflows. Built for Real Growth.",
    email: "jasminenalda20@gmail.com",
    location: "Malabon City, PH · Available Worldwide",
    github: "https://github.com/PinkyBun",
    linkedin: "https://www.linkedin.com/in/jasminenalda/",
    copyright: "© 2026 Jasmine Nalda. All rights reserved.",
    statusBadge: "Available for Projects",
    subGreeting: "Hi, I'm",
    introDescription:
      "I'm Jasmine — a web developer and automation builder. I turn slow, manual work into simple digital tools: custom websites, internal systems, dashboards and AI workflows that save your team hours every week."
  },

  stats: [
    {
      number: "5",
      suffix: "+",
      label: "Systems & Apps Built",
      description: "Web applications, internal tools, and dashboards built for real operations."
    },
    {
      number: "4",
      suffix: "",
      label: "AI & Automation Certs",
      description: "Hands-on training in n8n, Make.com, Zapier, and Prompt Engineering."
    },
    {
      number: "2026",
      suffix: "",
      label: "BSIT Graduate",
      description: "Solid IT and development foundation paired with modern AI-assisted execution."
    }
  ],

  education: [
    {
      year: "2022 - 2026",
      title: "BACHELOR OF SCIENCE IN INFORMATION TECHNOLOGY",
      subtitle: "Systems Plus Computer College — Caloocan City"
    },
    {
      year: "2020 - 2022",
      title: "STEM — HIGHEST HONORS",
      subtitle: "Arellano University — Elisa Esguerra Campus"
    }
  ],

  experience: [
    {
      date: "2026",
      title: "OJT INTERNSHIP | IT OPERATIONS & RECORDS",
      subtitle: "Department of Transportation — MRT3 Depot Office",
      bullets: [
        "Supported digital operations and maintained accurate station records to keep daily workflows organized.",
        "Monitored and documented operational data across station activities.",
        "Collaborated with staff to maintain reliable, smooth day-to-day processes."
      ]
    },
    {
      date: "2025",
      title: "STUDENT ASSISTANT",
      subtitle: "Systems Plus Computer College — Caloocan",
      bullets: [
        "Supported faculty and staff with structured document management using MS Office and Google Workspace.",
        "Organized and maintained academic records for quick, dependable retrieval."
      ]
    },
    {
      date: "2023 - 2026",
      title: "ACADEMIC SYSTEMS PROJECT LEAD",
      subtitle: "Systems Plus Computer College",
      bullets: [
        "Built full-stack web applications and operational systems including Inventory/Billing, E-Commerce, and RFID Attendance tools.",
        "Created clear project documentation and user-friendly interfaces focused on real-world usability."
      ]
    }
  ],

  // 4 Non-Technical, Client-Outcome Business Solution Pillars
  services: [
    {
      id: "srv-1",
      filterKey: "web-presence",
      icon: "fa-solid fa-globe",
      title: "Websites & Online Presence",
      description: "Clean, responsive websites and online storefronts built to earn trust and bring in customers.",
      longDescription:
        "Whether you need a business website, a focused landing page, or an e-commerce store, I build fast, mobile-friendly experiences that represent your brand clearly.",
      cardStyle: "dark"
    },
    {
      id: "srv-2",
      filterKey: "business-systems",
      icon: "fa-solid fa-layer-group",
      title: "Custom Business Systems",
      description: "Practical internal tools designed around how your business actually operates every day.",
      longDescription:
        "From inventory and billing portals to attendance trackers and client dashboards, I build straightforward web systems that replace messy manual tracking.",
      cardStyle: "red"
    },
    {
      id: "srv-3",
      filterKey: "ai-workflows",
      icon: "fa-solid fa-wand-magic-sparkles",
      title: "AI-Powered Workflows",
      description: "Simple, reliable automations and AI assistants that take repetitive busywork off your plate.",
      longDescription:
        "I connect the apps you already use—automating lead capture, inquiry replies, and data updates with tools like Make.com, Zapier, n8n, and practical AI prompts.",
      cardStyle: "cream"
    },
    {
      id: "srv-4",
      filterKey: "data-clarity",
      icon: "fa-solid fa-chart-pie",
      title: "Business Clarity & Reporting",
      description: "Turning scattered spreadsheets into clean, easy-to-read dashboards and automated summaries.",
      longDescription:
        "Stop digging through tabs to see how your business is doing. I organize your data into clear visual dashboards and auto-synced reports so you can make confident decisions.",
      cardStyle: "dark"
    }
  ],

  skills: {
    categories: [
      {
        name: "Web & Business Systems",
        blurb: "Websites and custom tools that replace paper, spreadsheets and guesswork.",
        tags: [
          "Custom Websites",
          "E-Commerce Storefronts",
          "Inventory & Billing Systems",
          "Responsive UI",
          "Database Design",
          "PHP & Laravel",
          "CodeIgniter 4",
          "JavaScript",
          "Flutter & Dart"
        ]
      },
      {
        name: "AI-Driven Workflows & Automation",
        blurb: "Repetitive tasks that run on their own, so your team stops doing them by hand.",
        tags: [
          "AI-Assisted Development",
          "Workflow Automation",
          "AI Chatbots & Assistants",
          "Prompt Engineering",
          "App Integrations",
          "Lead Capture Flows"
        ]
      },
      {
        name: "Data & Everyday Operations",
        blurb: "Messy numbers turned into clear dashboards you can read at a glance.",
        tags: [
          "Interactive Dashboards",
          "Automated Reporting",
          "Data Cleanup & Sync",
          "Process Documentation",
          "Power BI & Excel"
        ]
      }
    ],
    tools: [
      { id: 1, name: "n8n & Make.com", iconClass: "fa-solid fa-network-wired", match: ["n8n","make"], cats: [1] },
      { id: 2, name: "Zapier", iconClass: "fa-solid fa-bolt", match: ["zapier"], cats: [1] },
      { id: 3, name: "Laravel & PHP", iconClass: "devicon-laravel-original", match: ["laravel","php","codeigniter"], cats: [0] },
      { id: 4, name: "JavaScript", iconClass: "devicon-javascript-plain", match: ["javascript"], cats: [0] },
      { id: 5, name: "MySQL", iconClass: "devicon-mysql-plain", match: ["mysql"], cats: [0, 2] },
      { id: 6, name: "AI Tools (Gemini / Claude)", iconClass: "fa-solid fa-wand-magic-sparkles", match: ["ai","gemini","chatbase","claude"], cats: [1] },
      { id: 7, name: "Power BI & Excel", iconClass: "fa-solid fa-chart-column", match: ["power bi","excel"], cats: [2] },
      { id: 8, name: "GitHub & Figma", iconClass: "devicon-github-original", match: ["github","figma"], cats: [0] }
    ]
  },

  // Optional per-project fields (add when ready):
  //   image:   "img/projects/<name>/cover.png"      card thumbnail
  //   images:  ["img/projects/<name>/slide-1.png"]   screenshots on the case study page
  //   liveUrl: "https://..."                         shows a "View Live Project" button
  //   result:  "Cut billing time from 20 min to 5"   headline result on the case study page
  // Set to false to publish the real case studies again.
  projectsComingSoon: true,

  projects: [
    {
      id: "inventory-billing-system",
      filterKey: "business-systems",
      category: "Custom Business Systems",
      title: "Inventory & Billing System",
      description: "One workspace for stock, point-of-sale billing, orders, purchases and quotations, so a product business stops juggling spreadsheets and paper receipts.",
      cardStyle: "dark",
      icon: "fa-solid fa-boxes-stacked",
      year: "2024",
      badge: "",
      tools: ["Laravel 10", "PHP", "Tailwind CSS", "MySQL"],
      overview: "A web-based operations tool for product businesses. Stock tracking, POS checkout, supplier purchases and client quotations live in one dashboard instead of four separate notebooks and files.",
      problem: "Stock counts kept in notebooks and spreadsheets drift out of date. The result is overselling, slow checkouts and sales records nobody fully trusts.",
      solution: "I built a clean web app with live stock updates, structured order and purchase flows, one-click quotations and a fast POS screen, so every sale updates inventory the moment it happens.",
      outcomes: [
        "Inventory, orders, purchases and billing in one searchable system.",
        "Fewer calculation mistakes at checkout and in quotations.",
        "A clear daily view of stock levels and sales for the owner."
      ],
      link: "project.html?id=inventory-billing-system",
      isHidden: false
    },
    {
      id: "browse-and-buy-ecommerce",
      filterKey: "web-presence",
      category: "Websites & Online Presence",
      title: "Browse & Buy Online Storefront",
      description: "A mobile-friendly online store with an easy admin dashboard, so owners can show products and manage orders without relying on chat messages.",
      cardStyle: "red",
      icon: "fa-solid fa-bag-shopping",
      year: "2023",
      badge: "",
      tools: ["Laravel 8", "PHP", "MySQL", "Bootstrap 5"],
      overview: "A storefront for growing retail businesses: customers browse and order smoothly, while the owner controls listings, stock and orders from one backend.",
      problem: "Selling through social media DMs makes products hard to browse and orders hard to track. Details get lost and customers wait for replies.",
      solution: "I built a complete online store with a product catalog, cart and checkout, plus an admin panel for managing products and incoming orders.",
      outcomes: [
        "A storefront that is open 24/7 on desktop and mobile.",
        "Product updates and order tracking handled from one admin page.",
        "A smoother buying experience than chat-only selling."
      ],
      link: "project.html?id=browse-and-buy-ecommerce",
      isHidden: false
    },
    {
      id: "business-data-dashboards",
      filterKey: "data-clarity",
      category: "Business Clarity & Reporting",
      title: "Business Performance Dashboards",
      description: "Interactive dashboards that turn messy spreadsheets into clear visuals, so decision-makers can spot trends at a glance.",
      cardStyle: "dark",
      icon: "fa-solid fa-chart-line",
      year: "2024",
      badge: "",
      tools: ["Power BI", "Microsoft Excel", "Data Modeling"],
      overview: "Cluttered operational and sales data reshaped into clean, filterable dashboards that answer the questions owners actually ask.",
      problem: "Plenty of businesses sit on valuable data but can't quickly see what's growing, what's slowing and where to act.",
      solution: "I cleaned and structured the raw data, then built interactive Power BI and Excel dashboards with clear KPIs, filters and visual breakdowns.",
      outcomes: [
        "Raw spreadsheets turned into presentation-ready reports.",
        "Key metrics filterable by period, category and performance.",
        "Hours saved on repetitive chart-building each reporting cycle."
      ],
      link: "project.html?id=business-data-dashboards",
      isHidden: false
    },
    {
      id: "lead-capture-ai-workflow",
      filterKey: "ai-workflows",
      category: "AI-Powered Workflows",
      title: "Automated Lead Capture & Follow-Up",
      description: "A workflow that captures website inquiries, logs them in one tracker and drafts a personalized AI reply, so no lead goes cold.",
      cardStyle: "red",
      icon: "fa-solid fa-bolt",
      year: "2026",
      badge: "Workflow Demo",
      tools: ["Make.com", "Google Sheets", "Gmail", "AI Prompting"],
      overview: "A practical automation for small teams who want to respond to new leads quickly without copying forms into spreadsheets by hand.",
      problem: "New inquiries sit unanswered in an inbox or get lost, because logging details and writing a first reply takes too long.",
      solution: "I connected the contact form to an automated flow that logs each lead, categorizes the request with AI, and sends an instant notification with a tailored draft reply.",
      outcomes: [
        "No manual copy-pasting from forms into trackers.",
        "Faster, more consistent first replies to prospects.",
        "A simple setup on affordable no-code tools that is easy to maintain."
      ],
      link: "project.html?id=lead-capture-ai-workflow",
      isHidden: false
    },
  ],

  socials: [
    { name: "GitHub", url: "https://github.com/PinkyBun", iconClass: "github" },
    { name: "LinkedIn", url: "https://www.linkedin.com/in/jasminenalda/", iconClass: "linkedin" }
  ]
};

// ---- Placeholder mode -------------------------------------------------------
// While projectsComingSoon is true, every project keeps its layout (cards, case
// study pages, slider, prev/next) but shows lorem ipsum text instead of the real
// details. Set it to false to publish the real case studies.
const LOREM_TITLES = [
  'Lorem Ipsum Dolor Sit', 'Consectetur Adipiscing Elit', 'Sed Do Eiusmod Tempor',
  'Ut Enim Ad Minim Veniam', 'Duis Aute Irure Dolor', 'Excepteur Sint Occaecat', 'Nemo Enim Ipsam Voluptatem'
];
const LOREM_SHORT = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.';
const LOREM_LONG = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.';
const LOREM_PART = 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia.';

const toPlaceholder = project => ({
  ...project,
  title: LOREM_TITLES[realContent.projects.indexOf(project) % LOREM_TITLES.length],
  description: LOREM_SHORT,
  overview: LOREM_LONG,
  problem: LOREM_PART,
  solution: LOREM_LONG,
  outcomes: [
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    'Sed do eiusmod tempor incididunt ut labore et dolore magna.',
    'Ut enim ad minim veniam, quis nostrud exercitation ullamco.'
  ],
  tools: ['Lorem', 'Ipsum', 'Dolor', 'Amet'],
  year: '2026',
  badge: 'Coming soon',
  result: undefined,
  liveUrl: undefined,
  images: undefined,
  image: undefined
});

export const portfolioContent = realContent.projectsComingSoon
  ? { ...realContent, projects: realContent.projects.map(toPlaceholder) }
  : realContent;
