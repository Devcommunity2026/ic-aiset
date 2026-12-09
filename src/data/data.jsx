// ============================================================
// src/data/data.js
// Single Source of Truth — all conference content lives here.
// Update any value here and it automatically updates site-wide.
// NOTE: Kept as .js (pure data/config, no JSX rendered here)
// ============================================================

import { committeePhotos } from '../constants/assets';

// ──────────────────────────────────────────────
// Conference Info
// ──────────────────────────────────────────────
export const conferenceInfo = {
  shortName: 'IC-AISET-2027',
  edition: 'Flagship Edition',
  fullName: 'International Conference on Convergence of AI, Start-Up, Disruptive Technologies and Sustainability for Resilient and Future-Ready Organizations',
  abbreviation: 'IC-AISET-2027',
  dates: '22–23 January 2027',
  year: '2027',
  mode: 'Hybrid (In-Person + Virtual)',
  organizer: 'Faculty of Management Studies',
  university: 'Medicaps University, Indore, M.P., India',
  address: 'A.B. Road, Pigdamber, Rau, Indore - 453331, M.P., India',
  phones: ['+91 9284222597', '+91-731-3111500'],
  email: 'icaiset@medicaps.ac.in',
  proceedings: 'Proposed peer-reviewed conference proceedings with ISBN',
  bookVolume: "Proposed edited book publication with Springer / Taylor & Francis under the theme 'AI, Disruptive Technologies & Future Organizations'",
  journals: 'Special issues in ABDC / Scopus / WoS indexed journals',
};

// ──────────────────────────────────────────────
// Hero / Navbar Content
// ──────────────────────────────────────────────
export const heroContent = {
  heading: 'International Conference on Convergence of AI, Start-Up, Disruptive Technologies and Sustainability for Resilient and Future-Ready Organizations',
  shortName: 'IC-AISET-2027',
  dates: '22–23 January 2027',
  mode: 'Hybrid (In-Person + Virtual)',
  organizer: 'Faculty of Management Studies, Medicaps University, Indore, M.P, India',
  tagline: 'Advancing Evidence-Based, Interdisciplinary Knowledge for a Sustainable Global Economy',
};

// ──────────────────────────────────────────────
// Navigation Links  (consumed by Nav.jsx)
// ──────────────────────────────────────────────
export const navLinks = [
  { name: 'ABOUT CONFERENCE', link: '/' },
  { name: 'ABOUT UNIVERSITY', link: '/aboutMedicaps' },
  { name: 'COMMITTEES', link: '/programeComitte' },
  { name: 'PAPER GUIDELINES', link: '/acceptedPapers' },
  { name: 'VENUE', link: '/venue' },
  { name: 'CONTACT US', link: '/contactUs' },
  { name: 'TOPICS', link: '/topics' },
];

// ──────────────────────────────────────────────
// Important Dates
// ──────────────────────────────────────────────
export const importantDates = [
  { id: 'abstract', label: 'Call for Abstracts', date: '8 December 2026', icon: 'fa-bullhorn' },
  { id: 'earlyBird', label: 'Early-Bird Registration', date: '28 December 2026', icon: 'fa-hourglass-half' },
  { id: 'regularReg', label: 'Regular Registration', date: '10 January 2027', icon: 'fa-id-card' },
  { id: 'colloquium', label: 'Doctoral Colloquium', date: '22 January 2027', icon: 'fa-graduation-cap' },
  { id: 'confDay1', label: 'Main Conference – Day 1', date: '22 January 2027', icon: 'fa-chalkboard-user' },
  { id: 'confDay2', label: 'Main Conference – Day 2', date: '23 January 2027', icon: 'fa-award' },
];

// ──────────────────────────────────────────────
// Contact Info
// ──────────────────────────────────────────────
export const contactInfo = {
  email: 'icaiset@medicaps.ac.in',
  contacts: [
    { purpose: 'Conference Queries & Assistance', name: 'Prof. Sadiya Mansuri', phone: '+91 9284222597' },
    { purpose: 'For Paper & Abstract Submission', name: 'Faculty of Management Studies', phone: '+91-731-3111500' },
    { purpose: 'For Registration & General Inquiries', name: 'Medicaps University, Indore', phone: '+91-731-3111501' },
  ],
};

