import {
  Search,
  Share2,
  Target,
  Mail,
  Bot,
  BrainCircuit,
  PenTool,
  Palette,
  Code2,
  Smartphone,
  Users,
  Video,
  ShieldCheck,
} from "lucide-react";

export const SERVICES = [
  // ── Custom Software Development ────────────────────────────────────────
  {
    slug: "custom-software-development",
    name: "Custom Software Development",
    Icon: Code2,
    href: "/service/custom-software-development",
    from: "#DBEAFE",
    to: "#EFF6FF",
    accent: "#0369A1",
    tagline: "Software built exactly for your business — not a template, not a compromise.",
    items: [
      "Custom web & desktop applications",
      "CRM & ERP development",
      "Business management software",
      "API & third-party integrations",
      "Database design & architecture",
      "Legacy system modernisation",
    ],
    heroHeadline: "Custom Software Development Company in Bangalore",
    heroTagline: "Custom software that fits your business — not the other way around.",
    heroSubline: "SkyUp Digital Solutions in Bangalore is a custom software development company, helping businesses simplify operations, automate workflows, and improve productivity with secure and scalable software solutions.",
    heroSublineLink: { text: "SkyUp Digital Solutions in Bangalore", href: "/" },
    painPoints: {
      title: "Tailored Software Solutions for Your Business",
      intro: "Every business has its own way of managing customers, approvals, stock, services and reporting. When ready-made applications cannot support an important workflow, custom software can bring the right information and tasks together.\n\nSkyUp Digital Solutions in Bangalore helps businesses to plan and develop software shaped around their operational needs, from customer relationship management systems to business applications and integrations.\n\nWe begin by understanding how your team works, which problems matter most and what success should look like. The goal is not to add technology for its own sake, but to build a useful system that people can adopt and maintain.",
      points: [
        { title: "Paying for features you never use", desc: "Generic platforms charge for modules your business will never touch." },
        { title: "Workflows that don't fit your process", desc: "You're changing how you work to match the software instead of the other way around." },
        { title: "Data scattered across multiple tools", desc: "Your team switches between 5 tools that don't talk to each other." },
        { title: "Scaling limitations", desc: "The software can't grow with your business without expensive upgrades or replacements." },
        { title: "No competitive advantage", desc: "Every competitor uses the same tool — custom software gives you a real edge." },
      ],
    },
    offerings: {
      title: "Our custom software development services in Bangalore",
      points: [
        { title: "Custom Web Applications", desc: "Scalable, secure web applications built from scratch around your exact business requirements." },
        { title: "CRM Development", desc: "Customer relationship management systems tailored to your sales process, pipeline, and team workflows." },
        { title: "ERP Systems", desc: "Enterprise resource planning software that connects your operations, finance, HR, and inventory in one platform." },
        { title: "Business Management Software", desc: "End-to-end tools to manage bookings, billing, staff, inventory, and reporting from one dashboard." },
        { title: "API Development & Integrations", desc: "Connect your existing tools and third-party services with custom APIs that make your systems work as one." },
        { title: "Database Architecture", desc: "Robust, scalable database design that handles your data securely and efficiently as you grow." },
        { title: "Legacy System Modernisation", desc: "Upgrade outdated systems to modern, maintainable software without losing your historical data." },
        { title: "SaaS Product Development", desc: "Build your own software-as-a-service product from MVP to full-scale launch." },
        { title: "Admin Dashboards & Portals", desc: "Custom dashboards that give your team real-time visibility into every metric that matters." },
      ],
    },
    process: [
      { title: "Discovery & Requirements", desc: "We map your existing workflows, pain points, and goals in detail — producing a clear specification before any development begins." },
      { title: "Design & Architecture", desc: "Our team designs the system architecture, database structure, and UI/UX — reviewed and approved by you before build starts." },
      { title: "Build, Test & Deploy", desc: "Agile development with regular demos, thorough QA testing, and a smooth deployment with full documentation and team training." },
    ],
    customBenefits: {
      title: "Benefits of Custom Software Development for Your Business",
      intro: "The benefits depend on the existing process, quality of implementation and how consistently the new system is used. These are potential improvements to evaluate during planning, not guaranteed project results.",
      points: [
        { title: "Improve Daily Efficiency and Reduce Manual Work", desc: "A well-designed application can remove unnecessary steps, reduce repeated data entry and make tasks easier to track. For example, an approved order could update a shared workflow instead of being copied between multiple spreadsheets. This may save time and help prevent avoidable errors." },
        { title: "Manage Customers and Business Operations More Clearly", desc: "A custom CRM can organise enquiries, follow-ups and customer records. Connected operational modules can give purchasing, stock, service and management teams a more consistent view of relevant work. Staff should see only the information appropriate to their roles." },
        { title: "Protect Data With Appropriate Controls", desc: "Custom software can be designed with role-based access, approval rules, audit records and backup arrangements. Security is not automatic simply because software is custom-built: it also requires sound architecture, testing, maintenance and responsible user practices." },
        { title: "Integrate Existing Systems", desc: "Where suitable interfaces are available, custom software can connect tools already used by the business. This may reduce duplicate work and improve data consistency. Compatibility, vendor permissions and data quality must be evaluated before a promised integration is included in the project scope." },
        { title: "Control Long-Term Costs and Support Future Growth", desc: "A tailored solution may reduce spending on unused features or disconnected subscriptions, but development, hosting, maintenance, upgrades and support also have costs. We recommend comparing total ownership cost with ready-made alternatives. A modular design can make future changes easier, within the limits of the chosen architecture and budget." },
      ],
    },
    rightChoice: {
      title: "When Is Custom Software the Right Choice?",
      body: "Custom development may be suitable when your core workflow cannot reasonably fit existing products, different departments need reliable shared records, or an important integration is unavailable.\n\nOff-the-shelf software may be better when your needs are standard, the budget is limited or you need to begin immediately. The right decision considers initial cost, rollout time, security, ownership and ongoing maintenance.",
    },
    useCases: {
      title: "Practical Examples of How Businesses Could Use Custom Software",
      intro: "The following examples illustrate possible solutions; they are not presented as completed SkyUp Digital Solutions client projects.",
      points: [
        { title: "Distribution and Inventory Business", desc: "A distributor could use one connected application for purchase orders, goods received, stock movements, sales invoices and pending approvals. Managers could review exceptions without collecting separate spreadsheets from every department." },
        { title: "Service Business With Frequent Enquiries", desc: "A service provider could use a CRM to capture enquiries from its website, assign follow-up responsibility, record communication and track quotation status. A follow-up reminder may help the team respond consistently rather than rely on individual memory." },
      ],
    },
    evaluation: {
      title: "How to Evaluate a Custom Software Project",
      body: "Set practical measures before development begins. Depending on the project, these may include time spent on repeated data entry, order-processing time, unresolved enquiries, data errors, user adoption, availability and support response.\n\nCompare performance against an agreed baseline rather than assuming every new feature will create savings.",
    },
    statsTitle: "Real results from our custom software",
    stats: [],
    whyChooseUs: {
      title: "Why Bangalore businesses choose Skyup for custom software",
      points: [
        { title: "You own everything", desc: "Full source code, documentation, and IP — no vendor lock-in, ever." },
        { title: "Built by senior developers", desc: "No juniors or offshore handoffs — senior engineers from day one." },
        { title: "Delivered on time", desc: "Clear milestones, regular updates, and no surprises on delivery date." },
        { title: "Bangalore-based team", desc: "We understand Indian business workflows, compliance, and market needs." },
        { title: "Post-launch support", desc: "30 days of free support after launch, with ongoing maintenance plans available." },
      ],
    },
    testimonials: [],
    faqTitle: "Frequently asked questions about custom software development",
    faqs: [
      { q: "How long does custom software development take?", a: "Most projects take 6-16 weeks depending on complexity. Simple tools can be ready in 4-6 weeks; full ERP/CRM systems take 12-20 weeks." },
      { q: "How much does custom software cost?", a: "It depends on scope. We provide a detailed quote after a free discovery call — most projects start from ₹2-5 lakhs for smaller tools." },
      { q: "Do I own the software after it's built?", a: "Yes — you own 100% of the source code, database, and all IP. No licensing fees, no lock-in." },
      { q: "Can you integrate with our existing tools?", a: "Yes. We build custom APIs to connect with any third-party software — accounting tools, CRMs, ERPs, payment gateways, and more." },
      { q: "What technology do you use?", a: "React, Node.js, MongoDB, PostgreSQL, and modern cloud infrastructure — chosen based on what best fits your project." },
      { q: "Do you offer maintenance after launch?", a: "Yes — we include 30 days of free support after launch, with ongoing maintenance and enhancement plans available." },
    ],
    cta: {
      title: "Discuss Your Custom Software Development Requirements",
      subtitle: "Tell SkyUp Digital Solutions what your team does today, where the process is difficult and what an improved system should accomplish. We can discuss possible approaches, the information needed for scoping and the next step towards a project proposal.",
      ctaLabel: "Request a Custom Software Consultation",
    },
    related: [
      { slug: "web-development", desc: "Build a professional website that works alongside your custom software." },
      { slug: "mobile-app-development", desc: "Extend your software to iOS and Android with a mobile app." },
      { slug: "ai-automation", desc: "Add intelligence and automation to your custom software." },
    ],
  },

  // ── Mobile App Development ─────────────────────────────────────────────
  {
    slug: "mobile-app-development",
    name: "Mobile App Development",
    Icon: Smartphone,
    href: "/service/mobile-app-development",
    from: "#DCFCE7",
    to: "#F0FDF4",
    accent: "#16A34A",
    tagline: "iOS and Android apps that your customers will actually use — built to engage and convert.",
    items: [
      "iOS & Android app development",
      "Cross-platform apps (React Native)",
      "UI/UX design for mobile",
      "App Store & Play Store launch",
      "Backend API development",
      "App maintenance & updates",
    ],
    heroHeadline: "Mobile App Development Company in Bangalore",
    heroTagline: "Mobile apps that work beautifully and grow your business.",
    heroSubline: "SkyUp Digital Solutions in Bangalore helps businesses turn their ideas into powerful mobile applications. We build secure, scalable, and easy-to-use apps that improve customer engagement and drive business growth.",
    heroSublineLink: { text: "SkyUp Digital Solutions in Bangalore", href: "/" },
    painPoints: {
      title: "Custom Mobile Apps Built for Your Business",
      intro: "Whether you need an Android app, iOS app, e-commerce application, or cross-platform mobile app, we develop solutions tailored to your business needs. From intuitive UI/UX design and app development to testing, deployment, and ongoing support, our team handles every stage. We focus on delivering reliable mobile applications that simplify operations, enhance user experience, and support business growth.",
      points: [
        { title: "Losing customers to mobile-first competitors", desc: "Competitors with apps are capturing customers who prefer mobile-first experiences." },
        { title: "Website not converting on mobile", desc: "A responsive website isn't enough — app users convert at significantly higher rates." },
        { title: "No direct customer channel", desc: "Push notifications, in-app messaging, and loyalty features only work through a native app." },
        { title: "Manual processes that should be in an app", desc: "Bookings, orders, and support requests still handled by phone or email instead of self-service." },
        { title: "No offline capability", desc: "Your team or customers can't use critical features without an internet connection." },
      ],
    },
    offerings: {
      title: "Our mobile app development services in Bangalore",
      points: [
        { title: "iOS App Development", desc: "Native iPhone and iPad apps built with Swift — fast, polished, and optimised for Apple's ecosystem." },
        { title: "Android App Development", desc: "Native Android apps built with Kotlin — reliable, performant, and designed for Google Play." },
        { title: "Cross-Platform Apps (React Native)", desc: "One codebase, two platforms — cost-effective apps that run beautifully on both iOS and Android." },
        { title: "Mobile UI/UX Design", desc: "Intuitive, user-tested interface design that makes your app easy and enjoyable to use." },
        { title: "Backend & API Development", desc: "Scalable server-side infrastructure that powers your app's data, authentication, and business logic." },
        { title: "App Store Launch", desc: "End-to-end submission and optimisation for the Apple App Store and Google Play Store." },
        { title: "E-Commerce Apps", desc: "Full-featured shopping apps with payments, inventory, and order management built in." },
        { title: "On-Demand Service Apps", desc: "Booking, delivery, and marketplace apps with real-time tracking and push notifications." },
        { title: "App Maintenance & Updates", desc: "Ongoing support, OS updates, new features, and performance monitoring after launch." },
      ],
    },
    process: [
      { title: "Strategy & Wireframing", desc: "We define your app's purpose, user flows, and features — producing wireframes and a clear roadmap before any design or code begins." },
      { title: "Design & Prototyping", desc: "Our designers build a pixel-perfect, interactive prototype reviewed and approved by you before development starts." },
      { title: "Build, Test & Launch", desc: "Agile development with regular builds for review, thorough device testing, and a smooth App Store/Play Store launch." },
    ],
    statsTitle: "Real results from our mobile apps",
    stats: [],
    whyChooseUs: {
      title: "Why Bangalore businesses choose Skyup for mobile apps",
      points: [
        { title: "You own the code", desc: "Full source code and IP ownership — no lock-in, no ongoing licensing fees." },
        { title: "Cross-platform expertise", desc: "React Native specialists who deliver native-quality apps at cross-platform cost." },
        { title: "Design-led development", desc: "Apps that look great AND perform — UX and engineering working together from day one." },
        { title: "End-to-end service", desc: "Strategy, design, development, testing, and launch — one team, one process." },
        { title: "Post-launch support", desc: "30 days of free support after launch with ongoing maintenance plans available." },
      ],
    },
    testimonials: [],
    faqTitle: "Frequently asked questions about social media marketing",
    faqs: [
      {
        q: "What is social media marketing?",
        a: "Social media marketing is planning, creating, and managing content and paid campaigns across platforms like Instagram, Facebook, YouTube, and LinkedIn to build audience, engagement, and leads for your business.",
      },
      {
        q: "Which social media platforms should my business be on?",
        a: "It depends on your audience and industry. We recommend a focused mix rather than every platform — for example Instagram and Facebook for D2C and local businesses, LinkedIn for B2B, and YouTube for video.",
      },
      {
        q: "How often should we post on social media?",
        a: "Consistency matters more than volume. We plan a monthly content calendar with a sustainable posting frequency per platform, based on your goals and capacity.",
      },
      {
        q: "Does social media marketing generate leads, not just followers?",
        a: "Yes. With the right content strategy, clear calls-to-action, and tracking, social media can drive enquiries, WhatsApp messages, and qualified leads — not just vanity metrics.",
      },
      {
        q: "What is the difference between organic and paid social media?",
        a: "Organic social builds audience and trust through regular content, while paid social uses ad budget to reach targeted audiences faster. Most brands use both together.",
      },
      {
        q: "Do you create the content, or do we?",
        a: "We handle strategy, content creation (graphics, reels, and copy), scheduling, and community management. You approve the monthly calendar before anything is published.",
      },
      {
        q: "How do you measure social media marketing results?",
        a: "We report on reach, engagement, follower growth, lead volume, and cost per lead each month — the metrics tied to business outcomes, not just likes.",
      },
      {
        q: "How is social media marketing different from performance marketing?",
        a: "Social media marketing builds an engaged audience and brand presence across platforms; performance marketing focuses on paid campaigns optimised purely for measurable conversions. They work best together.",
      },
    ],
    cta: {
      title: "Get a free consultation for your mobile app",
      subtitle: "Tell us your app idea. We'll map a solution, give you a clear quote, and get started — no obligation.",
    },
    related: [
      { slug: "custom-software-development", desc: "Build the backend platform and systems that power your app." },
      { slug: "ui-ux-design", desc: "Make your app intuitive and beautiful to use." },
      { slug: "ai-automation", desc: "Add AI features and automation to your mobile app." },
    ],
  },

  // ─────────────────────────────────────────────────────────── SEO ──
  {
    slug: "seo",
    name: "SEO",
    Icon: Search,
    href: "/service/seo",
    from: "#FEF3C7",
    to: "#FFEDD5",
    accent: "#F59E0B",
    tagline:
      "Higher rankings, real buyers — not just browsers. We build permanent traffic that keeps compounding.",
    items: [
      "Technical SEO — speed, crawlability, schema",
      "On-page — content, meta, internal linking",
      "Content strategy — topic clusters & keyword mapping",
      "Link building — high-DA outreach",
      "Local SEO — Google Business Profile & citations",
      "Reporting — monthly rank tracking & analytics",
    ],
    heroHeadline: "SEO Services in Bangalore",
    heroTagline: "Get Found. Attract More Customers. Grow Your Business.",
    heroSubline:
      "Are customers searching for your services but finding other businesses first? SkyUp Digital Solutions in Bangalore provides SEO services to help businesses improve how their websites are discovered, understood and used. Our work brings together keyword research, technical SEO, useful content and local search improvements, with attention to enquiries and business outcomes—not just rankings.",
    heroSublineLink: { text: "SkyUp Digital Solutions in Bangalore", href: "/" },
    painPoints: {
      title: "What Is SEO and Why Does Your Business Need It?",
      intro:
        "Search Engine Optimisation (SEO) is the process of improving a website so that search engines can access relevant pages and people can find useful answers to their searches. It involves technical foundations, page content, website structure and signals of credibility. SEO is not a one-time trick or a guaranteed way to obtain a specific Google ranking.",
      points: [
        {
          title: "Improved Search Visibility",
          desc: "Help relevant pages become more discoverable for searches that match your services. A higher position for a particular keyword is not guaranteed.",
        },
        {
          title: "More Relevant Organic Traffic",
          desc: "Give people a route to your website through unpaid search results, reducing the need to purchase every visit.",
        },
        {
          title: "Qualified Lead Opportunities",
          desc: "Connect service information with enquiries from people actively researching solutions; measure lead suitability, not only form volume.",
        },
        {
          title: "Better Local Visibility",
          desc: "Help customers understand where you operate and which services you provide through accurate local information.",
        },
      ],
    },
    offerings: {
      title: "SEO Services We Offer",
      subtitle: "The scope of work depends on your site, industry, priorities and agreed package. The activities below are possible components of a SkyUp Digital Solutions SEO engagement.",
      points: [
        {
          title: "Keyword Research and Search Intent",
          desc: "Identify terms people use when researching, comparing or purchasing your services. Group similar searches into page topics, decide which page should answer each intent and avoid creating several competing pages for the same question.",
        },
        {
          title: "Technical SEO and Website Audits",
          desc: "Review crawlability, indexability, server responses, canonical URLs, redirect chains, XML sitemaps, internal links, mobile rendering and relevant performance issues. Record problems, prioritise fixes and confirm whether changes work after implementation.",
        },
        {
          title: "On-Page SEO and Content Optimisation",
          desc: "Improve page titles, headings, service descriptions, supporting content, image descriptions and contextual internal links. Make each page genuinely helpful to visitors instead of repeating location or service keywords unnaturally.",
        },
        {
          title: "Local SEO and Google Business Profile",
          desc: "For genuine local businesses, maintain accurate contact and service information, relevant location content and appropriate Google Business Profile details. Encourage authentic customer reviews through acceptable practices.",
        },
        {
          title: "Off-Page SEO and Ethical Link Earning",
          desc: "Build discoverability and reputation through useful resources, relevant mentions and legitimate industry relationships. Avoid paid link schemes, fabricated reviews or tactics designed to manipulate search ranking systems.",
        },
        {
          title: "Content Strategy, AEO and GEO",
          desc: "Organise information so customers can find direct answers, useful comparisons and credible explanations. Answer Engine Optimisation (AEO) emphasises clear answers; Generative Engine Optimisation (GEO) is intended to make reliable content understandable in AI-assisted discovery.",
        },
        {
          title: "SEO Measurement and Reporting",
          desc: "Monitor page-level impressions, clicks, meaningful organic visits, enquiry submissions and qualified leads when the relevant systems are available. Explain the limits of attribution and distinguish activity completed from results achieved.",
        },
      ],
    },
    processIntro:
      "As a software, AI and digital growth partner, SkyUp Digital Solutions in Bangalore can coordinate SEO recommendations with website development and lead tracking where those services form part of the agreed scope.",
    processTitle: "How SkyUp Digital Solutions Plans and Delivers SEO Work",
    process: [
      {
        title: "Understand Your Business and Audience",
        desc: "Review priority services, customer profiles, service locations, competitive context, enquiry goals and website access.",
      },
      {
        title: "Audit the Website and Establish a Baseline",
        desc: "Check existing Google Search Console and analytics data where available. Record page coverage, current organic traffic, enquiries, technical issues and content gaps.",
      },
      {
        title: "Build a Prioritised SEO Plan",
        desc: "Map keywords and intent to pages, identify fixes and divide actions into quick technical corrections, content work and longer-term improvements.",
      },
      {
        title: "Implement SEO Improvements",
        desc: "Coordinate page updates, technical fixes, internal linking, local search information and content publishing with the relevant website owners.",
      },
      {
        title: "Test and Verify Changes",
        desc: "Confirm that key pages render correctly, links work, canonical signals are consistent and measurement events are functioning. Allow for recrawling and indexing delays.",
      },
      {
        title: "Report, Learn and Improve",
        desc: "Compare clicks, queries, conversions and qualified leads against the baseline; document completed work, remaining issues and the next priorities.",
      },
    ],
    whyChooseUs: {
      title: "Benefits of SEO for Your Business",
      points: [
        {
          title: "Stronger Brand Credibility",
          desc: "Provide accurate company information, useful explanations and verifiable evidence that support customer trust.",
        },
        {
          title: "Improved Website Experience",
          desc: "Resolve confusing navigation, broken links and usability barriers that can prevent visitors from finding information or completing enquiries.",
        },
        {
          title: "Potentially Lower Dependence on Paid Ads",
          desc: "A useful organic presence may diversify acquisition channels over time, although SEO itself requires ongoing resources and no cost saving is assured.",
        },
        {
          title: "Long-Term Growth Opportunities",
          desc: "Maintain useful pages and improve them as customer questions change, creating opportunities for future discovery and enquiries.",
        },
      ],
    },
    // Case study removed pending a real, verifiable client result (EEAT).
    caseStudy: null,
    testimonial: null,
    seoExamples: {
      title: "Practical Examples of Where SEO Can Help",
      intro: "These are illustrative scenarios, not descriptions of completed SkyUp Digital Solutions client projects.",
      points: [
        { title: "Local Professional or Clinic", desc: "Clear service pages, legitimate location details, appointment instructions and answers to common customer questions can improve usefulness for local searchers. Regulated claims require appropriate review." },
        { title: "B2B Software or Industrial Services", desc: "Specific application pages, accurate technical information, helpful comparisons and evidence-backed examples can support decision-makers with complex purchasing needs." },
        { title: "Retail and eCommerce", desc: "Understandable categories, useful product descriptions, indexable product pages and careful management of out-of-stock or duplicate URLs can improve discovery and navigation." },
      ],
    },
    seoMeasurement: {
      title: "How We Measure SEO Performance",
      body: "Useful measures include Google Search Console impressions and clicks, relevant queries, indexed landing pages, organic sessions, enquiry forms, calls, WhatsApp click events and qualified leads.\n\nNot every visit becomes a lead, and not every lead becomes a sale. Where CRM data is available, connect lead outcomes to sources carefully and document attribution limitations.\n\nThe SEO executive should report completed actions separately from observed outcomes. Position changes and traffic fluctuations are diagnostic information, not business results on their own.",
    },
    faqTitle: "Honest answers to your questions",
    faqs: [
      {
        q: "Why is SEO important for businesses?",
        a: "SEO marketing helps businesses increase online visibility, attract qualified traffic, and generate long-term organic leads. One of the biggest advantages of SEO is that it continues delivering traffic even after content is published — unlike paid ads that stop the moment your budget runs out.",
      },
      {
        q: "How long does SEO take to show results?",
        a: "Most websites begin seeing early SEO ranking improvements within 6–12 weeks. Competitive industries may take longer, but SEO creates sustainable long-term growth.",
      },
      {
        q: "What are the different types of SEO?",
        a: "The main types are On-Page SEO, Technical SEO, Off-Page SEO, Local SEO, and E-Commerce SEO. Each plays a role in improving search visibility and website performance.",
      },
      {
        q: "What is included in an SEO audit?",
        a: "An SEO audit checks your website's technical health, page structure, keyword optimization, backlinks, speed, mobile performance, and indexing issues. Professional SEO audit tools help identify what's limiting your rankings.",
      },
      {
        q: "What are SEO backlinks?",
        a: "SEO backlinks are links from other websites pointing to yours. High-quality backlinks are a core part of off-page SEO and help improve your website's authority and search engine rankings.",
      },
      {
        q: "What is SEO keyword research?",
        a: "SEO keyword research is the process of finding the exact words and phrases your target audience searches on Google. Proper keyword research underpins both on-page SEO and content strategy to attract relevant traffic.",
      },
      {
        q: "What makes Skyup a trusted SEO company in Bangalore?",
        a: "As a dedicated SEO agency in Bangalore, Skyup focuses on transparent reporting, ROI-driven strategies, technical SEO expertise, and long-term organic growth—without lock-in contracts.",
      },
      {
        q: "What are the benefits of SEO compared to paid ads?",
        a: "Unlike paid ads, SEO continues generating traffic without paying for every click. The benefits of SEO include better brand visibility, consistent leads, improved trust, and lower long-term acquisition costs.",
      },
      {
        q: "What is SEO optimization?",
        a: "SEO optimization is the process of improving website pages, content, and technical performance to help them rank higher in search engines and attract more relevant visitors.",
      },
      {
        q: "Do small businesses need SEO marketing?",
        a: "Absolutely. SEO marketing helps small businesses compete with larger brands by targeting niche keywords, local searches, and high-intent customer queries—making it one of the most cost-effective channels available.",
      },
    ],
    cta: {
      title: "Discuss Your SEO Requirements With SkyUp Digital Solutions",
      subtitle:
        "Tell us which services you want customers to discover, where you operate and what happens after someone contacts your business. SkyUp Digital Solutions in Bangalore can review the information available, explain likely priorities and discuss an appropriate SEO scope and measurement plan.",
      ctaLabel: "Request an SEO Consultation",
    },
    related: [
      {
        slug: "graphic-design",
        desc: "Great content needs great visuals. Design makes your blogs readable and your brand memorable — and supports your SEO.",
      },
      {
        slug: "web-development",
        desc: "A poorly structured site caps your technical SEO. We fix it at the root.",
      },
      {
        slug: "performance-marketing",
        desc: "Run PPC while SEO gains traction, so you capture leads across the whole funnel.",
      },
    ],
  },

  // ─────────────────────────────────────────── Social Media Marketing ──
  {
    slug: "social-media-marketing",
    name: "Social Media Marketing",
    Icon: Share2,
    href: "/service/social-media-marketing",
    from: "#E0F2FE",
    to: "#F0F9FF",
    accent: "#0EA5E9",
    tagline:
      "Turn followers into fans and fans into buyers. We build communities that actually care about your brand.",
    items: [
      "Social strategy — platform choice & content calendar",
      "Content creation — writing, design & video",
      "Community management — comments, DMs, engagement",
      "Paid social — lead, sales & awareness campaigns",
      "Analytics — reach, engagement & conversion tracking",
    ],
    socialPlatforms: {
      title: "Social Media Platforms We Manage",
      note: "Not all brands need to be on all platforms, so we determine the appropriate mix for your business based on your audience, industry, and goals.",
      items: [
        { name: "Instagram", icon: "/images/instagram.svg" },
        { name: "Facebook", icon: "/images/facebook.svg" },
        { name: "Youtube", icon: "/images/youtube.svg" },
        { name: "Twitter", icon: "/images/Twitter.svg" },
        { name: "Pinterest", icon: "/images/Pinterest.svg" },
      ],
    },
    heroHeadline:
      "Social Media Marketing Services in Bangalore",
    heroTagline: "Reach the right audience. Build your brand. Create meaningful customer connections.",
    heroSubline:
      "Posting regularly but not seeing the response you expected? SkyUp Digital Solutions in Bangalore provides social media marketing services for businesses that want a clearer message, consistent content and better ways for interested customers to get in touch. We combine social media strategy, content creation, reels, channel management and performance reviews to help your brand communicate with the people who matter to your business.",
    heroSublineLink: { text: "SkyUp Digital Solutions in Bangalore", href: "/" },
    painPoints: {
      title: "What Is Social Media Marketing and How Can It Help Your Business?",
      intro: "Social media marketing is the planned use of social platforms to inform, engage and communicate with an audience. It can support brand discovery, product education, community relationships, website visits and enquiries. Results depend on audience relevance, the offer, consistency, budget and how enquiries are handled after someone responds.\n\nA strong social media presence is not only about follower counts. It should help potential customers understand what you offer, why it is relevant and what they can do next.",
      points: [
        { title: "Increased Brand Awareness", desc: "Help relevant people recognise your business, services and brand identity through consistent, useful communication." },
        { title: "Qualified Lead Generation", desc: "Direct interested visitors to an enquiry form, WhatsApp conversation, booking option or relevant service page—and assess whether each lead fits your requirements." },
        { title: "Better Customer Relationships", desc: "Answer common questions, respond thoughtfully and keep customers informed without relying only on promotional posts." },
        { title: "Increased Website Traffic", desc: "Give users clear reasons to explore a product, service, guide or landing page on your website." },
      ],
    },
    offerings: {
      title: "Our Social Media Marketing Services",
      subtitle: "SkyUp Digital Solutions in Bangalore combines the following services according to the agreed scope. Each business needs a different balance of strategy, creative work, publishing and measurement.",
      points: [
        { title: "Social Media Strategy and Platform Selection", desc: "We begin with your customers, business goals, competitors and existing profiles. Instagram and Facebook may support visual discovery and customer communication; LinkedIn can be useful for professional and B2B audiences; YouTube supports longer explanations and video discovery; Pinterest can help showcase visual ideas and product inspiration." },
        { title: "Social Media Content Planning and Creation", desc: "A practical content calendar brings together useful posts, product or service explanations, customer questions, timely updates and relevant calls to action. SkyUp’s proposed scope includes captions, static creatives, carousels and other approved formats that communicate your brand consistently." },
        { title: "Reels, Short Videos and Visual Storytelling", desc: "Short videos can demonstrate a product, answer a customer question, explain a process or show the people behind a business. Clear framing, readable on-screen captions and a useful first few seconds make content easier to follow." },
        { title: "Social Media Management and Audience Engagement", desc: "Publishing is only one part of social media management. Comments, direct messages, enquiry routing and review processes need clear responsibilities. We help establish an agreed publishing and response workflow." },
        { title: "Paid Social Media Advertising", desc: "Organic posts build an ongoing brand presence, while paid social ads use a separate advertising budget to reach selected audiences. Where paid campaigns are included, objectives, targeting, creative tests, tracking and reporting should be stated separately." },
        { title: "Performance Tracking and Continuous Improvement", desc: "We review results that relate to your goal—such as relevant reach, engaged viewers, profile visits, website clicks, enquiries and qualified leads where tracking is available. Reports distinguish organic results from paid advertising." },
      ],
    },
    processIntro: "From Instagram and Facebook to LinkedIn, YouTube and Pinterest, we select channels based on your audience and goals—not because every business needs to be everywhere.",
    processTitle: "How Our Social Media Marketing Process Works",
    process: [
      { title: "Understand Your Business and Audience", desc: "Review your brand, customer questions, competitors, present channels, objectives and available content material." },
      { title: "Plan Platforms, Content and Deliverables", desc: "Agree audience segments, priority platforms, content themes, publication calendar, formats, account access, approval owners and delivery responsibilities." },
      { title: "Create, Review and Publish Content", desc: "Develop approved graphics, captions, videos or reels; carry out quality checks and publish according to the agreed calendar." },
      { title: "Manage Enquiries and Engagement", desc: "Apply defined responsibilities for comments, messages, escalation, leads and handover to your staff or CRM." },
      { title: "Review Results and Improve", desc: "Report meaningful results, discuss audience feedback, test appropriate topics and refine the plan. Paid campaigns should be reported separately." },
    ],
    whyChooseUs: {
      title: "Benefits of Social Media Marketing for Your Business",
      points: [
        { title: "Higher Reach and Engagement", desc: "Use formats and topics that encourage appropriate viewers to watch, respond, save or share content." },
        { title: "Targeted Advertising", desc: "When included in scope, paid social campaigns can reach chosen audiences using platform-supported targeting and measured conversion objectives." },
        { title: "Improved Sales Opportunities", desc: "Make it easier for prospective customers to understand an offer and contact the sales team; actual sales also depend on pricing, demand and follow-up." },
        { title: "Measurable Business Growth", desc: "Compare relevant indicators over time and connect social activity with enquiries or revenue when trustworthy tracking data is available." },
      ],
    },
    caseStudy: null,
    testimonial: null,
    smmExamples: {
      title: "Practical Social Media Marketing Examples",
      intro: "These are illustrative examples, not claims about completed SkyUp customer projects.",
      points: [
        { title: "Retail and Apparel Brand", desc: "A clothing business might combine product close-ups, fabric and fit explanations, styling reels, stock-availability information and links to product pages. This can help customers assess a product before making an enquiry or purchase." },
        { title: "Restaurant or Hospitality Business", desc: "A local restaurant might use original food photographs, short preparation videos, accurate menu updates, location details and clear reservation or enquiry actions. Success should be evaluated beyond video views—for example, relevant direction requests or tracked bookings where available." },
        { title: "Professional or B2B Services", desc: "A service company might answer common purchasing questions on LinkedIn, share practical examples of its process and link to detailed service pages." },
      ],
    },
    smmMeasurement: {
      title: "How Do We Measure Social Media Marketing Performance?",
      body: "The right metrics depend on your objective. Awareness can be evaluated through relevant reach and recognition indicators; engagement through meaningful interactions, saves and responses; traffic through tagged website visits; lead generation through enquiries and qualified leads. Where reliable sales data exists, downstream conversions can also be assessed. Organic performance and paid advertising performance should never be blended without explanation.",
    },
    faqTitle: "Frequently asked questions about social media marketing",
    faqs: [
      {
        q: "What is social media marketing?",
        a: "Social media marketing is planning, creating, and managing content and paid campaigns across platforms like Instagram, Facebook, YouTube, and LinkedIn to build audience, engagement, and leads for your business.",
      },
      {
        q: "Which social media platforms should my business be on?",
        a: "It depends on your audience and industry. We recommend a focused mix rather than every platform — for example Instagram and Facebook for D2C and local businesses, LinkedIn for B2B, and YouTube for video.",
      },
      {
        q: "How often should we post on social media?",
        a: "Consistency matters more than volume. We plan a monthly content calendar with a sustainable posting frequency per platform, based on your goals and capacity.",
      },
      {
        q: "Does social media marketing generate leads, not just followers?",
        a: "Yes. With the right content strategy, clear calls-to-action, and tracking, social media can drive enquiries, WhatsApp messages, and qualified leads — not just vanity metrics.",
      },
      {
        q: "What is the difference between organic and paid social media?",
        a: "Organic social builds audience and trust through regular content, while paid social uses ad budget to reach targeted audiences faster. Most brands use both together.",
      },
      {
        q: "Do you create the content, or do we?",
        a: "We handle strategy, content creation (graphics, reels, and copy), scheduling, and community management. You approve the monthly calendar before anything is published.",
      },
      {
        q: "How do you measure social media marketing results?",
        a: "We report on reach, engagement, follower growth, lead volume, and cost per lead each month — the metrics tied to business outcomes, not just likes.",
      },
      {
        q: "How is social media marketing different from performance marketing?",
        a: "Social media marketing builds an engaged audience and brand presence across platforms; performance marketing focuses on paid campaigns optimised purely for measurable conversions. They work best together.",
      },
    ],
    cta: {
      title: "Build a More Purposeful Social Media Presence With SkyUp Digital Solutions",
      subtitle: "Whether you want to make your business better known, explain your services more clearly or create a more reliable route from content to enquiries, SkyUp Digital Solutions in Bangalore can discuss a strategy suited to your audience and resources. Tell us what you sell, who you want to reach and how you currently handle customer enquiries.",
      ctaLabel: "Request a Social Media Marketing Consultation",
    },
    related: [
      {
        slug: "graphic-design",
        desc: "Scroll-stopping creative is the heart of social. We design the visuals and reels that make your brand stand out.",
      },
      {
        slug: "performance-marketing",
        desc: "Ready to scale beyond organic? We turn your best-performing content into targeted paid social campaigns.",
      },
      {
        slug: "seo",
        desc: "Pair social reach with organic search, so customers find you whether they're scrolling or searching.",
      },
    ],
  },

  // ───────────────────────────────────────────── Performance Marketing ──
  {
    slug: "performance-marketing",
    name: "Performance Marketing",
    Icon: Target,
    href: "/service/performance-marketing",
    from: "#DBEAFE",
    to: "#EFF6FF",
    accent: "#0037CA",
    tagline:
      "Every rupee tracked. Google, Meta and LinkedIn ads optimised to drive revenue, not just clicks.",
    items: [
      "Google Ads — Search, Shopping, Display, YouTube",
      "Meta Ads — Facebook & Instagram campaigns",
      "LinkedIn Ads — B2B lead generation",
      "Full attribution — GA4, Pixel & CAPI tracking",
      "Landing pages — built for Quality Score & conversion",
      "Weekly optimisation & transparent reporting",
    ],
    heroHeadline: "Performance Marketing Services in Bangalore",
    heroTagline: "Spend smarter. Reach the right customers. Measure what matters.",
    heroSubline: "Are you spending on online ads without knowing which enquiries turn into genuine business opportunities? SkyUp Digital Solutions in Bangalore provides performance marketing services to help businesses plan, launch and improve measurable advertising campaigns. We connect the right audience, useful ad creatives, relevant landing pages and reliable conversion tracking so you can make better decisions about your marketing budget.",
    heroSublineLink: { text: "SkyUp Digital Solutions in Bangalore", href: "/" },
    statsTitle: "Performance at a glance",
    stats: [],
    overview: [
      "Performance marketing is digital advertising managed against defined actions, such as enquiries, bookings, purchases or qualified sales opportunities. Campaigns commonly run on platforms such as Google, Facebook, Instagram and LinkedIn. Results are reviewed using agreed measures and tracking rather than relying only on how many people saw an ad.",
      "Our approach considers more than clicks and impressions. We look at the quality of enquiries, how quickly they are followed up and, where sales data is available, which campaigns contribute to customers and revenue.",
    ],
    benefitsTitle: "Benefits of Performance Marketing for Your Business",
    benefits: [
      { title: "Reach More Relevant Prospects", desc: "Focus on people who match your service, geography and buying criteria. Define what counts as a qualified lead so sales teams do not treat every form submission as equal." },
      { title: "Make Better Use of Advertising Budgets", desc: "Review search terms, creative, placements and lead quality to identify areas where spend may be better allocated. Improving ROAS is a goal, not a guaranteed result." },
      { title: "Measure Performance and Scale Responsibly", desc: "Track impressions, clicks, costs, enquiries, lead qualification, purchases or bookings according to the business goal. Reporting should distinguish platform-attributed results from verified sales." },
    ],
    offerings: {
      title: "Our Performance Marketing Services",
      subtitle: "SkyUp Digital Solutions in Bangalore plans advertising around your business objective, target market, budget and ability to respond to enquiries. The appropriate platform mix depends on where customers discover, compare and buy your services.",
      points: [
        { title: "Google Ads and PPC Advertising", desc: "Reach people searching for products or services related to your business through relevant keywords, ad copy and landing pages. Campaign planning may include Search and other Google Ads formats where suitable; account structure, negative keywords, location settings and conversion tracking are reviewed according to the campaign objective." },
        { title: "Meta Ads: Facebook and Instagram", desc: "Run Facebook and Instagram campaigns for awareness, enquiries, website actions or sales. Creative variations, audience signals, placements and the customer's next step are planned together. We review meaningful lead and sales outcomes, not just likes or inexpensive traffic." },
        { title: "LinkedIn Ads for Relevant B2B Audiences", desc: "For suitable business-to-business services, LinkedIn advertising can reach professional audiences with specialised messages. Because costs and sales cycles differ by industry, suitability should be assessed against budget, deal value and lead quality before launch." },
        { title: "Audience Research, Remarketing and Creative Testing", desc: "Customer research helps shape ad messages and relevant offers. Where permitted by platform policy, privacy requirements and consent, remarketing can re-engage eligible audiences. Campaign experiments can test creatives, offers, audiences and landing pages." },
        { title: "Landing Page Optimisation and Conversion Tracking", desc: "A focused landing page should clearly explain the offer and make it easy to enquire, book or purchase. Tracking can distinguish clicks, forms, calls and sales-stage updates, subject to the available data and privacy settings." },
      ],
    },
    processTitle: "How SkyUp Digital Solutions Plans and Manages Your Advertising Campaigns",
    process: [
      { title: "Understand Your Business and Define the Goal", desc: "Review your product or service, customer profile, locations, existing campaigns, budget and sales process. Decide whether the main outcome is qualified leads, appointments, direct purchases or another measurable action." },
      { title: "Establish Tracking and Lead Qualification", desc: "Agree the lead definition and set up the available measurement process. Check campaign account access, website events, call or form tracking, analytics, consent needs and CRM handoff where available." },
      { title: "Develop Ads, Offers and Landing Pages", desc: "Choose appropriate advertising platforms, build relevant messages and creatives, define campaign settings and prepare suitable landing pages. Document the initial assumptions and what will be tested." },
      { title: "Launch, Monitor and Optimise", desc: "Review ad delivery, search terms, creative response, conversion tracking, cost per enquiry and lead quality. Changes should follow meaningful evidence, not daily fluctuations alone." },
      { title: "Report and Plan the Next Campaign Cycle", desc: "Summarise spend, actions, qualified enquiries, attributed revenue where reliable, important learning and proposed changes." },
    ],
    toolsTitle: "Tools & integrations we use",
    tools: [
      "Google Keyword Planner", "Google Ads Editor", "GA4 + Google Ads linking",
      "Google Merchant Center", "Looker Studio", "Google Tag Manager",
      "Meta Ads Manager", "Meta Business Suite", "Meta Conversions API",
      "LinkedIn Campaign Manager", "LinkedIn Insight Tag", "Matched Audiences",
    ],
    perfMeasurement: {
      title: "How Do We Measure Performance Marketing Results?",
      intro: "Choosing the right numbers matters more than reporting every available metric. Each measure should have a clear definition and a reliable source.",
      points: [
        { title: "Cost per Lead (CPL), Cost per Acquisition (CPA) and ROAS", desc: "CPL = advertising spend ÷ leads recorded. CPA = advertising spend ÷ acquisitions as defined for the campaign. ROAS = advertising-attributed revenue ÷ advertising spend; ROAS is not the same as profit or full marketing ROI." },
        { title: "Lead Quality and Sales Follow-Up", desc: "Review lead-to-qualified-lead rate, time taken to respond, appointment attendance, sales opportunity rate and confirmed sales where business systems allow. Distinguish a missed call or incomplete enquiry from a genuinely qualified opportunity." },
        { title: "Attribution and Reporting Limitations", desc: "Advertising platforms may report conversions according to their attribution settings. Browser restrictions, consent, delayed purchases and offline sales can affect accuracy. Avoid presenting platform-reported purchases as independently verified sales without reconciliation." },
      ],
    },
    perfExamples: {
      title: "Where Can Performance Marketing Be Useful?",
      intro: "The following examples explain possible strategies; they are not verified completed SkyUp client projects.",
      points: [
        { title: "Local Hospitality and Service Businesses", desc: "A restaurant or appointment-led service could use location-relevant creative with calls, directions or booking actions. The plan should account for operating hours, serviceable areas and how enquiries are handled." },
        { title: "Real Estate and High-Consideration Purchases", desc: "A project enquiry campaign could capture location preference, budget range and purchase timeline before handing leads to the sales team. Track qualified enquiries and actual site visits separately rather than treating every form fill as a sale." },
        { title: "B2B Software and Technical Services", desc: "High-intent Google Search campaigns or selected B2B channels may support consultation requests. Longer sales cycles make CRM follow-up, lead qualification and offline conversion records especially useful." },
      ],
    },
    faqTitle: "Frequently Asked Questions About Performance Marketing",
    faqs: [
      { q: "What is the difference between performance marketing and digital marketing?", a: "Digital marketing is the wider category, including SEO, content, email, social and paid campaigns. Performance marketing concentrates on measurable advertising actions and the cost or value of those actions." },
      { q: "How are Google Ads and Meta Ads different?", a: "Google Search ads commonly reach people actively looking for a solution. Meta ads can introduce offers to relevant audiences and support awareness, leads or sales. Either can work depending on the product, audience and creative." },
      { q: "What is the difference between CPL, CPA and ROAS?", a: "CPL measures spend per lead; CPA measures spend per defined acquisition; ROAS compares attributed sales revenue with ad spend. All require consistent tracking definitions." },
      { q: "Will running paid ads guarantee leads or sales?", a: "No. Outcomes depend on customer demand, budget, competition, creative, landing pages, pricing and follow-up. Campaigns should have clear success measures and regular reviews." },
      { q: "How much advertising budget should a business start with?", a: "There is no suitable universal amount. Start with the target geography, expected customer value, platform costs, lead-handling capacity and a test budget large enough to learn, then review results before scaling." },
      { q: "When can I expect performance marketing results?", a: "Ads may begin delivering traffic after launch, but enough data for reliable decisions can take longer. Timing depends on budget, conversion volume, audience size and sales cycle." },
      { q: "Do I need a website, landing page or CRM?", a: "Not every business requires all three. You need a clear way to explain the offer, capture the chosen action and follow up reliably. A CRM becomes particularly useful when enquiries require multiple contacts or sales stages." },
      { q: "Can SEO and performance marketing work together?", a: "Yes. Paid campaigns can test offers and bring immediate visibility while SEO develops useful organic pages over time. Shared landing-page insights and consistent measurement can help both." },
      { q: "What reporting should I ask for?", a: "Request the budget spent, campaign objective, conversion definitions, cost per lead, qualified leads where available, sales feedback and planned optimisation actions—not only impressions and clicks." },
    ],
    cta: {
      title: "Discuss Your Performance Marketing Goals With SkyUp Digital Solutions",
      subtitle: "Tell us what you sell, whom you want to reach, where you serve customers and how you currently handle enquiries. SkyUp Digital Solutions in Bangalore can discuss a campaign approach, tracking needs and suitable next steps based on your requirements. Any scope, fees and expected reporting should be agreed before work begins.",
      ctaLabel: "Request a Performance Marketing Consultation",
    },
    related: [
      {
        slug: "seo",
        desc: "Run paid while SEO compounds, capturing demand now and lowering acquisition cost over time.",
      },
      {
        slug: "graphic-design",
        desc: "Creative is the biggest lever in paid performance. We produce ad creative built to convert.",
      },
      {
        slug: "web-development",
        desc: "High-converting landing pages turn your clicks into leads instead of bounces.",
      },
    ],
  },

  // ─────────────────────────────────────────────────────── AI & ML ──
  {
    slug: "ai-automation",
    name: "AI & ML",
    Icon: BrainCircuit,
    href: "/service/ai-automation",
    from: "#EDE9FE",
    to: "#F5F3FF",
    accent: "#7C3AED",
    tagline:
      "From smart automation to custom machine learning models — we turn your data into decisions and your repetitive work into software.",
    items: [
      "AI chatbots, WhatsApp & voice agents",
      "Workflow & document automation",
      "Machine learning model development",
      "Predictive analytics & forecasting",
      "Computer vision & NLP",
      "LLM & generative AI integration",
    ],
    heroHeadline:
      "AI & machine learning built around your business — not a generic demo.",
    heroSubline:
      "We help Bangalore businesses automate repetitive work with AI and build machine learning solutions that predict, classify and recommend — from chatbots and voice agents to custom models trained on your own data.",
    painPoints: {
      title: "Is your business sitting on data and manual work that AI could put to use?",
      intro:
        "Most teams spend hours on repetitive tasks and still make key decisions on gut feel. AI automation removes the busywork, and machine learning turns the data you already collect into forecasts, scores and insights you can act on.",
      points: [
        {
          title: "Repetitive work eating your team's time",
          desc: "Lead follow-up, data entry, reporting and support replies are handled by hand when AI can do them in seconds.",
        },
        {
          title: "Data you collect but never use",
          desc: "Sales, customer and operations data sits in sheets and tools without ever being turned into predictions or decisions.",
        },
        {
          title: "Decisions based on guesswork",
          desc: "Demand, churn, pricing and lead quality are estimated manually instead of being modelled from real history.",
        },
        {
          title: "Customers waiting for answers",
          desc: "Support and sales enquiries pile up after hours because there is no always-on assistant to respond.",
        },
        {
          title: "AI experiments that never reach production",
          desc: "Proofs of concept look good in a notebook but never become reliable systems your team actually uses.",
        },
      ],
    },
    offerings: {
      title: "Our AI & machine learning services in Bangalore",
      points: [
        {
          title: "AI Chatbots & Virtual Assistants",
          desc: "Intelligent assistants for your website, app and internal teams that answer questions, qualify leads and support customers around the clock.",
        },
        {
          title: "WhatsApp & Voice AI Agents",
          desc: "AI agents that handle enquiries, book appointments, follow up leads and take calls — in English and Indian languages where needed.",
        },
        {
          title: "Workflow & CRM Automation",
          desc: "Connect your tools so leads, tasks and data move automatically, with your CRM always up to date and no copy-pasting between systems.",
        },
        {
          title: "Document Processing & OCR",
          desc: "Extract, classify and organise data from invoices, forms, contracts and ID documents using AI, with far less manual entry.",
        },
        {
          title: "Machine Learning Model Development",
          desc: "Custom models for classification, scoring, recommendation and anomaly detection, trained and validated on your own data.",
        },
        {
          title: "Predictive Analytics & Forecasting",
          desc: "Forecast demand, sales, churn and inventory so you can plan with evidence instead of assumptions.",
        },
        {
          title: "Computer Vision",
          desc: "Image and video AI for tasks such as quality inspection, object detection, attendance and visual search.",
        },
        {
          title: "LLM & Generative AI Solutions",
          desc: "Practical use of large language models — knowledge-base assistants (RAG), content and summarisation tools, and AI features inside your product.",
        },
        {
          title: "MLOps & Model Deployment",
          desc: "Get models into production with APIs, monitoring and retraining so they keep performing after launch.",
        },
      ],
    },
    process: [
      {
        title: "Discovery & Data Review",
        desc: "We understand your goals, workflows and the data you have. You get an honest view of what AI and ML can and cannot do for you before any build begins.",
      },
      {
        title: "Design, Prototype & Train",
        desc: "We design the solution, build a working prototype and, for ML projects, train and validate models against your real data, reviewing results with you at each step.",
      },
      {
        title: "Deploy, Monitor & Improve",
        desc: "We integrate with your systems, train your team, document everything and monitor performance so the solution keeps improving after launch.",
      },
    ],
    // Stats removed pending real, verifiable figures (EEAT).
    statsTitle: "Real results from our AI & ML work",
    stats: [],
    whyChooseUs: {
      title: "Why Bangalore businesses choose Skyup for AI & ML",
      points: [
        {
          title: "Business outcome first",
          desc: "Every project starts from a clear business metric, not a technology trend, so you can measure whether it worked.",
        },
        {
          title: "Automation and ML under one roof",
          desc: "One team covers chatbots and workflows as well as custom models, so you get the simplest tool that solves the problem.",
        },
        {
          title: "You own what we build",
          desc: "Full documentation and no black boxes — the automations, code and models built for you are yours.",
        },
        {
          title: "Your data stays protected",
          desc: "We handle your data with care, follow access-control best practice and can work within your security and privacy requirements.",
        },
        {
          title: "Bangalore-based, senior team",
          desc: "Local engineers who understand Indian business workflows, with no junior handoffs and quick access when you need us.",
        },
      ],
    },
    testimonials: [],
    faqTitle: "Frequently asked questions about AI & ML services",
    faqs: [
      {
        q: "What is the difference between AI automation and machine learning?",
        a: "AI automation uses AI tools to handle repetitive tasks such as replying to customers, updating your CRM or processing documents. Machine learning builds models that learn from your data to predict outcomes, score leads, detect anomalies or recommend actions. Many projects use both.",
      },
      {
        q: "What AI and ML services does Skyup offer?",
        a: "We build AI chatbots, WhatsApp and voice agents, workflow and CRM automation, document processing, custom machine learning models, predictive analytics, computer vision and generative AI solutions, plus the deployment and monitoring to keep them running.",
      },
      {
        q: "Do I need a lot of data to use machine learning?",
        a: "It depends on the problem. Some solutions, like chatbots and automation, need very little data. Custom ML models need relevant historical data, and we tell you honestly during discovery whether your data is enough or what to collect first.",
      },
      {
        q: "Can you build a custom machine learning model for my business?",
        a: "Yes. We design, train, validate and deploy models for tasks such as lead scoring, demand forecasting, churn prediction, classification and image recognition, using your own data.",
      },
      {
        q: "Is my business data safe when using AI?",
        a: "We treat data security as part of the design: limited access, careful handling of sensitive fields and the option to use private or self-hosted setups where your requirements demand it. Share your constraints with us up front and we will plan around them.",
      },
      {
        q: "Can you integrate AI with my existing software and CRM?",
        a: "Yes. We connect AI features to your website, mobile app, CRM, WhatsApp and other business tools through APIs and integrations.",
      },
      {
        q: "How long does an AI or ML project take?",
        a: "Standard automations and chatbots can go live in a few weeks. Custom machine learning projects take longer because they involve data preparation, training and validation. We give you a clear timeline after discovery.",
      },
      {
        q: "How much do AI and ML services cost?",
        a: "Cost depends on scope, data and integrations. We start with a free consultation so you know what is needed and what it is likely to cost before you commit.",
      },
      {
        q: "Which industries do you work with?",
        a: "We work with e-commerce, real estate, healthcare, education, SaaS, professional services and manufacturing businesses, among others.",
      },
      {
        q: "Why choose Skyup for AI and machine learning?",
        a: "A Bangalore-based senior team that covers both automation and custom ML, focuses on measurable business outcomes and hands you full ownership of what is built.",
      },
    ],
    cta: {
      title: "Book your free AI & ML consultation",
      subtitle:
        "Tell us about your business in a free 30-minute call. No commitment, no jargon — just a clear view of where AI and machine learning can help.",
    },
    related: [
      {
        slug: "custom-software-development",
        desc: "Build the platforms and systems that your AI and ML solutions plug into.",
      },
      {
        slug: "web-development",
        desc: "Add AI chat, search and personalisation to a fast, modern website.",
      },
      {
        slug: "performance-marketing",
        desc: "Automate lead capture, follow-up and reporting so every campaign runs with less manual work.",
      },
    ],
  },

  // ───────────────────────────────────────────────── Cyber Security ──
  {
    slug: "cyber-security",
    name: "Cyber Security",
    Icon: ShieldCheck,
    href: "/service/cyber-security",
    from: "#DCFCE7",
    to: "#F0FDF4",
    accent: "#15803D",
    tagline:
      "Find the weak spots before attackers do. Security testing, audits and protection for your websites, apps and cloud.",
    items: [
      "Vulnerability assessment & penetration testing (VAPT)",
      "Web & mobile app security testing",
      "Cloud & network security review",
      "Secure code review",
      "Security audit & compliance readiness",
      "Incident response & security training",
    ],
    heroHeadline:
      "Cyber security for Bangalore businesses — find and fix risks before they become breaches.",
    heroSubline:
      "We test, audit and harden your websites, applications, cloud and networks so your customer data and your reputation stay protected.",
    painPoints: {
      title: "Is your business protected against the attacks that target companies like yours?",
      intro:
        "Attackers do not only go after large enterprises. Small and mid-sized businesses are often easier targets because security is treated as an afterthought. One breach can mean lost data, downtime, legal exposure and lost customer trust.",
      points: [
        {
          title: "Unknown vulnerabilities in your website or app",
          desc: "Outdated plugins, weak authentication and insecure code can leave doors open that you do not know about.",
        },
        {
          title: "Customer data you are responsible for",
          desc: "Leads, payments and personal details need real protection, and India's data protection law expects you to safeguard them.",
        },
        {
          title: "Phishing and human error",
          desc: "A single convincing email to a team member can be enough to compromise accounts and systems.",
        },
        {
          title: "Cloud and access misconfigurations",
          desc: "Public storage buckets, shared passwords and over-broad permissions are among the most common causes of leaks.",
        },
        {
          title: "No plan for when something goes wrong",
          desc: "Without a response plan, a security incident turns into days of confusion, downtime and damage.",
        },
      ],
    },
    offerings: {
      title: "Our cyber security services in Bangalore",
      points: [
        {
          title: "Vulnerability Assessment & Penetration Testing (VAPT)",
          desc: "We simulate real attacks on your systems to find exploitable weaknesses, then give you a prioritised report and clear fixes.",
        },
        {
          title: "Web Application Security Testing",
          desc: "Testing of your website and web apps against common risks such as those in the OWASP Top 10, including injection, broken access control and misconfiguration.",
        },
        {
          title: "Mobile App Security Testing",
          desc: "Security review of Android and iOS apps covering insecure storage, weak authentication, API exposure and data leakage.",
        },
        {
          title: "API Security Testing",
          desc: "We check your APIs for authentication gaps, excessive data exposure and abuse risks, since APIs are a leading entry point for attackers.",
        },
        {
          title: "Cloud Security Review",
          desc: "Review of your AWS, Azure or Google Cloud setup for misconfigurations, over-permissive access and exposed resources.",
        },
        {
          title: "Network & Infrastructure Security",
          desc: "Assessment of firewalls, servers and network exposure, with recommendations to reduce your attack surface.",
        },
        {
          title: "Secure Code Review",
          desc: "Our engineers review your source code to catch security flaws early, before they ship to production.",
        },
        {
          title: "Security Audit & Compliance Readiness",
          desc: "Gap assessment and guidance to prepare for standards and regulations such as ISO 27001, SOC 2 and India's Digital Personal Data Protection Act.",
        },
        {
          title: "Incident Response & Security Awareness Training",
          desc: "A practical response plan for when something goes wrong, plus phishing-awareness training that turns your team into your first line of defence.",
        },
      ],
    },
    process: [
      {
        title: "Scope & Assess",
        desc: "We agree what to test and the rules of engagement, then map your assets, technology and risk areas so testing is focused on what matters most.",
      },
      {
        title: "Test & Report",
        desc: "We run manual and tool-assisted testing, then deliver a clear report that ranks every finding by severity with evidence and step-by-step remediation guidance.",
      },
      {
        title: "Fix, Retest & Protect",
        desc: "We support your team in fixing the issues, retest to confirm they are closed and recommend ongoing practices to keep you secure.",
      },
    ],
    // Stats removed pending real, verifiable figures (EEAT).
    statsTitle: "Real results from our security work",
    stats: [],
    whyChooseUs: {
      title: "Why Bangalore businesses choose Skyup for cyber security",
      points: [
        {
          title: "Clear, actionable reports",
          desc: "Findings are explained in plain language and ranked by risk, so your team knows exactly what to fix first.",
        },
        {
          title: "Confidential by default",
          desc: "We work under NDA and handle your systems and findings with strict confidentiality.",
        },
        {
          title: "Developers who understand security",
          desc: "Because we build software too, our recommendations are practical for your developers to implement.",
        },
        {
          title: "Fix support and retesting",
          desc: "We do not just hand over a report. We help you remediate and retest to confirm the issues are resolved.",
        },
        {
          title: "Bangalore-based and accessible",
          desc: "A local team you can meet, call and reach quickly, familiar with Indian regulations and business needs.",
        },
      ],
    },
    testimonials: [],
    faqTitle: "Frequently asked questions about cyber security services",
    faqs: [
      {
        q: "What is VAPT?",
        a: "VAPT stands for Vulnerability Assessment and Penetration Testing. An assessment finds known weaknesses in your systems, and a penetration test goes further by safely attempting to exploit them the way a real attacker would, to show the true risk.",
      },
      {
        q: "What cyber security services does Skyup offer?",
        a: "We offer VAPT, web, mobile and API security testing, cloud and network security reviews, secure code review, security audits and compliance readiness, incident response planning and security awareness training.",
      },
      {
        q: "Does my small business really need cyber security?",
        a: "Yes. Attackers frequently target small and mid-sized businesses because they tend to have weaker defences. If you store customer data, take payments or run a website or app, you have something worth protecting.",
      },
      {
        q: "Will security testing disrupt my live website or app?",
        a: "We plan testing carefully to avoid disruption, agree the scope and timing with you beforehand and can test in a staging environment where you prefer.",
      },
      {
        q: "What will I receive after a security assessment?",
        a: "A detailed report listing every finding with its severity, evidence and clear remediation steps, plus a walkthrough with your team. We can retest once fixes are applied.",
      },
      {
        q: "Can you help with ISO 27001, SOC 2 or DPDP Act compliance?",
        a: "We can run gap assessments and help you prepare, including technical controls and documentation. Formal certification is issued by accredited auditors, and we guide you through getting ready for that audit.",
      },
      {
        q: "How often should I test my security?",
        a: "At least once a year, and also after major releases, infrastructure changes or new integrations. Businesses handling sensitive data may need more frequent testing.",
      },
      {
        q: "Is my information kept confidential?",
        a: "Yes. We work under a non-disclosure agreement and handle all findings and access with strict confidentiality.",
      },
      {
        q: "How much do cyber security services cost?",
        a: "Pricing depends on the size and complexity of what is being tested. We scope your needs in a free consultation and give you a clear quote before any work begins.",
      },
      {
        q: "Why choose Skyup for cyber security?",
        a: "A Bangalore-based team that combines development and security expertise, delivers clear actionable reports and supports you through fixing and retesting.",
      },
    ],
    cta: {
      title: "Book your free security consultation",
      subtitle:
        "Talk to our team for 30 minutes. No commitment — just a clear view of your biggest security risks and how to reduce them.",
    },
    related: [
      {
        slug: "web-development",
        desc: "Build secure, fast websites with security considered from day one.",
      },
      {
        slug: "custom-software-development",
        desc: "Develop software with secure architecture and coding practices built in.",
      },
      {
        slug: "mobile-app-development",
        desc: "Ship mobile apps that protect user data from the start.",
      },
    ],
  },

  // ───────────────────────────────────────────────────── UI/UX Design ──
  {
    slug: "ui-ux-design",
    name: "UI / UX Design",
    Icon: PenTool,
    href: "/service/ui-ux-design",
    from: "#CCFBF1",
    to: "#F0FDFA",
    accent: "#0D9488",
    tagline:
      "Good design doesn't just look beautiful — it converts. Interfaces people actually enjoy using.",
    items: [
      "UX research, audits & journey mapping",
      "Information architecture & wireframing",
      "UI design & visual language",
      "Interactive prototyping",
      "Design systems & dashboards",
      "Usability testing & developer handoff",
    ],
    heroHeadline:
      "UI/UX design in Bangalore that enhances experience & drives conversions",
    heroSubline:
      "We're a leading UI/UX design company in Bangalore that turns digital products into seamless, intuitive experiences — higher engagement, lower bounce rates, and stronger conversions.",
    benefitsTitle: "What makes our UI/UX design different",
    benefits: [
      "Research-first methodology — every design decision is backed by user data",
      "End-to-end delivery — from wireframes and prototypes to final handoff",
      "Bangalore-based team with global delivery experience",
    ],
    offerings: {
      title: "Our UI/UX design services",
      points: [
        {
          title: "UX Research & Audit",
          desc: "User interviews, heuristic evaluations, competitor analysis, and usability audits to uncover friction in your current product.",
        },
        {
          title: "User Journey Mapping",
          desc: "We map the complete customer journey to find pain points and create seamless interactions across every touchpoint.",
        },
        {
          title: "Information Architecture",
          desc: "Sitemaps, content structure, and navigation designed so users always find what they're looking for.",
        },
        {
          title: "Wireframing & Low-Fi Prototypes",
          desc: "Structural layouts and user flows validated before visual treatment — we check the logic before the pixels.",
        },
        {
          title: "UI Design & Visual Language",
          desc: "Pixel-perfect, on-brand interface design with full attention to desktop and mobile breakpoints.",
        },
        {
          title: "Interactive Prototyping",
          desc: "Clickable, animated prototypes of the real experience for stakeholder review and user testing.",
        },
        {
          title: "Design Systems",
          desc: "A scalable component library with typography, colour, and spacing tokens for your dev team.",
        },
        {
          title: "Dashboard & Enterprise UI Design",
          desc: "Easy-to-use dashboards, CRM apps, ERP platforms, and business apps that streamline workflows.",
        },
        {
          title: "Mobile App UI/UX Design",
          desc: "User-friendly Android and iOS interfaces focused on usability, engagement, and satisfaction.",
        },
        {
          title: "E-commerce UI/UX Design",
          desc: "Intuitive navigation, product discovery, and streamlined checkout that increase conversions.",
        },
        {
          title: "Responsive Design",
          desc: "Interfaces that deliver a seamless experience across desktop, tablet, and mobile.",
        },
        {
          title: "Interface Redesign",
          desc: "Bring an existing product up to modern standards for usability, experience, and conversion.",
        },
        {
          title: "Usability Testing",
          desc: "Moderated and unmoderated sessions with real users to validate design decisions before development.",
        },
      ],
    },
    whyChooseUs: {
      title: "Why choose us as your UI/UX design company in Bangalore",
      points: [
        {
          title: "Results-focused design",
          desc: "Our success is measured by what happens after launch — engagement, conversion, and retention, tied to your KPIs from the start.",
        },
        {
          title: "End-to-end expertise",
          desc: "Research, IA, visual design, and front-end thinking in one seamless process. No handoff gaps, no silos.",
        },
        {
          title: "Transparency at every step",
          desc: "Live Figma files, weekly syncs, and a dedicated project lead — no black-box agency.",
        },
        {
          title: "Industry-leading tools",
          desc: "Deep experience with Figma, Adobe XD, and Miro for UI and collaborative UX work.",
        },
        {
          title: "Local presence, global experience",
          desc: "A Bangalore UI/UX firm offering local cost-effectiveness with global-quality output.",
        },
      ],
    },
    process: [
      {
        title: "Discovery & Research",
        desc: "Stakeholder interviews, user research, competitor analysis, and a heuristic evaluation — plus personas and current-state journey mapping.",
      },
      {
        title: "UX Strategy & Architecture",
        desc: "Information architecture, user flows, and sitemap — the product structure defined before any visual work.",
      },
      {
        title: "Wireframing",
        desc: "Low-fidelity wireframes of key pages and flows, reviewed with you before visual design.",
      },
      {
        title: "Visual UI Design",
        desc: "High-fidelity, fully branded UI covering all breakpoints, states (hover, error, empty), and interactions.",
      },
      {
        title: "Prototyping & Testing",
        desc: "Interactive Figma prototypes tested with real users via Maze; results inform the final iteration.",
      },
      {
        title: "Handoff & Support",
        desc: "Design tokens, component annotations, and developer specs via Figma Dev Mode — and we stay available during the build.",
      },
    ],
    toolsTitle: "Tools we design with",
    tools: ["Figma", "Adobe XD", "Miro", "Maze"],
    // Testimonials removed pending real, attributable client quotes (EEAT).
    testimonials: [],
    faqTitle: "Frequently asked questions about UI/UX design",
    faqs: [
      {
        q: "What are UI/UX design services in Bangalore?",
        a: "They help businesses create user-friendly, visually appealing websites and apps that improve customer experience and engagement.",
      },
      {
        q: "Why is UI/UX design important for a website?",
        a: "It improves usability, enhances satisfaction, and increases conversions through intuitive navigation and better experiences.",
      },
      {
        q: "How do I choose the best UI/UX company in Bangalore?",
        a: "Look for a strong portfolio, proven experience, client testimonials, and a structured UI/UX design process.",
      },
      {
        q: "What does a UI/UX designer do?",
        a: "Researches user behaviour, creates wireframes, designs interfaces, and optimises digital experiences for web and mobile.",
      },
      {
        q: "What's the difference between UI and UX design?",
        a: "UI focuses on visual elements like colour, type, and layout; UX focuses on user journeys, usability, and overall experience.",
      },
      {
        q: "What's included in UI/UX design services?",
        a: "User research, wireframing, prototyping, UI design, usability testing, and implementation support.",
      },
      {
        q: "What is the UI/UX design process?",
        a: "Research, planning, wireframing, prototyping, visual design, testing, and continuous optimisation.",
      },
      {
        q: "How much do UI/UX services cost in Bangalore?",
        a: "It depends on project complexity, features, design requirements, and timelines.",
      },
      {
        q: "Can you redesign an existing website?",
        a: "Yes — UI/UX web design can improve the usability, performance, and visual appeal of an existing site.",
      },
      {
        q: "Why choose your UI/UX services in Bangalore?",
        a: "We focus on intuitive, conversion-driven digital experiences tailored to your business goals.",
      },
    ],
    cta: {
      title: "Turn more visitors into customers",
      subtitle:
        "We create user experiences that reduce friction, improve engagement, and help your business achieve its goals.",
    },
    related: [
      {
        slug: "web-development",
        desc: "We build the designs we create — pixel-accurate, fast, and conversion-focused.",
      },
      {
        slug: "graphic-design",
        desc: "A cohesive visual identity makes every interface feel on-brand and trustworthy.",
      },
      {
        slug: "seo",
        desc: "Clean structure and fast, usable pages support both UX and search performance.",
      },
    ],
  },

  // ──────────────────────────────────────────────────── Graphic Design ──
  {
    slug: "graphic-design",
    name: "Branding",
    Icon: Palette,
    href: "/service/graphic-design",
    from: "#FCE7F3",
    to: "#FDF2F8",
    accent: "#DB2777",
    tagline:
      "Your brand is the first impression you can't undo. We craft visuals that make people stop scrolling.",
    items: [
      "Logo & brand identity design",
      "Social media creative design",
      "Ad creative — Google, Meta & LinkedIn",
      "Brochures & company profiles",
      "Infographics & pitch decks",
      "Press-ready files & motion assets",
    ],
    heroHeadline:
      "Graphic design in Bangalore that finally looks like your business deserves",
    heroSubline:
      "You've outgrown Canva templates and unreliable freelancers. We produce visual identities and design systems that show where your brand is going — not just where it's been.",
    painPoints: {
      title: "If any of this sounds familiar, you're in the right place",
      intro:
        "Bad design doesn't announce itself — it quietly costs you customers, credibility, and conversions. These are the problems we solve every week.",
      points: [
        {
          title: "Our brand looks different everywhere",
          desc: "No guidelines, no system. Every designer and campaign produces something slightly different, so the brand feels amateur even when the product isn't.",
        },
        {
          title:
            "We briefed three agencies and still don't have a logo we like",
          desc: "Generic concepts and designers who present options instead of recommendations. The problem isn't your brief — it's the process.",
        },
        {
          title: "Our content goes out but nothing stops the scroll",
          desc: "Thumb-stopping design is earned through platform-native thinking, visual hierarchy, and creative built to perform.",
        },
        {
          title: "We got the files but can't use half of them",
          desc: "A folder of unlabelled PSDs and an AI file that won't open isn't a deliverable. Professional design ends with a handover, not a file dump.",
        },
      ],
    },
    whyChooseUs: {
      title:
        "What makes Skyup different from every other graphic design company in Bangalore",
      points: [
        {
          title: "Strategy before software",
          desc: "Every project starts with a discovery session, not a blank artboard — so every design decision has a reason behind it.",
        },
        {
          title: "48-hour turnaround on core deliverables",
          desc: "Most projects move from approved brief to first concept in two business days, without sacrificing quality for speed.",
        },
        {
          title: "You own everything, always",
          desc: "Source files, IP, and usage rights transfer to you completely on final payment. No licensing traps.",
        },
      ],
    },
    offerings: {
      title: "Graphic design services built around what brands actually need",
      points: [
        {
          title: "Logo & Branding Design",
          desc: "Complete visual identities — logo suites, colour palettes, typography, and guidelines — tested across real-world applications from a 16px favicon to a 16-foot hoarding.",
        },
        {
          title: "Social Media Creative Design",
          desc: "Creatives for Instagram, LinkedIn, and Facebook with the right dimensions, hierarchy, and consistency to earn attention and compound over time.",
        },
        {
          title: "Ad Creative Design — Google, Meta & LinkedIn",
          desc: "Format variations for every placement, built around what actually converts — ad creative as a performance lever, not just a visual.",
        },
        {
          title: "Brochure Design",
          desc: "Brochures that communicate clearly and survive the print process without colour shifts — delivered press-ready as standard.",
        },
        {
          title: "Company Profile Design",
          desc: "Profiles structured for scan-reading and built to establish credibility, formatted for both digital and print.",
        },
        {
          title: "Infographic Design",
          desc: "Complex data turned into something people actually finish reading — designed for comprehension first, shareability second.",
        },
        {
          title: "Presentation & Pitch Deck Design",
          desc: "Decks that structure your story visually and make your data land — because investors form a view in the first four slides.",
        },
      ],
    },
    // Case studies removed pending real, verifiable portfolio results (EEAT).
    // Do not add invented metrics (ratings, engagement, CTR, etc.).
    caseStudies: [],
    process: [
      {
        title: "Brief & Discovery",
        desc: "A structured discovery covering positioning, audience, competitive landscape, and what success looks like — surfacing decisions that have been delaying the project for months.",
      },
      {
        title: "Concept & Moodboard",
        desc: "Two or three distinct creative directions as moodboards before any finished artwork — a low-cost decision point, not a blind commitment.",
      },
      {
        title: "Design & Iteration",
        desc: "You get a working file or presentation deck, not just flat images, so you can test the design in context.",
      },
      {
        title: "Review & Revisions",
        desc: "Structured feedback via a single consolidated document — faster turnarounds and fewer iterations. Revision rounds are agreed and capped upfront.",
      },
      {
        title: "Final Delivery",
        desc: "A handover, not a file dump — deliverables packaged by use case, with a document explaining what each file is for.",
      },
    ],
    toolsTitle: "The tools behind the work",
    tools: [
      "Figma",
      "Adobe Illustrator",
      "Photoshop",
      "After Effects",
      "Canva Pro",
    ],
    toolsNote:
      "Tool choice is a craft decision, not a preference. A logo built in Photoshop can't scale to a billboard; a template built outside a shared Figma workspace becomes a maintenance problem. We choose every format for what the output has to do in the real world. Final formats include PNG, SVG, PDF, AI, PSD, and MP4.",
    // Testimonial removed pending a real, attributable client quote (EEAT).
    testimonial: null,
    faqTitle: "Questions clients ask before they brief us",
    faqs: [
      {
        q: "How much do graphic design services cost in Bangalore?",
        a: "Costs vary based on scope, complexity, turnaround, and deliverables. We provide customised quotes based on your needs.",
      },
      {
        q: "Why is graphic design important for growth?",
        a: "It builds credibility, strengthens brand recognition, improves communication, and increases conversions through professional visuals.",
      },
      {
        q: "How do I choose the right design agency?",
        a: "Look for a strong portfolio, relevant experience, clear communication, a structured process, and understanding of your goals.",
      },
      {
        q: "What's the difference between graphic design and branding?",
        a: "Design creates visual assets; branding includes strategy, messaging, positioning, and identity. Design is one part of branding.",
      },
      {
        q: "Can graphic design improve social engagement?",
        a: "Yes — high-quality design makes content more engaging and effective at capturing attention.",
      },
      {
        q: "How long does it take to design a logo?",
        a: "Typically one to three weeks, depending on complexity, feedback, and revisions.",
      },
      {
        q: "Do I need brand guidelines?",
        a: "Yes — they ensure consistency in logos, colours, typography, and visuals across all channels.",
      },
      {
        q: "What files should I receive?",
        a: "Editable source files and formats such as AI, PSD, SVG, PDF, PNG, and JPG for print and digital.",
      },
      {
        q: "What makes a good logo?",
        a: "Simple, memorable, scalable, versatile, and relevant across all platforms and applications.",
      },
      {
        q: "Can graphic design increase conversion rates?",
        a: "Yes — it improves user experience, message clarity, engagement, and overall conversion.",
      },
    ],
    cta: {
      title: "Ready to make your brand impossible to ignore?",
      subtitle: "Let's create designs that drive real business results.",
    },
    related: [
      {
        slug: "ui-ux-design",
        desc: "Brand visuals and product interfaces designed to feel like one cohesive system.",
      },
      {
        slug: "social-media-marketing",
        desc: "Great creative needs a great distribution engine — we run the social side too.",
      },
      {
        slug: "web-development",
        desc: "We turn your identity into a fast, on-brand website that converts.",
      },
    ],
  },

  // ─────────────────────────────────────────────────── Web Development ──
  {
    slug: "web-development",
    name: "Web Development",
    Icon: Code2,
    href: "/service/web-development",
    from: "#CFFAFE",
    to: "#ECFEFF",
    accent: "#0891B2",
    tagline:
      "Fast, conversion-optimized websites that scale with your growth. Built right. Built to last.",
    items: [
      "Custom & corporate websites",
      "E-commerce websites & storefronts",
      "Web apps, ERP & LMS",
      "Admin panels & dashboards",
      "Website redesign & PWAs",
      "CMS, maintenance & support",
    ],
    heroHeadline: "Web Development Company in Bangalore",
    heroTagline: "Building websites that attract customers and support business growth.",
    heroSubline: "Your website should help customers understand what you offer, find the right information and take the next step with confidence. SkyUp Digital Solutions in Bangalore provides web development services, including business websites, eCommerce stores, website redesign and custom web applications. We plan responsive layouts, useful content structures and enquiry journeys around your business goals—not just the appearance of the pages.",
    heroSublineLink: { text: "SkyUp Digital Solutions in Bangalore", href: "/" },
    overview: [
      "From UI/UX planning and development to testing, launch and ongoing maintenance, we help businesses establish a professional online presence.",
      "Search-friendly engineering, accessibility, performance and reliable enquiry flows are considered during the build; actual rankings and sales outcomes depend on several factors beyond website development.",
    ],
    benefitsTitle: "Benefits of Professional Web Development for Your Business",
    benefits: [
      "Stronger Online Presence",
      "Improved Search Engine Visibility",
      "Qualified Lead Generation",
      "Better User Experience",
      "Mobile-Friendly Experience",
      "Increased Brand Credibility",
      "Scalable Website Solutions",
    ],
    offerings: {
      title: "Website Development Solutions for Your Business",
      subtitle: "A small professional website, an online catalogue and a login-based business platform solve different problems. The appropriate solution depends on the tasks customers need to complete, the information you maintain and your future plans.",
      points: [
        { title: "Business Websites and Service Pages", desc: "Present your company, services, locations, contact details and proof of expertise through clear navigation and dedicated pages. Suitable layouts make it easier for visitors to understand offerings and submit meaningful enquiries." },
        { title: "eCommerce Website Development", desc: "Online stores may need product information, categories, search, cart, checkout, payment integrations, delivery information and order updates. The required features and operating costs should be agreed before implementation." },
        { title: "Custom Web Applications", desc: "When customers or employees need logins, dashboards, bookings, record updates or workflow actions, a web application may be more suitable than a brochure-style website. It often requires backend systems, access permissions and ongoing support." },
        { title: "Responsive Design and UI/UX", desc: "Design pages that work across phones, tablets and desktops. Clear menus, readable text, accessible controls and straightforward forms help visitors complete tasks without unnecessary friction." },
        { title: "SEO-Friendly Web Development", desc: "Build a technical foundation with crawlable content, descriptive URLs, appropriate page headings, metadata, internal links, image optimisation and suitable rendering. Technical SEO supports discoverability but cannot guarantee higher rankings." },
        { title: "Website Redesign and Maintenance", desc: "Improve an existing website's navigation, usability or design while reviewing current URLs and content. Redesign planning should include redirects, analytics, search visibility safeguards, backups, testing and a maintenance arrangement." },
      ],
    },
    whyChooseUs: {
      title: "Benefits of Professional Web Development",
      points: [
        { title: "Stronger Online Presence", desc: "Make your core business information, products and services accessible to people searching for or directly visiting your business online." },
        { title: "Improved Search Engine Visibility", desc: "Give search engines a clearer, crawlable structure with useful service pages, descriptive navigation and well-managed technical signals; rankings still depend on relevance and other factors." },
        { title: "Qualified Lead Generation", desc: "Make contact options easy to find and provide enquiry forms with appropriate questions so interested visitors can explain what they need." },
        { title: "Better User Experience", desc: "Help visitors move through services, prices or product information and next steps with clear layouts, useful content and simple navigation." },
        { title: "Mobile-Friendly Experience", desc: "Adapt content and forms to smartphones and tablets and verify real-device functionality before launch." },
        { title: "Higher Sales Opportunities", desc: "For relevant eCommerce projects, offer a product-browsing and checkout journey; for service businesses, create clearer paths to consultation or quotation requests." },
        { title: "Scalable Website Solutions", desc: "Plan page templates, integrations and architecture so the website can be maintained and extended as needs change, subject to technical and budget constraints." },
      ],
    },
    processTitle: "How SkyUp Digital Solutions Plans and Develops Your Website",
    process: [
      { title: "Understand the Business and Users", desc: "Discuss business objectives, intended visitors, existing website problems, page requirements and the actions visitors should complete." },
      { title: "Plan Structure and Content", desc: "Prepare a sitemap, page priorities, wireframes, headings, key messages, imagery and enquiry paths before major build work." },
      { title: "Design and Develop", desc: "Build responsive interfaces and agreed features; implement content, forms, essential integrations, accessibility considerations and technical SEO foundations." },
      { title: "Test and Launch", desc: "Test mobile and desktop views, browser behaviour, form delivery, key user journeys, redirects, metadata, indexing signals, analytics and agreed acceptance criteria." },
      { title: "Maintain and Improve", desc: "Agree who manages content updates, hosting, backups, software updates and support; use website analytics and customer feedback to prioritise further changes." },
    ],
    testimonials: [],
    webSolutions: {
      title: "Which Website Solution Is Right for Your Business?",
      intro: "These examples are illustrative application scenarios; they are not representations of completed SkyUp client projects.",
      points: [
        { title: "Business or Professional Services Website", desc: "A service-based business may benefit from separate service pages, coverage information, useful FAQs and clear quotation or appointment options." },
        { title: "eCommerce Store", desc: "A retail brand may require searchable products, variant choices, payments, delivery information, customer support and post-purchase communication." },
        { title: "Custom Web Application", desc: "A business requiring staff logins, dashboards, workflow approvals or personalised customer records may need a dedicated web application with ongoing technical maintenance." },
      ],
    },
    webMeasurement: {
      title: "How We Measure Website Performance",
      body: "Success should be assessed against the agreed website purpose. Relevant measures can include form submissions, qualified enquiries, click-to-call events, completed purchases, mobile usability, key user-path completion, page indexing and Core Web Vitals.\n\nWhere field data is available, review Largest Contentful Paint (LCP), Interaction to Next Paint (INP) and Cumulative Layout Shift (CLS). Website metrics should be linked to business outcomes where practical, not treated as results on their own.",
    },
    faqTitle: "Frequently Asked Questions About Web Development",
    faqs: [
      { q: "What is the difference between a website and a web application?", a: "A website mainly presents information and allows visitors to browse, enquire or shop. A web application usually provides more interactive functions such as logins, dashboards, record management or user-specific workflows." },
      { q: "What makes a website SEO-friendly?", a: "An SEO-friendly website provides accessible, crawlable pages, useful content structure, descriptive URLs, internal links, sensible metadata, mobile usability and appropriate technical signals." },
      { q: "Can SkyUp redesign my existing website?", a: "Website redesign is included in the service scope. A redesign should begin by assessing existing content, useful pages, current URLs, traffic and conversion paths, followed by a migration and testing plan." },
      { q: "Do I need a website or a mobile app?", a: "A responsive website is often suitable when people mainly discover information or make occasional enquiries. A mobile app may be useful for frequent personalised interactions, device features or repeat workflows." },
      { q: "Can my website accept online orders or payments?", a: "An eCommerce website can be planned to include products, cart, checkout and payment integrations. Exact payment providers, fees, security responsibilities and operating features should be confirmed during scoping." },
      { q: "Will a new website automatically generate more leads?", a: "No. A clear website can help visitors convert, but lead volume also depends on demand, search and advertising visibility, offer quality, customer trust and follow-up." },
      { q: "How long does website development take?", a: "The timeline depends on page count, content readiness, integrations, custom features, testing and approval cycles. A project schedule should be agreed after requirements are understood." },
      { q: "Who maintains the website after launch?", a: "Maintenance responsibility should be documented in the project agreement, including hosting, backups, security updates, content changes, support levels and ownership of website accounts and assets." },
    ],
    cta: {
      title: "Discuss Your Web Development Requirements With SkyUp Digital Solutions",
      subtitle: "Whether you need a new business website, an online store, a redesign or a custom web application, tell us what your visitors need to do and which problems your current setup cannot solve. We can discuss an appropriate approach, key requirements and the next steps for a project proposal.",
      ctaLabel: "Request a Web Development Consultation",
    },
    related: [
      {
        slug: "ui-ux-design",
        desc: "We design the experience before we build it — usable, on-brand, and conversion-focused.",
      },
      {
        slug: "seo",
        desc: "A well-structured, fast site is the foundation of strong technical SEO.",
      },
      {
        slug: "ai-automation",
        desc: "Wire your new site into automated lead capture, follow-up, and reporting.",
      },
    ],
  },

  // ──────────────────────────────────────────────────── Video Editing ──
  {
    slug: "video-editing",
    name: "Video Editing",
    Icon: Video,
    href: "/service/video-editing",
    from: "#FAE8FF",
    to: "#FDF4FF",
    accent: "#A21CAF",
    tagline:
      "Send us the footage — we turn it into scroll-stopping video. Reels, YouTube, and ads, edited to perform.",
    items: [
      "Short-form & Reels editing",
      "YouTube video editing",
      "Ad & promo video editing",
      "Corporate & explainer editing",
      "Motion graphics & animation",
      "Subtitles, captions & repurposing",
    ],
    heroHeadline:
      "Video editing services in Bangalore that make your content perform",
    heroSubline:
      "You already have the footage — we make it work. Skyup is a video editing team, not a production house: send us your raw clips and we return polished, platform-ready video for social, YouTube, and ads.",
    painPoints: {
      title: "Great footage, wasted because the edit lets it down",
      intro:
        "Most brands don't have a filming problem — they have an editing bottleneck. Raw clips pile up, editing is slow or inconsistent, and the videos that do go out don't hold attention.",
      points: [
        {
          title: "Footage sitting unused",
          desc: "You film content but it never gets edited and published, so the effort and the moment are both lost.",
        },
        {
          title: "Editing that kills the hook",
          desc: "Slow starts, no captions, and weak pacing lose viewers in the first three seconds — before your message even lands.",
        },
        {
          title: "Inconsistent style across videos",
          desc: "Every video looks like a different brand because there's no consistent template, motion, or caption style.",
        },
        {
          title: "Too slow to keep up with the calendar",
          desc: "Reels and shorts need volume and speed. A slow edit turnaround means you can't post consistently enough to grow.",
        },
      ],
    },
    offerings: {
      title: "Our video editing services in Bangalore",
      points: [
        {
          title: "Short-Form & Reels Editing",
          desc: "Fast-paced edits for Instagram Reels, YouTube Shorts, and TikTok — hooks, captions, sound design, and pacing built to stop the scroll.",
        },
        {
          title: "YouTube Video Editing",
          desc: "Long-form editing with clean cuts, B-roll, graphics, and retention pacing — turning raw recordings into watchable, subscribe-worthy videos.",
        },
        {
          title: "Advertisement & Promo Editing",
          desc: "Editing ad footage into conversion-focused cuts for Google, Meta, and LinkedIn — multiple aspect ratios and hook variants for testing.",
        },
        {
          title: "Corporate & Explainer Editing",
          desc: "Clear, professional edits for company videos, explainers, testimonials, and event recaps — structured so the message lands.",
        },
        {
          title: "Motion Graphics & Animation",
          desc: "Animated titles, lower-thirds, logo stings, and infographic motion that add polish and clarity to any video.",
        },
        {
          title: "Subtitles, Captions & Repurposing",
          desc: "Accurate captions and subtitles, plus repurposing one long video into multiple short clips to get more from every shoot.",
        },
      ],
    },
    process: [
      {
        title: "Brief & Footage Handover",
        desc: "You share your raw footage, brand assets, and goal for the video. We agree on style, length, format, and turnaround before editing starts.",
      },
      {
        title: "First Cut",
        desc: "We assemble the story — structure, pacing, and the hook — and send a first cut for your review, so the direction is right before we polish.",
      },
      {
        title: "Polish & Motion",
        desc: "Colour, captions, motion graphics, sound design, and on-brand styling are added to turn the cut into a finished, platform-ready video.",
      },
      {
        title: "Review & Revisions",
        desc: "You review and we refine. Revision rounds are agreed upfront, so feedback is fast and the final video matches what you pictured.",
      },
      {
        title: "Delivery & Formats",
        desc: "Final video delivered in the aspect ratios and formats each platform needs — plus short cut-downs for repurposing where relevant.",
      },
    ],
    whyChooseUs: {
      title: "Why brands choose Skyup for video editing",
      points: [
        {
          title: "Editing specialists, not a production house",
          desc: "We focus purely on the edit — you keep control of filming, and we make your footage look its best.",
        },
        {
          title: "Built for platform performance",
          desc: "Every edit is shaped for where it will live — hooks, captions, and pacing tuned per platform, not one-size-fits-all.",
        },
        {
          title: "Consistent, on-brand style",
          desc: "Reusable templates for captions, motion, and titles keep every video recognisably yours.",
        },
        {
          title: "Turnaround that fits a content calendar",
          desc: "A workflow designed for volume and speed, so you can post reels and shorts consistently.",
        },
      ],
    },
    faqTitle: "Frequently asked questions about video editing",
    faqs: [
      {
        q: "What video editing services do you offer?",
        a: "We edit short-form and Reels, YouTube videos, ads and promos, corporate and explainer videos, motion graphics, and social media videos — plus captions and repurposing.",
      },
      {
        q: "Do you film or shoot video too?",
        a: "No — Skyup is a video editing team, not a production house. You provide the footage and we turn it into polished, platform-ready video.",
      },
      {
        q: "What footage do I need to provide?",
        a: "Your raw clips, along with any brand assets (logo, fonts, colours) and a note on the goal and platform. We handle the rest of the edit.",
      },
      {
        q: "Can you edit Instagram Reels and YouTube Shorts?",
        a: "Yes. Short-form editing — hooks, captions, sound, and pacing built to hold attention — is one of our core services.",
      },
      {
        q: "Do you add captions and subtitles?",
        a: "Yes. We add accurate captions and subtitles, which improve watch time and make videos accessible when viewed on mute.",
      },
      {
        q: "Can you deliver videos in multiple formats?",
        a: "Yes. We deliver the aspect ratios each platform needs — vertical, square, and widescreen — and can cut one video into several short clips.",
      },
      {
        q: "How fast is your video editing turnaround?",
        a: "It depends on length and complexity. We agree on a turnaround at the brief stage so it fits your content calendar.",
      },
      {
        q: "Do you offer motion graphics and animation?",
        a: "Yes — animated titles, lower-thirds, logo stings, and infographic motion to add polish and clarity to your videos.",
      },
    ],
    cta: {
      title: "Send us your footage — we'll make it perform",
      subtitle:
        "Get a free editing consultation. Share a sample clip and your goal, and we'll show you what we'd do with it.",
    },
    related: [
      {
        slug: "social-media-marketing",
        desc: "Editing is only half the job — we can also plan, post, and grow the channels your videos live on.",
      },
      {
        slug: "performance-marketing",
        desc: "Turn your best edits into paid ad creative built to convert across Google, Meta, and LinkedIn.",
      },
      {
        slug: "graphic-design",
        desc: "Pair your videos with on-brand thumbnails, titles, and creative for a consistent look.",
      },
    ],
  },
];

