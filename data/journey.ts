import type { GalleryItem } from "../types";

export type JourneyImage = {
  src: string;
  alt: string;
  /** Tailwind aspect class, e.g. "aspect-[4/5]" */
  ratio: string;
  /** optional rotation class for the scattered/stacked look */
  tilt?: string;
};

export type JourneyLayout =
  | "portrait-left"
  | "landscape-right"
  | "duo-offset"
  | "bleed"
  | "stack";

export type Chapter = {
  id: string;
  chapter: string;
  period: string;
  title: string;
  kicker: string;
  story: string[];
  takeaway: string;
  tags: string[];
  layout: JourneyLayout;
  images: JourneyImage[];
};

export const JOURNEY_CHAPTERS: Chapter[] = [
  {
    id: "start",
    chapter: "01",
    period: "2022 — 2026",
    title: "Starting over, in a small building in Bulacan",
    kicker: "BSIT Student — STI College San Jose del Monte, Bulacan",
    story: [
      "I started BSIT in 2022 at STI College San Jose del Monte, mostly because I liked taking things apart and wanted a course that let me keep doing that for money.",
      "The first year was not glamorous. Java Foundations, spreadsheets that eventually became databases, and a lot of small broken layouts that I refused to throw away until I understood why they broke. Somewhere in there I stopped thinking of programming as something I was bad at and started thinking of it as something I was getting better at, slowly.",
      "Four years later I finished it. This is my college journey, and I graduated on July 31, 2026.",
    ],
    takeaway:
      "Takeaway: I learned to keep the broken version around. Almost every bug I've fixed since started as something I refused to delete without understanding.",
    tags: ["BSIT", "STI College", "Java Foundations", "SAP Business One"],
    layout: "portrait-left",
    images: [
      {
        src: "/Image/Journey/ME.jpg",
        alt: "Group of STI College students with lanyards posing in a hallway during class hours",
        ratio: "aspect-[4/5]",
        tilt: "-rotate-1",
      },
    ],
  },
  {
    id: "webdev",
    chapter: "02",
    period: "2024 — 2026",
    title: "The point where web development stopped being one subject",
    kicker: "Website Development Focus",
    story: [
      "Partway through BSIT my focus narrowed onto one thing: building for the web. Frontend, backend, databases, APIs, and eventually full-stack projects that had to work end to end instead of just render.",
      "That meant a lot of small, unglamorous practice — wiring a form to an API, modelling a database properly, then reading the server logs until the failure finally made sense.",
      "This focus is what everything after it builds on: the capstone, the UI/UX work, the QA passes, and the client portal.",
    ],
    takeaway:
      "Takeaway: the full-stack mindset is mostly about knowing where the failure is — frontend, API, or database — before you start changing things.",
    tags: ["Frontend", "Backend", "Databases", "APIs", "Full-Stack"],
    layout: "landscape-right",
    images: [
      {
        src: "/Image/Groove/Desktop1.png",
        alt: "Login and registration screen with role-based access on a full-stack web application",
        ratio: "aspect-[16/10]",
      },
    ],
  },
  {
    id: "capstone",
    chapter: "03",
    period: "March — November 2025",
    title: "Groove: three people, one database, a lot of meetings",
    kicker: "Groove — Capstone Project, Full-Stack Developer & Team Lead",
    story: [
      "Groove was my academic capstone project at STI — not an internship, and not client work. I led a three-person team building a platform connecting artists, studio owners, and coaches. We worked in an Agile rhythm and held quality to ISO/IEC 25010:2014, which sounded bureaucratic until it saved us during QA.",
      "Before writing any code we surveyed 152 people. Those answers shaped the requirements: appointment scheduling, role-based access, Google Maps integration, and an AI chat assistant.",
      "I worked on the full-stack web application — the database, the APIs, and authentication with RBAC — alongside the testing and the documentation I was very glad existed at 2am during debugging week. We shipped it, tested it, and submitted it.",
    ],
    takeaway:
      "Takeaway: 152 survey responses taught me more about scoping than any textbook chapter. Requirements are a product decision, not an admin task.",
    tags: ["React", "PHP / Laravel", "MySQL", "REST APIs", "RBAC", "Agile"],
    layout: "duo-offset",
    images: [
      {
        src: "/Image/Journey/Capstone.png",
        alt: "Group of STI College students with lanyards at a gaming expo booth, holding swag bags",
        ratio: "aspect-[16/10]",
        tilt: "rotate-1",
      },
      {
        src: "/Image/Groove/GroovePH.png",
        alt: "Groove capstone platform landing page UI",
        ratio: "aspect-[4/3]",
        tilt: "rotate-2",
      },
    ],
  },
  {
    id: "design",
    chapter: "04",
    period: "March — June 2026",
    title: "Learning to design before I learned to argue about it",
    kicker: "Website UI/UX Designer — Alpha Centauri Garments (Required School Internship / OJT)",
    story: [
      "My first internship was the required school OJT, and it put me in front of Figma for the first time. I designed responsive e-commerce and marketing interfaces for an apparel brand and then watched developers turn them into HTML/CSS.",
      "I documented the specs and ran testing cycles with the developers. Seeing my own spacing decisions argued about in code was humbling and useful.",
      "The Google UX Designer certification in the same period lined up with all of it. Wireframing, prototyping, usability testing — the vocabulary finally matched the instinct I already had.",
    ],
    takeaway:
      "Takeaway: designers and developers disagree less when the spec is specific. I stopped handing over screenshots and started handing over rules.",
    tags: ["Figma", "Wireframing", "Prototyping", "Google UX Designer"],
    layout: "stack",
    images: [
      {
        src: "/Image/Journey/Intern.png",
        alt: "John Renz giving two thumbs up beside a laptop showing the Bestive IceBreaker Training mobile UI in Figma",
        ratio: "aspect-[4/5]",
      },
      {
        src: "/Image/UI/Reefer.png",
        alt: "REEFER clothing e-commerce homepage hero design",
        ratio: "aspect-[4/3]",
      },
    ],
  },
  {
    id: "boxhive",
    chapter: "05",
    period: "April — June 2026",
    title: "Writing the bug reports, then fixing my own screens",
    kicker: "IT Intern — Volunteer, BoxHive Digital Solutions",
    story: [
      "At BoxHive this was volunteer experience rather than a regular internship. I got hands-on exposure to QA and web development support: testing web interfaces, checking functionality and layout issues, documenting defects, and verifying the fixes with the developers before release.",
      "The work was mostly manual test cases and layout checks — finding what was actually broken rather than what I had meant to build.",
      "Six weeks of volunteering gave me the QA side of software development, which is the side fewer people talk about and most products depend on.",
    ],
    takeaway:
      "Takeaway: writing the test case forces you to admit what you actually built, not what you meant to build.",
    tags: ["QA Testing", "Manual Testing", "Defect Reports", "Volunteer"],
    layout: "bleed",
    images: [
      {
        src: "/Image/tech/tech4.png",
        alt: "IceBreaker app how-to guide for PSYSC STEM Expo 2026, powered by BoxHive Digital Solution",
        ratio: "aspect-[3/4]",
      },
      {
        src: "/Image/tech/STEM7.png",
        alt: "PSYSC STEM Expo 2026 IceBreaker challenges poster",
        ratio: "aspect-[3/4]",
        tilt: "rotate-1",
      },
      {
        src: "/Image/tech/tech5.png",
        alt: "IceBreaker voting how-to poster for the PSYSC Science Film Festival",
        ratio: "aspect-[3/4]",
        tilt: "-rotate-1",
      },
    ],
  },
  {
    id: "stemex",
    chapter: "06",
    period: "May 2026",
    title: "An exhibitor badge and a booth that actually had a queue",
    kicker: "STEMEXPO / PSYSC — Project Exhibitor, UP Diliman",
    story: [
      "In May 2026 I exhibited at STEMEXPO / PSYSC at UP Diliman. The badge says Exhibitors, and I spent the event explaining my project's software to people who had never heard of it.",
      "Standing behind a table explaining your own work is the fastest feedback loop there is. You find out in one sentence whether a person understood anything you built.",
      "It sits here as a community and academic milestone — a school project showing up in the same room as everyone else's, and holding its own.",
    ],
    takeaway:
      "Takeaway: exhibitor mode and audience mode are different skills. I needed both before I understood that was the job.",
    tags: ["STEMEXPO", "PSYSC", "UP Diliman", "Project Exhibitor"],
    layout: "stack",
    images: [
      {
        src: "/Image/Gallery/StemExpo.jpg",
        alt: "PSYSC STEM Expo 2026 exhibitor credential held in hand",
        ratio: "aspect-[3/4]",
      },
      {
        src: "/Image/Gallery/StemExpo2.jpg",
        alt: "Re:Live 3D Build Your Own ClickyS banner at the exhibition booth",
        ratio: "aspect-[4/3]",
      },
      {
        src: "/Image/Gallery/StemExpo3.jpg",
        alt: "Triode and Parallel3D display boards set up on easels at the expo booth",
        ratio: "aspect-[3/4]",
        tilt: "rotate-1",
      },
    ],
  },
  {
    id: "sunlife",
    chapter: "07",
    period: "June — July 2026",
    title: "Sun Life: my first build that real people used",
    kicker: "Full-Stack Developer & Advisor Support Associate (ASA) Intern — Sun Life of Canada (Philippines), Inc., Phoenix Palm Branch (Team Padua)",
    story: [
      "This is the stretch I'm most careful about claiming, because it's the one where I stopped being a student and started being responsible for something.",
      "I interned at Sun Life of Canada (Philippines), Inc. — Phoenix Palm Branch (Team Padua). Alongside advisor support work, I built and deployed the Team Padua Client Management Portal with Next.js, React, TypeScript, Tailwind CSS, Supabase, PostgreSQL, and Vercel.",
      "REST APIs, SQL queries, authentication, role-based access for Admin / Advisor / Intern, real-time data syncing, client servicing tracking, task management, attendance, birthday greetings, a CPST prospect tracker, an analytics dashboard, and internal messaging. Advisors and admin staff used it. They also found things that were confusing, and we fixed them.",
      "The rest of it was unglamorous and necessary: unit testing, debugging, code review, Git and GitHub discipline, and sitting with the people who would actually use the thing and asking what was wrong with it.",
    ],
    takeaway:
      "Takeaway: shipping to real users is the only feedback that counts. I stopped guessing what was confusing after this one.",
    tags: ["Next.js", "React", "TypeScript", "Supabase", "PostgreSQL", "Vercel", "RBAC"],
    layout: "stack",
    images: [
      {
        src: "/Image/Sunlife/SunLifeIntern.jpg",
        alt: "Phoenix team members in uniform posing on tiered seating in the office lounge",
        ratio: "aspect-[3/2]",
      },
      {
        src: "/Image/Sunlife/SunlifeIntern2.jpg",
        alt: "Group selfie in front of the Sun Life event backdrop reading Let's Get Loud",
        ratio: "aspect-[3/2]",
        tilt: "rotate-1",
      },
      {
        src: "/Image/Sunlife/SunLifeIntern3.jpg",
        alt: "Large team on the steps at an I Got Gold Sun Life event in matching uniforms",
        ratio: "aspect-[3/2]",
      },
      {
        src: "/Image/Sunlife/SunLife4.jpg",
        alt: "Team gathered around a decorated cake for a workplace celebration",
        ratio: "aspect-[3/2]",
        tilt: "-rotate-1",
      },
    ],
  },
  {
    id: "gdg-cloud-devfest",
    chapter: "08",
    period: "October 10, 2026",
    title: "GDG Cloud Manila DevFest: hands-on, not just listening",
    kicker: "Certificate of Completion — GDG Cloud Manila DevFest 2026, Hands-on Sessions",
    story: [
      "GDG Cloud Manila's DevFest was my first hands-on Google Developer Groups session: a room built around doing the work instead of watching someone else do it.",
      "The certificate records completion of the hands-on sessions. What stayed with me was the habit of following a technical thread from a slide into a working exercise, then comparing notes with the people beside me when it did not behave the way the slide promised.",
      "It also made the Google Developer ecosystem feel less abstract. These are local rooms with local organizers, and the learning is as practical as you make it.",
    ],
    takeaway:
      "Takeaway: a hands-on room beats a passive one. The fastest way to understand a tool is to break it yourself and then fix it.",
    tags: ["GDG Cloud Manila", "Google Developer Groups", "Hands-on Sessions", "Certificate"],
    layout: "landscape-right",
    images: [
      {
        src: "/Image/GDG/GDG DevFest AppBuild/GDG DevFest Online.png",
        alt: "DevFest Cloud Manila Hands-on Sessions slide dated October 10, 2026",
        ratio: "aspect-[16/10]",
      },
      {
        src: "/Image/Certificate/gdg-cloud-manila-devfest-certificate.jpg",
        alt: "GDG Cloud Manila DevFest 2026 certificate of completion for John Renz Bandianon",
        ratio: "aspect-[16/9]",
        tilt: "rotate-1",
      },
    ],
  },
  {
    id: "hermes",
    chapter: "09",
    period: "October 2, 2026",
    title: "Eight hours awake for someone else's demo",
    kicker: "Volunteer — DEVCON Manila, Camp Run: Go Agentic with Hermes Agent",
    story: [
      "Camp Run was an overnight workshop and mini hackathon at DEVCON Manila with Avtica and Amihan — learn, build, run. I volunteered on the technical and AV side.",
      "My night: slide QA, internet and AV readiness, setting up the Hermes Agent demo, then testing Hermes Agent workflows before and during the hackathon to spot issues before the room found them first. Somewhere around 4am I was very glad I had done the layout checks at BoxHive, because everything got checked again.",
      "There's a group photo at the end of it with fifty-odd people around the tables, and honestly that's the version of the night I remember best.",
    ],
    takeaway:
      "Takeaway: most of my most useful work has been at the edges of someone else's event, making sure the demo doesn't die in front of a crowd.",
    tags: ["DEVCON Manila", "Hermes Agent", "Hackathon", "AV & Demo Support"],
    layout: "landscape-right",
    images: [
      {
        src: "/Image/Gallery/DevconME.jpg",
        alt: "Volunteer presenting beside the Go Agentic with Hermes Agent Camp Run screen at DEVCON Manila",
        ratio: "aspect-[3/2]",
      },
      {
        src: "/Image/Devcon/Camp Run/Devcon.jpg",
        alt: "Around sixty participants posing around the worktables at the Hermes Agent Camp Run hackathon",
        ratio: "aspect-[3/2]",
        tilt: "rotate-1",
      },
    ],
  },
  {
    id: "core-ai",
    chapter: "10",
    period: "October 29, 2026",
    title: "A day at CORE-AI: Beyond the Skills",
    kicker: "Tech Volunteer — DEVCON Manila, CORE-AI: Beyond the Skills",
    story: [
      "CORE-AI: Beyond the Skills was a technical seminar-workshop by Letran Information Technology Society (Official) in partnership with DEVCON Manila Chapter, held at Colegio de San Juan de Letran in Intramuros, Manila.",
      "I joined as a Tech Volunteer for the event on October 29, 2026. It was the same DEVCON Manila community I had volunteered with at Camp Run earlier in the month, this time in a university computer lab instead of an overnight hackathon hall.",
    ],
    takeaway:
      "Takeaway: volunteering is the fastest way to see how a community actually works — not just the talks, but the people making them happen.",
    tags: ["DEVCON Manila", "Letran ITS", "CORE-AI", "Tech Volunteer"],
    layout: "landscape-right",
    images: [
      {
        src: "/Image/Certificate/core-ai-agent-lab-certificate.png",
        alt: "CORE-AI Agent Lab certificate of completion for John Renz Bandianon",
        ratio: "aspect-[1.414/1]",
      },
      {
        src: "/Image/Devcon/CORE-AI/Me.jpg",
        alt: "CORE-AI: Beyond the Skills seminar-workshop at Letran, DEVCON Manila",
        ratio: "aspect-[4/3]",
        tilt: "-rotate-1",
      },
    ],
  },
  {
    id: "mug-manila",
    chapter: "11",
    period: "November 5, 2026",
    title: "MongoDB User Group Manila: Claude, MongoDB, and a live prototype",
    kicker: "Attendee — MongoDB User Group Manila × Amihan Global Strategies",
    story: [
      "MUG Manila brought together the local MongoDB community at Amihan Global Strategies in Ortigas for an evening of talks and demos. Seaver Choy, Director of Engineering at First Mate Technologies, walked through how to quickly build custom applications with Claude and MongoDB — including a live prototyping session that showed the full workflow in real time.",
      "It was the kind of meetup where the demo actually worked, and where you end up staying an hour past schedule talking to people about what they're building. Good room.",
    ],
    takeaway:
      "Takeaway: seeing someone build a working app live in a conference room is the fastest way to decide what to learn next.",
    tags: ["MongoDB", "Claude AI", "Amihan", "DEVCON17", "Community Meetup"],
    layout: "stack",
    images: [
      {
        src: "/Image/Devcon/%F0%9D%90%8C%F0%9D%90%A8%F0%9D%90%A7%F0%9D%90%A0%F0%9D%90%A8%F0%9D%90%83%F0%9D%90%81%20%F0%9D%90%94%F0%9D%90%AC%F0%9D%90%9E%F0%9D%90%AB%20%F0%9D%90%86%F0%9D%90%AB%F0%9D%90%A8%F0%9D%90%AE%F0%9D%90%A9/Mongo.png",
        alt: "MongoDB User Group Manila November 2026 event",
        ratio: "aspect-[16/10]",
      },
      {
        src: "/Image/Devcon/%F0%9D%90%8C%F0%9D%90%A8%F0%9D%90%A7%F0%9D%90%A0%F0%9D%90%A8%F0%9D%90%83%F0%9D%90%81%20%F0%9D%90%94%F0%9D%90%AC%F0%9D%90%9E%F0%9D%90%AB%20%F0%9D%90%86%F0%9D%90%AB%F0%9D%90%A8%F0%9D%90%AE%F0%9D%90%A9/me.png",
        alt: "John Renz at MongoDB User Group Manila",
        ratio: "aspect-[3/4]",
        tilt: "rotate-1",
      },
      {
        src: "/Image/Devcon/%F0%9D%90%8C%F0%9D%90%A8%F0%9D%90%A7%F0%9D%90%A0%F0%9D%90%A8%F0%9D%90%83%F0%9D%90%81%20%F0%9D%90%94%F0%9D%90%AC%F0%9D%90%9E%F0%9D%90%AB%20%F0%9D%90%86%F0%9D%90%AB%F0%9D%90%A8%F0%9D%90%AE%F0%9D%90%A9/friend.png",
        alt: "With fellow attendees at MongoDB User Group Manila",
        ratio: "aspect-[3/4]",
        tilt: "-rotate-1",
      },
    ],
  },
  {
    id: "devfest-manila",
    chapter: "12",
    period: "November 27, 2026",
    title: "DevFest Manila 2026: the ecosystem becomes a room full of people",
    kicker: "Onsite Participant — DevFest Manila 2026, Google Developer Groups",
    story: [
      "DevFest Manila was the largest GDG room I have stood in: sessions, booths, and the particular noise of hundreds of developers comparing notes between talks.",
      "I attended onsite at The Green Lounge Events Place in Ortigas and left with a certificate and a camera roll of the day. The part I keep is less the slides than the hallway conversations: people explaining what they shipped, what broke, and what they would do differently.",
      "It is the same instinct that brought me to DEVCON Manila events, just a different community with a different accent color. The technology is global; the room is local.",
    ],
    takeaway:
      "Takeaway: community scale changes what you learn. In a big room you can find the one person who has already solved your exact problem.",
    tags: ["DevFest Manila", "Google Developer Groups", "GDG", "Community"],
    layout: "duo-offset",
    images: [
      {
        src: "/Image/GDG/DevFest Main Stage/whole.png",
        alt: "Wide group photograph of DevFest Manila attendees on the event screen",
        ratio: "aspect-[16/10]",
      },
      {
        src: "/Image/GDG/DevFest Main Stage/me1.png",
        alt: "John Renz standing in front of the large Google letters at DevFest Manila",
        ratio: "aspect-[3/4]",
        tilt: "-rotate-1",
      },
      {
        src: "/Image/GDG/DevFest Main Stage/me2.png",
        alt: "John Renz with fellow attendees in front of the large Google letters",
        ratio: "aspect-[3/4]",
        tilt: "rotate-1",
      },
    ],
  },
  {
    id: "hour-of-ai",
    chapter: "13",
    period: "2026",
    title: "Hour of AI: making the machine feel less mysterious",
    kicker:
      "Volunteer Lead Learner — DEVCON Kids Philippines / DEVCON Manila Chapter × Code.org",
    story: [
      "Hour of AI Philippines 2026: The Road to 10,000 was a community education session for young learners at FSS Patulo Elementary School in Marilao, Bulacan. I joined as a Volunteer Lead Learner.",
      "My part was Code.org's AI for Oceans activity: demonstrating how it works, introducing basic AI ideas, explaining how models learn from examples and training data, and guiding learners through the interactive exercise. The goal was not to turn everyone into an ML engineer; it was to make AI feel usable and less mysterious.",
      "The exact event date is not recorded here, so this chapter stays at year level. What is verified is the session, the school, the role, and the Code.org certificate of completion.",
    ],
    takeaway:
      "Takeaway: explaining AI to a room of kids is the best test of whether you actually understand it. Every raised hand finds a hole in your explanation.",
    tags: ["Hour of AI", "DEVCON Kids", "Code.org", "AI Literacy", "Volunteer"],
    layout: "portrait-left",
    images: [
      {
        src: "/Image/Certificate/John_Renz_Bandianon_CodeOrg_AI_for_Oceans_Certificate.jpg",
        alt: "Code.org Certificate of Completion for AI for Oceans awarded to John Renz Bandianon",
        ratio: "aspect-[1.42/1]",
      },
    ],
  },
  {
    id: "now",
    chapter: "14",
    period: "Now",
    title: "Still in the room, still building",
    kicker: "Open to opportunities · Community chapters ongoing",
    story: [
      "I graduated BSIT in July 2026 with a 2.15 GWA, and I've spent the last year alternating between building things and being the person who checks them. The most recent months added three more rooms: GDG Cloud Manila, DevFest Manila, and a classroom in Marilao for Hour of AI.",
      "What I bring is a bit unusual for a fresh grad: I've shipped a production portal used by real advisors, designed and QA-tested the same screens, led a capstone team of three, and spent a night in a hackathon hall keeping someone else's demo alive.",
      "What I want next is a team that ships things, gives honest code review, and doesn't mind that I ask a lot of questions in the first two weeks.",
    ],
    takeaway:
      "Takeaway: I'm early in my career and comfortable saying so. I'd rather be honest about what I've done than dress it up.",
    tags: ["Open to Work", "Full-Stack", "UI/UX", "QA", "Community"],
    layout: "portrait-left",
    images: [
      {
        src: "/Image/Gallery/AwsME.jpg",
        alt: "John Renz seated on a sofa in front of an AWS wall logo, wearing a staff lanyard",
        ratio: "aspect-[3/4]",
      },
      {
        src: "/Image/Hero/grad.png",
        alt: "John Renz Bandianon, BSIT graduate",
        ratio: "aspect-[3/4]",
        tilt: "rotate-1",
      },
    ],
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    src: "/Image/GDG/DevFest Main Stage/whole.png",
    alt: "Wide group photograph of DevFest Manila attendees on the event screen",
    caption: "DevFest Manila 2026",
    note: "The room, in one frame · Google Developer Groups",
    tag: "GDG",
    span: "wide",
  },
  {
    src: "/Image/GDG/DevFest Main Stage/me1.png",
    alt: "John Renz standing in front of the large Google letters at DevFest Manila",
    caption: "By the Google letters",
    note: "DevFest Manila · The Green Lounge, Ortigas",
    tag: "GDG",
    span: "tall",
  },
  {
    src: "/Image/GDG/DevFest Main Stage/me2.png",
    alt: "John Renz with fellow attendees in front of the large Google letters",
    caption: "With the DevFest community",
    note: "Hallway conversations between sessions",
    tag: "GDG",
    span: "normal",
  },
  {
    src: "/Image/GDG/GDG DevFest AppBuild/GDG DevFest GrooveyAI.png",
    alt: "GrooveyPH AI-powered performing arts discovery platform featured at GDG DevFest",
    caption: "GrooveyPH at GDG DevFest",
    note: "AI chatbot + performing arts hub",
    tag: "GDG",
    span: "wide",
  },
  {
    src: "/Image/GDG/GDG DevFest AppBuild/GDG DevFest AppBuild.png",
    alt: "App Build session at GDG DevFest",
    caption: "GDG DevFest — App Build",
    note: "Google Developer Groups, Philippines",
    tag: "GDG",
    span: "normal",
  },
  {
    src: "/Image/GDG/GDG DevFest AppBuild/GDG DevFest Online.png",
    alt: "DevFest Cloud Manila Hands-on Sessions slide dated October 10, 2026",
    caption: "Hands-on Sessions",
    note: "GDG Cloud Manila DevFest · Oct 10, 2026",
    tag: "GDG",
    span: "normal",
  },
  {
    src: "/Image/GDG/GDG DevFest AppBuild/GDG DevFest Online1.png",
    alt: "GDG DevFest Online event slide",
    caption: "GDG DevFest Online — session",
    note: "Google Developer Groups, Philippines",
    tag: "GDG",
    span: "tall",
  },
  {
    src: "/Image/GDG/GDG DevFest AppBuild/GDG DevFest Stitch.png",
    alt: "GDG DevFest Stitch event materials",
    caption: "GDG DevFest — Stitch",
    note: "Google Developer Groups, Philippines",
    tag: "GDG",
    span: "normal",
  },
  {
    src: "/Image/Devcon/Camp Run/Devcon.jpg",
    alt: "Opening keynote by Winston Damarillo, Founder and President of DEVCON Philippines",
    caption: "Opening keynote",
    note: "Founder & President, DEVCON Philippines",
    tag: "Community",
    span: "tall",
  },
  {
    src: "/Image/Devcon/Camp Run/DEvcon2.jpg",
    alt: "Elevated view over the hackathon floor with a countdown projected on the wall",
    caption: "The room mid-build",
    note: "Camp Run: Go Agentic with Hermes Agent",
    tag: "Community",
    span: "normal",
  },
  {
    src: "/Image/Devcon/CORE-AI/app.png",
    alt: "CORE-AI: Beyond the Skills seminar-workshop application interface at Letran",
    caption: "CORE-AI: Beyond the Skills",
    note: "Tech Volunteer · Letran ITS × DEVCON Manila",
    tag: "Community",
    span: "wide",
  },
  {
    src: "/Image/Devcon/Camp Run/Devcon3.jpg",
    alt: "DEVCON Manila Camp Run participants gathered at the event",
    caption: "Camp Run, DEVCON Manila",
    note: "Hermes Agent hackathon",
    tag: "Community",
    span: "normal",
  },
  {
    src: "/Image/Devcon/CORE-AI/Me.jpg",
    alt: "John Renz at CORE-AI: Beyond the Skills at Letran, DEVCON Manila",
    caption: "On-site at Letran",
    note: "CORE-AI Tech Volunteer",
    tag: "Community",
    span: "normal",
  },
  {
    src: "/Image/Devcon/CORE-AI/team.png",
    alt: "Tech volunteer team at CORE-AI: Beyond the Skills",
    caption: "The volunteer team",
    note: "CORE-AI · Letran ITS × DEVCON Manila",
    tag: "Community",
    span: "wide",
  },
  {
    src: "/Image/Gallery/DevconME.jpg",
    alt: "Presenter beside the Camp Run event screen during the DEVCON Manila session",
    caption: "My volunteer slot",
    note: "Slides, AV, and the Hermes Agent demo",
    tag: "Community",
    span: "wide",
  },
  {
    src: "/Image/Devcon/%F0%9D%90%8C%F0%9D%90%A8%F0%9D%90%A7%F0%9D%90%A0%F0%9D%90%A8%F0%9D%90%83%F0%9D%90%81%20%F0%9D%90%94%F0%9D%90%AC%F0%9D%90%9E%F0%9D%90%AB%20%F0%9D%90%86%F0%9D%90%AB%F0%9D%90%A8%F0%9D%90%AE%F0%9D%90%A9/Mongo.png",
    alt: "MongoDB User Group Manila November 2026 session",
    caption: "MUG Manila — November 2026",
    note: "MongoDB × Claude AI · Amihan, Ortigas",
    tag: "Community",
    span: "wide",
  },
  {
    src: "/Image/Devcon/%F0%9D%90%8C%F0%9D%90%A8%F0%9D%90%A7%F0%9D%90%A0%F0%9D%90%A8%F0%9D%90%83%F0%9D%90%81%20%F0%9D%90%94%F0%9D%90%AC%F0%9D%90%9E%F0%9D%90%AB%20%F0%9D%90%86%F0%9D%90%AB%F0%9D%90%A8%F0%9D%90%AE%F0%9D%90%A9/me.png",
    alt: "John Renz at MongoDB User Group Manila",
    caption: "At MUG Manila",
    note: "Nov 5, 2026 · Amihan, Ortigas",
    tag: "Community",
    span: "normal",
  },
  {
    src: "/Image/Devcon/%F0%9D%90%8C%F0%9D%90%A8%F0%9D%90%A7%F0%9D%90%A0%F0%9D%90%A8%F0%9D%90%83%F0%9D%90%81%20%F0%9D%90%94%F0%9D%90%AC%F0%9D%90%9E%F0%9D%90%AB%20%F0%9D%90%86%F0%9D%90%AB%F0%9D%90%A8%F0%9D%90%AE%F0%9D%90%A9/friend.png",
    alt: "With fellow community members at MongoDB User Group Manila",
    caption: "MUG Manila community",
    note: "MongoDB User Group · November 2026",
    tag: "Community",
    span: "normal",
  },
  {
    src: "/Image/Devcon/%F0%9D%90%8C%F0%9D%90%A8%F0%9D%90%A7%F0%9D%90%A0%F0%9D%90%A8%F0%9D%90%83%F0%9D%90%81%20%F0%9D%90%94%F0%9D%90%AC%F0%9D%90%9E%F0%9D%90%AB%20%F0%9D%90%86%F0%9D%90%AB%F0%9D%90%A8%F0%9D%90%AE%F0%9D%90%A9/image.png",
    alt: "MongoDB User Group Manila session at Amihan Global Strategies",
    caption: "MUG Manila session",
    note: "Seaver Choy — Claude & MongoDB live demo",
    tag: "Community",
    span: "normal",
  },
  {
    src: "/Image/Gallery/StemExpo.jpg",
    alt: "PSYSC STEM Expo 2026 exhibitor credential",
    caption: "Exhibitor badge",
    note: "PSYSC STEMEXPO 2026, Manila",
    tag: "Events",
    span: "tall",
  },
  {
    src: "/Image/Gallery/StemExpo2.jpg",
    alt: "Re:Live 3D Build Your Own ClickyS banner at the booth",
    caption: "Our booth, two days running",
    note: "Re:Live 3D keycap builds",
    tag: "Events",
    span: "normal",
  },
  {
    src: "/Image/Gallery/StemExpo3.jpg",
    alt: "Triode and Parallel3D display boards on easels",
    caption: "Neighbours on both sides",
    note: "Triode · Parallel3D",
    tag: "Events",
    span: "normal",
  },
  {
    src: "/Image/Gallery/Aws3.jpg",
    alt: "Projected slide titled How AI Native Teams Plan, Build, Test, and Ship",
    caption: "Sat in the front row",
    note: "OpenAI / Codex tech meetup",
    tag: "Meetups",
    span: "tall",
  },
  {
    src: "/Image/Gallery/AwsME.jpg",
    alt: "Portrait taken in front of an illuminated AWS wall logo",
    caption: "An AWS event I got into",
    note: "Makati",
    tag: "Meetups",
    span: "tall",
  },
  {
    src: "/Image/Gallery/Aws2.jpg",
    alt: "Standing beside an illuminated aws sign and event audio equipment",
    caption: "AV corner, as usual",
    note: "Lanyard on, mixer running",
    tag: "Meetups",
    span: "normal",
  },
  {
    src: "/Image/Sunlife/SunLifeIntern.jpg",
    alt: "Phoenix team in uniform on tiered seating in the office lounge",
    caption: "Team Padua, end of the internship",
    note: "Sun Life · Phoenix Palm Branch (Team Padua)",
    tag: "Work",
    span: "wide",
  },
  {
    src: "/Image/Sunlife/SunlifeIntern2.jpg",
    alt: "Group selfie in front of the Sun Life Let's Get Loud backdrop",
    caption: "Company event",
    note: "Sun Life, in uniform",
    tag: "Work",
    span: "normal",
  },
  {
    src: "/Image/Sunlife/SunLifeIntern3.jpg",
    alt: "Large team on outdoor steps beneath an I Got Gold event arch",
    caption: "Everyone at once",
    note: "Fifty-plus people and one wide lens",
    tag: "Work",
    span: "wide",
  },
  {
    src: "/Image/Sunlife/SunLife4.jpg",
    alt: "Team gathered around a decorated cake",
    caption: "Someone's celebration, all of ours",
    note: "Cake first, questions later",
    tag: "Work",
    span: "normal",
  },
  {
    src: "/Image/Journey/Intern.png",
    alt: "Thumbs up beside a laptop running the Bestive IceBreaker Training mobile UI in Figma",
    caption: "BoxHive desk",
    note: "IceBreaker app UI in Figma",
    tag: "Work",
    span: "tall",
  },
  {
    src: "/Image/Journey/ygg.png",
    alt: "STI College group at a gaming expo booth holding swag bags",
    caption: "School field trip energy",
    note: "STI College, lanyards on",
    tag: "School",
    span: "wide",
  },
  {
    src: "/Image/Journey/Capstone.png",
    alt: "Group of STI College students posing in a hallway with lanyards",
    caption: "Between classes",
    note: "STI College San Jose del Monte",
    tag: "School",
    span: "tall",
  },
  {
    src: "/Image/tech/tech4.png",
    alt: "IceBreaker app guide for PSYSC STEM Expo 2026",
    caption: "IceBreaker, step by step",
    note: "BoxHive Digital Solution",
    tag: "Projects",
    span: "tall",
  },
  {
    src: "/Image/tech/STEM7.png",
    alt: "PSYSC STEM Expo 2026 challenges poster for IceBreaker",
    caption: "Challenges, points, rewards",
    note: "PSYSC STEMEXPO 2026",
    tag: "Projects",
    span: "normal",
  },
  {
    src: "/Image/tech/tech1.png",
    alt: "IceBreaker networking made easy poster with smartwatch mockups",
    caption: "Networking made easy",
    note: "IceBreaker",
    tag: "Projects",
    span: "normal",
  },
  {
    src: "/Image/tech/STEM1.png",
    alt: "Poster inviting attendees to download the STEM Expo 2026 app",
    caption: "The app that ran the show",
    note: "PSYSC STEMEXPO 2026",
    tag: "Projects",
    span: "tall",
  },
];

export const GALLERY_TAGS = [
  "All",
  "GDG",
  "Community",
  "Events",
  "Meetups",
  "Work",
  "School",
  "Projects",
] as const;