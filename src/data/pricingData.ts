export interface WebsitePackage {
  id: string;
  name: string;
  price: string;
  renewalNote: string;
  tagline: string;
  badge?: string;
  highlighted?: boolean;
  isPremium?: boolean;
  includes: string[];
  additionalFeatures: string[];
}

export interface AmcPackage {
  id: string;
  name: string;
  price: string;
  period: string;
  bestFor: string;
  badge?: string;
  highlighted?: boolean;
  isPremium?: boolean;
  features: string[];
}

export interface AmcAddOn {
  name: string;
  price: string;
  description: string;
}

export interface SeoPackage {
  id: string;
  name: string;
  price: string;
  tagline: string;
  badge?: string;
  highlighted?: boolean;
  isPremium?: boolean;
  features: string[];
}

export interface BudgetAllocationItem {
  label: string;
  amount: string;
  detail?: string;
}

export interface DigitalMarketingPackage {
  id: string;
  name: string;
  price: string;
  tagline: string;
  badge?: string;
  highlighted?: boolean;
  isPremium?: boolean;
  features: string[];
  budgetAllocation?: BudgetAllocationItem[];
}

export interface AppDevPackage {
  id: string;
  name: string;
  subtitle: string;
  priceRange: string;
  bestFor: string;
  badge?: string;
  highlighted?: boolean;
  isPremium?: boolean;
  features: string[];
}

export interface CrmPackage {
  id: 'starter' | 'growth' | 'enterprise';
  name: string;
  userLimit: string;
  defaultUsers: string;
  setupFee: string;
  monthlyPrice: string;
  annualPrice: string;
  badge?: string;
  recommended?: boolean;
  isEnterprise?: boolean;
  buttonLabel: string;
  features: string[];
}

export const WHATSAPP_NUMBER = '919080917850';

