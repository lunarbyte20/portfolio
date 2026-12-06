// Single source of truth for Jasmine Nalda's Unified Web Dev & AI Solutions Portfolio
// To add a new Web Dev or AI project later, just add a new object to the `projects` array below!
export const portfolioContent = {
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
  projects: [
    {
      id: "inventory-billing-system",
      filterKey: "business-systems",
      category: "Custom Business Systems",
      title: "Inventory & Billing Management System",
      description:
        "A complete web-based operations tool for managing products, point-of-sale billing, customer orders, purchases, and quotations in one organized workspace.",
      cardStyle: "dark",
      icon: "fa-solid fa-boxes-stacked",
      year: "2024",
      badge: "",
      tools: ["Laravel 10", "PHP", "Tailwind CSS", "MySQL"],
      overview:
        "Built to help product-based businesses move away from error-prone spreadsheets and paper receipts. The system unifies stock tracking, POS checkout, supplier purchases, and client quotations into a single dashboard.",
      problem:
        "Tracking stock levels manually across notebooks and spreadsheets leads to overselling, slow billing, and inaccurate sales records.",
      solution:
        "Developed a clean web application with real-time stock updates, structured order & purchase management, automated quotation generation, and fast POS billing.",
      outcomes: [
        "Centralized inventory, orders, purchases, and billing into one searchable system.",
        "Reduced manual calculation errors during checkout and quotation prep.",
        "Gave business owners a clear daily view of stock and sales activity."
      ],
      link: "project.html?id=inventory-billing-system",
      isHidden: false
    },
    {
      id: "browse-and-buy-ecommerce",
      filterKey: "web-presence",
      category: "Websites & Online Presence",
      title: "Browse & Buy Online Storefront",
      description:
        "A responsive e-commerce website paired with an easy-to-use admin dashboard so business owners can showcase products and manage orders online.",
      cardStyle: "red",
      icon: "fa-solid fa-bag-shopping",
      year: "2023",
      badge: "",
      tools: ["Laravel 8", "PHP", "MySQL", "Bootstrap 5"],
      overview:
        "Designed to give growing retail businesses a reliable online storefront where customers can browse products smoothly while owners control listings and orders from one backend.",
      problem:
        "Selling only through social media DMs makes browsing hard for customers and creates messy order tracking for the seller.",
      solution:
        "Created a structured online store with product catalogs, cart & checkout flow, and a dedicated admin panel for managing inventory and incoming orders.",
      outcomes: [
        "Provided a 24/7 digital storefront accessible on desktop and mobile.",
        "Simplified product updates and order status tracking through an admin dashboard.",
        "Improved customer browsing experience compared to manual chat-only selling."
      ],
      link: "project.html?id=browse-and-buy-ecommerce",
      isHidden: false
    },
    {
      id: "rfid-attendance-system",
      filterKey: "business-systems",
      category: "Custom Business Systems",
      title: "Smart RFID Attendance Tracking System",
      description:
        "A fast, contactless attendance tracking web system powered by RFID technology to replace manual sign-in sheets and speed up daily record-keeping.",
      cardStyle: "cream",
      icon: "fa-solid fa-id-card-clip",
      year: "2025",
      badge: "",
      tools: ["CodeIgniter 4", "PHP", "Tailwind CSS", "RFID", "MySQL"],
      overview:
        "Built to streamline daily check-ins and attendance monitoring with instant RFID scanning connected directly to a centralized web portal.",
      problem:
        "Paper attendance logs are slow to process, easy to lose, and require hours of manual encoding to generate reports.",
      solution:
        "Engineered a web-based attendance portal integrated with RFID card scanning so every tap logs automatically with timestamps and instant lookup.",
      outcomes: [
        "Eliminated manual attendance encoding and paper logbooks.",
        "Delivered instant, accurate attendance records ready for review.",
        "Created a fast check-in experience that scales smoothly during peak hours."
      ],
      link: "project.html?id=rfid-attendance-system",
      isHidden: false
    },
    {
      id: "business-data-dashboards",
      filterKey: "data-clarity",
      category: "Business Clarity & Reporting",
      title: "Interactive Business Performance Dashboards",
      description:
        "Clean, interactive dashboards that transform raw spreadsheet data into clear visual insights so decision-makers can spot trends at a glance.",
      cardStyle: "dark",
      icon: "fa-solid fa-chart-line",
      year: "2024",
      badge: "",
      tools: ["Power BI", "Microsoft Excel", "Data Modeling"],
      overview:
        "Focused on turning cluttered rows of raw operational and sales data into intuitive, filterable executive dashboards.",
      problem:
        "Business owners often sit on valuable spreadsheet data but struggle to quickly see what's growing, what's slowing down, and where to act.",
      solution:
        "Cleaned and structured raw datasets, then designed interactive Power BI and Excel dashboards with clear KPIs, filters, and visual breakdowns.",
      outcomes: [
        "Turned raw spreadsheets into clear, presentation-ready visual reports.",
        "Made key metrics easy to filter by time period, category, and performance.",
        "Saved hours of repetitive manual chart-building each reporting cycle."
      ],
      link: "project.html?id=business-data-dashboards",
      isHidden: false
    },
    {
      id: "lead-capture-ai-workflow",
      filterKey: "ai-workflows",
      category: "AI-Powered Workflows",
      title: "Automated Lead Capture & Follow-Up Flow",
      description:
        "A practical workflow that captures incoming website inquiries, organizes them into a central tracker, and drafts timely personalized follow-ups using AI.",
      cardStyle: "red",
      icon: "fa-solid fa-bolt",
      year: "2026",
      badge: "Workflow Demo",
      tools: ["Make.com", "Google Sheets", "Gmail", "AI Prompting"],
      overview:
        "A foundational automation built to help small teams respond to leads faster without manually copy-pasting contact forms into spreadsheets.",
      problem:
        "New client inquiries often sit unanswered in an inbox or get lost because copying details and writing first replies manually takes too long.",
      solution:
        "Connected form submissions to an automated workflow that logs lead details, categorizes the inquiry with AI, and triggers an instant notification and tailored draft reply.",
      outcomes: [
        "Zero manual copy-pasting from contact forms into lead trackers.",
        "Faster, more consistent first response to prospective clients.",
        "Simple, maintainable setup built on affordable no-code tools."
      ],
      link: "project.html?id=lead-capture-ai-workflow",
      isHidden: false
    },
    {
      id: "ai-faq-inquiry-router",
      filterKey: "ai-workflows",
      category: "AI-Powered Workflows",
      title: "AI FAQ Assistant & Inquiry Router",
      description:
        "An AI-powered assistant trained on business FAQs to answer common customer questions 24/7 and route complex requests to the right person.",
      cardStyle: "cream",
      icon: "fa-solid fa-robot",
      year: "2026",
      badge: "In Progress",
      tools: ["n8n", "Chatbase", "Gemini AI", "Webhooks"],
      overview:
        "An upcoming practical AI workflow designed for service businesses that answer the same customer questions every day.",
      problem:
        "Business owners spend hours repeating the same answers about pricing, hours, and services while high-value leads wait.",
      solution:
        "Building a lightweight AI knowledge assistant connected via webhooks to answer routine inquiries accurately and escalate real project leads.",
      outcomes: [
        "Instant, polite answers to common customer questions anytime.",
        "Cleaner handoff of qualified leads directly to email or calendar.",
        "Designed to be easy for non-technical owners to update."
      ],
      link: "project.html?id=ai-faq-inquiry-router",
      isHidden: true
    },
    {
      id: "gym-attendance-portal",
      filterKey: "business-systems",
      category: "Custom Business Systems",
      title: "Gym Member & Attendance Monitoring Portal",
      description:
        "A straightforward web portal for fitness businesses to manage active memberships, log daily visits, and keep member records organized.",
      cardStyle: "dark",
      icon: "fa-solid fa-dumbbell",
      year: "2023",
      badge: "",
      tools: ["Laravel 8", "PHP", "MySQL", "HTML5"],
      overview:
        "Built to help local gyms keep track of active members, check-in history, and membership status without relying on paper logbooks.",
      problem:
        "Front-desk staff struggle to verify active memberships and track attendance trends using manual notebooks.",
      solution:
        "Created a web-based member directory and attendance log with quick search and clean daily check-in tracking.",
      outcomes: [
        "Faster front-desk check-ins and membership verification.",
        "Organized digital member history in a reliable MySQL database.",
        "Reduced administrative clutter for daily gym operations."
      ],
      link: "project.html?id=gym-attendance-portal",
      isHidden: true
    }
  ],

  socials: [
    { name: "GitHub", url: "https://github.com/PinkyBun", iconClass: "github" },
    { name: "LinkedIn", url: "https://www.linkedin.com/in/jasminenalda/", iconClass: "linkedin" }
  ]
};
