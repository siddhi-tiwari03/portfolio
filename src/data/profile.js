// Personal details and site-wide content. Components only render this data.
import photo from '../assets/siddhi-photo.jpg'
import { designs } from './design.js'

// Use a version WITHOUT your phone number: this file is public.
const resumeFiles = import.meta.glob('../assets/resume.pdf', {
  eager: true,
  query: '?url',
  import: 'default',
})
const resumeUrl = Object.values(resumeFiles)[0] ?? null

export const profile = {
  name: 'Siddhi Tiwari',
  domain: 'siddhitiwari.in',
  email: 'siddhitiwari9b@gmail.com',

  photo: {
    src: photo,
    alt: 'Siddhi Tiwari smiling, wearing a pink embroidered kurta',
  },

  resume: resumeUrl
    ? { url: resumeUrl, label: 'Resume', downloadName: 'Siddhi-Tiwari-Resume.pdf' }
    : null,

  hero: {
    lead: 'Full stack developer and designer. B.Tech Computer Science student at JUET Guna (2025-2029), interning at SchoolConnect360° and Seoily Technologies.',
    actions: [
      { label: 'See my work', href: '#projects' },
      { label: 'Contact me', href: '#contact' },
    ],
    resumeLabel: 'Download resume',
    // The name as embroidered on the cloth: each is sewn in turn, the last one stays.
    // `leading` is the line height: Hindi vowel signs need more room.
    scripts: [
      { lines: ['सिद्धि', 'तिवारी'], leading: 1.04 },
      { lines: ['Siddhi', 'Tiwari'], leading: 0.86 },
    ],
  },

  backToTopLabel: 'Back to top',

  navLinks: [
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experience' },
    // Only while there are images in src/assets/design/
    ...(designs.length > 0 ? [{ id: 'design', label: 'Design' }] : []),
    { id: 'skills', label: 'Skills' },
    { id: 'about', label: 'About' },
    { id: 'contact', label: 'Contact' },
  ],

  socials: [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/siddhi-tiwari-688882376' },
    { label: 'GitHub', url: 'https://github.com/siddhi-tiwari03' },
  ],

  about: {
    paragraphs: [
      'I am from Lucknow, a Computer Science undergraduate at JUET Guna, and a full stack developer working mainly with React.js and Supabase.',
      'As an SDE Intern at the Control Development Centre (CDC), I build the interfaces and lead design for SchoolConnect360°, a platform with 2,000+ enrolled students, and its GurukulX app on Google Play. I also look after the Supabase database, the Nginx hosting, and the WhatsApp and email messaging.',
      'I designed the logos for CDC, SchoolConnect360°, GurukulX and TechTarun, along with banners, posters and flyers. I enjoy taking a product from its logo and interface to its database and deployment.',
    ],
    educationTitle: 'Education',
  },

  contact: {
    heading: 'Say hello',
    text: 'The best way to reach me is by email. You can also find me on LinkedIn and GitHub.',
    emailLabel: 'Email me',
    copyLabel: 'Copy address',
    copiedLabel: 'Address copied',
  },

  // Error pages (404 and the "something crashed" screen), with the chibi looking worried
  errors: {
    notFound: {
      code: '404',
      title: 'Dropped a stitch',
      text: "The page you're looking for isn't here, or it has moved.",
      homeLabel: 'Go to the homepage',
    },
    crash: {
      title: 'Dropped a stitch',
      text: 'Something went wrong on this page. Reloading usually fixes it.',
      reloadLabel: 'Reload the page',
      homeLabel: 'Go to the homepage',
    },
  },
}
