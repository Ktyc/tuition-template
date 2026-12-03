export const site = {
  name: "BrightPath Learning Centre",
  tagline: "Small-group tuition that builds confidence and grades.",
  area: "Tampines",
  year: 2026,
  phone: "+6591234567",
  whatsapp: "6591234567", // no + sign
  email: "hello@brightpath.sg",
  address: "1 Tampines Central 5, Singapore 529508",
  hours: "Mon-Fri 3pm-9pm, Sat 9am-5pm",
  url: "https://brightpath.sg",

  stats: [
    { value: "93%", label: "of students improved by at least one grade" },
    { value: "12+", label: "years of teaching experience" },
    { value: "8", label: "students maximum per class" },
    { value: "500+", label: "students taught" },
  ],

  subjects: [
    {
      slug: "psle-math",
      title: "PSLE Mathematics",
      level: "Primary 5-6",
      desc: "Problem-solving and exam strategy.",
      highlights: [
        "Heuristics and problem-solving methods",
        "Weekly timed practice papers",
        "Maximum 8 students per class",
      ],
      schedule: "Saturdays, 9am-11am",
      fee: "$280 per month",
    },
    {
      slug: "psle-english",
      title: "PSLE English",
      level: "Primary 5-6",
      desc: "Composition, comprehension and oral skills.",
      highlights: [
        "Step-by-step composition techniques",
        "Comprehension answering strategies",
        "Oral and listening practice",
      ],
      schedule: "Saturdays, 11:30am-1:30pm",
      fee: "$260 per month",
    },
    {
      slug: "psle-science",
      title: "PSLE Science",
      level: "Primary 5-6",
      desc: "Clear concepts and confident answering of open-ended questions.",
      highlights: [
        "Concept maps for every topic",
        "Keyword-based answering techniques",
        "Past-year school paper practice",
      ],
      schedule: "Sundays, 9am-11am",
      fee: "$260 per month",
    },
    {
      slug: "sec-math",
      title: "Secondary Mathematics",
      level: "Sec 1-4",
      desc: "E-Math and A-Math from foundations to O-Level.",
      highlights: [
        "Strong foundations in algebra and geometry",
        "Topical drills and exam-style questions",
        "Error analysis after every test",
      ],
      schedule: "Weekdays, 5pm-7pm",
      fee: "$320 per month",
    },
    {
      slug: "sec-science",
      title: "Secondary Science",
      level: "Sec 1-4",
      desc: "Concepts, practice, and O-Level prep.",
      highlights: [
        "Clear concept explanations",
        "Topical practice and past-year papers",
        "Lab and practical skills support",
      ],
      schedule: "Weekdays, 7pm-9pm",
      fee: "$320 per month",
    },
    {
      slug: "jc-h2-math",
      title: "JC H2 Mathematics",
      level: "JC 1-2",
      desc: "Rigorous A-Level preparation for confident problem solvers.",
      highlights: [
        "Calculus, vectors and statistics in depth",
        "Graphing calculator techniques",
        "Mock exams under timed conditions",
      ],
      schedule: "Sundays, 2pm-5pm",
      fee: "$420 per month",
    },
  ],

  tutors: [
    {
      name: "Ms Tan",
      role: "Math Lead",
      bio: "10 years' experience teaching PSLE and O-Level Math. NIE-trained.",
    },
    {
      name: "Mr Lim",
      role: "Science Lead",
      bio: "Former MOE teacher with 8 years of Secondary Science experience.",
    },
    {
      name: "Ms Wong",
      role: "English Lead",
      bio: "Specialises in composition and comprehension for upper primary.",
    },
  ],

  testimonials: [
    {
      quote: "My son went from a C to an A in two terms. His confidence has really grown.",
      name: "Parent of P6 student",
    },
    {
      quote: "The small class size means my daughter finally asks questions without feeling shy.",
      name: "Parent of Sec 2 student",
    },
    {
      quote: "Clear updates after every lesson. We always know what to work on at home.",
      name: "Parent of P5 student",
    },
  ],

  results: [
    { subject: "PSLE Math", before: "AL5", after: "AL2", period: "2 terms" },
    { subject: "Sec 3 E-Math", before: "C5", after: "B3", period: "1 semester" },
    { subject: "PSLE Science", before: "AL4", after: "AL1", period: "3 terms" },
  ],

  faqs: [
    {
      q: "Do you offer trial lessons?",
      a: "Yes, the first trial lesson is free. Book one through our trial form or WhatsApp us.",
    },
    {
      q: "How many students are in each class?",
      a: "We keep classes to a maximum of 8 students so every child gets personal attention.",
    },
    {
      q: "What are your fees?",
      a: "Fees depend on the programme and level, and are shown on each subject page. All prices are in SGD.",
    },
    {
      q: "Which levels do you teach?",
      a: "We teach Primary 5-6 (PSLE), Secondary 1-4 (O-Level), and JC 1-2 (A-Level).",
    },
    {
      q: "Can I change my class timing?",
      a: "Yes, subject to availability. Let us know early and we will try to find another slot.",
    },
    {
      q: "How will I know my child is improving?",
      a: "We run regular tests and send you a short progress update after each term.",
    },
  ],
};