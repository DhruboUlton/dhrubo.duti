/**
 * DHRUBO DUTI BISWAS — PORTFOLIO DATA STORE
 * Centralized Data Model & Storage Synchronization
 */

(function (root, factory) {
  if (typeof define === 'function' && define.amd) {
    define([], factory);
  } else if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.PortfolioStore = factory();
  }
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const STORAGE_KEY = 'dhrubo_portfolio_v2_data';
  const NOTES_KEY = 'dhrubo_cv_notes';

  // Verified CV Default Data
  const DEFAULT_DATA = {
    hero: {
      name: "DHRUBO DUTI BISWAS",
      role1: "Marketing Strategist",
      role2: "AI Prompt Expert | Economics",
      headlineLead: "I TURN",
      headlineMid: "MARKETING",
      headlineMid2: "INTO",
      headlineItalic: "MEASURABLE",
      headlineEnd: "GROWTH.",
      intro: "Performance-driven digital marketing strategist with experience across paid advertising, SEO, content, conversion strategy, and AI-assisted marketing.",
      email: "official@dhruboduti.com",
      phone: "+880 1909 000400",
      linkedin: "https://linkedin.com/in/dhrubodutibiswas",
      location: "Khulna / Dhaka, Bangladesh",
      metrics: [
        { value: "300+", label: "Campaigns Managed" },
        { value: "$70K+", label: "Ad Spend Managed" },
        { value: "30+", label: "Brand Clients" },
        { value: "5+", label: "Years SEO & Content" }
      ]
    },
    profile: {
      heading: "WHO IS DHRUBO?",
      subheading: "BACKGROUND & PHILOSOPHY",
      paragraphs: [
        "I am a performance-driven digital marketing strategist with hands-on experience across paid advertising, search engine optimization, full-funnel conversion strategy, and AI prompt engineering.",
        "Currently pursuing a BSS in Economics at Khulna University, I approach marketing problems through an analytical, unit-economics lens. Rather than treating advertising as a subjective art, I focus on the structural dynamics of customer acquisition cost (CAC), audience cohorts, creative testing sprints, and measurable return on investment.",
        "My professional journey spans running performance marketing campaigns for clients across fashion, technology, and travel sectors, freelance marketing consulting on global platforms, campus leadership with multinational FMCG brands, and competitive writing and photography."
      ],
      pillars: [
        { number: "01", title: "Economics-Grounded Marketing", desc: "Applying principles of consumer choice, market analysis, and quantitative modeling to advertising spend." },
        { number: "02", title: "Multi-Platform Paid Advertising", desc: "Structuring scalable Meta Ads (Facebook/Instagram), Google Search, and audience retargeting architectures." },
        { number: "03", title: "AI & Prompt Engineering", desc: "Leveraging DeepSeek, Claude, and N8N workflow automations to accelerate market research and content iteration." },
        { number: "04", title: "Multidisciplinary Execution", desc: "Combining copy, visual photography, technical SEO audits, and leadership coordination under one profile." }
      ]
    },
    experience: [
      {
        id: "exp-1",
        index: "01",
        company: "OneDot ABM",
        role: "Founder & Lead Strategist",
        dates: "May 2023 – Present",
        desc: "Founded and directed performance marketing initiatives and Account-Based Marketing (ABM) strategies for e-commerce, B2B, and service clients.",
        bullets: [
          "Architected and executed full-funnel Meta Ads campaigns, overseeing campaign structure, audience segmentation, and budget allocation.",
          "Scaled AutoNex Technology from test budgets to BDT 343,000+ in revenue in 28 days on ~$27 spend, securing 308 confirmed purchase orders.",
          "Built and deployed conversion-focused landing page frameworks, direct-response copy, and creative testing workflows."
        ]
      },
      {
        id: "exp-2",
        index: "02",
        company: "Fiverr",
        role: "Freelance Digital Marketing Specialist",
        dates: "May 2020 – Present",
        desc: "Delivering paid advertising setup, SEO audits, and content strategies for international clients across e-commerce, professional services, and niche brands.",
        bullets: [
          "Provided Meta Ads setup, pixel/CAPI tracking configuration, and campaign troubleshooting for international businesses.",
          "Conducted comprehensive technical SEO audits, keyword research, on-page optimization, and direct-response copywriting.",
          "Maintained a 5-star service rating and long-term relationships with clients across North America, Europe, and Asia."
        ]
      },
      {
        id: "exp-3",
        index: "03",
        company: "Arla Foods Bangladesh Ltd.",
        role: "Campus Ambassador",
        dates: "May 2025 – April 2026",
        desc: "Selected to represent Arla Foods and its dairy portfolio on university campus, coordinating brand activations and consumer engagement.",
        bullets: [
          "Led on-ground youth marketing activations, product sampling campaigns, and brand awareness initiatives among university students.",
          "Served as the primary liaison between corporate brand management and the campus demographic.",
          "Collected and reported direct consumer feedback and market sentiment to regional marketing leadership."
        ]
      },
      {
        id: "exp-4",
        index: "04",
        company: "Khulna University Career Club",
        role: "Administrative Secretary",
        dates: "Apr 2024 – Nov 2025",
        desc: "Elected to executive leadership, managing official club administration, institutional partnerships, and professional career development programs.",
        bullets: [
          "Coordinated career seminars, corporate networking events, skill workshops, and recruitment drives for students across all departments.",
          "Managed official documentation, executive correspondence, inter-departmental scheduling, and operational budgets.",
          "Strengthened ties between university talent and corporate recruiters across Bangladesh."
        ]
      }
    ],
    work: [
      {
        id: "work-1",
        tag: "Performance Marketing · Meta Ads",
        title: "AUTONEX TECHNOLOGY",
        desc: "Direct-response Meta Ads campaign executed for automotive accessories and electronics e-commerce, demonstrating high return on capital through structured audience testing and conversion optimization.",
        scope: "Campaign restructuring, creative angle testing, pixel/CAPI event hygiene, checkout conversion rate optimization.",
        featured: true,
        metrics: [
          { val: "BDT 343K", label: "Revenue Generated" },
          { val: "≈ $27", label: "Ad Spend" },
          { val: "308", label: "Confirmed Orders" },
          { val: "28 Days", label: "Timeframe" }
        ]
      },
      {
        id: "work-2",
        tag: "Fashion & Apparel · Content Strategy",
        title: "JLX THE LABEL",
        desc: "Developed Instagram content strategy and pre-booking conversion architecture for a high-end luxury fashion brand competing in the United States market.",
        scope: "VIP waitlist pre-launch, visual creative testing, luxury brand positioning.",
        featured: false,
        metrics: [
          { val: "US Market", label: "Target Geography" },
          { val: "Pre-Booking", label: "Launch Strategy" }
        ]
      },
      {
        id: "work-3",
        tag: "B2B Growth · Destination Management",
        title: "MARHABA DMC",
        desc: "Engineered robust UTM tracking infrastructure, performed in-depth Meta Ads campaign audit, crafted SEO copywriting, and drafted a 6-phase B2B client acquisition proposal.",
        scope: "UTM tracking architecture, paid media audit, SEO copywriting, B2B partner proposal.",
        featured: false,
        metrics: [
          { val: "UTM Architecture", label: "Tracking Hygiene" },
          { val: "B2B Proposal", label: "6-Phase Acquisition" }
        ]
      }
    ],
    skills: [
      {
        id: "cat-1",
        code: "PAID-01",
        title: "Paid Advertising",
        tags: ["Meta Ads", "Facebook & Instagram Ads", "Google Ads", "Campaign Architecture", "Audience Segmentation", "A/B Testing", "ROAS Optimization", "Conversion Tracking"]
      },
      {
        id: "cat-2",
        code: "SEO-02",
        title: "SEO & Content",
        tags: ["SEO Copywriting", "Content Strategy", "On-Page SEO", "Keyword Research", "Blog Writing", "AI-Assisted Content Production"]
      },
      {
        id: "cat-3",
        code: "SOC-03",
        title: "Social Media",
        tags: ["Instagram Strategy", "Facebook Content", "LinkedIn Content", "Caption Strategy", "Pre-launch Campaign Architecture"]
      },
      {
        id: "cat-4",
        code: "DATA-04",
        title: "Analytics & Reporting",
        tags: ["Meta Ads Manager", "Campaign Auditing", "UTM Infrastructure", "GA4 Attribution", "Performance Reporting"]
      },
      {
        id: "cat-5",
        code: "DSGN-05",
        title: "Design & Production",
        tags: ["Canva Pro", "Adobe Express", "Ad Creative Development", "Brand Identity"]
      },
      {
        id: "cat-6",
        code: "TECH-06",
        title: "Tools & AI",
        tags: ["Microsoft Office", "Fiverr", "N8N", "DeepSeek", "Prompt Engineering"]
      },
      {
        id: "cat-7",
        code: "LEAD-07",
        title: "Leadership & Coordination",
        tags: ["Strategic Planning", "Team Leadership", "Client Communication", "Public Speaking", "Cross-functional Coordination"]
      }
    ],
    education: [
      {
        id: "edu-1",
        degree: "BSS in Economics",
        institution: "Khulna University, Bangladesh",
        duration: "Nov 2022 – Dec 2026 (Expected)",
        details: "Undergraduate program in Economics covering econometrics, quantitative methods, consumer theory, and developmental economics."
      },
      {
        id: "edu-2",
        degree: "HSC in Business Studies",
        institution: "Govt. Azam Khan Commerce College, Khulna",
        duration: "2018 – 2020",
        details: "Higher Secondary Certificate focused on business administration, accounting principles, and economics foundation."
      },
      {
        id: "edu-3",
        degree: "SSC in Science",
        institution: "Khulna Zilla School, Khulna",
        duration: "2010 – 2018",
        details: "Secondary School Certificate with science concentration at one of Bangladesh's premier historical academic institutions."
      }
    ],
    certifications: [
      { id: "cert-1", title: "Build Intelligent Agents Using DeepSeek & N8N", issuer: "Board Infinity | Coursera" },
      { id: "cert-2", title: "Sales Job Simulation", issuer: "PepsiCo | Forage" },
      { id: "cert-3", title: "Omnichannel Marketing Job Simulation", issuer: "Lululemon | Forage" },
      { id: "cert-4", title: "Investment Banking Job Simulation", issuer: "Bank of America | Forage" },
      { id: "cert-5", title: "Commercial Banking Job Simulation", issuer: "JPMorgan Chase | Forage" }
    ],
    awards: [
      {
        id: "award-1",
        title: "Champion",
        event: "Writeopia Content Writing Competition",
        desc: "Recognized for excellence in persuasive editorial composition and structured research storytelling."
      },
      {
        id: "award-2",
        title: "Runner-Up",
        event: "Impactors Hunt — Case Solving & Idea Generation",
        desc: "Competitive business case analysis, market problem diagnosis, and strategic execution framework."
      },
      {
        id: "award-3",
        title: "Top 15 Finalist",
        event: "Entrepreneurial Cognition Workshop",
        desc: "Selected among top student innovators for cognitive problem-solving and venture model design."
      }
    ],
    beyond: {
      photography: "4 years of dedicated professional photography experience, focusing on high-contrast composition, lighting, street portraiture, and visual framing that informs my creative ad direction.",
      languages: [
        { language: "Bengali", level: "Native" },
        { language: "English", level: "Professional Proficiency" }
      ],
      languageNote: "Fluent in verbal presentation, technical writing, executive reports, and cross-cultural client collaboration.",
      researchInterests: [
        { topic: "AI & Labour Markets", focus: "Restructuring" },
        { topic: "Financial Inclusion", focus: "Bangladesh" },
        { topic: "Development Economics", focus: "Applied Focus" }
      ]
    },
    contact: {
      lead: "Whether you are a recruiter, hiring manager, prospective client, academic collaborator, or professional contact, feel free to reach out directly.",
      email: "official@dhruboduti.com",
      phone: "+880 1909 000400",
      linkedin: "https://linkedin.com/in/dhrubodutibiswas",
      location: "Khulna / Dhaka, Bangladesh"
    }
  };

  class Store {
    constructor() {
      this.data = this.loadData();
    }

    loadData() {
      try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
          const parsed = JSON.parse(stored);
          return Object.assign({}, DEFAULT_DATA, parsed);
        }
      } catch (err) {
        console.warn('PortfolioStore load error, falling back to defaults:', err);
      }
      return JSON.parse(JSON.stringify(DEFAULT_DATA));
    }

    saveData(newData) {
      this.data = newData || this.data;
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(this.data));
        return true;
      } catch (err) {
        console.error('PortfolioStore save error:', err);
        return false;
      }
    }

    getData() {
      return this.data;
    }

    resetDefaults() {
      this.data = JSON.parse(JSON.stringify(DEFAULT_DATA));
      localStorage.removeItem(STORAGE_KEY);
      return this.data;
    }

    // Inquiries / Messages
    getNotes() {
      try {
        return JSON.parse(localStorage.getItem(NOTES_KEY) || '[]');
      } catch (err) {
        return [];
      }
    }

    deleteNote(index) {
      const notes = this.getNotes();
      notes.splice(index, 1);
      localStorage.setItem(NOTES_KEY, JSON.stringify(notes));
      return notes;
    }

    clearAllNotes() {
      localStorage.removeItem(NOTES_KEY);
      return [];
    }
  }

  return new Store();
}));