// ──────────────────────────────────────────────
// Social Links  (Footer + data-driven)
// ──────────────────────────────────────────────
export const socialLinks = {
  facebook: 'https://www.facebook.com/share/18WMTa4GR9/?mibextid=qi2Omg',
  twitter: 'https://x.com/Medicaps_Indore?t=8hTuBIHRt4zLhSSrqYhvXw&s=08',
  instagram: 'https://www.instagram.com/medicaps_university/',
  linkedin: 'https://www.linkedin.com/school/medicaps-university-indore/',
};

// ──────────────────────────────────────────────
// Footer Content
// ──────────────────────────────────────────────
export const footerContent = {
  copyright: 'IC-AISET-2027 | © 2027 Faculty of Management Studies, Medicaps University',
  socialLinks,
};

// ──────────────────────────────────────────────
// Venue Info
// ──────────────────────────────────────────────
export const venueInfo = {
  name: 'Faculty of Management Studies, Medicaps University',
  address: 'A.B. Road, Pigdamber, Rau, Indore-453331, M.P., India',
  phones: ['+91-731-3111500', '+91-731-3111501'],
  email: 'icaiset@medicaps.ac.in',
  mapSrc: 'https://maps.google.com/maps?width=2048&height=600&hl=en&q=medi-caps+university&t=&z=12&ie=UTF8&iwloc=B&output=embed',
};

// ──────────────────────────────────────────────
// Committee Members & Leadership
// ──────────────────────────────────────────────
export const committeeStatus = {
  isAnnounced: true,
  statusBadge: 'Organizing Leadership & Committees',
  title: 'Conference Committees & Organising Team',
  additionalMembersNote: '',
  inquiryEmail: 'icaiset@medicaps.ac.in',
};

export const committeeData = {
  chiefPatron: [
    { name: 'Shri R.C. Mittal', designation: 'Chancellor', image: committeePhotos.rcMittal },
    { name: 'Shri Gopal Agrawal', designation: 'Pro Chancellor', image: committeePhotos.gopalAgrawal },
    { name: 'Shri Palash Garg', designation: 'OSD to Chancellor', image: committeePhotos.palashGarg },
    { name: 'Ms. Saloni Garg', designation: 'Vice President, Branding & Promotion', image: committeePhotos.saloniGarg },
    { name: 'Shri Akshit Garg', designation: 'Vice President, Administration & Finance', image: committeePhotos.akshitGarg },
  ],
  patron: [
    { name: 'Prof. D.K. Patnaik', designation: 'Vice Chancellor', image: committeePhotos.dkPatnaik },
    { name: 'Prof. Birajashis Pattnaik', designation: 'Pro Vice Chancellor', image: committeePhotos.birajashisPattnaik },
  ],
  conferenceLeadership: [
    { name: 'Prof. Priti Pandey', designation: 'Conference Chair', image: committeePhotos.pritiPandey },
    { name: 'Prof. D. K. Pandey', designation: 'Steering Committee Chair', image: committeePhotos.dkPandey },
    { name: 'Prof. Parul Sharda', designation: 'Conference Convenor', image: committeePhotos.parulSharda },
    { name: 'Prof. Ruchi Kushwah', designation: 'Conference Co-Convenor', image: committeePhotos.ruchiKushwah },
    { name: 'Prof. Sheetal Jaldhari', designation: 'Conference Coordinator', image: committeePhotos.sheetalJaldhari },
    { name: 'Prof. Rohit Joshi', designation: 'Conference Coordinator', image: committeePhotos.rohitJoshi },
  ],
  committeeChairs: [
    { name: 'Prof. Pragya Kesari', designation: 'Technical Session Committee Chair', image: committeePhotos.pragyaKesari },
    { name: 'Prof. Bindiya Tater', designation: 'Scientific & Review Committee Chair', image: committeePhotos.bindiyaTater },
    { name: 'Prof. Amrita Baid', designation: 'Publication Committee Chair', image: committeePhotos.amritaBaid },
  ],
  advisoryCommittee: [
    {
      name: 'Prof. Debasish Maitra',
      designation: 'Professor, IIM Indore',
      image: committeePhotos.debasishMaitra,
    },
    {
      name: 'Prof. Ashish Sadh',
      designation: 'Professor, IIM Indore',
      image: committeePhotos.ashishSadh,
    },
    {
      name: 'Prof. Emmanuel Awuor',
      designation: 'Professor, Management University of Africa, Nairobi, Kenya',
      image: committeePhotos.emmanuelAwuor,
    },
    {
      name: 'Prof. Amiya Kumar Mohapatra',
      designation: 'Professor & Dean (Research), Jaipuria Institute of Management, Indore',
      image: committeePhotos.amiyaKumar,
    },
    {
      name: 'Ms. Madhu Jasola',
      designation: 'Consultant, Apex Services International, New Delhi',
      image: committeePhotos.madhuJasola,
    },
    {
      name: 'Prof. Divya Singhal',
      designation: 'Professor, Goa Institute of Management',
      image: committeePhotos.divyaSinghal,
    },
    {
      name: 'Mr. Harshad Purandare',
      designation: 'Product Manager, Google Research',
      image: committeePhotos.harshadPurandare,
    },
    {
      name: 'Prof. S. L. Gupta',
      designation: 'Professor, Birla Institute of Technology, Noida',
      image: committeePhotos.slGupta,
    },
  ],
};