export function buildWhatsAppEnquiryUrl(
  service: string,
  packageName?: string,
  customerDetails?: {
    name?: string;
    businessName?: string;
    phone?: string;
    email?: string;
    billingPreference?: string;
    setupFee?: string;
    subscriptionAmount?: string;
    usersCount?: string;
    message?: string;
  }
): string {
  const lines = [
    'Hello Skenetic Digital!',
    packageName
      ? `I am interested in *${service}* – *${packageName}*.`
      : `I would like to enquire about *${service}*.`,
  ];

  if (customerDetails?.billingPreference) {
    lines.push(`Billing Preference: ${customerDetails.billingPreference}`);
  }
  if (customerDetails?.setupFee) {
    lines.push(`One-Time Setup Fee: ${customerDetails.setupFee}`);
  }
  if (customerDetails?.subscriptionAmount) {
    lines.push(`Subscription Amount: ${customerDetails.subscriptionAmount}`);
  }
  if (customerDetails?.usersCount) {
    lines.push(`Number of Users: ${customerDetails.usersCount}`);
  }
  if (customerDetails?.name) lines.push(`Name: ${customerDetails.name}`);
  if (customerDetails?.businessName) lines.push(`Business Name: ${customerDetails.businessName}`);
  if (customerDetails?.phone) lines.push(`Phone: ${customerDetails.phone}`);
  if (customerDetails?.email) lines.push(`Email: ${customerDetails.email}`);
  if (customerDetails?.message) lines.push(`Requirements: ${customerDetails.message}`);

  lines.push('Please share more details.');
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export const WEBSITE_DEV_PACKAGES: WebsitePackage[] = [
  {
    id: 'web-landing',
    name: 'Landing Page Website',
    price: '₹10,000',
    renewalNote: 'Domain + Server + Hosting – ₹3,000/year',
    tagline: 'Ideal for startups, professionals, and service showcases',
    includes: [
      '4 Custom-designed pages (Home, About, Services, Contact)',
      'Responsive design (Mobile, Tablet, Desktop)',
      'WhatsApp integration',
      'Business email setup',
      'Free logo creation (2 design options)',
      'Domain + Server + Hosting – ₹3,000/year',
    ],
    additionalFeatures: [
      'SEO-friendly structure',
      'Google Maps integration',
      'Contact form with email notifications',
      'Social media links integration',
      '1 Week Free Maintenance Support',
    ],
  },
  {
    id: 'web-business',
    name: 'Business Website',
    price: '₹20,000',
    renewalNote: 'Domain + Server + Hosting – ₹3,000/year',
    tagline: 'Built for growing businesses needing full content control',
    badge: 'Most Popular',
    highlighted: true,
    includes: [
      'Minimum 8 dynamic pages',
      'Home, About, Services, Gallery, Blog, Testimonials, Contact and additional relevant pages',
      'Responsive design',
      'WhatsApp integration',
      'Business email setup',
      'Free logo creation (4 design options)',
      'Domain + Server + Hosting – ₹3,000/year',
    ],
    additionalFeatures: [
      'Admin panel for content updates',
      'Basic SEO optimization (Meta tags, Keywords, Sitemap)',
      'Image and Video Gallery',
      'Social Media Links integration',
      '15 Days Free Maintenance Support',
    ],
  },
  {
    id: 'web-ecommerce',
    name: 'E-Commerce Website',
    price: '₹25,000',
    renewalNote: 'Domain + Server + Hosting – ₹3,000/year',
    tagline: 'Complete online store with payments, inventory & order automation',
    badge: 'Premium Option',
    isPremium: true,
    includes: [
      'Up to 10 product/category pages',
      'Secure Payment Gateway Integration (Razorpay, Paytm, etc.)',
      'Product Management System (Add/Edit/Delete Products)',
      'Order and Inventory Management',
      'WhatsApp Chat Integration',
      'Business Email Setup',
      'Free Logo Creation (8 design options)',
      'Domain + Server + Hosting – ₹3,000/year',
    ],
    additionalFeatures: [
      'Coupon and Discount Code System',
      'Customer Account Dashboard',
      'Shipping and Delivery Management',
      'Email Notifications for Orders',
      'Google Merchant Integration',
      'SEO and Analytics Setup',
      '30 Days Free Maintenance Support',
    ],
  },
];

export const WEBSITE_COMPARISON_ROWS = [
  { feature: 'Number of Pages', landing: '4 Custom Pages', business: 'Min. 8 Dynamic Pages', ecommerce: 'Up to 10 Product/Category Pages' },
  { feature: 'Responsive Design (Mobile / Tablet / Desktop)', landing: 'Included', business: 'Included', ecommerce: 'Included' },
  { feature: 'WhatsApp Integration', landing: 'Included', business: 'Included', ecommerce: 'WhatsApp Chat Integration' },
  { feature: 'Business Email Setup', landing: 'Included', business: 'Included', ecommerce: 'Included' },
  { feature: 'Free Logo Creation', landing: '2 Design Options', business: '4 Design Options', ecommerce: '8 Design Options' },
  { feature: 'Domain + Server + Hosting', landing: '₹3,000 / year', business: '₹3,000 / year', ecommerce: '₹3,000 / year' },
  { feature: 'Admin Panel / Product Management', landing: '—', business: 'Content Admin Panel', ecommerce: 'Full Product & Order CMS' },
  { feature: 'Payment Gateway (Razorpay, Paytm, etc.)', landing: '—', business: '—', ecommerce: 'Included' },
  { feature: 'Coupons, Customer Dashboard & Shipping', landing: '—', business: '—', ecommerce: 'Included' },
  { feature: 'SEO & Google Integrations', landing: 'SEO Structure + Maps', business: 'Basic SEO + Sitemap', ecommerce: 'SEO + Analytics + Google Merchant' },
  { feature: 'Free Maintenance Support', landing: '1 Week', business: '15 Days', ecommerce: '30 Days' },
];

export const AMC_PACKAGES: AmcPackage[] = [
  {
    id: 'amc-basic',
    name: 'Basic AMC',
    price: '₹5,999',
    period: '/ Year',
    bestFor: 'Small websites, portfolios and landing pages.',
    features: [
      'Website monitoring',
      'Security updates',
      'Plugin and theme updates',
      'Monthly backup',
      'Email support',
    ],
  },
  {
    id: 'amc-standard',
    name: 'Standard AMC',
    price: '₹11,999',
    period: '/ Year',
    bestFor: 'Business websites and service websites.',
    badge: 'Most Popular',
    highlighted: true,
    features: [
      'Everything in Basic AMC',
      'Content updates (up to 5/month)',
      'Speed optimization',
      'Malware protection',
      'Email and WhatsApp support',
    ],
  },
  {
    id: 'amc-premium',
    name: 'Premium AMC',
    price: '₹18,999',
    period: '/ Year',
    bestFor: 'E-commerce and high-traffic websites.',
    badge: 'Premium Protection',
    isPremium: true,
    features: [
      'Everything in Standard AMC',
      'Unlimited minor content updates',
      'Weekly backups',
      'Priority support',
      'Dedicated account manager',
      'Uptime monitoring',
    ],
  },
];

export const AMC_ADDONS: AmcAddOn[] = [
  {
    name: 'Extra Content Update',
    price: '₹500 / update',
    description: 'Additional page edits, text revisions, banner swaps, or new uploads outside your plan quota.',
  },
  {
    name: 'Emergency Bug Fix',
    price: '₹1,000 / issue',
    description: 'Rapid diagnosis and resolution for urgent layout, plugin, checkout, or script issues.',
  },
  {
    name: 'Website Redesign Support',
    price: 'Starts at ₹3,000',
    description: 'Visual refresh, section redesigns, or UX improvements tailored to your brand.',
  },
  {
    name: 'SEO Maintenance',
    price: '₹2,000 / month',
    description: 'Ongoing meta updates, broken link checks, Search Console monitoring, and technical health.',
  },
];

export const AMC_WHAT_WE_MAINTAIN = [
  'WordPress Websites',
  'Business and Corporate Websites',
  'E-Commerce Stores',
  'Landing Pages',
  'Blogs and Portfolios',
];

export const AMC_WHY_CHOOSE = [
  { title: 'Affordable Pricing', desc: 'Predictable annual plans designed for Indian businesses of every scale.' },
  { title: 'Fast Response Time', desc: 'Prompt issue resolution so your site stays online and responsive.' },
  { title: 'Professional Support Team', desc: 'Experienced developers managing updates, backups, and security.' },
  { title: 'Transparent Service', desc: 'Clear deliverables and straightforward communication at every step.' },
  { title: 'No Hidden Charges', desc: 'Upfront pricing for every AMC plan and optional add-on service.' },
];

export const SEO_PACKAGES: SeoPackage[] = [
  {
    id: 'seo-starter',
    name: 'SEO Starter',
    price: '₹10,000',
    tagline: 'Essential foundation for local visibility and search readiness',
    features: [
      'Website SEO Audit',
      'Keyword Research',
      'On-Page SEO',
      'Meta Title and Description Optimization',
      'Image Optimization',
      'Google Search Console Setup',
      'Basic SEO Report',
    ],
  },
  {
    id: 'seo-growth',
    name: 'SEO Growth',
    price: '₹25,000',
    tagline: 'Comprehensive organic growth for competitive business niches',
    badge: 'Most Popular',
    highlighted: true,
    features: [
      'Everything in Starter',
      'Advanced Keyword Research',
      'Technical SEO Optimization',
      'Competitor Analysis',
      'Content Optimization',
      'Internal Linking',
      'Local SEO Optimization',
      'Monthly Performance Report',
    ],
  },
  {
    id: 'seo-premium',
    name: 'SEO Premium',
    price: '₹40,000',
    tagline: 'Full-scale organic strategy for high-growth brands & e-commerce',
    badge: 'Premium',
    isPremium: true,
    features: [
      'Everything in Growth',
      'Advanced Technical SEO',
      'Advanced Competitor Analysis',
      'High-priority Keyword Optimization',
      'Content Strategy',
      'Local and Advanced SEO',
      'Backlink Strategy',
      'Performance Monitoring',
      'Detailed SEO Reports',
    ],
  },
];

export const DIGITAL_MARKETING_PACKAGES: DigitalMarketingPackage[] = [
  {
    id: 'dm-basic',
    name: 'Basic Package',
    price: '₹10,200',
    tagline: 'Best for small businesses & startups',
    features: [
      '4 Reels / Videos',
      '4 Creative Posters',
      'Paid Promotion Setup & Management',
      'Basic content planning',
      'Instagram & Facebook optimization',
    ],
    budgetAllocation: [
      { label: 'Social media Posts', amount: '₹1,200', detail: '₹300 per design × 4' },
      { label: 'Social media Reels', amount: '₹2,000', detail: '₹500 per design × 4' },
      { label: 'Paid promotion', amount: '₹4,000' },
      { label: 'Consultation', amount: '₹3,000' },
    ],
  },
  {
    id: 'dm-smart',
    name: 'Smart Package',
    price: '₹15,900',
    tagline: 'Ideal for growing brands',
    badge: 'Most Popular',
    highlighted: true,
    features: [
      '6 Reels / Videos',
      '8 Creative Posters',
      'Paid Promotion Setup & Management',
      'Content calendar planning',
      'Audience targeting & insights',
      'Better reach & engagement strategy',
    ],
    budgetAllocation: [
      { label: 'Social media Posts', amount: '₹2,400', detail: '₹300 per design × 8' },
      { label: 'Social media Reels', amount: '₹3,000', detail: '₹500 per design × 6' },
      { label: 'Paid promotion', amount: '₹7,000' },
      { label: 'Consultation', amount: '₹3,500' },
    ],
  },
  {
    id: 'dm-pro',
    name: 'Pro Package',
    price: '₹25,600',
    tagline: 'For brands aiming fast growth & strong presence',
    badge: 'Premium Growth',
    isPremium: true,
    features: [
      '8 Reels / Videos',
      '12 Premium Posters',
      'Paid Promotion Setup & Management',
      'Advanced content strategy',
      'High-reach ad targeting',
      'Performance monitoring & optimization',
      'Brand-focused creatives',
    ],
    budgetAllocation: [
      { label: 'Social media Posts', amount: '₹3,600', detail: '₹300 per design × 12' },
      { label: 'Social media Reels', amount: '₹4,000', detail: '₹500 per design × 8' },
      { label: 'Paid promotion', amount: '₹12,000' },
      { label: 'Consultation', amount: '₹6,000' },
    ],
  },
];

export const SOCIAL_MEDIA_MANAGEMENT_PACKAGES: DigitalMarketingPackage[] = [
  {
    id: 'smm-basic',
    name: 'Basic Package',
    price: '₹10,200',
    tagline: 'Best for small businesses & startups',
    features: [
      'Social Media Account Management (2 platforms)',
      'Monthly Content Calendar',
      '8 Creative Post Designs',
      '4 Reels / Story Content',
      'Caption and Hashtag Research',
      'Content Scheduling and Publishing',
      'Monthly Performance Report',
    ],
  },
  {
    id: 'smm-smart',
    name: 'Smart Package',
    price: '₹15,900',
    tagline: 'Ideal for growing brands',
    badge: 'Most Popular',
    highlighted: true,
    features: [
      'Social Media Account Management (3 platforms)',
      'Monthly Content Calendar',
      '12 Creative Post Designs',
      '6 Reels and Story Content',
      'Caption and Hashtag Research',
      'Content Scheduling and Publishing',
      'Audience Engagement (Comments & Messages)',
      'Monthly Performance Report',
    ],
  },
  {
    id: 'smm-pro',
    name: 'Pro Package',
    price: '₹25,600',
    tagline: 'For brands aiming fast growth & strong presence',
    badge: 'Premium Growth',
    isPremium: true,
    features: [
      'Social Media Account Management (4 platforms)',
      'Monthly Content Calendar & Strategy',
      '20 Premium Creative Post Designs',
      '10 Reels and Daily Story Content',
      'Advanced Caption and Hashtag Research',
      'Content Scheduling and Publishing',
      'Daily Audience Engagement & Community Management',
      'Detailed Monthly Performance Reports',
    ],
  },
];

export const APP_DEV_PACKAGES: AppDevPackage[] = [
  {
    id: 'app-starter',
    name: 'Starter Package',
    subtitle: 'Basic App Development',
    priceRange: '₹25,000 – ₹40,000',
    bestFor: 'For small businesses and startups.',
    features: [
      'Android application',
      'Basic UI/UX design',
      'Login and Registration',
      'Home page and service/product listing',
      'Contact and Enquiry Form',
      'Basic Admin Panel',
      'API Integration',
      'Basic Testing',
    ],
  },
  {
    id: 'app-professional',
    name: 'Professional Package',
    subtitle: 'Most Recommended',
    priceRange: '₹50,000 – ₹85,000',
    bestFor: 'For growing businesses.',
    badge: 'Most Recommended',
    highlighted: true,
    features: [
      'Android application',
      'Modern UI/UX design',
      'Login / Register',
      'User Profile Management',
      'Push Notifications',
      'Database Integration',
      'Admin Dashboard',
      'Payment Gateway Integration',
      'API Integration',
      'Testing and Deployment',
    ],
  },
  {
    id: 'app-premium',
    name: 'Premium Package',
    subtitle: 'Advanced App Development',
    priceRange: '₹1,00,000 – ₹2,00,000+',
    bestFor: 'For enterprises and complex applications.',
    badge: 'Enterprise',
    isPremium: true,
    features: [
      'Android and iOS Application',
      'Premium UI/UX Design',
      'User and Admin Management',
      'Advanced Dashboard',
      'Online Payment Integration',
      'Real-time Notifications',
      'Live Tracking (if required)',
      'Advanced Database Management',
      'Third-party API Integration',
      'Security and Performance Testing',
      'Deployment and Launch Support',
    ],
  },
];

export const CRM_PACKAGES: CrmPackage[] = [
  {
    id: 'starter',
    name: 'Starter Plan',
    userLimit: 'Up to 3 Users',
    defaultUsers: 'Up to 3 Users',
    setupFee: '₹15,000',
    monthlyPrice: '₹1,000/month',
    annualPrice: '₹12,000/year',
    buttonLabel: 'Choose Starter Plan',
    features: [
      'Lead and Contact Management',
      'Follow-up Reminders and Alerts',
      'Basic Email Sync',
      'Standard Reports',
      'Email and Phone Support',
    ],
  },
  {
    id: 'growth',
    name: 'Growth Plan',
    userLimit: 'Up to 10 Users',
    defaultUsers: 'Up to 10 Users',
    setupFee: '₹15,000',
    monthlyPrice: '₹2,500/month',
    annualPrice: '₹30,000/year',
    badge: 'Recommended',
    recommended: true,
    buttonLabel: 'Choose Growth Plan',
    features: [
      'Lead and Contact Management',
      'Follow-up Reminders and Alerts',
      'Email Integration',
      'WhatsApp Templates',
      'Advanced Analytics',
      'Email and WhatsApp Integration',
      'Priority Support',
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise Plan',
    userLimit: 'Up to 25 Users',
    defaultUsers: 'Up to 25 Users',
    setupFee: '₹15,000',
    monthlyPrice: '₹5,000/month',
    annualPrice: '₹60,000/year',
    badge: 'Full Omnichannel',
    isEnterprise: true,
    buttonLabel: 'Choose Enterprise Plan',
    features: [
      'Lead and Contact Management',
      'Follow-up Reminders and Alerts',
      'Full Omnichannel Automation',
      'Email and WhatsApp Integration',
      'Custom Dashboards',
      'Advanced Analytics',
      'Dedicated Account Manager',
    ],
  },
];

export const CRM_COMPARISON_ROWS = [
  { feature: 'User Limit', starter: 'Up to 3', growth: 'Up to 10', enterprise: 'Up to 25' },
  { feature: 'One-Time Setup', starter: '₹15,000', growth: '₹15,000', enterprise: '₹15,000' },
  { feature: 'Monthly Plan', starter: '₹1,000', growth: '₹2,500', enterprise: '₹5,000' },
  { feature: 'Annual Plan', starter: '₹12,000', growth: '₹30,000', enterprise: '₹60,000' },
  { feature: 'Lead Management', starter: 'Included', growth: 'Included', enterprise: 'Included' },
  { feature: 'Follow-up Reminders', starter: 'Included', growth: 'Included', enterprise: 'Included' },
  { feature: 'Email Integration', starter: 'Basic Email Sync', growth: 'Email Integration', enterprise: 'Full Omnichannel' },
  { feature: 'WhatsApp Integration', starter: 'Not Included', growth: 'WhatsApp Templates', enterprise: 'Full Omnichannel' },
  { feature: 'Reports', starter: 'Standard Reports', growth: 'Advanced Analytics', enterprise: 'Custom Dashboards' },
  { feature: 'Support', starter: 'Email & Phone', growth: 'Priority Support', enterprise: 'Dedicated Account Manager' },
];

export const CRM_SETUP_INCLUDES = [
  {
    title: 'Custom CRM Configuration',
    description:
      'Customize CRM fields, site enquiry pipelines, and modules to match your specific business workflow and sales stages.',
  },
  {
    title: 'Data Import',
    description:
      'Import existing client, contractor, and lead contact information seamlessly from Excel and CSV files.',
  },
  {
    title: 'Team Onboarding and Training',
    description:
      'Provide two live training sessions for the business owner and staff to understand and use the CRM system effectively.',
  },
];

export const CRM_TERMS = [
  {
    title: 'Payment Terms',
    description:
      '100% of the one-time setup fee (₹15,000) plus the selected subscription plan must be paid in advance to begin the setup process.',
  },
  {
    title: 'Additional Users',
    description:
      'Additional users can be added anytime at ₹500 per user per month.',
  },
  {
    title: 'Delivery Timeline',
    description:
      'Complete CRM setup, configuration, and handover within 5–7 working days.',
  },
];

export const SERVICE_PACKAGE_OPTIONS: Record<string, string[]> = {
  'Website Development': [
    'Landing Page Website (₹10,000)',
    'Business Website (₹20,000)',
    'E-Commerce Website (₹25,000)',
    'Custom Website Requirement',
  ],
  'Website Maintenance (AMC)': [
    'Basic AMC (₹5,999 / Year)',
    'Standard AMC (₹11,999 / Year)',
    'Premium AMC (₹18,999 / Year)',
    'Add-On: Extra Content Update (₹500/update)',
    'Add-On: Emergency Bug Fix (₹1,000/issue)',
    'Add-On: Website Redesign Support (Starts at ₹3,000)',
    'Add-On: SEO Maintenance (₹2,000/month)',
  ],
  'SEO (Search Engine Optimization)': [
    'SEO Starter (₹10,000)',
    'SEO Growth (₹25,000)',
    'SEO Premium (₹40,000)',
    'Custom SEO Plan',
  ],
  'Social Media Ads': [
    'Basic Package (₹10,200)',
    'Smart Package (₹15,900)',
    'Pro Package (₹25,600)',
    'Custom Digital Marketing Plan',
  ],
  'Social Media Management': [
    'Basic Package (₹10,200)',
    'Smart Package (₹15,900)',
    'Pro Package (₹25,600)',
    'Custom Social Media Plan',
  ],
  'Android App Development': [
    'Starter Package – Basic App (₹25,000 – ₹40,000)',
    'Professional Package – Most Recommended (₹50,000 – ₹85,000)',
    'Premium Package – Advanced App (₹1,00,000 – ₹2,00,000+)',
    'Custom App Requirement',
  ],
  'Software Development': [
    'Custom Software Development',
    'Enterprise Web Application',
    'Automation & Dashboard Solution',
  ],
  'CRM Software': [
    'Starter Plan (Up to 3 Users)',
    'Growth Plan (Up to 10 Users)',
    'Enterprise Plan (Up to 25 Users)',
    'CRM Live Demo Request',
  ],
  'Retail POS Software': [
    'Single Store Retail POS',
    'Multi-Branch Retail POS',
    'POS Demo Request',
  ],
  'General Consultation': [
    'Free Consultation / General Enquiry',
  ],
};
