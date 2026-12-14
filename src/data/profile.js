// Personal details and site-wide content. Components only render this data.
import photo from '../assets/siddhi-photo.jpg'

// The resume button appears automatically once src/assets/resume.pdf exists.
// Use a version WITHOUT your phone number: this file is public.
const resumeFiles = import.meta.glob('../assets/resume.pdf', {
  eager: true,
  query: '?url',
  import: 'default',
})
const resumeUrl = Object.values(resumeFiles)[0] ?? null

export const profile = {
  name: 'Siddhi Tiwari',
  role: 'Full Stack Developer',
  location: 'Lucknow, Uttar Pradesh',
  domain: 'siddhitiwari.in',
  email: 'siddhitiwari9b@gmail.com',

  photo: {
    src: photo,
    alt: 'Siddhi Tiwari smiling, wearing a pink embroidered kurta',
  },

  // Short intro shown in the Hero section.
  intro:
    'Full stack developer and designer. I build web products with React.js and Supabase, and design the interfaces and brands around them.',

  resume: resumeUrl
    ? { url: resumeUrl, label: 'Resume', downloadName: 'Siddhi-Tiwari-Resume.pdf' }
    : null,

  // Landing page (Hero)
  hero: {
    greeting: 'hi, hello!',
    meta: [
      { label: 'Based in', value: 'Lucknow, Uttar Pradesh' },
      { label: 'Studying', value: 'B.Tech CSE at JUET Guna' },
    ],
    primaryCta: { label: 'See my work', href: '#projects' },
    secondaryCta: { label: 'Get in touch', href: '#contact' },
    resumeCta: 'Download resume',
  },

  // The lanyard ID card in the Hero (the back also lists experience from experience.js)
  idCard: {
    issuer: 'siddhitiwari.in',
    title: 'Full Stack Developer',
    subtitle: 'UI/UX and Brand Design',
    location: 'Lucknow, India',
    idLabel: 'ID 2026',
    flipLabel: 'tap to flip',
    back: {
      experienceHeading: 'Experience',
      educationHeading: 'Education',
      education: {
        title: 'B.Tech CSE, JUET Guna',
        detail: '2025-2029, CGPA 8.5',
      },
      stackHeading: 'Stack',
      stack: [
        'React.js',
        'JavaScript',
        'Supabase',
        'PostgreSQL',
        'MySQL',
        'Nginx',
        'WATI',
        'MSG91',
        'C++',
        'Python',
        'Canva',
      ],
    },
  },

  // Text under the character in the opening loader
  loader: {
    peeking: "who's there?",
    greeting: 'oh, hi!',
    srText: "Loading Siddhi Tiwari's portfolio",
  },

  // Error pages (404 and the "something crashed" screen), with the chibi looking worried
  errors: {
    notFound: {
      code: '404',
      title: 'Uh oh!',
      text: "Something didn't work right. The page you're looking for isn't here, or it has moved.",
      homeLabel: 'Take me home',
    },
    crash: {
      title: 'Uh oh!',
      text: "Something didn't work right on this page. Reloading usually fixes it.",
      reloadLabel: 'Reload the page',
      homeLabel: 'Take me home',
    },
  },

  // Section order matches App.jsx. `id` must match the section's id attribute.
  navLinks: [
    { id: 'about', label: 'About' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'skills', label: 'Skills' },
    { id: 'education', label: 'Education' },
    { id: 'contact', label: 'Contact' },
  ],

  socials: [
    {
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/siddhi-tiwari-688882376',
    },
    {
      label: 'GitHub',
      url: 'https://github.com/siddhi-tiwari03',
    },
  ],

  about: {
    paragraphs: [
      'I am a Computer Science undergraduate at JUET Guna and a full stack developer working mainly with React.js and Supabase.',
      'As an SDE Intern at CDC, I build the interfaces and lead design for SchoolConnect360, a platform with 2,000+ enrolled students, and its GurukulX app on Google Play. My work runs across the stack, from React.js interfaces and Supabase databases to Nginx hosting and WhatsApp and email API integration.',
      'I also design the logos, banners and posters for each product. TODO: add a personal line (what you enjoy building, what you are looking for).',
    ],
    // Quick facts shown beside the text.
    facts: [
      { label: 'Based in', value: 'Lucknow, Uttar Pradesh' },
      { label: 'Studying', value: 'B.Tech CSE at JUET Guna (2025-2029)' },
      { label: 'Focus', value: 'Full stack web, UI/UX, brand design' },
    ],
  },

  contact: {
    heading: 'Get in touch',
    text: 'The best way to reach me is by email. You can also find me on LinkedIn and GitHub.',
  },
}
