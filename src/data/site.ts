/**
 * Semua data situs ada di sini — ganti nilai di bawah dengan data kamu sendiri.
 * Placeholder ditandai `// placeholder`.
 */
export const site = {
  name: 'Roiyan',
  fullName: 'Roiyan Zain Rofiif',
  role: 'UI/UX Designer',
  location: 'Malang, Indonesia',
  timezone: 'GMT+7',
  email: 'roiyanrofiif@gmail.com', // placeholder
  availability: 'Open to UI/UX & product roles',
  statement: "Designer with an engineer's mindset.",
  description:
    'UI/UX designer in Malang, Indonesia with hybrid background in creative design, digital marketing and informatics engineering.',
  socials: [
    // placeholder — ganti dengan URL profil kamu
    { label: 'LinkedIn', href: 'https://linkedin.com/in/roiyanzain' },
    { label: 'Instagram', href: 'https://instagram.com/roiyanzain' },
    { label: 'GitHub', href: 'https://github.com/roiyanzain' },
  ],
} as const;

export const capabilities = [
  {
    num: '01',
    label: 'Product Design',
    items: [
      'Interviews & usability tests',
      'Flows, states, & edge cases',
      'Information architecture',
      'Prototypes that answer user needs',
      'Design systems & tokens',
    ],
  },
  {
    num: '02',
    label: 'Marketing & Visual',
    items: [
      'Brand & campaign visuals',
      'Meta & TikTok ad creative',
      'Social content & storytelling',
      'Photoshop, Illustrator, Premiere',
      'Motion & short-form video',
    ],
  },
  {
    num: '03',
    label: 'Development',
    items: [
      'HTML, CSS & TypeScript',
      'Android Development (Kotlin)',
      'Java',
      'Python',
      'Teaching code',
    ],
  },
] as const;

export const highlights = [
  {
    value: 'Top 100 Teams',
    unit: 'Global',
    title: 'Google Solution Challenge 2023',
    body: 'Finished in the global top 100 with a career app designed for students heading into the job market.',
  },
  {
    value: '45+',
    unit: 'assets',
    title: 'Meta & TikTok ad creative',
    body: 'Produced the visual and advertising assets for Meta and TikTok campaigns, and kept the creative workflow moving at Mengantar.',
  },
  {
    value: '1',
    unit: 'paper',
    title: 'Career app design research',
    body: 'Research on career app design, published through Springer — the same problem, seen from the academic side.',
  },
] as const;

export const chapters = [
  {
    num: '01',
    title: 'Creative',
    body: 'Started with graphic design, editing and social content. Layouts, thumbnails, campaign visuals — and the habit of shipping something every week.',
  },
  {
    num: '02',
    title: 'Design & product',
    body: 'Moved into UI/UX: competition work, prototypes, usability tests, an internship on the product side. This is where the job changed from making a poster to solving a problem.',
  },
  {
    num: '03',
    title: 'Engineering mindset',
    body: 'Informatics engineering gave me the other half: how the thing gets built, what it costs, and why the fourth tap is expensive. Teaching code keeps it sharp.',
  },
] as const;

export const skillGroups = [
  {
    label: 'UI/UX & research',
    items: ['Figma', 'Prototyping', 'Maze', 'Usability testing'],
  },
  {
    label: 'Visual & motion',
    items: ['Photoshop', 'Illustrator', 'Premiere Pro', 'After Effects'],
  },
  {
    label: 'Development',
    items: ['HTML', 'CSS', 'PHP', 'Kotlin', 'Java'],
  },
  {
    label: 'Product & collaboration',
    items: ['Agile', 'Scrum', 'Notion', 'Trello', 'Google Workspace'],
  },
  {
    label: 'Marketing & content',
    items: ['Digital marketing', 'Social media content', 'Content creation', 'Visual storytelling'],
  },
  {
    label: 'Communication',
    items: ['Public speaking', 'Teaching', 'Storytelling'],
  },
  {
    // placeholder — konfirmasi level bahasa
    label: 'Languages',
    items: ['Indonesian — native', 'English — working proficiency', 'Javanese — conversational'],
  },
] as const;

export const experience = [
  {
    role: 'Coding Teacher',
    place: '',
    body: 'Teaching programming fundamentals to beginners: layout, logic, and reading an error message without panicking. Explaining a flexbox to someone who has never opened an editor is the best training for writing a clear handoff note.',
  },
  {
    role: 'Creative / Graphic Designer',
    place: 'Mengantar',
    body: 'Produced 45+ visual and advertising assets for Meta and TikTok campaigns, and ran the creative workflow that kept them shipping.',
  },
  {
    role: 'Product Analyst Intern',
    place: '',
    body: 'Internship on the product side — reading user behaviour, writing up what the numbers did and did not explain, and turning that into priorities.',
  },
  {
    role: 'Social Media & Multimedia',
    place: 'DPKA Universitas Brawijaya',
    body: 'Led content strategy and multimedia production: calendars, copy, video, and the visual system the team published with.',
  },
  {
    role: 'Social Media & Multimedia',
    place: 'Raion Community',
    body: "Shaped the community's content voice and produced the visuals for its programmes and events.",
  },
] as const;

export const education = {
  degree: 'Informatics Engineering',
  place: 'Universitas Brawijaya',
  body: 'Coursework across creative design, digital marketing and informatics — the hybrid start of everything on this site.',
};

export const recognition = [
  {
    title: 'Global Top 100',
    place: 'Google Solution Challenge',
    body: 'Selected in the global top 100 for a career app designed for students and job seekers.',
  },
  {
    title: 'Published research',
    place: 'Springer',
    body: 'Research on career app design, published through Springer.',
  },
] as const;
