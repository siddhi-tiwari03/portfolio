// Project cards, in the order they appear. To add a project, add an object here.
//
// Fields:
//   id               unique string; also the name of its screenshot (see below)
//   title            card heading
//   summary          what it is, in a few words, for the list at the top
//   role             your role on the project
//   status           optional short label (e.g. "Pre-launch", "Event over")
//   description      short text
//   cloth            the dye of its cloth, a color name from styles/tokens.css
//   light            true if that cloth is dark and needs white text
//   motif            its embroidered flower, a name from src/lib/motifs.js
//   resultsLabel     line above the results (e.g. "Team results")
//   results          optional before/after numbers [{ label, from, to }]
//   highlights       optional list of key results
//   steps            optional list of how it works, in order [{ title, text }]
//   stepsLabel       line above the steps
//   tags             tech tags
//   links            optional [{ label, url }]
//   imageAlt         alt text for the screenshot (required if there is one)
//   imageSize        [width, height] of the screenshot, so the page doesn't jump
//   secondImage      optional second screenshot { imageAlt, imageSize, phoneSize }; its
//                    file is named after the id plus -2 (e.g. boardle-2.webp)
//   phoneSize        [width, height] of a closer version for phones, if there is one; its
//                    file name ends in -phone (e.g. boardle-phone.webp)
//   imageType        'phone' for a tall app screenshot; leave out for a website
//
// Screenshots: put a file named after the project's id in src/assets/projects/
// (e.g. boardle.webp) and it shows up on the card. Without one, the card has no
// image area. About 1400px wide is plenty.

const screenshots = import.meta.glob('../assets/projects/*.{webp,avif,png,jpg,jpeg}', {
  eager: true,
  query: '?url',
  import: 'default',
})

const findScreenshot = (id) => {
  const path = Object.keys(screenshots).find(
    (file) => file.split('/').pop().replace(/\.\w+$/, '') === id,
  )
  return path ? screenshots[path] : null
}

