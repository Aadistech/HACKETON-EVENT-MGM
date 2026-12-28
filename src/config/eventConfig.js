/**
 * ============================================================================
 * CENTRAL EVENT CONFIGURATION — NEXUSHACK 2027 (1.0)
 * ============================================================================
 * Update this single file to customize every section of the hackathon portal.
 */

// Central Google Form Registration URL — replace with your live Google Form link
export const GOOGLE_FORM_URL = "https://forms.gle/E9N7ME3KniaULfLm7";

export const eventConfig = {
  // --------------------------------------------------------------------------
  // 0. SITE STATUS / POPUP NOTICE
  // --------------------------------------------------------------------------
  siteNotice: {
    underDevelopment: true,
    badge: "SYSTEM NOTICE",
    title: "Site Under Development",
    message:
      "This portal is currently under active development. Please check back later for live registrations and updates.",
    buttonText: "Got It",
  },

  // --------------------------------------------------------------------------
  // 1. BRAND & IDENTITY
  // --------------------------------------------------------------------------
  identity: {
    eventName: "NEXUSHACK",
    year: "2027",
    edition: "EDITION 1.0",
    shortCode: "NXH // 1.0",
    tagline: "INNOVATE. BUILD. BREAKTHROUGH.",
    subtitle:
      "Step into the arena at NEXUSHACK 2027, a high-energy collegiate hackathon hosted by HEXZENTECH where FY, SY, and TY builders turn bold ideas into working solutions under live competition pressure.",
    collegeName: "MGM College of CS and IT",
    departmentName: "Department of CS & IT",
    organizingCommittee: "HEXZENTECH Club",
    location: "Lab 2, MGM College of CSIT, Kamothe, Sector 1, Navi Mumbai",
    collegeLogoUrl: "/nexushack-logo.svg",
    eventLogoText: "NX",
    statusBadge: "NEXUSHACK 1.0 // REGISTRATIONS OPENING SOON",
  },

  // --------------------------------------------------------------------------
  // 2. DATES & COUNTDOWN TARGET
  // --------------------------------------------------------------------------
  dates: {
    countdownTBA: true, // Displays "??" across Days / Hours / Mins / Secs until finalized
    countdownPlaceholder: {
      days: "??",
      hours: "??",
      minutes: "??",
      seconds: "??",
    },
    eventStartISO: "2027-03-19T09:00:00+05:30",
    eventEndISO: "2027-03-19T18:00:00+05:30",
    displayDateRange: "DATES TO BE ANNOUNCED • 2027",
    durationLabel: "TBA (On-Campus)",
    registrationDeadline: "TO BE ANNOUNCED",
    venue:
      "Lab 2, MGM College of CSIT, Kamothe, Sector 1, Navi Mumbai, Maharashtra",
    mode: "Offline (On-Campus at Lab 2)",
  },

  // --------------------------------------------------------------------------
  // 3. NAVIGATION
  // --------------------------------------------------------------------------
  navigation: [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "problems", label: "Problem Statements" },
    { id: "schedule", label: "Schedule" },
    { id: "prizes", label: "Prizes" },
    { id: "rules", label: "Rules" },
    { id: "faq", label: "FAQ" },
    { id: "contact", label: "Contact" },
  ],

  // --------------------------------------------------------------------------
  // 4. REGISTRATION & GOOGLE FORM INTEGRATION
  // --------------------------------------------------------------------------
  registration: {
    url: GOOGLE_FORM_URL,
    buttonLabel: "Register Your Team",
    guidelinesAnchor: "#rules",
    status: "Under Development",
    eligibility:
      "Exclusively open to FY, SY, and TY students with a valid college ID card.",
    teamSize: "Single (1) • Duo (2) • Quad (4)",
    individualAllowed:
      "Solo participation is allowed along with Duo (2) and Quad (4) team formats.",
    fee: "₹100 Single • ₹150 Duo • ₹200 Quad",
    feeTiers: [
      {
        format: "Single (Solo)",
        members: "1 Member",
        fee: "₹100",
        tag: "Solo Builder",
      },
      { format: "Duo Team", members: "2 Members", fee: "₹150", tag: "Popular" },
      {
        format: "Quad Team",
        members: "4 Members",
        fee: "₹200",
        tag: "Best Value",
      },
    ],
    deadline: "TO BE ANNOUNCED",
    instructions: [
      "Choose your entry format: Single (1 member: ₹100), Duo (2 members: ₹150), or Quad (4 members: ₹200).",
      "Eligibility: Only FY, SY, and TY students carrying a valid college ID card may participate.",
      "Submit your entry through the official Google Form using accurate names, emails, phone numbers, and year of study.",
      "For Duo and Quad teams, appoint one Team Leader to submit the form for the entire squad.",
      "Problem statements will be revealed live at the venue (Lab 2, MGM College of CSIT, Kamothe, Sector 1, Navi Mumbai). Come prepared with laptops, chargers, and ready dev environments.",
    ],
  },

  // --------------------------------------------------------------------------
  // 5. ABOUT & ANIMATED STATISTICS
  // --------------------------------------------------------------------------
  about: {
    overview: [
      "NEXUSHACK 2027 (Edition 1.0) is the inaugural flagship coding and innovation showdown organized by HEXZENTECH under the Department of CS & IT at MGM College of CS and IT, Kamothe.",
      "Built to spark hands-on engineering, creative problem-solving, and healthy competition among FY, SY, and TY students, NEXUSHACK keeps the playing field completely level by unveiling official problem statements live on-campus at Lab 2, MGM College of CSIT, Kamothe, Sector 1, Navi Mumbai.",
    ],
    objectives: [
      {
        title: "Fair On-Spot Challenges",
        description:
          "Every participant and team receives the official problem statements simultaneously at the venue, rewarding real-time thinking and execution.",
      },
      {
        title: "Hands-On Building",
        description:
          "Turn raw concepts into live, demo-ready prototypes with guidance from faculty mentors and HEXZENTECH student coordinators.",
      },
      {
        title: "Campus Tech Culture",
        description:
          "Connect FY, SY, and TY innovators across CS & IT to collaborate, ship fast, sharpen pitching skills, and build standout portfolios.",
      },
    ],
    participationDetails: [
      {
        label: "Who Can Participate",
        value: "FY, SY & TY Students (Valid ID Required)",
      },
      { label: "Team Formats", value: "Single (1) • Duo (2) • Quad (4)" },
      {
        label: "Registration Fees",
        value: "₹100 Single • ₹150 Duo • ₹200 Quad",
      },
      {
        label: "Venue & Mode",
        value:
          "Offline, Lab 2, MGM College of CSIT, Kamothe, Sector 1, Navi Mumbai",
      },
      { label: "Organizer", value: "HEXZENTECH Club • Department of CS & IT" },
    ],
    stats: [
      {
        id: "participants",
        value: 150,
        suffix: "+",
        label: "Expected Builders",
        note: "Open Slots",
      },
      {
        id: "teams",
        textValue: "1 / 2 / 4",
        label: "Squad Formats",
        note: "Solo • Duo • Quad",
      },
      {
        id: "problems",
        textValue: "ON-SPOT",
        label: "Problem Statements",
        note: "Revealed at Lab 2, MGM College of CSIT",
      },
      {
        id: "prizePool",
        textValue: "SOON",
        label: "Total Prize Pool",
        note: "Coming Soon",
      },
      {
        id: "duration",
        textValue: "1.0",
        label: "Inaugural Edition",
        note: "NEXUSHACK 2027",
      },
    ],
  },

  // --------------------------------------------------------------------------
  // 6. PROBLEM STATEMENTS — ON-SPOT VENUE REVEAL
  // --------------------------------------------------------------------------
  problemReveal: {
    onSpotReveal: true,
    badge: "",
    headline: "Problem Statements Unlock at the Venue",
    description:
      "To ensure 100% fairness and spontaneous innovation, all official NEXUSHACK 2027 problem statements will be distributed live at Lab 2, MGM College of CSIT, Kamothe, Sector 1, Navi Mumbai on event day.",
    venueLine:
      "Lab 2, MGM College of CSIT, Kamothe, Sector 1, Navi Mumbai, Maharashtra",
    lockedSlots: [
      {
        id: "PS-01",
        domain: "TBA",
        hint: "Revealed Live at Kickoff",
      },
      {
        id: "PS-02",
        domain: "TBA",
        hint: "Revealed Live at Kickoff",
      },
      {
        id: "PS-03",
        domain: "TBA",
        hint: "Revealed Live at Kickoff",
      },
    ],
  },
  problemStatements: [],

  // --------------------------------------------------------------------------
  // 7. EVENT SCHEDULE / TIMELINE
  // --------------------------------------------------------------------------
  schedule: [
    {
      id: "M-01",
      date: "[DATE TBA]",
      time: "TBA",
      title: "Registration Opens",
      description:
        "Official Google Form opens for Single, Duo, and Quad entries from FY, SY, and TY.",
      status: "Upcoming",
      phase: "Phase I",
    },
    {
      id: "M-02",
      date: "[DATE TBA]",
      time: "TBA",
      title: "Registration Closes",
      description: "Final deadline to confirm entries and fee verification.",
      status: "Upcoming",
      phase: "Phase I",
    },
    {
      id: "M-03",
      date: "[EVENT DAY]",
      time: "Morning",
      title: "Check-In at Lab 2",
      description:
        "ID verification (FY/SY/TY), seating allocation, and briefing by HEXZENTECH.",
      status: "Upcoming",
      phase: "Kickoff",
    },
    {
      id: "M-04",
      date: "[EVENT DAY]",
      time: "Kickoff",
      title: "Problem Statements Unveiled Live",
      description:
        "Official challenge statements are disclosed simultaneously to all squads at the venue.",
      status: "Upcoming",
      phase: "Reveal",
    },
    {
      id: "M-05",
      date: "[EVENT DAY]",
      time: "Build Sprint",
      title: "Active Hacking & Mentorship",
      description:
        "Design, build, test, and refine your prototype with faculty and club mentor check-ins.",
      status: "Upcoming",
      phase: "Build",
    },
    {
      id: "M-06",
      date: "[EVENT DAY]",
      time: "Submission",
      title: "Project Freeze & Final Demos",
      description:
        "Code freeze followed by live project demonstrations before the judging panel.",
      status: "Upcoming",
      phase: "Finale",
    },
    {
      id: "M-07",
      date: "[EVENT DAY]",
      time: "Closing",
      title: "Winners Announcement & Certificates",
      description:
        "Results declaration, prize distribution, and official closing by MGM College of CS and IT.",
      status: "Upcoming",
      phase: "Finale",
    },
  ],

  // --------------------------------------------------------------------------
  // 8. PRIZES & REWARDS
  // --------------------------------------------------------------------------
  prizes: {
    totalPool: "COMING SOON",
    isComingSoon: true,
    podium: [
      {
        rank: 2,
        label: "1st Runner-Up",
        title: "Second Prize",
        amount: "COMING SOON",
        perks: [
          "Prize Reveal Soon",
          "Runner-Up Recognition",
          "Merit Certificate",
          "Event Goodies (TBA)",
        ],
        accent: "silver",
      },
      {
        rank: 1,
        label: "Grand Champion",
        title: "First Prize",
        amount: "COMING SOON",
        perks: [
          "Grand Prize Reveal Soon",
          "Champion Trophy",
          "Merit Certificate",
          "Exclusive Recognition",
        ],
        accent: "crimson",
      },
      {
        rank: 3,
        label: "2nd Runner-Up",
        title: "Third Prize",
        amount: "COMING SOON",
        perks: [
          "Prize Reveal Soon",
          "2nd Runner-Up Recognition",
          "Merit Certificate",
          "Event Goodies (TBA)",
        ],
        accent: "bronze",
      },
    ],
    specialAwards: [
      {
        title: "Best Innovation & Concept",
        reward: "COMING SOON",
        description:
          "Recognizing standout originality and creative problem-solving.",
      },
      {
        title: "Best Technical Execution",
        reward: "COMING SOON",
        description:
          "Awarded for clean architecture, working demo stability, and engineering depth.",
      },
      {
        title: "Rising FY/SY Builders Award",
        reward: "COMING SOON",
        description:
          "Celebrating impressive builds from emerging first- and second-year innovators.",
      },
    ],
    generalRewards: [
      {
        title: "Official Certificates",
        description:
          "Verified participation and winner certificates from MGM College of CS and IT & HEXZENTECH.",
      },
      {
        title: "Goodies & Recognition",
        description:
          "Exciting goodies and spotlight features for standout teams. Details revealing soon.",
      },
      {
        title: "Sponsorship Perks",
        description:
          "Additional partner rewards and prizes will be announced alongside the prize pool reveal.",
      },
    ],
  },

  // --------------------------------------------------------------------------
  // 9. RULES & GUIDELINES
  // --------------------------------------------------------------------------
  rules: [
    {
      number: "01",
      title: "Eligibility",
      summary: "FY, SY, and TY students with valid college ID.",
      points: [
        "Participation is open exclusively to FY, SY, and TY students.",
        "Every participant must carry a valid college ID card for verification at Lab 2, MGM College of CSIT, Kamothe, Sector 1, Navi Mumbai.",
      ],
    },
    {
      number: "02",
      title: "Team Formation & Size",
      summary: "Single (1), Duo (2), or Quad (4) formats allowed.",
      points: [
        "Participants may compete as Single (1 member), Duo (2 members), or Quad (4 members).",
        "Each student may register in only one entry. Team changes require prior approval from HEXZENTECH organizers.",
      ],
    },
    {
      number: "03",
      title: "Registration Fee Structure",
      summary: "₹100 Single • ₹150 Duo • ₹200 Quad.",
      points: [
        "Single (Solo): ₹100 • Duo (2 Members): ₹150 • Quad (4 Members): ₹200.",
        "Registration is confirmed only after submitting the official Google Form and completing fee verification.",
      ],
    },
    {
      number: "04",
      title: "On-Spot Problem Statement Reveal",
      summary: "All challenges are unveiled live at the venue.",
      points: [
        "Problem statements will be provided directly at Lab 2, MGM College of CSIT, Kamothe, Sector 1, Navi Mumbai on event day.",
        "Teams must build their solution strictly around the assigned/chosen challenge disclosed at kickoff.",
      ],
    },
    {
      number: "05",
      title: "Project Development Guidelines",
      summary: "Original work built live during the event window.",
      points: [
        "Core code and implementation must be developed during the official hackathon hours.",
        "Standard open-source libraries, frameworks, and public APIs are permitted with proper attribution.",
      ],
    },
    {
      number: "06",
      title: "Technology & AI Policy",
      summary: "Any stack permitted with transparent disclosure.",
      points: [
        "Teams may use any programming language, framework, or tech stack suited to the challenge.",
        "If AI tools or pre-trained APIs are used, teams must disclose them clearly during evaluation.",
      ],
    },
    {
      number: "07",
      title: "Submission Guidelines",
      summary: "Present a working demo before the freeze deadline.",
      points: [
        "All entries must submit their project source/link and demo materials before the announced time freeze.",
        "Late submissions after the official buzzer will not be evaluated.",
      ],
    },
    {
      number: "08",
      title: "Plagiarism Policy",
      summary: "Zero tolerance for copied or pre-built projects.",
      points: [
        "Submitting pre-built projects or plagiarized repositories leads to immediate disqualification.",
        "Judges and HEXZENTECH reviewers may inspect code history and ask implementation questions.",
      ],
    },
    {
      number: "09",
      title: "Judging Criteria",
      summary: "Evaluated on innovation, execution, and impact.",
      points: [
        "Innovation & Relevance, Technical Implementation, Working Prototype, UI/UX Clarity, and Live Presentation.",
        "Final scores and decisions of the judging panel are binding.",
      ],
    },
    {
      number: "10",
      title: "Code of Conduct & Venue Etiquette",
      summary: "Respect lab equipment and fellow participants.",
      points: [
        "Maintain respectful, collaborative behavior throughout the event inside Lab 2 and campus premises.",
        "Participants are responsible for their own laptops, chargers, and personal belongings.",
      ],
    },
  ],

  // --------------------------------------------------------------------------
  // 10. DOWNLOADS
  // --------------------------------------------------------------------------
  downloads: {
    brochure: {
      title: "Official Event Brochure",
      format: "PDF • Coming Soon",
      size: "TBA",
      description:
        "Official NEXUSHACK 2027 rulebook, schedule, venue directions for Lab 2, and event overview.",
      url: "ADD_BROCHURE_PDF_URL_HERE",
    },
    pptTemplate: {
      title: "Presentation Deck Template",
      format: "PPTX • Coming Soon",
      size: "TBA",
      description:
        "Optional standardized pitch deck format for final judging presentations at the venue.",
      url: "ADD_PPT_TEMPLATE_URL_HERE",
    },
  },

  // --------------------------------------------------------------------------
  // 11. SPONSORS & PARTNERS (1 Row × 3 Columns Layout)
  // --------------------------------------------------------------------------
  sponsors: [
    {
      tier: "Sponsors & Partners",
      layout: "three-col",
      items: [
        {
          name: "MGM College of CS & IT",
          tag: "Host Institution • Kamothe",
          logoUrl: "https://mgmccsitcoc.org/images/logo.png",
          lightBadge: true,
        },
        {
          name: "Zen-Tech",
          tag: "Technology & Co-Organizing Partner",
          logoUrl: "https://teju0051.github.io/Assets/zentehc-remove-bg.png",
          lightBadge: true,
        },
        {
          name: "HexMind",
          tag: "Innovation & Co-Organizing Partner",
          logoUrl: "https://www.hexmind.in/HEXMIND-WHITE-BG.png",
          lightBadge: true,
        },
      ],
    },
    {
      tier: "Title & Gold Sponsors",
      layout: "three-col",
      items: [
        { name: "PARTNER SLOT 01", tag: "Sponsorship Open", logoUrl: "" },
        { name: "PARTNER SLOT 02", tag: "Sponsorship Open", logoUrl: "" },
        { name: "PARTNER SLOT 03", tag: "Sponsorship Open", logoUrl: "" },
      ],
    },
  ],

  // --------------------------------------------------------------------------
  // 12. EVENT GALLERY
  // --------------------------------------------------------------------------
  gallery: [
    {
      id: "G-01",
      title: "Opening Briefing at Lab 2",
      caption:
        "Moments from NEXUSHACK 2027 Edition 1.0 will be archived here after event day.",
      tag: "Kickoff",
      imageUrl: "",
    },
    {
      id: "G-02",
      title: "Live Problem Statement Reveal",
      caption:
        "The moment the encrypted challenge tracks unlock on-campus at MGM College of CS and IT.",
      tag: "Reveal",
      imageUrl: "",
    },
    {
      id: "G-03",
      title: "Coding Sprint Floor",
      caption:
        "Single, Duo, and Quad squads building prototypes side-by-side inside Lab 2, MGM College of CSIT, Kamothe, Sector 1, Navi Mumbai.",
      tag: "Build Phase",
      imageUrl: "",
    },
    {
      id: "G-04",
      title: "Mentor Reviews & Debugging",
      caption:
        "Faculty and HEXZENTECH coordinators guiding builders through architecture challenges.",
      tag: "Mentorship",
      imageUrl: "",
    },
    {
      id: "G-05",
      title: "Live Prototype Demos",
      caption:
        "Finalist demonstrations and technical Q&A before the jury panel.",
      tag: "Pitching",
      imageUrl: "",
    },
    {
      id: "G-06",
      title: "NEXUSHACK 1.0 Champions",
      caption:
        "Prize distribution, certificates, and group celebration photos coming soon.",
      tag: "Finale",
      imageUrl: "",
    },
  ],

  // --------------------------------------------------------------------------
  // 13. FAQ
  // --------------------------------------------------------------------------
  faq: [
    {
      question: "Who can participate in NEXUSHACK 2027?",
      answer:
        "FY, SY, and TY students with a valid college ID card are eligible to participate in NEXUSHACK 2027 (Edition 1.0).",
    },
    {
      question: "What are the allowed team sizes?",
      answer:
        "You can participate as Single (1 member), Duo (2 members), or Quad (4 members). Choose the format that best matches your squad!",
    },
    {
      question: "Is individual (solo) participation allowed?",
      answer:
        "Yes! Solo participation is allowed under the Single entry tier at ₹100.",
    },
    {
      question: "What is the registration fee?",
      answer:
        "Registration fees are: ₹100 for Single (1 member), ₹150 for Duo (2 members), and ₹200 for Quad (4 members).",
    },
    {
      question: "When and where will problem statements be released?",
      answer:
        "All official problem statements will be provided live at the event venue, Lab 2, MGM College of CSIT, Kamothe, Sector 1, Navi Mumbai, during kickoff.",
    },
    {
      question: "What is the prize pool?",
      answer:
        "The official total prize pool and category breakdown are marked as COMING SOON and will be announced shortly by HEXZENTECH.",
    },
    {
      question: "How do I register?",
      answer:
        'Click any "Register Your Team" button on this portal to open the official Google Form once live. For Duo or Quad entries, the Team Leader submits the form for the group.',
    },
    {
      question: "Where is the event venue?",
      answer:
        "Lab 2, MGM College of CSIT, Kamothe, Sector 1, Navi Mumbai, Maharashtra.",
    },
    {
      question: "Do participants need to bring laptops?",
      answer:
        "Yes, participants are encouraged to bring their own laptops, chargers, valid student ID cards, and any pre-installed development tools they prefer.",
    },
    {
      question: "Whom should I contact for assistance?",
      answer:
        "Reach out to contact@hexmind.in or contact our faculty and student coordinators listed in the Contact section below.",
    },
  ],

  // --------------------------------------------------------------------------
  // 14. ORGANIZERS & CONTACT
  // --------------------------------------------------------------------------
  contact: {
    collegeName: "MGM College of CS and IT",
    departmentName: "Department of CS & IT",
    committeeName: "HEXZENTECH Club",
    address:
      "Lab 2, MGM College of CSIT, Kamothe, Sector 1, Navi Mumbai, Maharashtra",
    email: "contact@hexmind.in",
    phonePrimary: "+91 86521 11277",
    phoneSecondary: "+91 87678 42915",
    officeHours: "Mon – Sat • Campus Hours",
    mapEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d235.75362222001263!2d73.1056355781406!3d19.0171676918853!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7e9e7f7b690b9%3A0xd3d4bbcf55c93673!2sMgm%20college%20of%20commerce!5e0!3m2!1sen!2sin!4v1798209005582!5m2!1sen!2sin",
    facultyCoordinators: [
      {
        name: "Manisha Firake",
        role: "Faculty Coordinator • Department of CS & IT",
        department: "MGM College of CS and IT",
        email: "contact@hexmind.in",
        phone: "",
      },
      {
        name: "Punit Bajpai",
        role: "Faculty Coordinator • Department of CS & IT",
        department: "MGM College of CS and IT",
        email: "contact@hexmind.in",
        phone: "",
      },
    ],
    studentCoordinators: [
      {
        name: "Padmaj Jadhav",
        role: "Student Coordinator",
        email: "contact@hexmind.in",
        phone: "+91 86521 11277",
      },
      {
        name: "Aaditya Jadhav",
        role: "Student Coordinator",
        email: "contact@hexmind.in",
        phone: "+91 87678 42915",
      },
      {
        name: "Parth",
        role: "Student Coordinator",
        email: "contact@hexmind.in",
        phone: "+91 81080 47421",
      },
    ],
    admins: [
      {
        name: "Tejas Shinde",
        role: "Admin",
        email: "contact@hexmind.in",
        phone: "+91 77383 42274",
      },
    ],
    socials: [
      {
        name: "Instagram",
        handle: "@hexzentech",
        url: "ADD_INSTAGRAM_URL_HERE",
      },
      { name: "LinkedIn", handle: "HEXZENTECH", url: "ADD_LINKEDIN_URL_HERE" },
      { name: "GitHub", handle: "HEXZENTECH", url: "ADD_GITHUB_URL_HERE" },
      {
        name: "WhatsApp Community",
        handle: "Coming Soon",
        url: "ADD_WHATSAPP_URL_HERE",
      },
    ],
  },

  // --------------------------------------------------------------------------
  // 15. FOOTER
  // --------------------------------------------------------------------------
  footer: {
    blurb:
      "NEXUSHACK 2027 (Edition 1.0), organized by HEXZENTECH, Department of CS & IT, Lab 2, MGM College of CSIT, Kamothe, Sector 1, Navi Mumbai, Maharashtra.",
    copyright:
      "© 2027 MGM College of CS and IT • HEXZENTECH Club. All rights reserved.",
    developedBy: {
      label: "Designed, Developed & Maintained by :",
      name: "Zen-Tech",
      url: "https://zen-tech.vercel.app/",
    },
    mapEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d235.75362222001263!2d73.1056355781406!3d19.0171676918853!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7e9e7f7b690b9%3A0xd3d4bbcf55c93673!2sMgm%20college%20of%20commerce!5e0!3m2!1sen!2sin!4v1798209005582!5m2!1sen!2sin",
  },
};

/**
 * Helper to check whether a configured link is a real external URL or still a placeholder.
 */
export function isConfiguredUrl(url) {
  if (!url || typeof url !== "string") return false;
  const trimmed = url.trim();
  return (
    (trimmed.startsWith("https://") ||
      trimmed.startsWith("http://") ||
      trimmed.startsWith("/")) &&
    !trimmed.includes("ADD_") &&
    !trimmed.includes("PLACEHOLDER")
  );
}
