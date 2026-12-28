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
    heroSubline: "SkyUp Digital Solutions is a custom software development company in Bangalore, helping businesses simplify operations, automate workflows, and improve productivity with secure and scalable software solutions.",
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
    heroSubline: "SkyUp Digital Solutions helps businesses turn their ideas into powerful mobile applications. As a mobile app development company in Bangalore, we build secure, scalable, and easy-to-use apps that improve customer engagement and drive business growth.",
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
    faqTitle: "Frequently asked questions about mobile app development",
    faqs: [
      { q: "How long does it take to build a mobile app?", a: "Most apps take 8-16 weeks from start to launch. Simple apps can be ready in 6-8 weeks; complex platforms take 16-24 weeks." },
      { q: "Should I build iOS or Android first?", a: "We recommend React Native for most businesses — one build that runs on both platforms, saving time and cost." },
      { q: "How much does mobile app development cost?", a: "Most projects start from ₹3-8 lakhs depending on features and platforms. We give a detailed quote after a free discovery call." },
      { q: "Do I own the app after it's built?", a: "Yes — 100% source code and IP ownership. No licensing fees or lock-in." },
      { q: "Can you add my app to the App Store and Play Store?", a: "Yes — we handle the full submission process, including optimisation for discovery in both stores." },
      { q: "Can you update and maintain the app after launch?", a: "Yes — we offer ongoing maintenance covering OS updates, new features, bug fixes, and performance monitoring." },
      { q: "What technology do you use?", a: "React Native for cross-platform, Swift for iOS, Kotlin for Android — chosen based on your specific project needs." },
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
    heroHeadline: "Rank Higher, Get Found, Grow Faster with Expert SEO",
    heroSubline:
      "We build SEO that keeps working while you sleep. As an SEO agency in Bangalore, Skyup focuses on lasting visibility, stronger rankings, and measurable business growth.",
    painPoints: {
      title: "Your competitors are ranking. You're stuck on page 3.",
      intro:
        "You've posted blogs. Maybe hire a freelancer. But traffic stays flat, leads don't come from search, and nobody can explain why. It's frustrating—and it's fixable.",
      points: [
        {
          title: "Not visible on Google",
          desc: "If you're not on Google's first page, you're invisible to 90% of searchers. Smart companies invest in SEO to get discovered where their customers are already looking.",
        },
        {
          title: "Content that goes nowhere",
          desc: "Blogs built without SEO keyword research, a bad structure, or a weak technical SEO foundation.",
        },
        {
          title: "No reporting, no clarity",
          desc: "You don’t know what’s working. Old agency reports were extremely difficult. We make each SEO audit report simple, so you always know where you stand for growth.",
        },
        {
          title: "Locked into contracts",
          desc: "Paying month after month with no evidence your SEO services in Bangalore are going the right direction?",
        },
      ],
    },
    offerings: {
      title: "Visibility That Covers All Corners of Your SEO",
      points: [
        {
          title: "Technical SEO Audit & Fixes",
          desc: "We crawl your site to determine what is causing your website to slow down or even prevent Google from crawling it. Faster load times, a cleaner structure, and improved crawlability with advanced technical SEO improvements and professional SEO audit tools.",
        },
        {
          title: "Keyword Research & Strategy",
          desc: "We find out what your buyers are searching for. The keywords we target with our SEO are keywords with high intent, which means that these keywords will generate the traffic that is relevant, not random.",
        },
        {
          title: "On-Page Optimisation",
          desc: "Whether it's the type of tags or internal links, all the pages are holding the search engines hostage as authoritative. Smart on-page SEO utilizes your existing content and optimises it.",
        },
        {
          title: "Content Strategy & Creation",
          desc: "We craft strategic content that ranks, performs, and converts. Every piece aligns search intent with business goals and proven tactics, creating a cohesive content ecosystem where each asset supports and strengthens the others.",
        },
        {
          title: "Link Building",
          desc: "Outreach and digital PR efforts will result in links pointing to our website, either organically or by us reaching out to other sites to offer our own. Off-Page SEO helps build your website's authority — which will help grow your ranking potential. ",
        },
        {
          title: "Local SEO",
          desc: "We optimize your business for local searches, making it easy for nearby customers to find you on Google Search and Maps. Through local keywords, Google Business Profile, and citations, we drive more calls, leads, and visitors to you.",
        },
        {
          title: "E-Commerce SEO",
          desc: "Simplified product pages, category pages, and site structure for D2C brands. Increased organic product discovery, reduced ad spend, and increased SEO ranking performance.",
        },
        {
          title: "Monthly SEO Reporting",
          desc: "Monthly reporting of dashboards, rankings, traffic, and leads in a non-technical way. Only the numbers that impact your business.",
        },
      ],
    },
    processIntro:
      "Yes, we are an SEO agency in Bangalore and have a scientific approach to SEO and follow data-driven processes so that we can ensure consistent and measurable results to each and every client.",
    process: [
      {
        title: "Website SEO Audit",
        desc: "We analyze your website and its technical condition, on-page parameters, website quality, profile of backlinks, and competitive analysis. It means that you have a goal, and a goal is accompanied by the things that you’re going to do to overcome it. ",
      },
      {
        title: "Keyword Research & Mapping",
        desc: "Our SEO specialists have the capacity and expertise to perform an extensive keyword analysis to find the high-priority, high-intent keyword phrases your audience is searching for. Then we put keywords on the right pages of your website, and we do it strategically.",
      },
      {
        title: "SEO Strategy & Planning",
        desc: "The results of these plus keyword research help us develop a customized SEO strategy, which in the short term will provide us with immediate results but in the long term, better ranking. Your tactics will depend on your objectives, competitors, and industry.",
      },
      {
        title: "On-Page Optimisation",
        desc: "All on-page optimizations performed in the audit, including all optimized content, fixes, optimized navigational links, etc., are performed.",
      },
      {
        title: "Off-Page SEO & Link Building",
        desc: "We use white hat off-page SEO techniques to get good quality backlinks from authoritative and relevant sites, which help enhance search ranking and domain authority.",
      },
      {
        title: "Reporting & Continuous Improvement",
        desc: "Unabridged monthly reports on keywords, visits, leads, and ROI will be provided. SEO marketing is a continuous process — we continuously work on strategies based on the real data.",
      },
    ],
    whyChooseUs: {
      title: "Why brands choose Skyup for SEO",
      points: [
        {
          title: "You always know what you're paying for",
          desc: "There are no optimizations; all deliverables are known in advance.",
        },
        {
          title: "No pressure, no lock-in",
          desc: "Our work is on a monthly basis. If we are not delivering, then you can walk away. We can assure you we don't lock you into a contract.",
        },
        {
          title: "ROI is the only metric we care about",
          desc: "We’re not gamblers. We measure organic traffic, qualified leads, revenue influence, and the tangible benefits of SEO and how they translate to your business.",
        },
        {
          title: "Industry-leading tools, real expertise",
          desc: "We leverage Ahrefs, Semrush, Screaming frog, Google Analytics, and more — but strategy always leads. As Bangalore's results-driven SEO experts, we use the right tools, not the most tools.",
        },
      ],
    },
    // Case study removed pending a real, verifiable client result (EEAT).
    // Do not add invented metrics (traffic, ad spend, backlink counts, etc.).
    caseStudy: null,
    // Testimonial removed pending a real, attributable client quote (EEAT).
    testimonial: null,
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
      title: "Ready to stop paying for every click?",
      subtitle:
        "No contracts. No jargon. Just a free audit and a plan that makes sense.",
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
      "Grow Faster with Professional Social Media Marketing Services in Bangalore",
    heroSubline:
      "Drive real business growth with data-driven social media strategies for businesses and brands in Bangalore. At Skyup Digital Solutions we don’t just manage your social media, we make it your most powerful sales and branding channel. ",
    painPoints: {
      title:
        "Your competitors are getting attention. You’re still posting with no leads.",
      intro:
        "You’ve posted reels, creatives, and offers. Maybe even hired a designer. But reach stays low, enquiries don’t come, and nobody knows what content is actually working. It’s frustrating — and it’s fixable.",
      points: [
        {
          title: "Posting but no enquiries",
          desc: "You’re active on social media, but your posts are not turning viewers into calls, WhatsApp messages, or leads. Without the right content strategy, posting becomes activity without business results.",
        },
        {
          title: "Low reach and engagement",
          desc: "Your content is not reaching the right audience, or people are scrolling past without taking action. Strong social media needs hooks, storytelling, consistency, and platform-specific content.",
        },
        {
          title: "Good designs, weak strategy",
          desc: "Attractive posts alone don’t generate customers. Your content needs a clear message, customer pain points, service positioning, trust-building, and a strong call-to-action.",
        },
        {
          title: "No tracking, no clarity",
          desc: "You don’t know which post, reel, campaign, or platform is bringing enquiries. Without proper reporting, you keep posting randomly without knowing what is actually growing your business.",
        },
      ],
    },
    offerings: {
      title: "Our Social Media Marketing Services in Bangalore",
      subtitle:
        "Skyup Digital Solutions, a social media marketing agency in Bangalore offers social media marketing solutions, and is focused on performance, not activity. Every strategy we have is based upon your business goals, your audience's actions and intelligence provided by the platform.",
      points: [
        {
          title: "Social Media Strategy & Content Planning",
          desc: "We develop platform strategies based on research, competitor analysis, and keyword intelligence. This includes your content pillars, posts schedule, brand voice and a monthly content calendar; so that your team never has to panic for ideas.",
        },
        {
          title: "Content Creation — Short-Form Video, Reels & Graphics",
          desc: "We create platform-specific content strategies that are informed by audience research, competitor analysis, and keyword intelligence. This means deciding what your content pillars are, how often you’re going to post, what your brand voice will be, and creating a content calendar on a monthly basis — so your team isn’t left scrambling to come up with ideas.",
        },
        {
          title: "Community Management & Audience Engagement",
          desc: "Attracting followers is just as crucial as cultivating a loyal community. All comments, DMs, mentions and conversations in the community are managed, helping you to be responsive, human and trustworthy at all times.",
        },
        {
          title: "Paid Social Media Advertising",
          desc: "Our paid social team builds and deploys social media ads that meet our client's objectives – whether it's getting them qualified leads, sales, or brand awareness, all of which at an optimal cost per qualified lead (CQL). Continuous monitoring, streamlining and recording of all currencies.",
        },
        {
          title: "Analytics, Reporting & Optimisation",
          desc: "We're not just giving you vanity metrics. Our monthly reports provide you with high-level metrics of reach, engagement rate, lead quality, cost per lead, follower growth and conversion attribution so you can see ROI and know what to do next every month.",
        },
      ],
    },
    processIntro:
      "All Skyup Digital Solutions client engagements have a proven, repeatable process that removes any guesswork and guarantees your social media investment provides compounding returns.",
    processTitle: "How We Work — Our 5-Step Social Media Marketing Process",
    process: [
      {
        title: "Discovery & Social Media Audit",
        desc: "We start with an in-depth review of your current social media footprint – identifying what's successful, what isn't and where your greatest potential is. You are compared with the competition in Bangalore and your industry.",
      },
      {
        title: "Goal Setting & Strategy Development",
        desc: "Based on the audit insight, we set clear KPIs (reach, engagement, lead volume, cost per lead or revenue) and develop a strategy that can be executed over a 90-day period that is aligned to your business goals. You will be shown this strategy for your review prior to creating any content.",
      },
      {
        title: "Content Creation & Calendar Approval",
        desc: "All content is created in an isolated batch session for quality and consistency. Each post is reviewed and approved before it's published, so you always have the final say on what's created, and we take the burden of doing the work.",
      },
      {
        title: "Publishing, Engagement & Community Building",
        desc: "They're published at the optimum time for algorithmic reach, they're actively involved with your audience and they're responding to inbound requests on all channels, meaning your social pages are live business tools.",
      },
      {
        title: "Measure, Report & Optimise",
        desc: "Every month we send you a simple performance report that gives you the main metrics, the insights and our recommended optimisations for the next month. Strategy is always evolving, we tailor it as platform evolves and audience behaviour changes.",
      },
    ],
    whyChooseUs: {
      title:
        "Why Choose Skyup Digital Solutions as Your Social Media Marketing Agency in Bangalore?",
      points: [
        {
          title: "Content That Engages & Converts",
          desc: "Our team produces creative pieces, reels, videos and engaging copy that engage and inspire response.",
        },
        {
          title: " Platform-Specific Expertise",
          desc: "From Facebook and Instagram to LinkedIn and YouTube, we tailor campaigns to each platform for maximum reach and engagement.",
        },
        {
          title: "Performance Tracking & Reporting",
          desc: "All campaigns are data supported. Key metrics monitored, performance analysed and strategies optimised for better results.",
        },
        {
          title: "Lead Generation Focus",
          desc: "We develop social media marketing campaigns that attract the right visitors to your site, capture leads and enhance your conversions for your business.",
        },
      ],
    },
    // Case study & testimonial removed pending real, verifiable SMM results (EEAT).
    caseStudy: null,
    testimonial: null,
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
      title: "Ready to turn social media into a growth channel?",
      subtitle:
        "Get a free social media audit and a content plan built around your business goals — no lock-in, no vanity metrics, just content that drives enquiries.",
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
    heroHeadline: "PPC Company in Bangalore that turns ad spend into revenue",
   heroSubline: "Skyup is a Bangalore PPC agency built for one goal: making every ad rupee count. Our PPC campaigns have generated ₹38.6L+ in real client revenue — ₹20L+ for a real-estate developer and ₹18.6L+ for an education client's admissions.",
    // Stats removed pending real, verifiable figures (EEAT). Do not display client
    // counts, ad spend, ROAS, or CPL numbers until they can be substantiated.
    statsTitle: "Performance at a glance",
    stats: [],
    overview: [
      "Performance marketing is advertising where you only pay for measurable actions — a click, a lead, a sale, or an install — and it's driven by data. Unlike traditional advertising, you don't spend up front and hope; every channel is held accountable to a clear business metric.",
      "As a performance marketing agency in Bangalore, we run paid campaigns on Google Ads, Meta Ads, and LinkedIn Ads — all connected to a single attribution stack, so you always know what's working. The outcome: you stop funding guesswork and start funding growth that compounds month after month.",
    ],
    benefitsTitle: "Why performance marketing beats traditional advertising",
    benefits: [
      {
        title: "Pay only for outcomes",
        desc: "Your budget pays for clicks, leads, and conversions — not just eyeballs. We cut wasted impressions from your media plan.",
      },
      {
        title: "Complete attribution visibility",
        desc: "See exactly which keyword, creative, or audience led to each sale, down to the last touchpoint.",
      },
      {
        title: "Real-time optimisation",
        desc: "Campaigns can be paused, scaled, or redirected within hours — no fixed spends you can't control mid-flight.",
      },
    ],
    offerings: {
      title: "Our performance marketing services — Google, Meta & LinkedIn Ads",
      points: [
        {
          title: "Google Ads — capture demand at the moment of intent",
          desc: "Search, Shopping & Performance Max, Display & remarketing, and YouTube — plus Smart Bidding (Target ROAS/CPA). Every campaign optimised for Quality Score, lower CPC, and conversions, with product-level ROAS tracking for e-commerce.",
        },
        {
          title: "Meta Ads — scale revenue on Facebook & Instagram",
          desc: "Full-funnel TOFU/MOFU/BOFU strategy, lookalike and retargeting audiences, systematic creative testing (8-12 variants per cycle), DPA & catalogue for e-commerce, and server-side Pixel + CAPI for clean post-iOS tracking.",
        },
        {
          title: "LinkedIn Ads — B2B lead generation that fills your pipeline",
          desc: "Account setup and funnel strategy, sponsored content, Lead Gen Forms, Message & Conversation Ads, ABM and job-title targeting, plus retargeting — tuned for consistent, lower CPL.",
        },
      ],
    },
    process: [
      {
        title: "Discovery & Full Account Audit",
        desc: "We review existing Google, Meta, and LinkedIn accounts, your GA4 link, conversion funnel, and past CPL/ROAS — spotting budget leaks, tracking gaps, and quick wins before a rupee is spent.",
      },
      {
        title: "Strategy & Channel Planning",
        desc: "An account-level strategy targeting your CAC, LTV, and funnel stages — with budget split across channels and KPI targets, audience strategy, and creative briefs per channel.",
      },
      {
        title: "Creative, Copy & Landing Page Development",
        desc: "Our team produces ad copy and creative for every channel in parallel, plus dedicated landing pages built for Quality Score and conversion rate.",
      },
      {
        title: "Launch, Track & Optimise in Real Time",
        desc: "Campaigns go live with full Pixel, GA4, and CRM tracking. Bids, audiences, and creatives are adjusted daily, with weekly performance calls — no surprises.",
      },
      {
        title: "Scale Winners, Kill Losers, Report Clearly",
        desc: "We scale winning campaigns to hit ROAS and CPL targets, and report monthly on spend, revenue, ROAS, CPL, and clear next steps per channel.",
      },
    ],
    toolsTitle: "Tools & integrations we use",
    tools: [
      "Google Keyword Planner",
      "Google Ads Editor",
      "GA4 + Google Ads linking",
      "Google Merchant Center",
      "Looker Studio",
      "Google Tag Manager",
      "Meta Ads Manager",
      "Meta Business Suite",
      "Meta Conversions API",
      "LinkedIn Campaign Manager",
      "LinkedIn Insight Tag",
      "Matched Audiences",
    ],
    faqTitle: "Frequently asked questions about performance marketing",
    faqs: [
      {
        q: "What does a PPC company in Bangalore do?",
        a: "A PPC company in Bangalore plans, launches and optimises paid advertising campaigns on Google, Meta and LinkedIn to generate measurable leads and sales. At Skyup, this means keyword research, ad creation, landing page setup, conversion tracking, and weekly optimisation — so every rupee of ad spend is accountable to a result.",
      },
      {
        q: "How much does PPC cost for a business in Bangalore?",
        a: "PPC cost has two parts: your ad budget (paid to Google or Meta) and the management fee. Small Bangalore businesses often start with an ad budget of ₹500–₹2,000 per day, scaling as campaigns prove ROI. Management is typically a monthly retainer or a percentage of ad spend.",
      },
      {
        q: "How is a PPC agency different from doing Google Ads myself?",
        a: "A PPC agency brings structured keyword research, proper conversion tracking, A/B-tested creatives, and ongoing optimisation that most DIY campaigns miss. The result is usually a lower cost-per-lead and less wasted spend — the agency fee is offset by the efficiency gained.",
      },
      {
        q: "How quickly can PPC generate leads?",
        a: "Unlike SEO, PPC can generate leads within days of launching, because your ads appear immediately for relevant searches. The first 2–4 weeks are a learning phase; performance and cost-per-lead typically improve steadily after that as the campaign is optimised.",
      },
      {
        q: "What are Google Ads?",
        a: "Paid advertisements that appear on Google Search, YouTube, the Display Network, and partner sites to generate leads, traffic, and sales.",
      },
      {
        q: "How much budget is needed for Google Ads?",
        a: "It depends on your industry, competition, and goals. Most businesses start with a scalable monthly budget based on target CPL or ROI.",
      },
      {
        q: "How long does Google Ads take to show results?",
        a: "Google Ads can start generating traffic within days, while optimised conversion performance usually improves within 30-90 days.",
      },
      {
        q: "What are Meta Ads?",
        a: "Paid campaigns across Facebook and Instagram to increase brand awareness, traffic, leads, and online sales.",
      },
      {
        q: "Are Meta Ads good for lead generation?",
        a: "Yes — they're highly effective using advanced audience targeting, retargeting, and conversion-focused creatives.",
      },
      {
        q: "Which businesses benefit most from Meta Ads?",
        a: "E-commerce, real estate, coaches, local businesses, and D2C brands benefit significantly from Facebook and Instagram advertising.",
      },
      {
        q: "What are LinkedIn Ads used for?",
        a: "Mainly B2B marketing, lead generation, recruitment, brand awareness, and targeting decision-makers.",
      },
      {
        q: "Are LinkedIn Ads better for B2B?",
        a: "Yes — they offer precise targeting by job title, industry, and company size, making them ideal for B2B campaigns.",
      },
      {
        q: "How expensive are LinkedIn Ads vs Google or Meta?",
        a: "LinkedIn usually has a higher CPC, but it often generates higher-quality B2B leads and better decision-maker targeting.",
      },
      {
        q: "What is performance marketing?",
        a: "A digital marketing strategy where campaigns are optimised around measurable results — leads, conversions, sales, and ROI.",
      },
    ],
    cta: {
      title: "Stop wasting ad spend.",
      subtitle:
        "Our free performance marketing audit shows exactly where your spend is being wasted — and a clear, channel-by-channel plan to fix it. No lock-in. No inflated retainers.",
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
    heroHeadline:
      "Web development in Bangalore that drives real business results",
    heroSubline:
      "A complete solution for web development — custom websites, CMS platforms, and enterprise web apps. Our experienced developers build digital products that perform, scale, and convert.",
    overview: [
      "We blend strategy, design, development, and digital marketing expertise to build websites that look great and perform exceptionally well — SEO-friendly, mobile-responsive, secure, and scalable, customised to your business goals.",
      "Lots of companies treat their website like a digital brochure. We think it should be a powerful marketing and sales vehicle — not just online, but a real part of your business goals.",
    ],
    benefitsTitle: "Why your business needs professional web development",
    benefits: [
      "Generate qualified leads",
      "Improve search engine rankings",
      "Increase customer trust",
      "Enhance user experience",
      "Improve conversion rates",
      "Automate business processes",
      "Support long-term business growth",
    ],
    offerings: {
      title: "Our web development services in Bangalore",
      points: [
        {
          title: "Custom Website Development",
          desc: "Bespoke websites that reflect your goals, audience, and brand — fast, responsive, SEO-friendly, and built to bring in leads and conversions.",
        },
        {
          title: "Corporate Website Development",
          desc: "Credibility-first corporate sites that are easy to use, secure, and scalable, showcasing your services to potential clients.",
        },
        {
          title: "E-Commerce Website Development",
          desc: "Secure, functional storefronts built to convert — payment gateway integration, product management, and a smooth shopping experience.",
        },
        {
          title: "Web Application Development",
          desc: "CRMs, ERPs, customer portals, and dashboards that automate workflows and boost productivity — secure and built to grow with you.",
        },
        {
          title: "ERP Development Solutions",
          desc: "Systems that centralise and automate core operations — HR, inventory, accounting, procurement — with real-time business insights.",
        },
        {
          title: "Learning Management Systems (LMS)",
          desc: "Platforms to deliver, manage, and track online learning — course management, assessments, progress tracking, and certification.",
        },
        {
          title: "Admin Panels & Business Dashboards",
          desc: "Custom panels giving complete control over data, users, and processes, with real-time analytics and reporting.",
        },
        {
          title: "Website Redesign",
          desc: "Transform an outdated site into a modern, high-performing platform — better UX, SEO, loading speed, and conversion.",
        },
        {
          title: "Progressive Web Apps (PWA)",
          desc: "Apps combining the best of web and mobile — fast, offline-capable, with push notifications and a seamless cross-device experience.",
        },
        {
          title: "Website Maintenance & Support",
          desc: "Regular updates, security monitoring, bug fixes, backups, and performance optimisation to keep your site at its best.",
        },
      ],
    },
    whyChooseUs: {
      title: "Why choose us for web development in Bangalore",
      points: [
        {
          title: "Built for business growth",
          desc: "We develop digital assets that support your marketing goals, increase conversions, and generate leads — not just websites.",
        },
        {
          title: "Custom solutions",
          desc: "Solutions matched to your brand, industry, and requirements rather than one-size-fits-all templates.",
        },
        {
          title: "SEO-ready development",
          desc: "SEO-friendly from the start — clean code, well-structured architecture, fast loading, and mobile responsiveness.",
        },
        {
          title: "Mobile-first & responsive",
          desc: "Your site works perfectly on every device, boosting engagement and conversions.",
        },
        {
          title: "Easy content management",
          desc: "CMS development that lets your team update images, pages, blogs, and content without technical expertise.",
        },
        {
          title: "Transparent process & on-time delivery",
          desc: "Clear communication, milestone tracking, and on-time delivery from start to finish.",
        },
        {
          title: "Dedicated support & maintenance",
          desc: "Ongoing support, maintenance, performance monitoring, and updates after launch.",
        },
        {
          title: "Experienced team",
          desc: "Designers, developers, SEO experts, and marketers in one team, blending creativity, technology, and strategy.",
        },
      ],
    },
    process: [
      {
        title: "Discovery & Requirements",
        desc: "A workshop to understand your business, users, and technical needs. Deliverable: a project scope and technology recommendation document.",
      },
      {
        title: "Strategy & Architecture",
        desc: "Sitemap, information architecture, and tech stack defined, with benchmarks for integration, performance, and scalability before coding.",
      },
      {
        title: "UX Design & Prototyping",
        desc: "Figma wireframes refined with your feedback until interactions are intuitive, then high-fidelity visual design aligned to your brand.",
      },
      {
        title: "Development & Integration",
        desc: "Front-end and back-end built in concurrent sprints, with a staging environment from day one for ongoing feedback.",
      },
      {
        title: "QA, Testing & Optimisation",
        desc: "Cross-browser, cross-device, security, accessibility, and performance testing before launch. Bugs fixed, PageSpeed optimised.",
      },
      {
        title: "Launch & Ongoing Support",
        desc: "Safe, controlled deployment with rollback procedures, then uptime, performance, and security monitoring with tiered maintenance retainers.",
      },
    ],
    // Testimonials removed pending real, attributable client quotes (EEAT).
    // Do not add named clients or metrics that cannot be verified.
    testimonials: [],
    faqTitle: "Frequently asked questions about web development in Bangalore",
    faqs: [
      {
        q: "What are web development services?",
        a: "Designing, developing, and maintaining websites to help businesses establish a strong online presence.",
      },
      {
        q: "How much does website development cost in Bangalore?",
        a: "It varies based on features, design complexity, and functionality. Contact us for a customised quote.",
      },
      {
        q: "How long does it take to develop a website?",
        a: "A standard business website typically takes 2-6 weeks, depending on requirements and revisions.",
      },
      {
        q: "Why is web development important?",
        a: "A professionally developed website attracts visitors, generates leads, improves credibility, and supports growth.",
      },
      {
        q: "Do you provide custom web development?",
        a: "Yes — solutions tailored to your business goals, industry, and customer needs.",
      },
      {
        q: "Will my website be mobile-friendly?",
        a: "Absolutely. All our websites are fully responsive and optimised for desktop, tablet, and mobile.",
      },
      {
        q: "Do you offer CMS web development?",
        a: "Yes — we build on CMS platforms like WordPress so you can easily manage and update content.",
      },
      {
        q: "Is SEO included in web development?",
        a: "Yes — we follow SEO best practices, including optimised structure, fast loading, and mobile responsiveness.",
      },
      {
        q: "Can you redesign my existing website?",
        a: "Yes — we modernise existing sites to improve performance, user experience, and conversions.",
      },
      {
        q: "Why choose your web development company in Bangalore?",
        a: "We build SEO-friendly, conversion-focused websites that combine great design, performance, and business strategy.",
      },
    ],
    cta: {
      title: "Ready to build something great?",
      subtitle:
        "Looking for web development services in Bangalore? Get a free consultation and a no-charge estimate based on your business goals.",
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
    title: "Web Development Company in Bangalore | Skyup Digital Solutions",
    description:
      "Custom websites, e-commerce, CMS and web apps built in Bangalore — fast, SEO-friendly, mobile-responsive, and conversion-focused. Get a free estimate.",
  },
  seo: {
    title: "SEO Company in Bangalore | Skyup Digital Solutions",
    description:
      "Results-driven SEO in Bangalore — technical SEO, content, and link building that grow organic traffic and qualified leads. No lock-in. Free SEO audit.",
  },
  "performance-marketing": {
    title: "PPC Company in Bangalore | Google & Meta Ads | Skyup",
    description: "Skyup is a results-driven PPC company in Bangalore. Google Ads, Meta & LinkedIn campaigns managed for real leads — full tracking, weekly optimisation, free audit.",
  },
  "social-media-marketing": {
    title: "Social Media Marketing Agency in Bangalore | Skyup",
    description:
      "Social media marketing in Bangalore — strategy, content, reels, community management, and paid social that turn followers into leads. Free social audit.",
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
