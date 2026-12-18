// ============================================================================
// Aadhishankara Academy — Centralized Content & Configuration (data.js)
// Edit any text, numbers, toppers, faculty, courses, FAQs, or contact details here.
// ============================================================================

export const ACADEMY_INFO = {
  name: 'Aadhishankara Academy',
  shortName: 'Aadhishankara',
  tagline: 'Disciplined Mentorship. Proven Results.',
  locationShort: 'Meena Estate, Coimbatore',
  address: 'Meena Estate, Sowripalayam Road, Coimbatore, Tamil Nadu 641028',
  phoneDisplay: '+91 90030 33993',
  phoneHref: 'tel:+919003033993',
  whatsappNumber: '919003033993',
  whatsappUrl: 'https://wa.me/919003033993',
  whatsappDefaultMessage:
    'Hello Aadhishankara Academy, I would like to book a free demo class and know more about your batches.',
  email: 'admissions@aadhishankaraacademy.in',
  timings: 'Mon – Sat: 6:30 AM – 8:30 PM | Sun: Weekly Tests & Doubt Clinics',
  mapEmbedUrl:
    'https://www.google.com/maps?q=Meena+Estate,Coimbatore,Tamil+Nadu&output=embed',
};

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Courses', href: '#courses' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Results', href: '#results' },
  { label: 'Faculty', href: '#faculty' },
  { label: 'Contact', href: '#contact' },
];

export const HERO_CONTENT = {
  badge: 'Meena Estate, Coimbatore • Admissions Open 2026–27',
  headline: 'Your Path to JEE, NEET & CBSE Success Starts Here',
  subline:
    'Personalised small-batch coaching in Coimbatore where dedicated mentors, concept-first teaching, and weekly parent updates turn steady effort into top ranks.',
  primaryCta: 'Book Free Demo',
  secondaryCta: 'Call Now',
  trustHighlights: [
    'Max 25 Students per Batch',
    'Free 1-on-1 Academic Counselling',
    'Weekly Parent Progress Reports',
  ],
};

export const STATS = [
  {
    id: 'students',
    value: 1850,
    suffix: '+',
    label: 'Students Trained',
    sublabel: 'Across Classes 9–12, JEE & NEET',
  },
  {
    id: 'selections',
    value: 420,
    suffix: '+',
    label: 'Selections',
    sublabel: 'IITs, NITs, AIIMS & Govt. Medical Colleges',
  },
  {
    id: 'experience',
    value: 12,
    suffix: '+',
    label: 'Years of Experience',
    sublabel: 'Trusted by Coimbatore families',
  },
  {
    id: 'faculty',
    value: 18,
    suffix: '',
    label: 'Expert Faculty',
    sublabel: 'Full-time IIT, NIT & Medical mentors',
  },
];

export const COURSES = [
  {
    id: 'cbse',
    title: 'CBSE Classes 9–12',
    badge: 'Foundation & Board Excellence',
    iconName: 'BookOpen',
    subjects: ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'Science (9 & 10)'],
    batchTypes: ['Regular', 'Weekend', 'Crash Course'],
    description:
      'Strong NCERT conceptual clarity, step-by-step board answer-writing practice, and early competitive foundation for Classes 9–12.',
    highlight: '95%+ Board Score Focus',
  },
  {
    id: 'jee',
    title: 'JEE Main & Advanced',
    badge: 'Engineering Entrance',
    iconName: 'Atom',
    subjects: ['Physics', 'Chemistry', 'Mathematics'],
    batchTypes: ['Regular', 'Weekend', 'Crash Course'],
    description:
      'Deep analytical problem-solving, multi-concept drills, and NTA-pattern mock tests designed to build speed, accuracy, and exam temperament.',
    highlight: 'IIT / NIT / IIIT Target',
  },
  {
    id: 'neet',
    title: 'NEET (UG)',
    badge: 'Medical Entrance',
    iconName: 'Stethoscope',
    subjects: ['Biology (Botany & Zoology)', 'Physics', 'Chemistry'],
    batchTypes: ['Regular', 'Weekend', 'Crash Course'],
    description:
      'Line-by-line NCERT Biology mastery, high-yield Physics & Chemistry numericals, and timed OMR test series for top medical college seats.',
    highlight: '650+ Score Strategy',
  },
];

