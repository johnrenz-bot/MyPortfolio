import { WorkExperience, TimelineItem } from "../types";

export const WORK_EXPERIENCE: WorkExperience[] = [
  {
    role: "Full-Stack Developer & Advisor Support Associate (ASA) Intern",
    company: "Sun Life of Canada (Philippines), Inc.",
    subtitle: "Phoenix Palm Branch (Team Padua)",
    type: "Internship",
    period: "June 2026 – July 2026",
    logo: "/Image/CompanyLogo/phoenix.jpg",
    link: "https://www.facebook.com/phoenixpalmempire",
    certificate: "/Image/Certificate/sun-life-business-development-internship-certificate.png",
    certificateMeta: {
      orientation: "landscape",
      caption: "Sun Life Certificate of Completion — Business Development Team, Team Padua",
    },
    description:
      "Built and deployed the Team Padua Client Management Portal. Developed REST APIs and SQL queries, implemented authentication and role-based access control for Admin, Advisor, and Intern users, and shipped client servicing, task management, attendance, birthday greeting, CPST, analytics, and internal messaging features. Worked with advisors and administrative staff from requirements through deployment.",
    highlights: [
      "Built and deployed the Team Padua Client Management Portal",
      "Designed REST APIs and SQL queries",
      "Implemented authentication + role-based access for Admin, Advisor, Intern",
      "Real-time data synchronization",
      "Client servicing, task management, attendance, birthday greetings, CPST, analytics, messaging",
      "Unit testing, debugging, Git/GitHub code reviews",
      "Collaborated with advisors and administrative staff",
    ],
    timeline: "2026 Full-Stack + Advisor Support Intern – Client Management Portal",
  },
  {
    role: "Website UI/UX Designer",
    company: "Alpha Centauri Garments",
    subtitle: "Apparel Brand",
    type: "Internship",
    period: "March 2026 – June 2026",
    logo: "/Image/CompanyLogo/Alpha.png",
    certificate: "/Image/Certificate/alpha-centauri-internship-certificate.jpg",
    certificateMeta: {
      orientation: "portrait",
      caption: "Alpha Centauri Garments — UI/UX design internship certification",
    },
    description:
      "Designed responsive e-commerce and marketing website interfaces in Figma, including wireframes and design specifications. Collaborated with front-end developers implementing interfaces in HTML and CSS. Coordinated task tracking and testing cycles; maintained design documentation.",
    highlights: [
      "Responsive e-commerce + marketing interfaces in Figma",
      "Wireframes and design specifications",
      "Collaborated with front-end developers on HTML/CSS implementation",
      "Coordinated task tracking + testing cycles",
      "Maintained design documentation",
    ],
    timeline: "2026 Website UI/UX Design – E-commerce + Marketing",
  },
  {
    role: "QA & UI Support Intern (Volunteer)",
    company: "BoxHive Digital Solutions",
    subtitle: "Digital Tech Agency",
    type: "Volunteer",
    period: "April 2026 – June 2026",
    logo: "/Image/CompanyLogo/Boxhive.jpg",
    certificate: "/Image/Certificate/boxhive-internship-certificate.png",
    certificateMeta: {
      orientation: "landscape",
      caption: "BoxHive Digital Solutions — UI/UX design and QA internship certification",
    },
    description:
      "Executed manual test cases; performed debugging and layout/functional checks on HTML, CSS, and JavaScript interfaces; supported Android application quality assurance. Documented usability and functional defects; verified fixes with developers; applied ISO/IEC 25010:2014 as the quality standard.",
    highlights: [
      "Executed manual test cases",
      "Manual debugging + layout/functional checks (HTML/CSS/JavaScript)",
      "Android application QA",
      "Documented usability + functional defects",
      "Verified fixes with developers",
      "Bug tracking + defect reporting",
      "ISO/IEC 25010:2014",
    ],
    timeline: "2026 QA & UI Support – Web + Mobile Quality Assurance",
  },
  {
    role: "Full-Stack Developer & Capstone Team Lead",
    company: "STI College San Jose del Monte",
    subtitle: "Capstone Project",
    type: "Capstone Project",
    period: "March 2025 – November 2025",
    logo: "/Image/CompanyLogo/STI.png",
    description:
      "Led a three-person team building a performing arts and appointment platform. Built REST APIs, implemented role-based access control, appointment scheduling, Google Maps API, and an AI chat assistant; owned SQL database + schema design; wrote unit tests, led debugging and QA, maintained technical documentation.",
    highlights: [
      "Led a 3-person development team",
      "Built REST APIs + role-based access control",
      "Appointment scheduling",
      "Google Maps API integration",
      "AI chat assistant",
      "SQL database + schema design",
      "Unit testing, debugging, QA",
      "Technical documentation",
      "Agile, Git, ISO/IEC 25010:2014",
      "Requirements informed by 152 survey participants",
    ],
    timeline: "2025 Groove – Performing Arts Hub Capstone",
  },
];

export const EXPERIENCE_TIMELINE: TimelineItem[] = [
  {
    period: "2024",
    title: "Basic Web Design & Frontend Foundation",
    description: "Began journey with HTML, CSS, and JavaScript fundamentals. Developed responsive web layouts and basic interactive components using vanilla JavaScript.",
    focus: ["Web Design", "HTML/CSS", "Frontend Basics"],
    icon: "🎯",
  },
  {
    period: "2025",
    title: "Capstone Project & Web System Development",
    description: "Developed a complete capstone web system using Laravel framework, MySQL database, and modern web technologies. Focused on backend functionality, database management, system architecture, and responsive web design.",
    focus: ["Laravel Development", "MySQL Database", "Web System Development"],
    icon: "⚡",
  },
  {
    period: "December 2025 – January 2026",
    title: "Frontend Development & Modern Web Technologies",
    description: "Built scalable frontend applications using React, Vite, and Next.js. Focused on responsive UI development, reusable components, performance optimization, routing, and modern web application architecture.",
    focus: ["React", "Next.js", "Frontend Development"],
    icon: "🚀",
  },
  {
    period: "2026",
    title: "Graphic Design & Clothing Brand Experience",
    description: "1-2 weeks experience in graphic design for t-shirt and clothing designs. Applied UI/UX principles to product packaging and marketing materials.",
    focus: ["Graphic Design", "Branding", "Print Design"],
    icon: "🎨",
  },
  {
    period: "March – May 2026",
    title: "Professional UI/UX Designer & QA Testing",
    description: "UI/UX design specialist with end-to-end workflow expertise. Designed e-commerce platforms, mobile apps, and maintained design systems. Conducted QA testing, bug tracking, and quality assurance.",
    focus: ["UI/UX Design", "Design Systems", "QA Testing"],
    icon: "✨",
  },
];
