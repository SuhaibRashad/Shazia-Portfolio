import { Project, ExperienceItem, EducationItem, AwardItem, SkillCategory } from '../types';

export const PERSONAL_INFO = {
  name: "Shazia Sulthana",
  tagline: "Marketing, Content Strategy & HR Professional",
  subheading: "Synthesizing analytical insights with creative design & content execution to build high-impact brand campaigns and seamless organizational operations.",
  location: "Vijaynagar, Bangalore 560023, India",
  email: "sulthanashazia475@gmail.com",
  phone: "+91 7975012313",
  linkedin: "https://www.linkedin.com/in/shazia-sulthana-5bb26b300/",
  availability: "Open for Full-time Roles & Strategic Collaborations",
  summary: "A motivated, detail-oriented professional with a strong foundation in digital marketing, content strategy, human resources, and client relations. Proven ability to synthesize analytical insights with creative strategy to execute impactful marketing campaigns, streamline recruitment operations, and drive business growth.",
  languages: [
    { name: "English", level: "Professional Working Proficiency" },
    { name: "Hindi", level: "Fluent" },
    { name: "Kannada", level: "Native / Fluent" },
    { name: "Tamil", level: "Conversational" }
  ],
  interests: [
    { title: "Content Creation", icon: "Sparkles", desc: "Digital storytelling & editorial direction" },
    { title: "Photography", icon: "Camera", desc: "Editorial portraits, street & product shoots" },
    { title: "Photo & Video Editing", icon: "Video", desc: "Visual color grading, reels & social cutdowns" },
    { title: "Embroidery & Crafts", icon: "Scissors", desc: "Handcrafted design & tactile precision" },
    { title: "Travel & Exploration", icon: "Compass", desc: "Cultural immersion & global trend spotting" }
  ]
};