export const WHY_CHOOSE_US = [
  {
    id: 'small-batches',
    iconName: 'Users',
    title: 'Small Batches',
    description:
      'Capped at 25 students per classroom so every child is noticed, mentored personally, and never lost in a crowd.',
  },
  {
    id: 'expert-faculty',
    iconName: 'Award',
    title: 'Expert Faculty',
    description:
      'Experienced full-time teachers from premier institutions who teach from fundamentals up to advanced rank-deciding problems.',
  },
  {
    id: 'weekly-tests',
    iconName: 'ClipboardCheck',
    title: 'Weekly Tests',
    description:
      'Cumulative Sunday assessments with detailed error-analysis sheets to eliminate silly mistakes and exam anxiety.',
  },
  {
    id: 'doubt-clearing',
    iconName: 'MessageCircleQuestion',
    title: 'Doubt-Clearing Sessions',
    description:
      'Dedicated daily one-on-one doubt counters before and after class so no concept is left unclear before moving ahead.',
  },
  {
    id: 'study-material',
    iconName: 'FileText',
    title: 'Curated Study Material',
    description:
      'Structured module booklets, Daily Practice Problems (DPPs), and previous 15-year question banks tailored to latest patterns.',
  },
  {
    id: 'parent-reports',
    iconName: 'BarChart3',
    title: 'Parent Progress Reports',
    description:
      'Transparent fortnightly attendance, test marks, and mentor feedback sent directly to parents via WhatsApp and PTM reviews.',
  },
];

export const TOPPERS = [
  {
    id: 'topper-1',
    name: 'Karthikeya R.',
    exam: 'JEE Advanced',
    score: 'AIR 1,240',
    detail: '99.4%ile in JEE Main',
    year: '2025',
    // PLACEHOLDER: Replace null with '/images/toppers/karthikeya.jpg' when real photos are ready
    photo: null,
    initials: 'KR',
  },
  {
    id: 'topper-2',
    name: 'Nivetha S.',
    exam: 'NEET UG',
    score: '675 / 720',
    detail: 'Coimbatore Medical College',
    year: '2025',
    // PLACEHOLDER: Replace null with '/images/toppers/nivetha.jpg'
    photo: null,
    initials: 'NS',
  },
  {
    id: 'topper-3',
    name: 'Pranav Venkatesh',
    exam: 'CBSE Class 12',
    score: '492 / 500',
    detail: '100 in Maths & Physics',
    year: '2025',
    // PLACEHOLDER: Replace null with '/images/toppers/pranav.jpg'
    photo: null,
    initials: 'PV',
  },
  {
    id: 'topper-4',
    name: 'Harini M.',
    exam: 'NEET UG',
    score: '662 / 720',
    detail: 'Madras Medical College',
    year: '2024',
    // PLACEHOLDER: Replace null with '/images/toppers/harini.jpg'
    photo: null,
    initials: 'HM',
  },
  {
    id: 'topper-5',
    name: 'Siddharth K.',
    exam: 'JEE Main',
    score: '99.62 %ile',
    detail: 'NIT Trichy — CSE',
    year: '2025',
    // PLACEHOLDER: Replace null with '/images/toppers/siddharth.jpg'
    photo: null,
    initials: 'SK',
  },
  {
    id: 'topper-6',
    name: 'Ananya Balasubramanian',
    exam: 'CBSE Class 10',
    score: '495 / 500',
    detail: 'School Topper — 99%',
    year: '2025',
    // PLACEHOLDER: Replace null with '/images/toppers/ananya.jpg'
    photo: null,
    initials: 'AB',
  },
];

