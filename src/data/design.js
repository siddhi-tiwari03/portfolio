// Design section: logos, banners, posters and flyers, in the order they appear.
//
// To add one, put the image in src/assets/design/ and add an entry here:
//   id      the file name without its extension
//   title   whose design it is
//   text    what it is for, in a few words (written on the cloth)
//   alt     what the image looks like, for people who can't see it
// Pictures need a white background: it is removed and the rest is embroidered.
// An entry without a file is skipped. With no images at all, the section and its
// navbar link are hidden.

export const designLine = {
  text: 'Logos I have designed for products, events and teams.',
  pauseLabel: 'Pause the line',
  playLabel: 'Move the line',
}

const entries = [
  {
    id: 'schoolconnect360-logo',
    title: 'SchoolConnect360°',
    text: 'School platform',
    alt: 'SchoolConnect360° logo: a figure in a graduation cap rising from an open rainbow book inside a ring, with the words “Learn, Grow, Belong”',
  },
  {
    id: 'gurukulx-logo',
    title: 'GurukulX',
    text: 'Android study app',
    alt: 'GurukulX logo: rainbow lettering ending in a large X, one stroke of which sweeps back over the name',
  },
  {
    id: 'techtarun-logo',
    title: 'TechTarun',
    text: '18-hour school hackathon',
    alt: 'TechTarun logo: a figure in a graduation cap reaching for a light bulb above the name, whose first letter is drawn as a circuit',
  },
  {
    id: 'cdc-logo',
    title: 'CDC',
    text: 'JUET Guna',
    alt: 'CDC logo: the letters C, D and C nested inside each other around an orange dot sending out signal waves',
  },
]

const files = import.meta.glob('../assets/design/*.{webp,avif,png,jpg,jpeg,svg}', {
  eager: true,
  query: '?url',
  import: 'default',
})

const sources = Object.fromEntries(
  Object.entries(files).map(([path, src]) => [path.split('/').pop().replace(/\.\w+$/, ''), src]),
)

export const designs = entries.filter(({ id }) => sources[id]).map((entry) => ({ ...entry, src: sources[entry.id] }))