export const conferenceCommittees = [
  {
    id: 'organising',
    title: 'Organising Committee',
    icon: 'fa-sitemap',
    members: [
      'Prof. Sneha Raghuvanshi',
      'Prof. Richa Pareek',
      'Prof. Sadiya Mansuri',
    ],
  },
  {
    id: 'technical-session',
    title: 'Technical Session Committee',
    icon: 'fa-chalkboard-user',
    members: [
      'Prof. Seema Ghadge',
      'Prof. Sheel Kumar Hans',
      'Prof. Yashashvi Jaiswal',
      'Prof. Anupriya Soni',
    ],
  },
  {
    id: 'scientific-review',
    title: 'Scientific & Review Committee',
    icon: 'fa-magnifying-glass-chart',
    members: [
      'Prof. Aniket Sane',
      'Prof. Ashutosh Jha',
      'Prof. Shivam Bhardwaj',
      'Prof. Gunjali Trivedi',
    ],
  },
  {
    id: 'publication',
    title: 'Publication Committee',
    icon: 'fa-book-open-reader',
    members: [
      'Prof. Shweta Pandit',
      'Prof. Shilpa Raghuwanshi',
      'Prof. Hemant Malviya',
      'Prof. Neha Prajapati',
    ],
  },
  {
    id: 'finance-sponsorship',
    title: 'Finance & Sponsorship Committee',
    icon: 'fa-coins',
    members: [
      'Prof. Saket Rathi',
      'Prof. Samir Dubey',
      'Prof. Naveen Upadhyay',
      'Prof. Navin Sharma',
    ],
  },
  {
    id: 'publicity-promotion',
    title: 'Publicity & Promotion Committee',
    icon: 'fa-bullhorn',
    members: [
      'Prof. Kanak Patidar',
      'Prof. Sagar Yadav',
      'Prof. Awantika Garg',
      'Prof. Tanisha Agrawal',
    ],
  },
  {
    id: 'hospitality-accommodation',
    title: 'Hospitality & Accommodation Committee',
    icon: 'fa-hotel',
    members: [
      'Prof. Gunjan Baheti',
      'Prof. Sushil Laddhu',
      'Prof. Shikha Kumrawat',
      'Prof. Eshita Sahu',
    ],
  },
  {
    id: 'registration',
    title: 'Registration Committee',
    icon: 'fa-id-card-clip',
    members: [
      'Prof. CS Dipti Sharma',
      'Prof. Shweta Pandit',
      'Prof. Priyanka Gupta',
      'Prof. Neha Toshniwal',
    ],
  },
  {
    id: 'technical-it',
    title: 'Technical & IT Support Committee',
    icon: 'fa-laptop-code',
    members: [
      'Prof. Shubanshu Naik',
      'Prof. Shilpi Patil',
      'Prof. Nikita Rathore',
      'Kamini Bhuriya',
    ],
  },
  {
    id: 'participation-support',
    title: 'Participation Support & Coordination Committee',
    icon: 'fa-handshake-angle',
    members: [
      'Prof. Mrigakshi Trivedi',
      'Prof. Harshal Jain',
      'Prof. Vidhi Sadh',
    ],
  },
];

// Legacy exports kept empty for backwards compatibility
export const programChair = [];
export const workingCommittee = [];
export const internationalAdvisoryCommittee1 = [];
export const internationalAdvisoryCommittee2 = [];