export const FACULTY = [
  {
    id: 'fac-1',
    name: 'Dr. Sundararajan V.',
    subject: 'Physics (JEE & NEET)',
    experience: '14+ Years Experience',
    credential: 'Ph.D. Physics • Ex-Senior Mentor',
    // PLACEHOLDER: Replace null with '/images/faculty/sundararajan.jpg'
    photo: null,
    initials: 'SV',
  },
  {
    id: 'fac-2',
    name: 'Prof. Meenakshi Iyer',
    subject: 'Chemistry (Organic & Physical)',
    experience: '11+ Years Experience',
    credential: 'M.Sc. Chemistry (NIT) • NEET/JEE Specialist',
    // PLACEHOLDER: Replace null with '/images/faculty/meenakshi.jpg'
    photo: null,
    initials: 'MI',
  },
  {
    id: 'fac-3',
    name: 'Er. Arvind Narayanan',
    subject: 'Mathematics (JEE & CBSE)',
    experience: '10+ Years Experience',
    credential: 'B.Tech, IIT Madras • Olympiad Mentor',
    // PLACEHOLDER: Replace null with '/images/faculty/arvind.jpg'
    photo: null,
    initials: 'AN',
  },
  {
    id: 'fac-4',
    name: 'Dr. Kavitha Subramanian',
    subject: 'Biology (NEET & CBSE)',
    experience: '12+ Years Experience',
    credential: 'M.Sc., Ph.D. Life Sciences • NCERT Expert',
    // PLACEHOLDER: Replace null with '/images/faculty/kavitha.jpg'
    photo: null,
    initials: 'KS',
  },
];

export const TESTIMONIALS = [
  {
    id: 'test-1',
    quote:
      'Because the batch size is small, teachers noticed immediately when my son struggled with Electrostatics. Their weekly WhatsApp report and extra doubt sessions helped him score 98.7%ile in JEE Main.',
    author: 'Mrs. Deepa Krishnan',
    role: 'Parent of Class 12 JEE Student, Race Course',
    rating: 5,
  },
  {
    id: 'test-2',
    quote:
      'I joined Aadhishankara Academy in Class 11 for NEET. Dr. Kavitha’s NCERT Biology revision sheets and Sunday OMR tests took my score from 430 in mocks to 662 in the final NEET exam.',
    author: 'Harini M.',
    role: 'NEET Topper (662/720) • Now at MMC',
    rating: 5,
  },
  {
    id: 'test-3',
    quote:
      'Unlike crowded coaching factories, Meena Estate campus feels calm, disciplined, and warm. Faculty genuinely care about each child’s mental confidence as much as their marks.',
    author: 'Mr. Senthil Kumar P.',
    role: 'Parent of Class 10 CBSE Student, Peelamedu',
    rating: 5,
  },
  {
    id: 'test-4',
    quote:
      'The daily practice problems and instant doubt clearing after school hours made Maths my favourite subject. I scored 100/100 in Class 12 CBSE Boards.',
    author: 'Pranav Venkatesh',
    role: 'CBSE Class 12 Student (492/500)',
    rating: 5,
  },
];

export const FAQS = [
  {
    id: 'faq-fees',
    question: 'What is the fee structure and are instalment or scholarship options available?',
    answer:
      'Our fees depend on the class (9–12) and program (CBSE, JEE, or NEET) and include printed study material, weekly test series, and doubt clinics. We offer flexible term-wise instalments as well as merit-based scholarships through our admission test. Call or WhatsApp us for the exact fee sheet for your child’s grade.',
  },
  {
    id: 'faq-timings',
    question: 'What are the batch timings for school-going students?',
    answer:
      'We run morning batches (6:30 AM – 8:00 AM), evening after-school batches (4:30 PM – 7:30 PM), and dedicated Weekend batches (Saturday & Sunday) so students can balance their regular CBSE school schedule without burnout.',
  },
  {
    id: 'faq-demo',
    question: 'How does the Free Demo Class work before admission?',
    answer:
      'Parents and students can attend up to 2 live demo sessions with our core faculty at our Meena Estate centre, followed by a 15-minute 1-on-1 academic counselling session to assess current readiness and recommend the right batch.',
  },
  {
    id: 'faq-mode',
    question: 'Do you offer both offline classroom and online/hybrid support?',
    answer:
      'All primary coaching happens in-person at our Meena Estate, Coimbatore campus for maximum focus and discipline. However, recorded backup lectures, digital test analytics, and emergency online doubt support are provided whenever a student misses a class due to illness or school exams.',
  },
];
