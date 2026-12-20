// All of the site's text, links and projects live in this file.

export const person = {
  name: "Sheraz Qamar",
  role: "full stack and AI/ML developer",
  photo: require("./assets/images/self.webp"),
  photoAlt: "Sheraz Qamar in a dark suit and mint tie",
};

export const intro = {
  text: "I’m Sheraz Qamar, full stack and AI/ML developer and co-founder of GenVision AI. Spin the orbit to explore my work, then pick a project to bring it on screen.",
};

// The topics in orbit. `headline` completes "I build … end to end".
export const topics = [
  { name: "AI", headline: "AI products" },
  { name: "Commerce", headline: "marketplaces" },
  { name: "Real time", headline: "real-time apps" },
  { name: "Cloud", headline: "cloud systems" },
  { name: "Outreach", headline: "outreach tools" },
  { name: "SaaS", headline: "SaaS platforms" },
  { name: "Web & CMS", headline: "fast websites" },
  { name: "Dashboards", headline: "dashboards" },
];

// The first project opens the site, and the order here is the order of the tour
// and of the work section. Every topic must be one of the names above; the first
// topic sets the headline. `crop: "left"` keeps the left side of a wide
// screenshot visible in the orbit's window.
export const projects = [
  {
    name: "Thaylo",
    image: require("./assets/images/thaylo.webp"),
    topics: ["AI"],
    description: "Mastery-based learning platform with personalized AI instructors and a parent dashboard.",
    link: "https://thaylo.turquoisesolution.com/",
    crop: "left",
  },
  {
    name: "AutoGemzGo",
    image: require("./assets/images/autogemzgo.webp"),
    topics: ["Commerce", "Real time"],
    description: "Real-time car auctions: buy, sell and bid with advanced search and zero commission.",
    link: "https://www.autogemzgo.com/",
    crop: "left",
  },
  {
    name: "Leadgram",
    image: require("./assets/images/leadgram.webp"),
    topics: ["AI", "Cloud", "Outreach"],
    description: "B2B lead generation using OpenAI and AWS Lambda for scraping and prospect filtering.",
    link: "https://leadgram.ai/",
  },
  {
    name: "DMTracker",
    image: require("./assets/images/dmtracker.webp"),
    topics: ["Real time", "Outreach"],
    description: "Real-time analytics and monitoring for social media outreach campaigns.",
    link: "https://dmtracker.ai/",
  },
  {
    name: "Luxuri",
    image: require("./assets/images/luxuri.webp"),
    topics: ["Commerce"],
    description: "Exotic car, yacht and real estate rentals with a multi-asset booking engine.",
    link: "https://luxuri.com/",
  },
  {
    name: "di-workspace",
    image: require("./assets/images/di-workspace.webp"),
    topics: ["SaaS"],
    description: "Multi-tenant workforce management with role-based access and Stripe billing.",
    link: "https://di-workspace.com/",
  },
  {
    name: "AWS Leadfinder",
    image: require("./assets/images/aws-leadfinder.webp"),
    topics: ["Cloud", "Outreach"],
    description: "Serverless lead extraction on AWS Lambda and EventBridge.",
  },
  {
    name: "Muyasr",
    image: require("./assets/images/muyasr.webp"),
    topics: ["Commerce", "Real time"],
    description: "Raw materials marketplace with bulk orders, vendors and live inventory.",
    link: "https://muyasr.vercel.app/",
  },
  {
    name: "NFT Marketplace",
    image: require("./assets/images/nft-marketplace.webp"),
    topics: ["Commerce"],
    description: "Minting and trading with wallet integration and smart contracts.",
    link: "https://nft-marketplace.hashmakersol.net/",
  },
  {
    name: "AutoIGDM",
    image: require("./assets/images/autoigdm.webp"),
    topics: ["Outreach"],
    description: "Automated Instagram DM sequences and audience targeting.",
    link: "https://www.autoigdm.com/pro",
  },
  {
    name: "Resumer",
    image: require("./assets/images/resumer.webp"),
    topics: ["SaaS"],
    description: "Resume builder with real-time editing and automated PDF export.",
    link: "https://resumer-stage.vercel.app/",
    crop: "left",
  },
  {
    name: "Logomoto",
    image: require("./assets/images/logomoto.webp"),
    topics: ["Web & CMS"],
    description: "Fast, SEO-focused Next.js site with a headless Strapi CMS.",
    link: "https://logomoto.netlify.app/",
    crop: "left",
  },
  {
    name: "Muyasr Admin",
    image: require("./assets/images/muyasr-admin.webp"),
    topics: ["Dashboards"],
    description: "Users, product catalogs and sales analytics for the Muyasr platform.",
    link: "https://muyasr-admin.vercel.app/",
  },
  {
    name: "Woodendoor",
    image: require("./assets/images/woodendoor.webp"),
    topics: ["Dashboards"],
    description: "Fleet, agent and booking oversight behind Luxuri.",
    link: "https://woodendoorpm.com/",
  },
  {
    name: "Raven Games",
    image: require("./assets/images/raven-games.webp"),
    topics: ["Dashboards"],
    description: "In-game assets, ad placements and studio resources in one admin.",
    link: "https://raven-dashboard.vercel.app/",
  },
  {
    name: "HMS Marketing",
    image: require("./assets/images/hms-marketing.webp"),
    topics: ["Outreach"],
    description: "Email campaign sequences, lead management and conversion tracking.",
    link: "https://hms-marketing-pro.vercel.app/",
  },
];

// The five layers that come apart on scroll, top to bottom.
// Each one's drawing is in components/build/drawings.js, in the same order.
export const layers = [
  { name: "Interface", text: "Responsive, fast-loading screens in React, Next.js and Tailwind." },
  { name: "API and payments", text: "Node.js and Express services, third-party APIs, Stripe and PayPal." },
  { name: "Intelligence", text: "OpenAI integrated where it automates real work for your users." },
  { name: "Data", text: "SQL and NoSQL, Firebase and Supabase, modelled to scale." },
  { name: "Cloud", text: "AWS hosting and Docker containers, deployed the same way every time." },
];

export const about = {
  title: "One partner from first screen to deployment",
  paragraphs: [
    "As a full stack and AI/ML developer and co-founder of GenVision AI, I build dynamic, scalable products that help businesses thrive online.",
    "I work across front end and back end, so the interface, the data and the infrastructure are designed together. My goal is to simplify complex challenges and be a reliable partner throughout.",
  ],
  link: { label: "Visit GenVision AI", url: "https://www.genvision-ai.com/" },
};

export const contact = {
  title: "Tell me what you’re building",
  email: "sheraz.connects@gmail.com",
  links: [
    { label: "WhatsApp", url: "https://wa.me/923021848158" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/sheraz-qamar-farooqi-570592147/" },
    { label: "GitHub", url: "https://github.com/SherazQamar" },
    { label: "Upwork", url: "https://www.upwork.com/freelancers/~0108ff2e51944b7993?viewMode=1" },
  ],
};
