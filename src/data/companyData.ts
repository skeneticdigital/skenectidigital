export interface ServiceItem {
  id: string;
  category: 'it' | 'marketing' | 'product';
  title: string;
  subtitle: string;
  shortDescription: string;
  fullDescription: string;
  iconName: string;
  deliverables: string[];
  techStack: string[];
  businessOutcome: string;
}

export interface ReviewItem {
  author: string;
  roleOrCompany: string;
  source: string;
  quote: string;
  verified: boolean;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export const COMPANY_DETAILS = {
  name: 'Skenetic Digital',
  tagline: 'Your Digital Partner in Motion',
  website: 'www.skeneticdigital.com',
  websiteUrl: 'https://skeneticdigital.com/',
  email: 'info@skeneticdigital.com',
  phones: [
    { display: '+91 9080917850', raw: '+919080917850' },
    { display: '+91 83002 26818', raw: '+918300226818' },
  ],
  address: {
    line1: 'Bhagavathi Bhavanam, 137/24, Mangapuram',
    city: 'Srivilliputhur',
    state: 'Tamil Nadu',
    pincode: '626125',
    country: 'India',
    full: 'Bhagavathi Bhavanam, 137/24, Mangapuram, Srivilliputhur, Tamil Nadu 626125, India',
  },
  socials: {
    facebook: 'https://www.facebook.com/skeneticdigital',
    instagram: 'https://www.instagram.com/skeneticdigital',
    linkedin: 'https://www.linkedin.com/company/skeneticdigital',
  },
  mission:
    'To deliver powerful, scalable, and result-driven digital solutions that help businesses achieve long-term success.',
  aboutOverview:
    'Skenetic Digital is a leading digital solutions company dedicated to delivering high-quality, result-driven services for businesses of all sizes. With deep expertise in modern technology and industry-standard practices, we empower brands to grow, scale, and succeed in an ever-evolving digital landscape.',
};

export const SERVICES_DATA: ServiceItem[] = [
  // IT Services
  {
    id: 'website-development',
    category: 'it',
    title: 'Website Development',
    subtitle: 'High-Converting & Responsive Web Solutions',
    shortDescription:
      'We create fast, modern, and conversion-focused websites built for business growth. Clean design, solid performance, and fully responsive across all devices.',
    fullDescription:
      'Leading experts in website design and development services. We create clean, responsive, fast, and high-converting websites and landing pages designed to promote offers, capture qualified leads, and boost sales. From single-page corporate showcases to advanced multi-page web applications, we focus on blazing speed, intuitive user flows, and SEO-first technical architectures.',
    iconName: 'Globe',
    deliverables: [
      'Custom Corporate & Business Websites',
      'High-Converting Landing Pages',
      'Mobile-First Responsive Layouts',
      'Performance Optimization & Core Web Vitals',
      'CMS Integration & Easy Content Management',
    ],
    techStack: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Node.js'],
    businessOutcome: 'Elevate your online authority, accelerate page speeds, and convert visitors into loyal customers.',
  },
  {
    id: 'android-app-development',
    category: 'it',
    title: 'Android App Development',
    subtitle: 'Scalable & Intuitive Mobile Applications',
    shortDescription:
      'Building scalable, custom mobile applications for the Android ecosystem that streamline operations and lower business costs.',
    fullDescription:
      'We specialize in creating powerful Android mobile apps. From handling online sales and customer accounts to producing automated reporting with minimal manual intervention, our solutions streamline difficult business procedures. We create intelligent, effective apps designed to expand with your company thanks to scalable architecture and user-centric UI design.',
    iconName: 'Smartphone',
    deliverables: [
      'Custom Android Mobile Applications',
      'E-commerce & Ordering Apps',
      'Automated Workflow & Field-Force Tools',
      'API Integration & Offline Syncing',
      'Google Play Store Release & Maintenance',
    ],
    techStack: ['Kotlin', 'Android SDK', 'Jetpack Compose', 'RESTful APIs', 'Firebase'],
    businessOutcome: 'Direct engagement with your customers anywhere, automated mobile workflows, and enhanced brand loyalty.',
  },
  {
    id: 'software-development',
    category: 'it',
    title: 'Software Development',
    subtitle: 'Custom Business Software Engineering',
    shortDescription:
      'Robust web applications and custom software that produce tangible business outcomes by fusing strategy, innovation, and cutting-edge tech.',
    fullDescription:
      'At Skenetic Digital, we create robust web and enterprise applications that produce tangible business outcomes. We create unique software solutions that make your business stand out by fusing business strategy, clean software architecture, and modern engineering practices. Our solutions seamlessly complement your brand, guaranteeing smooth operation and dependable reliability.',
    iconName: 'Code2',
    deliverables: [
      'Custom Enterprise Software Systems',
      'Internal Automation & Admin Dashboards',
      'Database Architecture & Scalability',
      'Legacy System Modernization',
      'Cloud Integration & Microservices',
    ],
    techStack: ['Python', 'Node.js', 'PostgreSQL', 'Docker', 'REST APIs'],
    businessOutcome: 'Eliminate operational bottlenecks, automate manual data entry, and scale internal workflows reliably.',
  },
  {
    id: 'crm-services',
    category: 'it',
    title: 'CRM Services',
    subtitle: 'Intelligent Customer Relationship Management',
    shortDescription:
      'Manage leads, automate sales pipelines, and build stronger customer relationships all from one centralized platform.',
    fullDescription:
      'Empower your business with powerful and customized CRM solutions designed to streamline your sales, marketing, and customer support processes. Our CRM services help you manage incoming leads, automate repetitive follow-up workflows, track sales performance, and build stronger relationships with existing clients through actionable real-time insights.',
    iconName: 'Users',
    deliverables: [
      'Centralized Lead Management Pipeline',
      'Automated Follow-up & Notification Workflows',
      'Customer Support Ticketing & History',
      'Real-Time Analytics & Sales Dashboards',
      'Third-Party Communication Integrations',
    ],
    techStack: ['Custom CRM Suites', 'HubSpot/Zoho Integration', 'Cloud DB', 'Analytics Engine'],
    businessOutcome: 'Higher lead conversion rates, faster deal closures, and seamless customer retention.',
  },
  {
    id: 'website-maintenance',
    category: 'it',
    title: 'Website Maintenance',
    subtitle: 'Continuous Support, Security & Performance',
    shortDescription:
      'Keep your website secure, fast, updated, and running smoothly at all times so you can focus completely on growing your business.',
    fullDescription:
      'We provide reliable website maintenance and hosting management services to ensure continuous uptime, security patch management, daily/weekly backups, speed optimization, and regular content updates. Stop worrying about technical glitches or vulnerabilities—our proactive team monitors and maintains your web assets 24/7.',
    iconName: 'ShieldCheck',
    deliverables: [
      'Continuous Security Monitoring & Patching',
      'Automated Cloud Backups & Instant Recovery',
      'Speed Optimization & Cache Tuning',
      'Content Updates & Technical Bug Fixes',
      'Uptime Monitoring & Broken Link Audits',
    ],
    techStack: ['Security Audits', 'Cloudflare CDN', 'Uptime Monitors', 'SSL/TLS', 'Performance Profilers'],
    businessOutcome: 'Maximum uptime, rock-solid security compliance, and worry-free digital operations.',
  },

  // Digital Marketing Services
  {
    id: 'social-media-ads',
    category: 'marketing',
    title: 'Social Media Ads',
    subtitle: 'High-ROI Paid Advertising Campaigns',
    shortDescription:
      'Empower your brand with strategic and expert-driven social media advertising that delivers real conversions and measurable business growth.',
    fullDescription:
      'Empower your brand with strategic and expert-driven social media advertising that delivers real results. From compelling creatives and ad copywriting to laser-focused audience targeting, we help your brand stand out in crowded digital feeds. Our data-backed campaigns are designed to increase engagement, drive qualified leads, and maximize your return on ad spend (ROAS).',
    iconName: 'TrendingUp',
    deliverables: [
      'Targeted Facebook & Instagram Ads',
      'Audience Research & Demographic Segmentation',
      'High-Converting Ad Creatives & Copy',
      'A/B Split Testing & Retargeting Funnels',
      'Detailed Performance & ROAS Reporting',
    ],
    techStack: ['Meta Ads Manager', 'Pixel Tracking', 'Google Analytics 4', 'Creative Studio'],
    businessOutcome: 'Predictable customer acquisition, lower cost-per-lead, and transparent return on advertising spend.',
  },
  {
    id: 'seo',
    category: 'marketing',
    title: 'SEO (Search Engine Optimization)',
    subtitle: 'Organic Visibility & Top Google Rankings',
    shortDescription:
      'Drive more organic visitors and turn searches into sales with our powerful SEO strategies, keyword research, and on-page optimization.',
    fullDescription:
      'Drive more organic visitors and turn search intent into customer sales with our proven SEO strategies. From comprehensive technical audits and local SEO to high-intent keyword research, content optimization, and authoritative link building, we help your business rank higher on Google search results and stay visible where your customers are looking.',
    iconName: 'Search',
    deliverables: [
      'Technical SEO Audits & Crawl Optimization',
      'Local Business SEO & Google Business Profile',
      'High-Intent Keyword & Competitor Research',
      'On-Page Optimization & Schema Markup',
      'Quality Backlink Strategy & Monthly Audits',
    ],
    techStack: ['Google Search Console', 'SEMrush/Ahrefs', 'Schema.org', 'Lighthouse Audits'],
    businessOutcome: 'Long-term organic traffic growth, top search engine rankings, and consistent unpaid inbound inquiries.',
  },
  {
    id: 'social-media-management',
    category: 'marketing',
    title: 'Social Media Management',
    subtitle: 'Strategic Brand Presence & Community Growth',
    shortDescription:
      'Complete social media solutions tailored to your business goals. Consistent brand presence, creative content, and real engagement.',
    fullDescription:
      'Working with a professional social media marketing agency provides businesses with huge advantages: cohesive visual branding, strategic posting schedules, expert copywriting, and clear audience growth. Our team plans monthly content calendars, designs eye-catching graphics, and actively engages with your community to foster loyal brand advocates.',
    iconName: 'Share2',
    deliverables: [
      'Monthly Content Strategy & Planning',
      'Professional Graphic & Video Creatives',
      'Active Community Engagement & Messaging',
      'Consistent Brand Voice Across Channels',
      'Monthly Growth & Engagement Analytics',
    ],
    techStack: ['Figma Creatives', 'Social Schedulers', 'Brand Kits', 'Engagement Tools'],
    businessOutcome: 'An active, authoritative social presence that builds trust and keeps your brand top-of-mind.',
  },
  {
    id: 'billing-software-development',
    category: 'marketing',
    title: 'Billing Software Development',
    subtitle: 'Automated Invoicing & Transaction Systems',
    shortDescription:
      'Custom billing and invoicing software systems engineered to streamline transactions, tax calculations, and cash flow management.',
    fullDescription:
      'Streamline your revenue workflows with custom billing software solutions tailored specifically to your business model. Whether you manage recurring subscription billings, retail transactions, GST/tax compliant invoices, or client payment gateways, our billing software eliminates billing errors, speeds up invoicing, and improves cash flow visibility.',
    iconName: 'Receipt',
    deliverables: [
      'Automated Invoicing & PDF Generation',
      'GST & Tax Compliance Calculations',
      'Payment Gateway Integration (UPI, Cards, NetBanking)',
      'Recurring Subscription & Dunning Management',
      'Financial Reports & Audit-Ready Logs',
    ],
    techStack: ['Custom FinTech Engine', 'PostgreSQL', 'Payment Gateways', 'Secure Ledger'],
    businessOutcome: 'Eliminate invoicing discrepancies, collect payments faster, and ensure effortless compliance.',
  },

  // Flagship Product
  {
    id: 'retail-pos-software',
    category: 'product',
    title: 'Retail POS Software',
    subtitle: 'Smart Point of Sale for Retail & Enterprise',
    shortDescription:
      'Smart, secure, and fully customizable POS systems for retail and enterprise. Designed to simplify billing, inventory, and day-to-day operations.',
    fullDescription:
      'Our flagship Retail POS Software provides retail store owners, boutiques, supermarkets, and multi-location outlets with a unified terminal for rapid billing, barcode scanning, real-time inventory management, vendor purchase orders, and customer loyalty programs. Built for lightning-fast checkouts even during peak hours.',
    iconName: 'MonitorCheck',
    deliverables: [
      'Touch-Screen Optimized POS Interface',
      'Barcode Scanner & Receipt Thermal Printer Support',
      'Real-Time Stock & Multi-Store Inventory Tracking',
      'Customer Loyalty & Discount Management',
      'Daily Sales Reconciliation & Profit Analytics',
    ],
    techStack: ['Modern Web/Desktop POS', 'Local Cache with Cloud Sync', 'Hardware Integration'],
    businessOutcome: 'Cut checkout times by 50%, prevent stock-outs, and get complete visibility over store profitability.',
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    title: 'Client-Centric Approach',
    description:
      'Your goals come first. We listen, understand, and tailor every project to match your exact vision, budget, and business operational needs.',
    iconName: 'HeartHandshake',
  },
  {
    title: 'Innovation-Driven',
    description:
      'We embrace new ideas, modern frameworks, and creative solutions to deliver impactful digital experiences that outshine competitors.',
    iconName: 'Zap',
  },
  {
    title: 'Quality & Consistency',
    description:
      'From strategy to execution, we ensure strict engineering standards, reliable delivery timelines, and measurable long-term results.',
    iconName: 'CheckCircle2',
  },
  {
    title: 'Latest & Modern Technologies',
    description:
      'We build using industry-standard tech stacks that ensure lightning-fast performance, high security, and future-proof scalability.',
    iconName: 'Cpu',
  },
  {
    title: 'Skilled & Experienced Team',
    description:
      'Experienced engineers, creative designers, and digital marketers working collaboratively to solve complex technical problems.',
    iconName: 'Award',
  },
  {
    title: 'Excellence in Every Deliverable',
    description:
      'Every line of code, design element, and campaign setup is tested thoroughly to ensure flawless presentation and high conversion.',
    iconName: 'Star',
  },
];

export const CONSULTING_DIFFERENCE = [
  {
    number: '01',
    title: 'Strategic Alignment',
    description:
      'We align your business goals with actionable strategies that drive measurable outcomes. Our approach ensures every initiative directly supports long-term organizational growth.',
  },
  {
    number: '02',
    title: 'Proven Methodology',
    description:
      'Our structured, time-tested frameworks deliver consistent and reliable results. Each project follows clear stages designed for efficiency, precision, and predictable success.',
  },
  {
    number: '03',
    title: 'Global Expertise, Local Focus',
    description:
      'We bring modern global engineering best practices while tailoring solutions to your local market needs, ensuring cultural relevance, compliance, and distinct competitive advantage.',
  },
  {
    number: '04',
    title: 'Risk & Governance Focus',
    description:
      'We identify, assess, and mitigate technical and operational risks proactively. Strong architecture frameworks help you operate with clarity, security, and total control.',
  },
];

export const WORKING_PROCESS = [
  {
    step: '01',
    title: 'Discovery & Consultation',
    description:
      'We understand your business model, target audience, technical requirements, and core growth objectives through an in-depth discovery session.',
  },
  {
    step: '02',
    title: 'Strategy & Architecture',
    description:
      'Our technical architects and designers map out the system architecture, UI/UX wireframes, technology stack, and clear project milestones.',
  },
  {
    step: '03',
    title: 'Precision Development',
    description:
      'We build clean, robust, and scalable solutions following industry standards with continuous code reviews and rigorous multi-device testing.',
  },
  {
    step: '04',
    title: 'Deployment & Ongoing Support',
    description:
      'We launch your digital product seamlessly, provide staff onboarding, and deliver ongoing maintenance and optimization to ensure sustained growth.',
  },
];

export const CLIENT_REVIEWS: ReviewItem[] = [
  {
    author: 'Vincy Amala',
    roleOrCompany: 'Business Owner',
    source: 'Google Review',
    quote:
      'I contacted Skenetic Digital regarding website development. They are an excellent team and they developed my website that met my expectations. I was really impressed by their commitment towards quality and on-time delivery. I strongly recommend them to everyone.',
    verified: true,
  },
  {
    author: 'Neela (ANF Brand Clothing)',
    roleOrCompany: 'Neelafashion Founder',
    source: 'Google Review',
    quote:
      'Hi, I am Neela from Neelafashion. I am completely satisfied with their website work. Anyone who wants to start a new website with your own unique style, try Skenetic Digital! Thank you for your amazing support guys ❤️',
    verified: true,
  },
  {
    author: 'Sendhil Kannan Vrs',
    roleOrCompany: 'Enterprise Client',
    source: 'Google Review',
    quote:
      'Good follow up and attentive observation with clients. Interesting development features and prompt technical execution. Highly recommended!',
    verified: true,
  },
  {
    author: 'Aakash Kumar',
    roleOrCompany: 'Retail Entrepreneur',
    source: 'Google Review',
    quote:
      'Thanking Skenetic Digital for giving us the best website for our business. It is very useful, responsive, and perfect for our daily customer sales.',
    verified: true,
  },
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    question: 'What services does Skenetic Digital provide?',
    answer:
      'We offer a comprehensive range of digital and IT solutions including custom website development, Android app development, custom software engineering, CRM solutions, website maintenance, SEO, social media ads, social media management, billing software development, and retail POS software.',
  },
  {
    question: 'How long does it take to complete a project?',
    answer:
      'Project timelines vary based on requirements and complexity. A standard business website or landing page typically takes 7–15 days, while custom software or advanced mobile applications may take 30–60 days. We always provide a clear timeline and milestone schedule before we begin.',
  },
  {
    question: 'Do you provide ongoing support after project delivery?',
    answer:
      'Yes! We offer dedicated maintenance packages, security patches, regular backups, server monitoring, and continuous technical support to ensure your website or software continues running smoothly without interruptions.',
  },
  {
    question: 'What information do you need from clients to start a project?',
    answer:
      'To kick off a project, we typically review your business goals, target audience, preferred branding or design styles, content/logos (if available), and any specific features you need. Our team guides you step-by-step through the discovery process.',
  },
  {
    question: 'Can you build custom billing or Point of Sale (POS) software for my shop?',
    answer:
      'Yes, our specialized Retail POS and billing software is tailored for retail outlets, supermarkets, and boutiques with barcode scanning, automated receipt printing, tax calculations, and real-time inventory tracking.',
  },
];