export const PROJECTS_DATA: Project[] = [
  {
    id: "global-quest-talent-flow",
    title: "Global Quest — Omnichannel Talent Outreach & Employer Brand Revamp",
    subtitle: "End-to-end recruitment funnel redesign, telecalling scripts & targeted candidate email workflows",
    category: "HR & Talent Ops",
    coverGradient: "from-emerald-950/80 via-zinc-900 to-zinc-950",
    accentColor: "#10b981",
    summary: "Spearheaded candidate outreach campaigns across digital channels, engineered multi-touch email workflows, and maintained centralized HR databases to drastically boost interview response rates and visibility for key organizational hiring drives.",
    timeline: "Dec 2023 – Apr 2024",
    role: "HR & Social Media Lead Intern",
    clientOrOrg: "Global Quest Technologies",
    impactMetrics: [
      { label: "Candidate Response", value: "+142%", sublabel: "via tailored email sequences" },
      { label: "Onboarding Speed", value: "35% Faster", sublabel: "centralized database automation" },
      { label: "Social Campaign Reach", value: "48K+", sublabel: "across professional networks" },
      { label: "Recognition", value: "Best Intern Award", sublabel: "Top performance & initiative" }
    ],
    challenge: "Global Quest faced bottlenecks in candidate sourcing response times and disjointed social hiring communication, leading to candidate drop-offs during initial outreach stages.",
    solution: "Developed structured telecalling blueprints and automated 3-stage email nurturing cadences. Integrated social media job promotions with unified tracking sheets, standardizing interview coordination and new-hire onboarding touchpoints.",
    deliverables: [
      "Candidate Outreach Playbook & Telecalling Framework",
      "Automated 3-Stage Follow-up Email Templates",
      "Centralized Candidate Relationship Database (Excel / ATS)",
      "Social Media Hiring Creatives & Campaign Banners"
    ],
    keyTools: ["Targeted Email Workflows", "HR Database Systems", "Content Strategy", "Strategic Communication", "Advanced MS Excel"],
    featuresOrHighlights: [
      "Customized personalized communication workflows according to role seniority and domain.",
      "Established daily candidate pipeline tracking with real-time status visibility.",
      "Coordinated cross-functional interviews with technical hiring managers seamlessly.",
      "Designed compelling visual social banners for open developer and management positions."
    ],
    visuals: [
      {
        title: "Candidate Engagement Journey",
        description: "Visual mapping of initial telecall touchpoints through multi-tier follow-up emails.",
        type: "workflow"
      },
      {
        title: "HR Database Schema & Tracking Sheet",
        description: "Clean data architecture structuring candidate status, interview feedback, and onboarding metrics.",
        type: "analytics"
      }
    ],
    testimonialOrQuote: {
      quote: "Shazia showed exceptional initiative, leadership, and precision in revamping our candidate outreach pipelines.",
      author: "Talent Acquisition Team",
      designation: "Global Quest Technologies"
    }
  },
  {
    id: "madar-associates-tax-portal",
    title: "Madar & Associates — Client Advisory & Tax Compliance Data Hub",
    subtitle: "Secure financial record gathering, GST filing workflows, and compliance reporting with Advanced MS Excel",
    category: "Digital Marketing & SEO",
    coverGradient: "from-blue-950/80 via-zinc-900 to-zinc-950",
    accentColor: "#38bdf8",
    summary: "Transformed client communication and GST filing operations with high-accuracy financial data modeling, structured Excel compliance reports, and seamless documentation pipelines.",
    timeline: "Aug 2023 – Oct 2024",
    role: "Marketing & Tax Compliance Intern",
    clientOrOrg: "Madar and Associates",
    impactMetrics: [
      { label: "Filing Accuracy", value: "99.8%", sublabel: "Zero error in GST records" },
      { label: "Turnaround Time", value: "40% Cut", sublabel: "in client data collection" },
      { label: "Data Records Processed", value: "2,500+", sublabel: "audited & reconciled" },
      { label: "Client Satisfaction", value: "4.9/5", sublabel: "communication rating" }
    ],
    challenge: "Handling distributed financial client documentation across varying formats resulted in prolonged tax filing turnaround and redundant verification cycles.",
    solution: "Designed standardized client onboarding intake templates, built automated data validation macros in Advanced Excel, and orchestrated clear client communication touchpoints ensuring timely compliance.",
    deliverables: [
      "Client Document Verification Checklist & Intake Guide",
      "GST Data Reconciliation & Compliance Models in Excel",
      "Client Communication Protocols for Fast Record Retrieval",
      "Internal Candidate Screening System for Finance Associates"
    ],
    keyTools: ["Advanced MS Excel (VLOOKUP, Pivot, Data Validation)", "GST Compliance Systems", "Client Relationship Management", "Financial Reporting"],
    featuresOrHighlights: [
      "Managed end-to-end client communications ensuring strict confidentiality and data integrity.",
      "Engineered automated spreadsheet models for instant variance detection in tax logs.",
      "Organized initial screening drives for prospective tax associates."
    ],
    visuals: [
      {
        title: "Excel Data Reconciliation Engine",
        description: "Automated formulas and pivot reporting designed for swift GST verification.",
        type: "analytics"
      }
    ]
  },
  {
    id: "aura-eco-brand-campaign",
    title: "AuraEco — Sustainable Lifestyle Brand Go-To-Market & Ad Strategy",
    subtitle: "1st Prize Award-winning Marketing & Advertising Strategy for SJBIT & BGSCET Management Fests",
    category: "Design & Branding",
    coverGradient: "from-amber-950/80 via-zinc-900 to-zinc-950",
    accentColor: "#fbbf24",
    summary: "Conceptualized, designed, and presented an innovative eco-conscious consumer brand campaign spanning brand positioning, consumer interviewing, visual identity, and performance advertising strategy, winning 1st Place across multiple top-tier collegiate management summits.",
    timeline: "2024",
    role: "Brand Strategist & Creative Director",
    clientOrOrg: "SJBIT & BGSCET Management Fests",
    impactMetrics: [
      { label: "SJBIT Fest", value: "1st Prize", sublabel: "Best Marketing Campaign" },
      { label: "BGSCET Fest", value: "1st Prize", sublabel: "Best Advertising Strategy" },
      { label: "Customer Research", value: "1st Prize", sublabel: "Manager & Customer Interviewing" },
      { label: "Judge Score", value: "96/100", sublabel: "Creative & Analytical Rigor" }
    ],
    challenge: "Creating a standout consumer brand concept that bridges authentic sustainability with profitable customer acquisition economics under rigorous competitive scrutiny.",
    solution: "Conducted live mock customer & retail manager discovery interviews, constructed customer persona matrices, and designed visual brand identities, packaging mockups, and omnichannel media distribution schedules.",
    deliverables: [
      "Comprehensive Brand Identity & Style Guidelines",
      "Omnichannel Advertising Storyboards & Copywriting Packs",
      "Customer & Store Manager Qualitative Interview Findings",
      "Go-To-Market Budget Allocation & Unit Economics Model"
    ],
    keyTools: ["Brand Identity Design", "Advertising Strategy", "Persona Research", "Public Presentation", "Strategic Communication"],
    featuresOrHighlights: [
      "Formulated unique emotional value proposition centered on zero-waste urban daily routines.",
      "Delivered real-time live managerial negotiations in front of industry jury panels.",
      "Created high-contrast minimalist packaging design concepts."
    ],
    visuals: [
      {
        title: "Brand Style Guide & Visual Palette",
        description: "Minimalist earthy palettes, typography hierarchy, and eco-packaging mockups.",
        type: "mockup"
      }
    ]
  },
  {
    id: "bcwcc-management-leadership",
    title: "BCWCC Management Department — Annual Leadership & Event Brand Ops",
    subtitle: "Treasury management, event marketing, branding collateral & stakeholder coordination",
    category: "Content Strategy",
    coverGradient: "from-purple-950/80 via-zinc-900 to-zinc-950",
    accentColor: "#c084fc",
    summary: "Elected as Treasurer for the Management Department (2024–2025). Spearheaded budgeting, visual marketing assets, event scheduling, and sponsorship relations for major department conferences and fests.",
    timeline: "2024 – 2025",
    role: "Department Treasurer & Head of Coordination",
    clientOrOrg: "Bishop Cotton Women's Christian College",
    impactMetrics: [
      { label: "Budget Managed", value: "100%", sublabel: "Transparent fiscal tracking" },
      { label: "Event Participation", value: "850+ Attendees", sublabel: "Across collegiate tracks" },
      { label: "Leadership Award", value: "Best Coordinator", sublabel: "Varnika 2.0 Fest" },
      { label: "Department Standing", value: "84.5% Score", sublabel: "Academic & Extracurricular" }
    ],
    challenge: "Organizing multi-track academic and competitive events with limited lead times while maintaining strict budgetary control and high student engagement.",
    solution: "Implemented centralized budget forecasting in Excel, crafted vibrant promotional posters and digital flyers, and led a 20+ volunteer team to execute smooth event operations.",
    deliverables: [
      "Department Fiscal Ledger & Audit Statements",
      "Digital Marketing Banners & Print Event Programs",
      "Sponsorship Proposal Decks & Partner Contracts",
      "Volunteer Coordination Roster & Run-of-Show Schedules"
    ],
    keyTools: ["Financial Budgeting", "Event Marketing", "Team Leadership", "Graphic & Layout Design", "Public Relations"],
    featuresOrHighlights: [
      "Oversaw vendor negotiations, reducing material printing costs by 22%.",
      "Designed unified social media templates for real-time event announcements.",
      "Recognized with 2nd Prize in HR Management at Presidency College Fest."
    ]
  },
  {
    id: "urban-lens-creative-studio",
    title: "UrbanLens Studio — Visual Storytelling, Photography & Editorial Design",
    subtitle: "Curated portfolio of street photography, aesthetic color grading, and craft content pieces",
    category: "Design & Branding",
    coverGradient: "from-rose-950/80 via-zinc-900 to-zinc-950",
    accentColor: "#fb7185",
    summary: "An expressive visual exploration merging architectural minimalism, human emotion, and refined color harmony through street photography, video micro-content, and bespoke textile craft curation.",
    timeline: "2023 – Present",
    role: "Photographer & Content Creator",
    clientOrOrg: "Independent Creative Practice",
    impactMetrics: [
      { label: "Curated Shots", value: "150+", sublabel: "Editorial grade captures" },
      { label: "Creative Disciplines", value: "4 Distinct", sublabel: "Photo, Video, Crafts, Design" },
      { label: "Engagement", value: "High Aesthetic", sublabel: "Minimalist dark visual style" }
    ],
    challenge: "Expressing subtle human stories and tactile craftsmanship in a noisy, fast-paced digital media landscape.",
    solution: "Adopted a restrained, monochromatic and mood-driven color palette with intentional focus on geometric framing, texture, and natural light contrasts.",
    deliverables: [
      "Curated Street & Portrait Photo Series",
      "Video Reels with Custom Sound Design & Transitions",
      "Handcrafted Textile & Embroidery Art Showcase",
      "Digital Lookbook Layout Design"
    ],
    keyTools: ["Photography & Framing", "Lightroom / Color Grading", "Video Cutdowns", "Craft & Embroidery Design"],
    featuresOrHighlights: [
      "High attention to light, shadow, and negative space.",
      "Seamless integration of tactile arts with modern digital presentation."
    ]
  },
  {
    id: "spss-consumer-sentiment-analytics",
    title: "Consumer Insight & Predictive Segmentation with IBM SPSS & Excel",
    subtitle: "Data-driven statistical analysis of consumer buying habits and digital campaign retention",
    category: "Digital Marketing & SEO",
    coverGradient: "from-cyan-950/80 via-zinc-900 to-zinc-950",
    accentColor: "#22d3ee",
    summary: "Conducted empirical research utilizing SPSS statistical regressions and ANOVA testing to evaluate the correlation between social media ad frequency and consumer purchase conversion in urban demographics.",
    timeline: "2024",
    role: "Lead Research Analyst",
    clientOrOrg: "Academic Research & Case Study",
    impactMetrics: [
      { label: "Sample Size", value: "350+ Resp.", sublabel: "Survey respondents analyzed" },
      { label: "Confidence Interval", value: "95%", sublabel: "Statistical significance" },
      { label: "Core Finding", value: "3.2x ROI", sublabel: "on targeted micro-influencers" }
    ],
    challenge: "Overcoming subjective assumptions in digital marketing budgeting by backing campaign channels with hard statistical correlation models.",
    solution: "Built standardized Likert-scale questionnaires, cleaned raw data in Excel, and ran factor analysis and regression models in IBM SPSS.",
    deliverables: [
      "SPSS Statistical Dataset & Variable Definition Dictionary",
      "Regression Analysis & Hypothesis Testing Report",
      "Executive Summary Deck with Strategic Marketing Recommendations"
    ],
    keyTools: ["IBM SPSS Statistics", "Advanced MS Excel", "Statistical Hypothesis Testing", "Data Visualization", "SEO & Digital Analytics"],
    featuresOrHighlights: [
      "Synthesized complex numerical data into clear, actionable executive charts.",
      "Identified critical friction points in digital conversion funnels."
    ]
  }
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "exp-global-quest",
    company: "Global Quest Technologies",
    role: "HR & Social Media Intern",
    location: "Bangalore, India",
    period: "Dec 2023 – Apr 2024",
    type: "Internship",
    description: "Led talent acquisition campaigns, strategic candidate communications, and employer branding initiatives across digital channels.",
    achievements: [
      "Spearheaded candidate outreach and engagement via telecalling, targeted email workflows, and structured follow-up strategies.",
      "Promoted job openings and increased visibility for key organizational hiring campaigns across social media.",
      "Coordinated interview scheduling, employee onboarding sessions, and maintained centralized HR databases.",
      "Collaborated across multi-functional teams to streamline recruitment workflows and client communications.",
      "Awarded 'Best Intern Award' for exceptional initiative and organizational impact."
    ],
    skills: ["Recruitment", "Telecalling", "Targeted Email Workflows", "Social Media Marketing", "Centralized HR Databases", "Candidate Engagement"],
    highlightBadge: "Best Intern Award Recipient"
  },
  {
    id: "exp-madar",
    company: "Madar and Associates",
    role: "Marketing & Tax Intern",
    location: "Bangalore, India",
    period: "Aug 2023 – Oct 2024",
    type: "Internship",
    description: "Executed high-precision client communications, GST filing operations, and financial data modeling.",
    achievements: [
      "Managed end-to-end client communications and coordinated the secure collection of financial records.",
      "Assisted in tax documentation and GST filing operations with high accuracy and attention to detail.",
      "Analyzed financial data and structured internal compliance reports using Advanced MS Excel.",
      "Supported internal recruitment drives by managing job postings and initial candidate screenings."
    ],
    skills: ["Client Relations", "GST Filing Operations", "Advanced MS Excel", "Tax Documentation", "Compliance Reporting", "Candidate Screening"]
  },
  {
    id: "exp-bcwcc-treasurer",
    company: "BCWCC Management Department",
    role: "Treasurer & Leadership Coordinator",
    location: "Bangalore, India",
    period: "2024 – 2025",
    type: "Department Leadership",
    description: "Elected student leader heading departmental finances, event sponsorships, and marketing promotional execution.",
    achievements: [
      "Led full financial planning, budget allocation, and fund disbursement for annual inter-college management summits.",
      "Coordinated cross-functional student teams and won 'Best Manager Coordinator' at Varnika 2.0 Fest.",
      "Maintained 100% audited transparent expense ledgers across all collegiate activities."
    ],
    skills: ["Department Leadership", "Financial Budgeting", "Event Management", "Public Relations", "Team Mentorship"]
  }
];