const entries = [
  {
    id: 'workforce-management-platform',
    cloth: 'gulabi',
    motif: 'sitara',
    imageSize: [1400, 580],
    phoneSize: [1100, 596],
    title: 'Workforce Management Platform',
    summary: 'Work and meeting time tracking for companies',
    role: 'Internship project at Seoily',
    description:
      'One place for a company to track work hours, projects, tasks and meetings, with a dashboard for each role.',
    highlights: [
      'Interface: clickable summary cards, filters, loading placeholders, helpful empty states and phone-friendly layouts',
      'Access: employees see their own time, managers see their team, owners and HR see those below them',
      'Super Admin: manages companies and users in one place, and new owners get a one-time link to set their own password',
      'Meeting tracking: I connected the Google Calendar API with read-only access (OAuth), so meeting time is counted too',
      'Workflow: Git, working on my own branch',
    ],
    stepsLabel: 'From problem to product',
    steps: [
      {
        title: 'The problem',
        text: 'When work hours, tasks and meetings are tracked in separate places, a company can’t easily see where its team’s time goes.',
      },
      {
        title: 'What it solves',
        text: 'It brings them together. HR can see who is working now, the hours logged and how much time each project takes.',
      },
      {
        title: 'How it works',
        text: 'People log time against projects and tasks. Their meeting time comes in from Google Calendar.',
      },
      {
        title: 'What I built',
        text: 'The entire UI/UX and frontend, time tracking, meeting tracking with the Google Calendar API, daily employee summaries and the Super Admin dashboard.',
      },
    ],
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Express', 'Prisma', 'PostgreSQL', 'Google Calendar API'],
    links: [],
    imageAlt:
      'WorkNest homepage with the headline “Know where your team’s time goes” beside a large clock ringed by team members',
    secondImage: {
      imageSize: [1400, 500],
      phoneSize: [1100, 469],
      imageAlt:
        'WorkNest dashboard for HR in a demo company: who is working now, attendance, hours today and this week, active projects and open tasks',
    },
  },
  {
    id: 'schoolconnect360-website',
    cloth: 'haldi',
    motif: 'kamal',
    imageSize: [1320, 660],
    title: 'SchoolConnect360° Website',
    summary: 'Platform for schools, teachers and learners',
    role: 'SDE Intern and lead designer (team product)',
    description:
      'A platform for schools, teachers and learners. I build its interfaces, work on the UI/UX and user flow, and designed the brand logo.',
    highlights: [
      '2,000+ students have enrolled by taking a psychometric test on the website',
      'I connected it to WhatsApp and email through the WATI and MSG91 APIs',
      'I manage its Supabase database and host it on Nginx',
    ],
    tags: ['React.js', 'JavaScript', 'Supabase', 'Nginx', 'WATI', 'MSG91'],
    links: [{ label: 'Visit website', url: 'https://schoolconnect360.co.in' }],
    imageAlt:
      'SchoolConnect360° homepage with the headline “Connecting Schools, Teachers & Learners through Leadership” and buttons to register or log in',
  },
  {
    id: 'boardle',
    cloth: 'jamun',
    light: true,
    motif: 'keri',
    imageSize: [1400, 723],
    title: 'Boardle',
    summary: 'Daily word game for school students',
    role: 'Built independently',
    description:
      'A daily 5-letter word game on the SchoolConnect360° website and app, with words taken from the school syllabus.',
    highlights: [
      '5 tries, a hint after the third wrong guess, and no login needed',
      'I prepared 365 words across science, maths and computer science, with hints in English and Hindi',
      'Answers stay on the server (Supabase row-level security), and tries are counted there too',
      'Streaks, and a result players can share without spoilers',
    ],
    tags: ['React.js', 'Supabase'],
    links: [{ label: 'Play Boardle', url: 'https://schoolconnect360.co.in/playzone?src=nav' }],
    imageAlt: 'Boardle on SchoolConnect360°: an empty grid of five rows of five letters, a keyboard and a small green mascot saying “You’ve got this!”',
  },
  {
    id: 'techtarun',
    cloth: 'firozi',
    light: true,
    motif: 'kali',
    imageSize: [1320, 660],
    title: 'TechTarun',
    summary: 'Registration and approval portal for a school hackathon',
    status: 'Event over',
    role: 'Designer and developer (solo)',
    description:
      'A registration and approval portal for an 18-hour school hackathon at JUET Guna (27 to 28 Nov 2026). It manages schools, teachers, teams and students in one system. I designed and built it on my own.',
    highlights: [
      'I designed the database, which enforces the event’s rules itself: teams of 2 or 4, classes 9 to 12, one teacher per school and one team per student',
      'Row-level security lets each role see only its own data, and login opens the right dashboard',
      'Database functions save each registration completely or not at all',
      'I set up the self-hosted Supabase server, its HTTPS API and the live domain, and tested the full flow end to end',
      'I also designed the logo and posters',
    ],
    stepsLabel: 'How a team gets in',
    steps: [
      {
        title: 'Teacher registers',
        text: 'The teacher in charge (SPOC) of each school signs up, and the management team verifies the school.',
      },
      {
        title: 'Teams are added',
        text: 'The teacher registers each team from their own dashboard and gets a unique team code.',
      },
      {
        title: 'Students join',
        text: 'They need no account, only the team code. Phone and email are verified by OTP through MSG91.',
      },
      {
        title: 'Teacher approves',
        text: 'Once every member is approved, the team changes from Nominated to Participant.',
      },
    ],
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Vite', 'Supabase', 'PostgreSQL', 'MSG91'],
    links: [],
    imageAlt:
      'TechTarun 2026 homepage with the tagline “Imagine, Innovate, Inspire” and an event pass dated 27 to 28 November',
  },
  {
    id: 'juet-official-website',
    cloth: 'pista',
    motif: 'sprig',
    imageSize: [1400, 666],
    title: 'JUET Official Website',
    summary: 'New website for a university',
    role: 'Co-creator (team project)',
    status: 'Pre-launch',
    description:
      'The new official website of JUET Guna, co-created as part of a team to replace the current juet.ac.in. We also shared five days of audit fixes (21 to 26 Nov 2026), with the results below.',
    resultsLabel: 'Team results',
    results: [
      { label: 'Search and AI visibility score, out of 100', from: '36', to: '91' },
      { label: 'Checks passing, of 66', from: '20', to: '53' },
      { label: 'API calls per page', from: '15', to: '1' },
      { label: 'Main script, in KB', from: '543', to: '343' },
    ],
    highlights: ['254 of 258 pages are pre-rendered, so search engines can read them straight away'],
    tags: [],
    links: [],
    imageAlt:
      'New JUET Guna homepage with the headline “Build your future with innovation & excellence” over a photo of students building a drone',
  },
  {
    id: 'vigyaan-setu',
    cloth: 'narangi',
    motif: 'sitara',
    imageSize: [1320, 660],
    title: 'Vigyaan Setu',
    summary: 'Registration site for a national school science competition',
    status: 'Event over',
    role: 'Designer and developer (solo)',
    description:
      'The registration website for Vigyaan Setu 2026, a national-level inter-school science and innovation competition at JUET Guna (24 to 25 Oct 2026). I designed and built it on my own.',
    highlights: [
      '75+ students registered through the site',
      'Schools could find the event details and register in one place',
      'Student and team details went through Google Forms into sheets the organisers could use directly',
      'I deployed it on a SchoolConnect360° subdomain and ran it for the live event, with students from many cities taking part',
    ],
    tags: ['React.js', 'Google Forms'],
    links: [],
    imageAlt:
      'Vigyaan Setu homepage with the line “a bridge to discovery”, registration buttons and an event card dated 24 to 25 October 2026',
  },
  {
    id: 'gurukulx-app',
    cloth: 'neel',
    light: true,
    motif: 'guchha',
    imageSize: [720, 959],
    title: 'GurukulX App',
    summary: 'Android study app',
    role: 'UI/UX and design (team product)',
    description:
      'The Android study app from SchoolConnect360°. I worked on its UI/UX and user flow, and designed its logo.',
    highlights: ['Live on Google Play'],
    tags: ['UI/UX', 'Android'],
    links: [
      {
        label: 'View on Google Play',
        url: 'https://play.google.com/store/apps/details?id=in.co.schoolconnect360.gurukulX',
      },
    ],
    imageType: 'phone',
    imageAlt:
      'GurukulX app home screen with a daily goal card and round buttons for subjects such as Physics, Chemistry, Maths and Biology',
  },
]

export const projects = entries.map((project) => ({
  ...project,
  image: findScreenshot(project.id),
  phoneImage: findScreenshot(`${project.id}-phone`),
  secondImage: project.secondImage && {
    ...project.secondImage,
    image: findScreenshot(`${project.id}-2`),
    phoneImage: findScreenshot(`${project.id}-2-phone`),
  },
}))
