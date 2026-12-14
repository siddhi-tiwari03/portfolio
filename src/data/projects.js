// Project cards. To add a project, add an object here.
//
// Fields:
//   id          unique string
//   title       card heading
//   role        your role on the project
//   status      optional short label (e.g. "Pre-launch")
//   description short text
//   highlights  optional list of key results
//   tags        tech tags
//   links       optional [{ label, url }]
//   image       path/URL of a screenshot, or null to show a placeholder
//   imageAlt    alt text for the image (required once `image` is set)

export const projects = [
  {
    id: 'schoolconnect360-gurukulx',
    title: 'SchoolConnect360 and GurukulX',
    role: 'SDE Intern and lead designer (team product)',
    status: '',
    description:
      'A team product: the SchoolConnect360 website, where 2,000+ students enrolled through a psychometric examination, and the GurukulX Android app on Google Play. I build the website interfaces, work on the UI/UX and flow of both, and designed the brand logos.',
    highlights: [],
    tags: ['React.js', 'JavaScript', 'Supabase', 'Nginx', 'WATI', 'MSG91', 'Canva'],
    links: [
      { label: 'Website', url: 'https://schoolconnect360.co.in' },
      {
        label: 'Google Play',
        url: 'https://play.google.com/store/apps/details?id=in.co.schoolconnect360.gurukulX',
      },
    ],
    image: null,
    imageAlt: '',
  },
  {
    id: 'juet-official-website',
    title: 'JUET Official Website',
    role: 'Team, co-created',
    status: 'Pre-launch',
    description:
      'The new official website of JUET Guna, co-created as part of a team to replace the current juet.ac.in. Shared work on audit fixes over five days (21 to 26 Nov 2026).',
    highlights: [
      'Technical SEO, AEO and GEO score: 36 to 91 out of 100',
      'Checks passing: 20 to 53 of 66',
      '254 of 258 sitemap pages served as pre-rendered HTML',
      'API calls per page: 15 to 1',
      'Main script: 543 KB to 343 KB',
    ],
    tags: ['TODO: add tech'],
    links: [],
    image: null,
    imageAlt: '',
  },
  {
    id: 'techtarun',
    title: 'TechTarun',
    role: 'Designer and developer (solo)',
    status: '',
    description:
      'Registration website for the TechTarun hackathon, which I designed and built on my own, along with the TechTarun logo and posters.',
    highlights: [],
    tags: ['TODO: add tech', 'Canva'],
    links: [],
    image: null,
    imageAlt: '',
  },
  {
    id: 'vigyaan-setu',
    title: 'Vigyaan Setu',
    role: 'Designer and developer (solo)',
    status: '',
    description:
      'Registration website for Vigyaan Setu, a science quiz held on the JUET Guna campus. I designed and built it on my own.',
    highlights: [],
    tags: ['TODO: add tech'],
    links: [],
    image: null,
    imageAlt: '',
  },
]