export const EDUCATION_LIST: EducationItem[] = [
  {
    degree: "Bachelor of Business Administration (BBA)",
    institution: "Bishop Cotton Women's Christian College",
    period: "2022 – 2025",
    score: "84.5% Distinction",
    highlights: [
      "Specialization in Marketing, HR Management & Financial Analytics",
      "Department Treasurer (2024–2025)",
      "Active participant & multi-fest prize winner in state-level business summits"
    ]
  },
  {
    degree: "Commerce Stream (PUC / Class 12)",
    institution: "Venkat International Public School",
    period: "2020 – 2022",
    score: "74.5%",
    highlights: [
      "Core focus on Accountancy, Business Studies, Economics, and Statistics",
      "Excellence in communications and organizational leadership"
    ]
  }
];

export const AWARDS_LIST: AwardItem[] = [
  {
    id: "award-best-intern",
    title: "Best Intern Award",
    event: "Internship Training Excellence",
    rank: "Award Winner",
    year: "2024",
    description: "Recognized for top performance, proactive communication, and exceptional initiative during internship at Global Quest Technologies.",
    category: "Excellence"
  },
  {
    id: "award-sjbit",
    title: "1st Prize: Marketing Event",
    event: "SJBIT Management Fest",
    rank: "1st Place",
    year: "2024",
    description: "Awarded first place for building an innovative go-to-market campaign and presenting strategic consumer positioning.",
    category: "Marketing"
  },
  {
    id: "award-bgscet-adv",
    title: "1st Prize: Advertising Competition",
    event: "BGSCET MBA Fest",
    rank: "1st Place",
    year: "2024",
    description: "Ranked #1 for creative ad copywriting, visual storyboard framing, and multi-channel campaign ROI strategy.",
    category: "Marketing"
  },
  {
    id: "award-bgscet-interview",
    title: "1st Prize: Customer & Manager Interviewing",
    event: "BGSCET MBA Fest",
    rank: "1st Place",
    year: "2024",
    description: "Secured first position for demonstrating high emotional intelligence, active listening, and strategic negotiation in live executive mock rounds.",
    category: "HR & Leadership"
  },
  {
    id: "award-presidency-hr",
    title: "2nd Prize: HR Management Event",
    event: "Presidency College Fest",
    rank: "2nd Place",
    year: "2024",
    description: "Honored for solving high-stakes talent crisis simulations, conflict resolution, and employee engagement models.",
    category: "HR & Leadership"
  },
  {
    id: "award-varnika-coordinator",
    title: "Best Manager Coordinator",
    event: "Varnika 2.0 Fest",
    rank: "Best Coordinator",
    year: "2024",
    description: "Commended for exemplary on-ground logistical control, team leadership, and event orchestration.",
    category: "Excellence"
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Digital & Analytics",
    description: "Data-driven growth, conversion testing & quantitative modeling",
    skills: [
      { name: "Digital Marketing", level: "Specialized", tags: ["Campaigns", "Ads", "Funnels"] },
      { name: "SEO Optimization", level: "Advanced", tags: ["Keywords", "On-page", "Technical"] },
      { name: "CMS & Web Tools", level: "Proficient", tags: ["WordPress", "Notion", "Webflow"] },
      { name: "IBM SPSS Statistics", level: "Specialized", tags: ["Regressions", "ANOVA", "Surveys"] },
      { name: "Advanced MS Excel", level: "Expert", tags: ["VLOOKUP", "Pivots", "Macros", "Reconciliation"] }
    ]
  },
  {
    title: "Management & Strategy",
    description: "High-impact brand positioning, customer relations & organizational design",
    skills: [
      { name: "Content Strategy", level: "Expert", tags: ["Copywriting", "Editorial", "Storytelling"] },
      { name: "Client Relations & CRM", level: "Advanced", tags: ["Account Mgmt", "Negotiation", "Retention"] },
      { name: "Recruitment & Talent Ops", level: "Advanced", tags: ["Sourcing", "Telecalling", "ATS Tracking"] },
      { name: "Event Management", level: "Expert", tags: ["Budgeting", "Logistics", "Stage Direction"] },
      { name: "Relationship Building", level: "Specialized", tags: ["Stakeholder Mgmt", "Collaboration"] }
    ]
  },
  {
    title: "Creative & Visual Arts",
    description: "Visual design, media editing, and tactile aesthetic craftsmanship",
    skills: [
      { name: "Photo & Video Editing", level: "Advanced", tags: ["Color Grading", "Reels", "Cutdowns"] },
      { name: "Photography", level: "Specialized", tags: ["Editorial", "Portraits", "Street Art"] },
      { name: "Embroidery & Craft Arts", level: "Specialized", tags: ["Precision", "Tactile Textures"] },
      { name: "Brand & Presentation Design", level: "Expert", tags: ["Pitch Decks", "Posters", "Guidelines"] }
    ]
  },
  {
    title: "Personal Competencies",
    description: "Leadership virtues, agility, and cross-functional problem-solving",
    skills: [
      { name: "Strategic Communication", level: "Mastery", tags: ["Public Speaking", "Executive Pitching"] },
      { name: "Problem Solving", level: "Mastery", tags: ["Conflict Resolution", "Root Cause Analysis"] },
      { name: "Time Management", level: "Mastery", tags: ["Prioritization", "Multi-Project Delivery"] },
      { name: "Adaptability", level: "Mastery", tags: ["Fast Learner", "High Resilience"] }
    ]
  }
];

export const WORKSHOPS_AND_CERTIFICATIONS = [
  {
    title: "Bonds & Jargons Simplified (NISM)",
    issuer: "National Institute of Securities Markets (NISM)",
    category: "Financial Markets & Bonds",
    year: "2024"
  },
  {
    title: "Stock Exchange & Financial Markets",
    issuer: "Capital Market Regulatory Certification",
    category: "Equity Trading & Valuation",
    year: "2024"
  },
  {
    title: "Artificial Intelligence Applications in Business",
    issuer: "Executive Tech Training",
    category: "AI Productivity & Automation",
    year: "2024"
  },
  {
    title: "Personality & Leadership Development",
    issuer: "Executive Development Center",
    category: "Executive Presence & Team Building",
    year: "2023"
  },
  {
    title: "Advanced Resume Building & Career Strategy",
    issuer: "Professional HR Masterclass",
    category: "Talent Branding",
    year: "2023"
  }
];