// ──────────────────────────────────────────────
// Previous Conferences  (Medi-Caps University Conference Legacy)
// ──────────────────────────────────────────────
export const previousConferences = [
  { id: 'iceeta25', title: "International Conference IC-EETA'25", year: '2025', link: '#', image: 'pastConference3' },
  { id: 'ic4_2024', title: "2nd International Conference IC4'24", year: '2024', link: '#', image: 'pastConference4' },
  { id: 'cdan2016', title: 'CDAN International Symposium', year: '2016', link: '#', image: 'pastConference2' },
  { id: 'ic4_2015', title: "1st International Conference IC4'15", year: '2015', link: '#', image: 'pastConference1' },
];

// ──────────────────────────────────────────────
// Registration Fees
// ──────────────────────────────────────────────
export const registrationUrl = 'https://medicaps.pod.ai/d/kiNdHC/miscellaneous-payments/?display=outsider';

export const registrationFees = [
  { category: 'Internal Participants / Research Scholars', earlyBird: '₹1,500', regular: '₹2,000' },
  { category: 'External Academicians', earlyBird: '₹2,000', regular: '₹2,500' },
  { category: 'Industry Experts / Professionals', earlyBird: '₹3,000', regular: '₹3,500' },
  { category: 'Students', earlyBird: '₹500', regular: '₹750' },
];

// ──────────────────────────────────────────────
// Attendee Registration Fees
// ──────────────────────────────────────────────
export const attendeeRegistrationFees = [];

// ──────────────────────────────────────────────
// Vision, Mission & Objectives (from DOCX Sections 3, 4, 5)
// ──────────────────────────────────────────────
export const conferenceVision = "To establish IC-AISET-2027 as the foremost annual international conference in Asia that advances evidence-based, interdisciplinary knowledge at the convergence of artificial intelligence, disruptive technologies, entrepreneurship, sustainability, and responsible management, thereby nurturing resilient, innovative, and future-ready organizations for a sustainable global economy.";

export const conferenceMission = [
  'Create a world-class interdisciplinary forum for researchers, practitioners, policymakers, and entrepreneurs to share frontier knowledge.',
  'Promote high-quality, peer-reviewed research leading to Scopus/WoS-indexed publications.',
  'Bridge the industry–academia divides through co-creation of actionable insights and policy recommendations.',
  'Mentor the next generation of scholars through doctoral colloquia and capacity-building workshops.',
  'Foster national and international research collaborations among universities, think tanks, and industry partners.',
  'Celebrate innovation through startup showcases, best paper awards, and technology exhibitions.'
];

export const conferenceObjectives = [
  'Attract and curate a minimum of 200 high-quality, peer-reviewed paper submissions from at least 25 countries, resulting in Scopus/WoS-indexed proceedings by December 2026.',
  'Secure at least six internationally distinguished keynote speakers from leading global universities, think tanks, and industry organizations representing a minimum of four continents.',
  'Conduct a doctoral colloquium benefiting at least 60 PhD scholars and a faculty development workshop training at least 80 faculty members in AI-enabled research methods.',
  'Achieve a minimum participant count of 200, with at least 40% representation from industry, government, and international delegates.',
  'Secure external funding from government bodies (ICSSR, DST, AICTE, UGC) and corporate sponsors.',
  'Publish a minimum of two edited volumes with international publishers (Taylor & Francis, Springer, Elsevier, or Emerald) and three special issues in ABDC/SCOPUS-listed journals within 12 months of the conference.'
];

// ──────────────────────────────────────────────
// Expected Outcomes and Impact (from DOCX Section 6)
// ──────────────────────────────────────────────
export const expectedOutcomes = {
  academic: [
    '200+ peer-reviewed papers presented and published.',
    '2+ edited books and 3+ special journal issues (Scopus/WoS-indexed).',
    '10+ international research collaborations initiated.',
    'Doctoral scholar networks formed across India and abroad.'
  ],
  industry: [
    '3 evidence-based policy briefs submitted to government bodies.',
    '30+ startups showcased; investor–entrepreneur connections facilitated.',
    'Industry roundtables producing actionable frameworks for AI adoption, ESG, and digital transformation.'
  ],
  institutional: [
    'Enhanced visibility and ranking metrics for Medi-Caps University.',
    'Strengthened NAAC/AACSB/EQUIS accreditation portfolio.',
    'Faculty publications, citations, and H-index improvements.',
    'MoUs and joint programmes with global partners.'
  ],
  societal: [
    'Knowledge outputs aligned with Viksit Bharat @2047 agenda.',
    "Contribution to India's startup and innovation ecosystem.",
    'Promotion of sustainable and responsible business practices.'
  ]
};