// ── Per-service SEO metadata (title + description). One entry per live service.
// Consumed by pages/+Head.jsx (SSR) and pages/+Layout.jsx (client navigation).
export const SERVICE_META = {
  "web-development": {
    title: "Web Development Company in Bangalore | SkyUp Digital Solutions",
    description:
      "SkyUp Digital Solutions in Bangalore is a web development company, offering custom, responsive, and SEO-friendly websites to attract customers and grow your business.",
  },
  seo: {
    title: "SEO Services in Bangalore | SkyUp Digital Solutions",
    description:
      "SkyUp Digital Solutions in Bangalore offers expert SEO services, including technical SEO, local SEO, and link building to improve rankings, traffic, and leads.",
  },
  "performance-marketing": {
    title: "Performance Marketing Services in Bangalore | SkyUp",
    description:
      "SkyUp Digital Solutions in Bangalore, offers performance marketing services including Google, Meta and LinkedIn Ads, to boost qualified leads and sales.",
  },
  "social-media-marketing": {
    title: "Social Media Marketing Services in Bangalore | SkyUp Digital Solutions",
    description:
      "SkyUp Digital Solutions in Bangalore offers social media marketing services to boost brand awareness, audience engagement, qualified leads, and business growth.",
  },
  "ai-automation": {
    title: "AI & Machine Learning Company in Bangalore | Skyup Digital Solutions",
    description:
      "AI and machine learning in Bangalore — chatbots, WhatsApp & voice agents, workflow automation, predictive analytics and custom ML models. Free consultation.",
  },
  "ui-ux-design": {
    title: "UI/UX Design Company in Bangalore | Skyup Digital Solutions",
    description:
      "UI/UX design in Bangalore — user research, wireframing, prototyping, and design systems that make products intuitive and boost conversions.",
  },
  "graphic-design": {
    title: "Graphic Design & Branding Company in Bangalore | Skyup",
    description:
      "Graphic design and branding in Bangalore — logo and identity design, social and ad creative, brochures, and pitch decks. You own every source file.",
  },
  "video-editing": {
    title: "Video Editing Services in Bangalore | Skyup Digital Solutions",
    description:
      "Video editing in Bangalore — Reels, YouTube, ads, corporate videos, and motion graphics. Send us your footage and we make it perform. Editing only.",
  },
  "custom-software-development": {
    title: "Custom Software Development Company in Bangalore | SkyUp",
    description:
      "SkyUp Digital Solutions in Bangalore offers custom software development, CRM, ERP, API integration and workflow automation tailored to your business needs.",
  },
  "mobile-app-development": {
    title: "Mobile App Development Company in Bangalore | Skyup",
    description:
      "Mobile app development in Bangalore — iOS, Android, and React Native apps designed to engage users and grow your business. End-to-end service.",
  },
  "cyber-security": {
    title: "Cyber Security Company in Bangalore | VAPT & Audits | Skyup",
    description:
      "Cyber security in Bangalore — VAPT, web and mobile app security testing, cloud security review, audits and compliance readiness. Clear reports, free consultation.",
  },
};
