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
//   tags             tech tags
//   links            optional [{ label, url }]
//   imageFocus       which part of a wide screenshot phones show, e.g. '20%' (0% is the left)
//   imageAlt         alt text for the screenshot (required if there is one)
//   imageSize        [width, height] of the screenshot, so the page doesn't jump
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
    imageFocus: '45%',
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
  {
    id: 'juet-official-website',
    imageFocus: '0%',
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
    imageFocus: '20%',
    cloth: 'narangi',
    motif: 'sitara',
    imageSize: [1320, 660],
    title: 'Vigyaan Setu',
    summary: 'Registration site for a school science competition',
    status: 'Event over',
    role: 'Designer and developer (solo)',
    description:
      'Registration website for the Inter-School Science Project Competition at JUET Guna (24 to 25 Oct 2026). I designed and built it on my own.',
    highlights: ['Used for real student registrations'],
    tags: [],
    links: [],
    imageAlt:
      'Vigyaan Setu homepage with the line “a bridge to discovery”, registration buttons and an event card dated 24 to 25 October 2026',
  },
  {
    id: 'techtarun',
    imageFocus: '45%',
    cloth: 'firozi',
    light: true,
    motif: 'kali',
    imageSize: [1320, 660],
    title: 'TechTarun',
    summary: 'Registration site for a school hackathon',
    status: 'Event over',
    role: 'Designer and developer (solo)',
    description:
      'Registration website for an 18-hour hackathon at JUET Guna (27 to 28 Nov 2026) for students from Grade 9. I designed and built it on my own.',
    highlights: ['Used for real student registrations', 'I also designed the logo and posters in Canva'],
    tags: [],
    links: [],
    imageAlt:
      'TechTarun 2026 homepage with the tagline “Imagine, Innovate, Inspire” and an event pass dated 27 to 28 November',
  },
]

export const projects = entries.map((project) => ({
  ...project,
  image: findScreenshot(project.id),
}))
