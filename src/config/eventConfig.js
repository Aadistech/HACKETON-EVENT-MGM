/**
 * ============================================================================
 * CENTRAL EVENT CONFIGURATION
 * ============================================================================
 * Update this single file to customize every section of the hackathon portal.
 * All placeholder values are clearly marked so they can be swapped cleanly
 * when official college, event, problem statement, and sponsor details arrive.
 */

// Central Google Form Registration URL — replace with your live form link
export const GOOGLE_FORM_URL = 'ADD_GOOGLE_FORM_LINK_HERE';

export const eventConfig = {
  // --------------------------------------------------------------------------
  // 1. BRAND & IDENTITY (Placeholder)
  // --------------------------------------------------------------------------
  identity: {
    eventName: 'EVENT_NAME',
    year: '2027',
    edition: 'EDITION 01',
    shortCode: 'EVN // 27',
    tagline: 'INNOVATE. BUILD. BREAKTHROUGH.',
    subtitle:
      'A high-intensity collegiate hackathon where student innovators transform bold ideas into real-world engineering solutions.',
    collegeName: '[COLLEGE_NAME_PLACEHOLDER]',
    departmentName: '[DEPARTMENT_NAME_PLACEHOLDER]',
    organizingCommittee: '[ORGANIZING_COMMITTEE_PLACEHOLDER]',
    location: '[CITY, STATE — VENUE_PLACEHOLDER]',
    collegeLogoUrl: '', // Leave empty to render the futuristic geometric placeholder emblem
    eventLogoText: 'EV',
    statusBadge: 'REGISTRATIONS OPENING SOON // SAMPLE BUILD',
  },

  // --------------------------------------------------------------------------
  // 2. DATES & COUNTDOWN TARGET
  // --------------------------------------------------------------------------
  dates: {
    // ISO 8601 format with timezone offset (used by live countdown timer)
    eventStartISO: '2027-03-19T09:00:00+05:30',
    eventEndISO: '2027-03-20T18:00:00+05:30',
    displayDateRange: '[MONTH DD–DD, 2027]',
    durationLabel: '30 Hours',
    registrationDeadline: '[MONTH DD, 2027 • 11:59 PM IST]',
    venue: '[MAIN AUDITORIUM & INNOVATION LAB, CAMPUS_PLACEHOLDER]',
    mode: 'Hybrid (Online Screening + Offline Finale)',
  },

  // --------------------------------------------------------------------------
  // 3. NAVIGATION
  // --------------------------------------------------------------------------
  navigation: [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'problems', label: 'Problem Statements' },
    { id: 'schedule', label: 'Schedule' },
    { id: 'prizes', label: 'Prizes' },
    { id: 'rules', label: 'Rules' },
    { id: 'faq', label: 'FAQ' },
    { id: 'contact', label: 'Contact' },
  ],

  // --------------------------------------------------------------------------
  // 4. REGISTRATION & GOOGLE FORM INTEGRATION
  // --------------------------------------------------------------------------
  registration: {
    url: GOOGLE_FORM_URL,
    buttonLabel: 'Register Your Team',
    guidelinesAnchor: '#rules',
    status: 'Placeholder Link Configured',
    eligibility:
      'Open to undergraduate and postgraduate students from recognized colleges and universities with a valid student ID.',
    teamSize: '2 to 4 Members per Team (Sample)',
    individualAllowed: 'No solo participation — teams must have at least 2 members (Sample).',
    fee: '[₹0 / ₹XXX PER TEAM — PLACEHOLDER]',
    deadline: '[MONTH DD, 2027 • 11:59 PM IST]',
    instructions: [
      'Appoint one team leader to submit the official Google Form on behalf of the entire team.',
      'Ensure every member’s full name, institutional email, phone number, and college ID details are accurate.',
      'Select your preferred problem statement track and prepare a concise proposal deck using the official PPT template.',
      'Keep your confirmation email handy for screening updates and on-campus check-in.',
      'Note: All registration buttons on this portal redirect to the single centralized GOOGLE_FORM_URL.',
    ],
  },

  // --------------------------------------------------------------------------
  // 5. ABOUT & ANIMATED STATISTICS (Placeholders)
  // --------------------------------------------------------------------------
  about: {
    overview: [
      'EVENT_NAME 2027 is a flagship collegiate technology marathon built to challenge student engineers, designers, and problem-solvers to architect deployable prototypes under real-world constraints.',
      'Hosted by [DEPARTMENT_NAME_PLACEHOLDER] at [COLLEGE_NAME_PLACEHOLDER] in association with [ORGANIZING_COMMITTEE_PLACEHOLDER], this edition brings together interdisciplinary teams for mentorship, rapid prototyping, technical rigor, and high-stakes live demos.',
    ],
    objectives: [
      {
        title: 'Applied Engineering',
        description:
          'Move beyond slide decks by building functional software or hardware prototypes addressing real industry and civic challenges.',
      },
      {
        title: 'Peer & Mentor Collaboration',
        description:
          'Connect student teams directly with faculty advisors, alumni engineers, and domain mentors across multiple checkpoint reviews.',
      },
      {
        title: 'Innovation & Launchpad',
        description:
          'Empower standout projects with prize grants, portfolio visibility, recognition certificates, and pathways to incubation.',
      },
    ],
    participationDetails: [
      { label: 'Who Can Participate', value: 'UG / PG College Students (All Branches)' },
      { label: 'Participation Format', value: 'Round 1: PPT Screening • Round 2: On-Campus Build' },
      { label: 'Event Mode', value: 'Hybrid — Online Prelims + Offline Finale' },
      { label: 'Organizing Body', value: '[DEPARTMENT & COMMITTEE_PLACEHOLDER]' },
    ],
    stats: [
      { id: 'participants', value: 400, suffix: '+', label: 'Total Participants', note: 'Placeholder' },
      { id: 'teams', value: 100, suffix: '+', label: 'Number of Teams', note: 'Placeholder' },
      { id: 'problems', value: 5, suffix: '', label: 'Problem Statements', note: 'Sample Count' },
      { id: 'prizePool', value: 100, prefix: '₹', suffix: 'K+', label: 'Total Prize Pool', note: 'Placeholder' },
      { id: 'duration', value: 30, suffix: ' Hrs', label: 'Event Duration', note: 'Placeholder' },
    ],
  },

  // --------------------------------------------------------------------------
  // 6. PROBLEM STATEMENTS (Sample Placeholder Content — Easily Extensible)
  // --------------------------------------------------------------------------
  // Add unlimited objects to this array to automatically render new cards & filters.
  problemStatements: [
    {
      id: 'PS-01',
      title: 'Adaptive Cyber Threat Triage & Correlation Engine',
      category: 'Cybersecurity',
      difficulty: 'Advanced',
      isSample: true,
      shortDescription:
        'Design an automated dashboard that ingests noisy security logs, correlates multi-stage attack patterns, and prioritizes critical alerts for SOC teams.',
      detailedDescription:
        '[SAMPLE CONTENT] Modern campus and enterprise networks generate thousands of security alerts daily from firewalls, authentication gateways, and endpoint agents. Analysts face severe alert fatigue while real intrusion chains remain buried across fragmented logs. Build an intelligent triage platform that normalizes heterogeneous log events, links related indicators of compromise into clear incident timelines, and surfaces actionable remediation steps with explainable confidence scores.',
      expectedSolution:
        'A working prototype featuring log ingestion (CSV/JSON/stream simulation), automated correlation rules or ML-based anomaly clustering, an interactive attack-chain timeline dashboard, severity scoring, and exportable incident reports.',
      technologies: ['Python', 'FastAPI', 'React', 'ElasticSearch / SQLite', 'Scikit-learn', 'MITRE ATT&CK'],
    },
    {
      id: 'PS-02',
      title: 'Predictive Rural Triage & Diagnostic Assistant',
      category: 'Healthcare',
      difficulty: 'Intermediate',
      isSample: true,
      shortDescription:
        'Build an offline-friendly clinical decision support web app that helps primary health workers flag high-risk patient symptoms early.',
      detailedDescription:
        '[SAMPLE CONTENT] Primary healthcare centers in underserved areas often operate with limited specialist access and intermittent connectivity. Develop a lightweight, multilingual triage assistant that captures structured vitals and symptom inputs, highlights potential risk escalations for clinician review, and tracks follow-up priorities without storing exposed personal health records on unsecured clients.',
      expectedSolution:
        'A responsive PWA/web application with structured intake forms, transparent risk-scoring logic (with clear medical disclaimer), low-bandwidth/offline caching, patient queue prioritization, and anonymized analytics for health administrators.',
      technologies: ['React / Vite', 'IndexedDB / PWA', 'Python', 'TensorFlow Lite', 'FHIR Concepts', 'Tailwind CSS'],
    },
    {
      id: 'PS-03',
      title: 'AI-Driven Urban Mobility & Emergency Corridor System',
      category: 'Smart City',
      difficulty: 'Advanced',
      isSample: true,
      shortDescription:
        'Create a real-time traffic signal optimization simulation that dynamically clears priority corridors for emergency response vehicles.',
      detailedDescription:
        '[SAMPLE CONTENT] Emergency vehicles lose vital response minutes navigating congested intersections governed by static signal timers. Architect a predictive urban traffic engine that combines simulated intersection density, live GPS route projection, and adaptive signal phase scheduling to form green corridors while minimizing ripple-effect congestion across adjacent lanes.',
      expectedSolution:
        'An interactive map or grid simulation comparing baseline static signals against your adaptive algorithm, displaying live emergency ETA reductions, queue lengths, and manual override controls for dispatch operators.',
      technologies: ['TypeScript', 'Node.js', 'Leaflet / Mapbox', 'Reinforcement Learning', 'WebSockets', 'OpenCV'],
    },
    {
      id: 'PS-04',
      title: 'Explainable Expense Anomaly & Micro-Fraud Guard',
      category: 'FinTech',
      difficulty: 'Intermediate',
      isSample: true,
      shortDescription:
        'Develop a student- and SMB-friendly financial monitoring tool that detects duplicate charges, phishing invoices, and spending anomalies in real time.',
      detailedDescription:
        '[SAMPLE CONTENT] Small businesses and campus clubs frequently process hundreds of digital receipts, UPI transfers, and vendor invoices with minimal auditing tools. Design a smart verification engine that parses transaction histories or uploaded invoices, detects subtle inconsistencies or duplicate billing attempts, and presents human-readable risk explanations before payout approval.',
      expectedSolution:
        'A full-stack prototype supporting transaction batch upload or mock API feeds, OCR/text extraction for sample receipts, anomaly detection flags with plain-language reasoning, and a reviewer approval workflow.',
      technologies: ['React', 'Python', 'OCR / Tesseract', 'PostgreSQL', 'Isolation Forest', 'Chart.js / Recharts'],
    },
    {
      id: 'PS-05',
      title: 'Multi-Agent Campus Knowledge & Study Copilot',
      category: 'AI/ML',
      difficulty: 'Open Track',
      isSample: true,
      shortDescription:
        'Build a retrieval-augmented academic assistant that grounds every answer in uploaded syllabi, lecture notes, and institutional policy documents.',
      detailedDescription:
        '[SAMPLE CONTENT] Students routinely lose time searching across scattered PDFs, lab manuals, and department circulars for exact exam policies, prerequisites, and conceptual references. Create a source-grounded AI copilot that indexes multi-format study materials, answers queries strictly with inline page/document citations, and flags low-confidence responses instead of hallucinating.',
      expectedSolution:
        'A clean web interface allowing document upload, vector-based semantic retrieval, citation-linked answers, auto-generated revision quizzes/flashcards, and an evaluation view demonstrating retrieval accuracy.',
      technologies: ['React', 'LangChain / LlamaIndex', 'Vector DB', 'FastAPI', 'Embeddings', 'Markdown Rendering'],
    },
  ],

  // --------------------------------------------------------------------------
  // 7. EVENT SCHEDULE / TIMELINE (Placeholders)
  // --------------------------------------------------------------------------
  schedule: [
    {
      id: 'M-01',
      date: '[DAY 01 — MONTH DD, 2027]',
      time: '09:00 AM IST',
      title: 'Registration Opens',
      description: 'Official Google Form goes live for team registrations across eligible institutions.',
      status: 'Upcoming',
      phase: 'Phase I',
    },
    {
      id: 'M-02',
      date: '[DAY 05 — MONTH DD, 2027]',
      time: '12:00 PM IST',
      title: 'Problem Statements Released',
      description: 'Official preliminary tracks, constraints, and submission guidelines become accessible.',
      status: 'Upcoming',
      phase: 'Phase I',
    },
    {
      id: 'M-03',
      date: '[DAY 14 — MONTH DD, 2027]',
      time: '11:59 PM IST',
      title: 'Registration Closes',
      description: 'Final deadline to lock team rosters and submit team details via the registration form.',
      status: 'Upcoming',
      phase: 'Phase I',
    },
    {
      id: 'M-04',
      date: '[DAY 18 — MONTH DD, 2027]',
      time: '11:59 PM IST',
      title: 'PPT / Proposal Submission',
      description: 'Teams submit their architecture deck using the official presentation template.',
      status: 'Upcoming',
      phase: 'Screening',
    },
    {
      id: 'M-05',
      date: '[DAY 22 — MONTH DD, 2027]',
      time: '06:00 PM IST',
      title: 'Shortlisted Teams Announcement',
      description: 'Top finalist teams advancing to the offline campus finale are notified via email.',
      status: 'Upcoming',
      phase: 'Screening',
    },
    {
      id: 'M-06',
      date: '[FINALE DAY 1 — MONTH DD, 2027]',
      time: '09:00 AM IST',
      title: 'Hackathon Begins & Opening Ceremony',
      description: 'Check-in, briefing, kickoff timer activation, and workspace allocation on campus.',
      status: 'Upcoming',
      phase: 'Finale',
    },
    {
      id: 'M-07',
      date: '[FINALE DAY 1 — MONTH DD, 2027]',
      time: '04:00 PM & 10:30 PM',
      title: 'Mentoring Sessions & Checkpoints',
      description: 'Two structured mentor feedback rounds covering architecture, feasibility, and UX.',
      status: 'Upcoming',
      phase: 'Finale',
    },
    {
      id: 'M-08',
      date: '[FINALE DAY 2 — MONTH DD, 2027]',
      time: '01:00 PM IST',
      title: 'Project Submission Freeze',
      description: 'Final code repository commits, live demo links, and documentation lock.',
      status: 'Upcoming',
      phase: 'Finale',
    },
    {
      id: 'M-09',
      date: '[FINALE DAY 2 — MONTH DD, 2027]',
      time: '02:00 PM IST',
      title: 'Final Presentations & Jury Q&A',
      description: 'Live product demonstrations and technical defense before the judging panel.',
      status: 'Upcoming',
      phase: 'Finale',
    },
    {
      id: 'M-10',
      date: '[FINALE DAY 2 — MONTH DD, 2027]',
      time: '05:30 PM IST',
      title: 'Winners Announcement & Closing',
      description: 'Prize distribution, special category honors, certificate ceremony, and photo session.',
      status: 'Upcoming',
      phase: 'Finale',
    },
  ],

  // --------------------------------------------------------------------------
  // 8. PRIZES & REWARDS (Placeholders)
  // --------------------------------------------------------------------------
  prizes: {
    totalPool: '₹1,00,000+ [PLACEHOLDER]',
    podium: [
      {
        rank: 2,
        label: '1st Runner-Up',
        title: 'Second Prize',
        amount: '₹25,000',
        perks: ['Cash Prize (Placeholder)', 'Winner Trophy & Medal', 'Merit Certificate', 'Sponsor Swag Kit'],
        accent: 'silver',
      },
      {
        rank: 1,
        label: 'Grand Champion',
        title: 'First Prize',
        amount: '₹40,000',
        perks: ['Cash Prize (Placeholder)', 'Championship Trophy', 'Merit Certificate', 'Premium Goodies & Credits'],
        accent: 'crimson',
      },
      {
        rank: 3,
        label: '2nd Runner-Up',
        title: 'Third Prize',
        amount: '₹15,000',
        perks: ['Cash Prize (Placeholder)', 'Finalist Trophy & Medal', 'Merit Certificate', 'Sponsor Swag Kit'],
        accent: 'bronze',
      },
    ],
    specialAwards: [
      {
        title: 'Best Innovation & Technical Depth',
        reward: '₹10,000 [PLACEHOLDER]',
        description: 'Awarded to the team demonstrating exceptional engineering rigor and originality.',
      },
      {
        title: 'Best UI/UX & Product Craft',
        reward: '₹5,000 [PLACEHOLDER]',
        description: 'Recognizing intuitive user experience, polish, and accessibility in the prototype.',
      },
      {
        title: 'Best Rookie / All-Freshers Team',
        reward: '₹5,000 [PLACEHOLDER]',
        description: 'Encouraging standout first-year and second-year teams shipping high-impact builds.',
      },
    ],
    generalRewards: [
      {
        title: 'Goodies & Swag Kits',
        description: 'Official event stickers, badges, T-shirts, and partner merch for finalists (placeholder).',
      },
      {
        title: 'Official Certificates',
        description: 'Verified participation and merit certificates for all eligible teams and winners.',
      },
      {
        title: 'Sponsor Rewards & Credits',
        description: 'Cloud credits, API tiers, software vouchers, and internship fast-track opportunities.',
      },
    ],
  },

  // --------------------------------------------------------------------------
  // 9. RULES & GUIDELINES (Configurable)
  // --------------------------------------------------------------------------
  rules: [
    {
      number: '01',
      title: 'Eligibility',
      summary: 'Active college students from recognized institutions.',
      points: [
        'Participants must be enrolled in an undergraduate or postgraduate program with a valid college ID card.',
        'Inter-college teams are permitted unless restricted in the final official rulebook [PLACEHOLDER].',
      ],
    },
    {
      number: '02',
      title: 'Team Formation',
      summary: 'Cross-disciplinary teams are strongly encouraged.',
      points: [
        'Each participant may register in only one team for the duration of the hackathon.',
        'Team member swaps after registration closes require written approval from the organizing committee.',
      ],
    },
    {
      number: '03',
      title: 'Team Size',
      summary: '2 to 4 members per team (Sample configuration).',
      points: [
        'Solo entries are not accepted for the main competition track.',
        'Teams must designate a single Team Leader for all official correspondence and submissions.',
      ],
    },
    {
      number: '04',
      title: 'Registration Requirements',
      summary: 'Mandatory completion via the centralized Google Form.',
      points: [
        'Incomplete, duplicate, or inaccurate registration entries may be disqualified during screening.',
        'All shortlisted finalists must present physical or verified digital student ID at venue check-in.',
      ],
    },
    {
      number: '05',
      title: 'Project Development Guidelines',
      summary: 'Build fresh, working prototypes during the event window.',
      points: [
        'Core implementation code must be written during the official hackathon timeline.',
        'Publicly available open-source libraries, frameworks, and standard APIs are permitted with proper attribution.',
      ],
    },
    {
      number: '06',
      title: 'Technology Usage Policy',
      summary: 'Freedom of stack with transparent AI & API disclosure.',
      points: [
        'Teams may choose any programming language, cloud platform, database, or hardware kit.',
        'Use of AI coding assistants or pre-trained models must be disclosed clearly during jury evaluation.',
      ],
    },
    {
      number: '07',
      title: 'Submission Guidelines',
      summary: 'Strict adherence to repository and demo freeze deadlines.',
      points: [
        'Submit a public/accessible Git repository URL, clear README setup notes, and demo presentation.',
        'Late commits made after the official freeze timestamp will not be considered for scoring.',
      ],
    },
    {
      number: '08',
      title: 'Plagiarism Policy',
      summary: 'Zero tolerance for copied repositories or recycled projects.',
      points: [
        'Previously submitted hackathon builds or plagiarized codebases result in immediate disqualification.',
        'Automated and manual code similarity checks may be performed before final rankings are locked.',
      ],
    },
    {
      number: '09',
      title: 'Judging Criteria',
      summary: 'Balanced evaluation across engineering and impact.',
      points: [
        'Innovation & Problem Relevance (25%), Technical Architecture & Execution (30%), Usability & Design (20%), Feasibility & Impact (15%), Pitch & Q&A (10%).',
        'Decisions made by the official jury panel are final and binding.',
      ],
    },
    {
      number: '10',
      title: 'Code of Conduct',
      summary: 'Respectful, inclusive, and safe campus environment.',
      points: [
        'Harassment, discrimination, disruptive behavior, or violation of campus safety rules leads to removal.',
        'Teams are responsible for the security of their own laptops, chargers, and personal belongings.',
      ],
    },
  ],

  // --------------------------------------------------------------------------
  // 10. DOWNLOADS (Brochure & PPT Template Placeholders)
  // --------------------------------------------------------------------------
  downloads: {
    brochure: {
      title: 'Official Event Brochure',
      format: 'PDF • Placeholder File',
      size: '~2.4 MB (Sample)',
      description:
        'Complete overview of tracks, rules, schedule, venue logistics, sponsorship benefits, and event contacts.',
      url: 'ADD_BROCHURE_PDF_URL_HERE',
    },
    pptTemplate: {
      title: 'Official PPT Submission Template',
      format: 'PPTX • Placeholder File',
      size: '~1.1 MB (Sample)',
      description:
        'Standardized slide deck format required for Round 1 preliminary screening and architecture proposals.',
      url: 'ADD_PPT_TEMPLATE_URL_HERE',
    },
  },

  // --------------------------------------------------------------------------
  // 11. SPONSORS (Placeholder Tiers)
  // --------------------------------------------------------------------------
  sponsors: [
    {
      tier: 'Title Sponsor',
      items: [{ name: 'TITLE SPONSOR PLACEHOLDER', tag: 'Partner Slot Open', logoUrl: '' }],
    },
    {
      tier: 'Gold & Platform Partners',
      items: [
        { name: 'GOLD PARTNER 01', tag: 'Cloud & Infra Slot', logoUrl: '' },
        { name: 'GOLD PARTNER 02', tag: 'Developer Tools Slot', logoUrl: '' },
        { name: 'GOLD PARTNER 03', tag: 'AI Platform Slot', logoUrl: '' },
      ],
    },
    {
      tier: 'Community & Media Partners',
      items: [
        { name: 'COMMUNITY 01', tag: 'Tech Club', logoUrl: '' },
        { name: 'COMMUNITY 02', tag: 'Student Chapter', logoUrl: '' },
        { name: 'MEDIA PARTNER', tag: 'Campus Press', logoUrl: '' },
        { name: 'ECOSYSTEM PARTNER', tag: 'Incubation Cell', logoUrl: '' },
      ],
    },
  ],

  // --------------------------------------------------------------------------
  // 12. EVENT GALLERY (Placeholder Visual Cards)
  // --------------------------------------------------------------------------
  gallery: [
    {
      id: 'G-01',
      title: 'Opening Keynote & Track Briefing',
      caption: '[PHOTO PLACEHOLDER] Main auditorium packed with student builders during kickoff.',
      tag: 'Ceremony',
      imageUrl: '', // Paste real image URL or /images/... path later
    },
    {
      id: 'G-02',
      title: 'Midnight Sprint Floor',
      caption: '[PHOTO PLACEHOLDER] Teams debugging APIs, neural pipelines, and frontend builds overnight.',
      tag: 'Build Phase',
      imageUrl: '',
    },
    {
      id: 'G-03',
      title: 'Mentor Architecture Reviews',
      caption: '[PHOTO PLACEHOLDER] Industry mentors providing hands-on technical guidance to finalists.',
      tag: 'Mentorship',
      imageUrl: '',
    },
    {
      id: 'G-04',
      title: 'Live Prototype Demos',
      caption: '[PHOTO PLACEHOLDER] Finalist teams presenting functional solutions before the jury.',
      tag: 'Pitching',
      imageUrl: '',
    },
    {
      id: 'G-05',
      title: 'Hardware & IoT Workbench',
      caption: '[PHOTO PLACEHOLDER] Edge sensors, microcontrollers, and live telemetry testbeds.',
      tag: 'Hardware',
      imageUrl: '',
    },
    {
      id: 'G-06',
      title: 'Championship Award Ceremony',
      caption: '[PHOTO PLACEHOLDER] Winning teams celebrating on stage with trophies and prizes.',
      tag: 'Finale',
      imageUrl: '',
    },
  ],

  // --------------------------------------------------------------------------
  // 13. FAQ (Configurable Accordion)
  // --------------------------------------------------------------------------
  faq: [
    {
      question: 'Who can participate?',
      answer:
        'Any currently enrolled undergraduate or postgraduate student from a recognized college or university can participate with a valid student ID card. Exact eligibility rules will be finalized in the official rulebook.',
    },
    {
      question: 'Can students from different colleges participate?',
      answer:
        'Yes, inter-college teams are generally welcome in our sample format so students can collaborate across campuses and disciplines. Please verify the final official rulebook once released.',
    },
    {
      question: 'What is the maximum team size?',
      answer:
        'In the placeholder configuration, each team can have between 2 and 4 members. The finalized team size limit will be updated here and in the registration form.',
    },
    {
      question: 'Is individual participation allowed?',
      answer:
        'No — solo participation is not permitted under the current configuration. Every team must consist of at least 2 registered members.',
    },
    {
      question: 'How do I register?',
      answer:
        'Click any "Register Your Team" button on this website to open the official Google Form. Only the team leader needs to submit the form with accurate details for all team members.',
    },
    {
      question: 'Is there a registration fee?',
      answer:
        'The registration fee is currently a placeholder ([₹0 / ₹XXX PER TEAM]). Official fee details and payment instructions (if applicable) will be updated directly in this portal and the Google Form.',
    },
    {
      question: 'Do participants need to bring laptops?',
      answer:
        'Yes, every participant should bring their own laptop, chargers, valid student ID card, extension cords (recommended), and any specialized hardware kits needed for their build.',
    },
    {
      question: 'Will accommodation be provided?',
      answer:
        'On-campus rest zones, Wi-Fi, power backup, and refreshment arrangements for the offline finale will be confirmed in the final event brochure [PLACEHOLDER].',
    },
    {
      question: 'How will projects be evaluated?',
      answer:
        'Projects are evaluated on innovation, technical architecture, working prototype quality, UI/UX polish, real-world feasibility, and live jury presentation & Q&A.',
    },
    {
      question: 'Whom should I contact for assistance?',
      answer:
        'You can reach out to the faculty or student coordinators listed in the Contact section via email or phone for queries related to registration, problem statements, or venue logistics.',
    },
  ],

  // --------------------------------------------------------------------------
  // 14. ORGANIZERS & CONTACT (Placeholders)
  // --------------------------------------------------------------------------
  contact: {
    collegeName: '[COLLEGE_NAME_PLACEHOLDER]',
    departmentName: '[DEPARTMENT_NAME_PLACEHOLDER]',
    committeeName: '[ORGANIZING_COMMITTEE_PLACEHOLDER]',
    address: '[STREET ADDRESS, CAMPUS BUILDING, CITY, STATE — PINCODE]',
    email: 'hackathon@college-placeholder.edu',
    phonePrimary: '+91 90000 00001',
    phoneSecondary: '+91 90000 00002',
    officeHours: 'Mon – Sat • 09:30 AM to 05:30 PM IST (Placeholder)',
    facultyCoordinators: [
      {
        name: '[Faculty Coordinator Name 1]',
        role: 'Convener / Associate Professor',
        department: '[Department Placeholder]',
        email: 'faculty1@college-placeholder.edu',
        phone: '+91 90000 00001',
      },
      {
        name: '[Faculty Coordinator Name 2]',
        role: 'Co-Convener / Assistant Professor',
        department: '[Department Placeholder]',
        email: 'faculty2@college-placeholder.edu',
        phone: '+91 90000 00002',
      },
    ],
    studentCoordinators: [
      {
        name: '[Student Lead Name 1]',
        role: 'Overall Student Lead',
        email: 'lead1@college-placeholder.edu',
        phone: '+91 90000 00003',
      },
      {
        name: '[Student Lead Name 2]',
        role: 'Technical & Operations Lead',
        email: 'lead2@college-placeholder.edu',
        phone: '+91 90000 00004',
      },
      {
        name: '[Student Lead Name 3]',
        role: 'PR & Registrations Lead',
        email: 'lead3@college-placeholder.edu',
        phone: '+91 90000 00005',
      },
    ],
    socials: [
      { name: 'Instagram', handle: '@event_placeholder', url: 'https://instagram.com' },
      { name: 'LinkedIn', handle: 'EVENT_NAME Official', url: 'https://linkedin.com' },
      { name: 'GitHub', handle: 'org-placeholder', url: 'https://github.com' },
      { name: 'X / Twitter', handle: '@event_placeholder', url: 'https://x.com' },
      { name: 'Discord', handle: 'Join Server (Soon)', url: 'ADD_DISCORD_URL_HERE' },
    ],
  },

  // --------------------------------------------------------------------------
  // 15. FOOTER
  // --------------------------------------------------------------------------
  footer: {
    blurb:
      'Official student-led hackathon portal. All event data, problem statements, dates, and rewards are currently placeholder entries managed via src/config/eventConfig.js.',
    copyright: '© 2027 [COLLEGE_NAME_PLACEHOLDER] — [ORGANIZING_COMMITTEE_PLACEHOLDER]. All rights reserved.',
  },
};

/**
 * Helper to check whether a configured link is a real external URL or still a placeholder.
 */
export function isConfiguredUrl(url) {
  if (!url || typeof url !== 'string') return false;
  const trimmed = url.trim();
  return (
    (trimmed.startsWith('https://') || trimmed.startsWith('http://') || trimmed.startsWith('/')) &&
    !trimmed.includes('ADD_') &&
    !trimmed.includes('PLACEHOLDER')
  );
}
