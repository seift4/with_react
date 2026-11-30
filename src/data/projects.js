// =====================================================================
//  PROJECTS  –  the ONE place to edit your work.
//  Each item feeds: the home page cards, the Work page rows / stacked
//  cards, and that project's own case-study page (#case-1 … #case-5).
//  Order = order on the site.
// =====================================================================

// Filter buttons (home + Work page). `key` must match the values in each project's `tags`.
export const FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'product', label: 'web development' },
  { key: 'brand', label: 'Branding' },
  { key: 'eng', label: 'Shopify' },
]

// The 5 steps shown in every case study's "Process" horizontal scroller
export const STEPS = [
  ['Research', 'Interviews, shadowing and an audit of what already exists.'],
  ['Define', 'One clear problem statement and a short list of must-haves.'],
  ['Design', 'Fast low-fi flows first, then a tight, systemized interface.'],
  ['Build', 'Prototyped in code and paired with engineering from the start.'],
  ['Ship', 'Launched in small steps and measured against the goal.'],
]

export const PROJECTS = [
  
{
  id: 1,
  title: ['Art of', 'Art Direction'],
  status: 'Shipped',
  tags: ['product', 'education', 'development'],
  area: 'Online Learning Platform',
  year: '2026',
  colors: ['#d2cbd3', '#b9aebb'],
  cover: '/p-3.png',
  website: 'https://artofartdirection.com',

  title: ['Mavero', 'Agency'],
  status: 'Shipped',
  tags: ['product', 'development', 'brand'],
  area: 'Creative Agency',
  year: '2026',
  colors: ['#cfd8ee', '#e0d9ee'],
  cover: '/p-1.png',
  mockup: { laptop: '/mockups/1-laptop.webp', phone: '/mockups/1-phone.webp' },
  website: 'https://maveroagency.com',

  // ---- home page card ----
  cardRole: 'Front-End Developer · Educational Website',
  cardDesc: 'An educational platform designed to present creative courses and help designers develop their art direction skills.',
  result: 'Developed a professional online course website.',
  cta: 'View case study',

  // ---- case-study page ----
  role: 'Front-End Developer',
  team: 'Client Project',
  platform: 'Web',

  summary: 'An online learning platform presenting professional art direction courses, creative processes, and educational resources.',

  overview: 'I developed a modern educational website for Art of Art Direction, transforming its creative identity into a complete digital learning experience. The website showcases courses, learning sections, instructor information, and educational content through a structured and responsive interface.',

  images: [
<<<<<<< HEAD
    { label: '', src: '/P-3-1.png', colors: ['#d2cbd3', '#b9aebb'] },
    { label: ' ', src: '/P-3-2.png', colors: ['#b9aebb', '#a396b3'] },
    { label: ' ', src: '/P-3-3.png', colors: ['#a396b3', '#d2cbd3'] },
    { label: ' ', src: '/P-3-4.png', colors: ['#d2cbd3', '#dfd8df'] },
=======
    { label: '', src: '/P-1-1.webp', colors: ['#cfd8ee', '#e0d9ee'] },
    { label: ' ', src: '/P-1-2.webp', colors: ['#e0d9ee', '#c5d3ee'] },
    { label: ' ', src: '/P-1-3.webp', colors: ['#c5d3ee', '#cfd8ee'] },
    { label: ' ', src: '/P-1-4.webp', colors: ['#cfd8ee', '#d2cbd3'] },
>>>>>>> e3256470afd9f8cee4d11f9d21b3d1a9ed6e2672
  ],
},


{
  id: 2,
  title: ['Boukak', ''],
  status: 'Shipped',
  tags: ['product', 'saas', 'development'],
  area: 'Customer Loyalty Platform',
  year: '2026',
  colors: ['#d6cfc4', '#c4b8a6'],
  cover: '/p-2.png',
  mockup: { laptop: '/mockups/2-laptop.webp', phone: '/mockups/2-phone.webp' },
  website: 'https://boukak-s.vercel.app',

  // ---- home page card ----
  cardRole: 'Front-End Developer · SaaS Platform',
  cardDesc: 'A modern digital loyalty platform helping businesses manage rewards, customer engagement, and loyalty programs.',
  result: 'Developed a complete bilingual website with 12 pages.',
  cta: 'View case study',

  // ---- case-study page ----
  role: 'Front-End Developer',
  team: 'Client Project',
  platform: 'Website',

  summary: 'A modern website presenting a complete customer loyalty solution, helping businesses build stronger customer relationships.',

  overview: 'I developed a complete website for Boukak, showcasing its digital loyalty cards, rewards systems, analytics, and smart notifications. The project includes 12 pages, Arabic and English support, and light and dark themes, delivering a responsive and seamless user experience.',

  images: [
    { label: '', src: '/P-2-1.webp', colors: ['#d6cfc4', '#c4b8a6'] },
    { label: ' ', src: '/P-2-2.webp', colors: ['#c4b8a6', '#b8a096'] },
    { label: ' ', src: '/P-2-3.webp', colors: ['#b8a096', '#d6cfc4'] },
    { label: '', src: '/P-2-4.webp', colors: ['#d6cfc4', '#e8e0d8'] },
  ],
},

{
  id: 3,
  title: ['Mavero', 'Agency'],
  status: 'shipped',
  tags: ['product', 'development', 'brand'],
  area: 'Creative Agency',
  year: '2026',
<<<<<<< HEAD
  colors: ['#cfd8ee', '#e0d9ee'],
  cover: '/p-1.png',
  website: 'https://maveroagency.com',
=======
  colors: ['#d2cbd3', '#b9aebb'],
  cover: '/p-3.png',
  mockup: { laptop: '/mockups/3-laptop.webp', phone: '/mockups/3-phone.webp' },
  website: 'https://artofartdirection.com',
>>>>>>> e3256470afd9f8cee4d11f9d21b3d1a9ed6e2672

  // ---- home page card ----
  cardRole: 'Front-End Developer · Agency Website',
  cardDesc: 'A modern digital presence for a creative agency, showcasing its services, brand identity, and portfolio.',
  result: ' developed the official Mavero Agency website.',
  cta: 'View case study',

  // ---- case-study page ----
  role: 'Front-End Developer',
  team: 'Mavero Creative Team',
  platform: 'Website',

  summary: 'A complete agency website built to showcase Mavero’s creative services, brand identity, and selected projects.',

  overview: 'I developed Mavero Agency’s official website, transforming its creative direction into a modern digital experience. The website presents the agency’s identity, services, and portfolio through a responsive layout and carefully crafted interactions.',

  // Project images for the gallery
  images: [
<<<<<<< HEAD
    { label: '', src: '/P-1-1.PNG', colors: ['#cfd8ee', '#e0d9ee'] },
    { label: ' ', src: '/P-1-2.png', colors: ['#e0d9ee', '#c5d3ee'] },
    { label: ' ', src: '/P-1-3.png', colors: ['#c5d3ee', '#cfd8ee'] },
    { label: ' ', src: '/P-1-4.png', colors: ['#cfd8ee', '#d2cbd3'] },
=======
    { label: '', src: '/P-3-1.webp', colors: ['#d2cbd3', '#b9aebb'] },
    { label: ' ', src: '/P-3-2.webp', colors: ['#b9aebb', '#a396b3'] },
    { label: ' ', src: '/P-3-3.webp', colors: ['#a396b3', '#d2cbd3'] },
    { label: ' ', src: '/P-3-4.webp', colors: ['#d2cbd3', '#dfd8df'] },
>>>>>>> e3256470afd9f8cee4d11f9d21b3d1a9ed6e2672
  ],
},

{
  id: 4,
  title: ['Carmel', 'Beauty'],
  status: 'Shipped',
  tags: ['eng', 'shopify', 'development'],
  area: 'Beauty E-commerce',
  year: '2026',
  colors: ['#c9d1cb', '#a3b3a8'],
  cover: '/p-4.png',
  mockup: { laptop: '/mockups/4-laptop.webp', phone: '/mockups/4-phone.webp' },
  website: 'https://carmel.beauty/',

  // ---- home page card ----
  cardRole: 'Web Developer · Shopify Store',
  cardDesc: 'A modern beauty e-commerce store featuring premium skincare, makeup, and beauty products from global brands.',
  result: 'Developed and customized an online beauty store.',
  cta: 'View case study',

  // ---- case-study page ----
  role: 'Web Developer',
  team: 'Client Project',
  platform: 'Shopify E-commerce',

  summary: 'A complete online beauty store offering carefully selected skincare, makeup, haircare, and beauty essentials.',

  overview: 'I worked on developing and customizing Carmel Beauty’s online store, creating a modern shopping experience that highlights premium beauty products and global brands. The website features organized product collections, shopping functionality, bilingual support, and a responsive design.',

  images: [
    { label: '', src: '/P-4-1.webp', colors: ['#c9d1cb', '#a3b3a8'] },
    { label: ' ', src: '/P-4-2.webp', colors: ['#a3b3a8', '#8ba894'] },
    { label: ' ', src: '/P-4-3.webp', colors: ['#8ba894', '#c9d1cb'] },
    { label: ' ', src: '/P-4-4.webp', colors: ['#c9d1cb', '#d6e0db'] },
  ],
},

{
  id: 5,
  title: ['Local', 'Bazar'],
  status: 'Shipped',
  tags: ['eng', 'shopify', 'development'],
  area: 'Online Marketplace',
  year: '2026',
  colors: ['#cfcfcb', '#9a9a96'],
  cover: '/p-5.png',
  mockup: { laptop: '/mockups/5-laptop.webp', phone: '/mockups/5-phone.webp' },
  website: 'https://localbazar.qa/',

  // ---- home page card ----
  cardRole: 'Web Developer · E-commerce Platform',
  cardDesc: 'An online marketplace connecting customers with local and regional brands through a seamless shopping experience.',
  result: 'Developed an online shopping experience for the Qatari market.',
  cta: 'View case study',

  // ---- case-study page ----
  role: 'Web Developer',
  team: 'Client Project',
  platform: 'Shopify E-commerce',

  summary: 'An online marketplace showcasing Qatari and regional brands across fashion, beauty, accessories, and lifestyle products.',

  overview: 'I worked on developing and customizing Local Bazar, an e-commerce platform designed to connect customers with local brands and products. The website features organized product categories, brand collections, product browsing, shopping functionality, and a responsive interface tailored to the Qatari market.',

  images: [
    { label: '', src: '/P-5-1.webp', colors: ['#cfcfcb', '#9a9a96'] },
    { label: ' ', src: '/P-5-2.webp', colors: ['#9a9a96', '#858580'] },
    { label: ' ', src: '/P-5-3.webp', colors: ['#858580', '#cfcfcb'] },
    { label: ' ', src: '/P-5-4.webp', colors: ['#cfcfcb', '#dcdcd7'] },
  ],
}
]