// ──────────────────────────────────────────────
// Distinguished Speaker Categories (from DOCX Section 8)
// ──────────────────────────────────────────────
export const distinguishedSpeakerCategories = [
  {
    id: 1,
    title: 'International Academic Leaders',
    desc: 'From Globally Recognized Universities and Research Institutions representing premier institutions across four continents.'
  },
  {
    id: 2,
    title: 'Distinguished National Academicians',
    desc: 'From Premier Indian Higher Education Institutions (IITs, IIMs, Central & State Universities).'
  },
  {
    id: 3,
    title: 'Industry Visionaries',
    desc: 'Driving Innovation, Technology, Business, and Digital Transformation across global enterprises.'
  },
  {
    id: 4,
    title: 'Entrepreneurs & Venture Leaders',
    desc: 'Venture Capitalists, Startup Ecosystem Founders, Research Leaders, and Emerging Innovation Champions.'
  }
];

// ──────────────────────────────────────────────
// Doctoral Colloquium (from DOCX Section 9)
// ──────────────────────────────────────────────
export const doctoralColloquium = {
  title: 'Doctoral Colloquium (Day 1)',
  subtitle: 'Pre-Conference Colloquium for PhD Scholars',
  eligibility: 'Designed for PhD scholars in their second year or beyond.',
  features: [
    'One-on-one mentoring sessions with senior faculty mentors from top Indian and international universities.',
    'Structured paper presentations with expert panel feedback.',
    'Career development sessions on publishing in high-impact journals.',
    'Networking dinners with keynote speakers and senior researchers.',
    'Best Doctoral Research Paper Award (sponsored category).'
  ]
};

// ──────────────────────────────────────────────
// Publication Plan
// ──────────────────────────────────────────────
export const publicationPlan = [
  {
    channel: 'Conference Proceedings (ISBN)',
    details: 'Proposed peer-reviewed conference proceedings with ISBN.',
    timeline: 'Subject to Review'
  },
  {
    channel: 'Edited Book Volume',
    details: 'Proposed edited book publication with Springer / Taylor & Francis under the theme "AI, Disruptive Technologies & Future Organizations".',
    timeline: 'Subject to Publisher Evaluation'
  },
  {
    channel: 'Special Journal Issues',
    details: 'Selected contributions may also be considered for ABDC / SCOPUS / WoS indexed journal opportunities.',
    timeline: 'Subject to Review & Selection'
  }
];

// ──────────────────────────────────────────────
// Speakers (to be announced)
// ──────────────────────────────────────────────
export const speakers = [];

// ──────────────────────────────────────────────
// Gallery Images (Authentic Conference Highlights)
// ──────────────────────────────────────────────
export const galleryImages = [
  {
    id: 1,
    title: 'Delegates, Faculty & Scholars at Medi-Caps Campus',
    category: 'Campus Gathering',
    desc: 'Distinguished participants, faculty, and academic leadership gathered at the Medi-Caps University campus.',
    assetKey: 'confDelegatesGroup',
  },
  {
    id: 2,
    title: 'Official Release of Conference Proceedings',
    category: 'Proceedings Release',
    desc: 'University dignitaries and keynote guests formally unveiling the peer-reviewed conference proceedings.',
    assetKey: 'confProceedingsRelease',
  },
  {
    id: 3,
    title: 'Keynote Speaker Felicitation & Citation',
    category: 'Dignitaries & Honors',
    desc: 'Conferring honors and presenting conference citation to international keynote speaker.',
    assetKey: 'confKeynoteFelicitation',
  },
  {
    id: 4,
    title: 'Research Proceedings Unveiling Ceremony',
    category: 'Stage Ceremony',
    desc: 'Inaugural stage ceremony presenting the official publication of research proceedings.',
    assetKey: 'confBookUnveiling',
  },
];

// ──────────────────────────────────────────────
// Paper Submission Content
// ──────────────────────────────────────────────
export const paperSubmissionInfo = {
  portalUrl: 'https://cmt3.research.microsoft.com/ICAISET2027',
  isOpen: true,
  contactEmail: 'icaiset@medicaps.ac.in',
  deadlines: [
    { id: 'abstract', label: 'Call for Abstracts', date: '8 December 2026', icon: 'fa-bullhorn' },
    { id: 'earlyBird', label: 'Early-Bird Registration Deadline', date: '28 December 2026', icon: 'fa-hourglass-half' },
    { id: 'regularReg', label: 'Regular Registration Deadline', date: '10 January 2027', icon: 'fa-id-card' },
  ]
};

