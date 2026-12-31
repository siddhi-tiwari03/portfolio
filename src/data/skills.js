// `stages` holds what has been used in internship work, in the order a product
// gets made. Everything else goes in `others`.
// `motif` is the embroidered flower above each stage (see src/lib/motifs.js).

export const stagesLabel = 'Used in my internship work'

export const stages = [
  {
    title: 'Logo',
    motif: 'kali',
    items: ['Logo design', 'Banners', 'Posters and flyers', 'Canva'],
  },
  {
    title: 'Interface',
    motif: 'sprig',
    items: ['React.js', 'Next.js', 'JavaScript', 'TypeScript', 'Tailwind CSS', 'UI/UX design', 'User flow design'],
  },
  {
    title: 'Backend',
    motif: 'guchha',
    items: ['Express', 'Prisma', 'Supabase', 'PostgreSQL', 'Database design and management', 'Database hierarchy design'],
  },
  {
    title: 'Launch',
    motif: 'kamal',
    items: ['Nginx hosting', 'WhatsApp messaging (WATI API)', 'Email messaging (MSG91 API)'],
  },
]

export const othersLabel = 'I also know'

export const others = [
  { title: 'Languages', items: ['C', 'C++', 'Python', 'HTML5', 'CSS3'] },
  { title: 'Tools', items: ['Vite', 'MySQL', 'Git', 'Unix and Linux (basic)'] },
  { title: 'Fundamentals', items: ['Data Structures and Algorithms', 'Object-Oriented Programming (OOP)'] },
]
