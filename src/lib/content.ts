export const EMAIL = 'denz.ssq@gmail.com'

export type Clip = {
  id: string
  name: string
  place?: string
}

export const clips = {
  kiehls: [1, 2, 3, 4].map((n): Clip => ({
    id: `kiehls-${n}`,
    name: `Kiehl's video ${n}`,
  })),
  content: [
    { id: 'waig', name: 'Waig by Chipta 11a', place: 'food, malaysia' },
    { id: 'calpis', name: 'Calpis', place: 'food, malaysia' },
    { id: 'nike', name: 'Nike via Lazada.MY', place: 'fashion, malaysia' },
    { id: 'aurous', name: 'Aurous Jewellery', place: 'fashion, hong kong' },
    { id: 'savan-1', name: 'Savan Baths', place: 'lifestyle, singapore' },
    { id: 'savan-2', name: 'Savan Baths', place: 'lifestyle, singapore' },
  ] as Clip[],
  travel: [
    { id: 'danang', name: 'Danang, Vietnam' },
    { id: 'london', name: 'London, UK' },
    { id: 'europe', name: 'Europe' },
    { id: 'brussels', name: 'Brussels, Belgium' },
    { id: 'tahoe', name: 'Lake Tahoe, USA' },
    { id: 'krabi', name: 'Krabi, Thailand' },
  ] as Clip[],
  beauty: [
    { id: 'kundal', name: 'Kundal', place: 'south korea' },
    { id: 'vmedi', name: 'V Medi Aesthetics', place: 'singapore' },
    { id: 'loreal', name: "L'Oréal", place: 'malaysia' },
    { id: 'moody', name: 'Moody Lenses', place: 'china' },
    { id: 'chloe', name: 'Chloé', place: 'malaysia' },
    { id: 'shu', name: 'Shu Uemura', place: 'malaysia' },
  ] as Clip[],
  fashion: [
    { id: 'sundays', name: 'Sundays Fit', place: 'malaysia' },
    { id: 'zalora-1', name: 'Zalora', place: 'malaysia' },
    { id: 'lululemon', name: 'Lululemon', place: 'malaysia' },
    { id: 'zalora-2', name: 'Zalora', place: 'malaysia' },
  ] as Clip[],
}

export const nav = [
  { id: 'home', label: 'home' },
  { id: 'about', label: 'about me', short: 'about' },
  { id: 'services', label: 'services' },
  { id: 'work', label: 'my work', short: 'work' },
  { id: 'contact', label: 'contact me', short: 'contact' },
]

export const proof = [
  {
    to: 'content',
    count: [0, 3],
    after: 'M+ organic views',
    text: 'No paid ads behind them',
  },
  {
    to: 'work',
    count: [0, 30],
    after: '+ global brands',
    text: 'Across different niches',
  },
  {
    to: 'strategy',
    count: [0.2, 3.9],
    after: 'k followers',
    text: 'Up from 200+ in 4 months, for Kage Media',
  },
  {
    to: 'kiehls',
    count: [0, 1],
    after: "M+ views for Kiehl's",
    text: 'On top performing content',
  },
]

export const dock = [
  'finder',
  'notes',
  'chrome',
  'calendar',
  'messages',
  'settings',
  'facetime',
  'capcut',
  'claude',
  'finalcut',
  'resolve',
]

export const services = [
  {
    icon: '💻',
    title: 'Social Media Strategy',
    to: 'strategy',
    items: [
      'Content Planning & Calendar',
      'Moodboarding',
      'Custom Content Pillars & 30-day Roadmap',
      'Performance tracking and insights',
    ],
  },
  {
    icon: '📷',
    title: 'Content Creation',
    to: 'content',
    items: [
      'End-to-end short-form video production (UGC)',
      'Producing high-value visuals',
      'Carousel Design & Copywriting',
    ],
  },
  {
    icon: '📱',
    title: 'Influencer Marketing',
    to: 'contact',
    items: [
      'Influencer sourcing and vetting',
      'Campaign briefs and creator outreach',
      'Collaboration management and reporting',
    ],
  },
]

export const tools = ['CapCut', 'Canva', 'Final Cut Pro X', 'Claude', 'Illustrator', 'DaVinci Resolve']

export const skills = [
  'Instagram',
  'TikTok',
  'YouTube',
  'Influencer marketing',
  'Content creation',
  'Creative strategy',
  'Social media management',
  'UGC creation',
]

// Name, file, height on the page, and the image's own size.
export const logos: [string, string, number, number, number][] = [
  ["L'Oréal", 'loreal', 36, 268, 49],
  ['Lazada', 'lazada', 50, 270, 72],
  ['Shu Uemura', 'shu', 40, 247, 54],
  ['Vaseline', 'vaseline', 72, 269, 182],
  ['Kundal', 'kundal', 32, 234, 42],
  ["Kiehl's", 'kiehls', 66, 270, 136],
  ['Moody', 'moody', 42, 202, 58],
  ['V Medi Aesthetics', 'vmedi', 92, 214, 244],
  ['Charles & Keith', 'charles-keith', 16, 244, 17],
  ['Panasonic', 'panasonic', 28, 270, 42],
  ['Emart', 'emart', 46, 270, 77],
  ['3CE Stylenanda', '3ce', 82, 186, 178],
  ['Lululemon', 'lululemon', 78, 210, 210],
  ['Relax', 'relax', 44, 185, 65],
  ['Calpis', 'calpis', 80, 268, 219],
  ['Farm Skin', 'farmskin', 20, 234, 24],
  ['Rimmel London', 'rimmel', 46, 262, 69],
  ['Niud', 'niud', 74, 270, 270],
  ['VT Cosmetics', 'vt', 80, 270, 270],
  ['Saborino', 'saborino', 36, 255, 48],
  ['Nihon', 'nihon', 74, 269, 152],
  ['The Ordinary', 'ordinary', 54, 244, 88],
]