export const submissionGuidelines = [
  {
    title: 'APA 7th Edition Formatting',
    description: 'Manuscripts must strictly follow the APA 7th Edition format: Times New Roman 12pt font with 1.5 line spacing, structured headings, and standard academic margins.',
    icon: 'fa-file-lines text-blue-500'
  },
  {
    title: 'Original & Unpublished Research',
    description: 'Authors are invited to submit original, unpublished research papers, case studies, empirical studies, conceptual frameworks, and review articles aligned with the conference tracks.',
    icon: 'fa-shield-halved text-emerald-500'
  },
  {
    title: 'Double-Blind Peer Review',
    description: 'All submissions are subject to rigorous double-blind peer review by at least two independent expert reviewers to ensure academic rigor and quality.',
    icon: 'fa-user-check text-indigo-500'
  },
  {
    title: 'Strict Plagiarism Threshold (≤ 10%)',
    description: 'Papers must be strictly original. The similarity index must not exceed 10% on Turnitin. Submissions exceeding 10% similarity will be rejected immediately.',
    icon: 'fa-circle-exclamation text-amber-500'
  },
  {
    title: 'Electronic Submission via Portal',
    description: 'Manuscripts will only be accepted in electronic format (Microsoft Word .docx) through the online submission portal. Hard copies and email submissions are not accepted.',
    icon: 'fa-file-word text-cyan-500'
  },
  {
    title: 'High-Impact Publication Venues',
    description: 'Accepted papers will be published in ISBN proceedings and considered for edited volumes with Springer / Taylor & Francis and Scopus/WoS-listed journal special issues.',
    icon: 'fa-book-bookmark text-violet-500'
  }
];

export const submissionSteps = [
  {
    step: '01',
    title: 'Format Manuscript',
    description: 'Prepare your paper strictly using APA 7th Edition style, Times New Roman 12pt, 1.5 line spacing.'
  },
  {
    step: '02',
    title: 'Check Originality',
    description: 'Verify similarity index is under 10% on Turnitin and all sources are properly cited.'
  },
  {
    step: '03',
    title: 'Submit Electronically',
    description: 'Register and upload your manuscript through the official conference submission portal.'
  },
  {
    step: '04',
    title: 'Peer Review & Acceptance',
    description: 'Double-blind review conducted by two reviewers; acceptance decisions communicated via email.'
  }
];

// ──────────────────────────────────────────────
// Conference Tracks
// ──────────────────────────────────────────────
export const conferenceTracks = [
  {
    id: 1,
    title: 'AI, Innovation and Disruptive Business Transformation',
    icon: 'fa-brain',
    topics: [
      'Artificial Intelligence and Machine Learning',
      'Generative AI and Business Applications',
      'AI-driven Decision Making',
      'Digital Transformation and Emerging Technologies',
      'Start-up Ecosystems and Entrepreneurship',
      'Innovation and Business Model Transformation',
      'Industry 4.0 and Smart Technologies',
      'AI Governance and Responsible Innovation',
    ]
  },
  {
    id: 2,
    title: 'Sustainability, ESG and Circular Economy',
    icon: 'fa-seedling',
    topics: [
      'Environmental, Social and Governance (ESG)',
      'Sustainable Business Models',
      'Circular Economy and Resource Efficiency',
      'Green Finance and Sustainable Investments',
      'Sustainable Supply Chain Management',
      'Corporate Social Responsibility',
      'Climate Change and Business Resilience',
      'Sustainable Development Goals and Responsible Business Practices',
    ]
  },
  {
    id: 3,
    title: 'Marketing, Consumer Behaviour and Digital Engagement',
    icon: 'fa-chart-line',
    topics: [
      'Digital Marketing and Social Media',
      'Artificial Intelligence in Marketing',
      'Consumer Behaviour and Experience',
      'Customer Engagement and Relationship Management',
      'Brand Management and Customer Loyalty',
      'Marketing Analytics and Personalisation',
      'E-commerce and Emerging Retail Models',
      'Digital Branding and Market Intelligence',
    ]
  },
  {
    id: 4,
    title: 'Finance, FinTech and Digital Economy',
    icon: 'fa-coins',
    topics: [
      'Financial Technology and Digital Banking',
      'AI in Financial Services',
      'Digital Payments and Financial Inclusion',
      'Blockchain and Cryptocurrency',
      'Investment and Wealth Management',
      'FinTech Innovations and Start-ups',
      'Digital Lending and Credit Analytics',
      'Financial Markets and Risk Management',
      'Sustainable Finance and Digital Economy',
    ]
  },
  {
    id: 5,
    title: 'Human Capital, Smart Operations and Future-Ready Organizations',
    icon: 'fa-users',
    topics: [
      'Human Resource Management and AI',
      'Future of Work and Gig Economy',
      'Leadership and Organizational Change',
      'Talent Management and Employee Engagement',
      'Smart Manufacturing and Operations',
      'Supply Chain Innovation',
      'Business Process Automation',
      'Organizational Resilience and Agility',
      'Workforce Transformation and Skill Development',
    ]
  },
  {
    id: 6,
    title: 'Education, Research and Innovation Ecosystems',
    icon: 'fa-graduation-cap',
    topics: [
      'AI in Education and Learning',
      'Technology-Enabled Higher Education',
      'Research and Innovation Ecosystems',
      'Digital Learning and Pedagogical Innovations',
      'Entrepreneurship Education',
      'Industry–Academia Collaboration',
      'NEP 2020 and Educational Transformation',
      'Research Methodology and Emerging Research Trends',
      'Technology-Driven Skill Development',
    ]
  }
];

export const submissionFAQs = [
  {
    question: 'What is the required manuscript format for IC-AISET-2027?',
    answer: 'Submissions must follow the APA 7th Edition format, set in Times New Roman 12pt font with 1.5 line spacing. Margins, headers, and reference styles should strictly follow APA guidelines.'
  },
  {
    question: 'What is the maximum allowed plagiarism / similarity index?',
    answer: 'Plagiarism must not exceed 10% as verified by Turnitin. Papers exceeding this threshold will not be processed for peer review.'
  },
  {
    question: 'What types of submissions are accepted?',
    answer: 'Authors are invited to submit original, unpublished research papers, empirical studies, case studies, conceptual frameworks, and review articles aligned with any of the six conference tracks.'
  },
  {
    question: 'Where will accepted papers be published?',
    answer: 'Accepted and presented papers will be published in the Conference Proceedings with ISBN (Q1 2027), an Edited Book Volume with Springer/Taylor & Francis: "AI, Disruptive Technologies & Future Organizations" (Q2 2027), and selected articles in ABDC/Scopus/WoS indexed journals.'
  },
  {
    question: 'Is IC-AISET-2027 an in-person or virtual conference?',
    answer: 'IC-AISET-2027 is conducted in a Hybrid mode (In-Person + Virtual), allowing both in-person participation at Medi-Caps University, Indore and virtual presentation for international and outstation delegates.'
  },
  {
    question: 'What is the Doctoral Colloquium?',
    answer: 'The Doctoral Colloquium is scheduled for Day 1 for PhD scholars in their 2nd year or beyond. It offers one-on-one mentoring with senior faculty, paper presentations with expert feedback, career guidance on publishing in high-impact journals, and a Best Doctoral Research Paper Award.'
  },
  {
    question: 'Who should I contact for paper submission queries?',
    answer: 'For conference-related queries and assistance, please contact Prof. Sadiya Mansuri at +91 9284222597 or email icaiset@medicaps.ac.in.'
  }
];

// ──────────────────────────────────────────────
// Unified export  (for one-line imports)
// ──────────────────────────────────────────────
export const conferenceData = {
  conferenceInfo,
  heroContent,
  navLinks,
  importantDates,
  contactInfo,
  socialLinks,
  footerContent,
  venueInfo,
  committeeStatus,
  committeeData,
  conferenceCommittees,
  programChair,
  workingCommittee,
  internationalAdvisoryCommittee1,
  internationalAdvisoryCommittee2,
  previousConferences,
  registrationUrl,
  registrationFees,
  attendeeRegistrationFees,
  conferenceVision,
  conferenceMission,
  conferenceObjectives,
  expectedOutcomes,
  distinguishedSpeakerCategories,
  doctoralColloquium,
  publicationPlan,
  speakers,
  galleryImages,
  paperSubmissionInfo,
  submissionGuidelines,
  submissionSteps,
  conferenceTracks,
  submissionFAQs,
};
