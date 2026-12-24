import mediaMap from './media.json'

export const EMAIL = 'denz.ssq@gmail.com'
export type Clip = { id: string; name: string; place?: string; sideways?: boolean }

const local = (id: string) => `./media/${id}.mp4`
// Own copy first; until "npm run media" has saved one, the video streams from the Canva site.
export const videoSources = (id: string) => [local(id), `${mediaMap.site}_assets/video/${(mediaMap.videos as Record<string, string>)[id]}.mp4`]

export const clips = {
  kiehls: [1, 2, 3, 4].map((n): Clip => ({ id: `kiehls-${n}`, name: `Kiehl's video ${n}` })),
  content: [
    { id: 'waig', name: 'Waig by Chipta 11a', place: 'food, malaysia' },
    { id: 'calpis', name: 'Calpis', place: 'food, malaysia' },
    { id: 'nike', name: 'Nike via Lazada.MY', place: 'fashion, malaysia' },
    { id: 'aurous', name: 'Aurous Jewellery', place: 'fashion, hong kong' },
    { id: 'savan-1', name: 'Savan Baths', place: 'lifestyle, singapore' },
    { id: 'savan-2', name: 'Savan Baths', place: 'lifestyle, singapore' },
  ] as Clip[],
  travel: [
    { id: 'danang', name: 'Danang, Vietnam' }, { id: 'london', name: 'London, UK' }, { id: 'europe', name: 'Europe', sideways: true },
    { id: 'brussels', name: 'Brussels, Belgium' }, { id: 'tahoe', name: 'Lake Tahoe, USA' }, { id: 'krabi', name: 'Krabi, Thailand' },
  ] as Clip[],
  beauty: [
    { id: 'kundal', name: 'Kundal', place: 'south korea' }, { id: 'vmedi', name: 'V Medi Aesthetics', place: 'singapore' }, { id: 'loreal', name: "L'Oréal", place: 'malaysia' },
    { id: 'moody', name: 'Moody Lenses', place: 'china' }, { id: 'chloe', name: 'Chloé', place: 'malaysia' }, { id: 'shu', name: 'Shu Uemura', place: 'malaysia' },
  ] as Clip[],
  fashion: [
    { id: 'sundays', name: 'Sundays Fit', place: 'malaysia' }, { id: 'zalora-1', name: 'Zalora', place: 'malaysia' },
    { id: 'lululemon', name: 'Lululemon', place: 'malaysia' }, { id: 'zalora-2', name: 'Zalora', place: 'malaysia' },
  ] as Clip[],
}

export const nav = [
  { id: 'home', label: 'home' }, { id: 'about', label: 'about me', short: 'about' }, { id: 'services', label: 'services' },
  { id: 'work', label: 'my work', short: 'work' }, { id: 'contact', label: 'contact me', short: 'contact' },
]

export const proof = [
  { to: 'content', title: '3M+ organic views', text: 'No paid ads behind them' },
  { to: 'work', title: '30+ global brands', text: 'Across different niches' },
  { to: 'strategy', title: '200+ to 3.9k followers', text: 'For Kage Media, in 4 months' },
  { to: 'kiehls', title: "1M+ views for Kiehl's", text: 'On top performing content' },
]

export const services = [
  { icon: '💻', title: 'Social Media Strategy', to: 'strategy', items: ['Content Planning & Calendar', 'Moodboarding', 'Custom Content Pillars & 30-day Roadmap', 'Performance tracking and insights'] },
  { icon: '📷', title: 'Content Creation', to: 'content', items: ['End-to-end short-form video production (UGC)', 'Producing high-value visuals', 'Carousel Design & Copywriting'] },
  { icon: '📱', title: 'Influencer Marketing', to: 'contact', items: ['Influencer sourcing and vetting', 'Campaign briefs and creator outreach', 'Collaboration management and reporting'] },
]

export const tools = ['CapCut', 'Canva', 'Final Cut Pro X', 'Claude', 'Illustrator', 'DaVinci Resolve']
export const skills = ['Instagram', 'TikTok', 'YouTube', 'Influencer marketing', 'Content creation', 'Creative strategy', 'Social media management', 'UGC creation']

// The logo wall, laid out as on the original site: name, file, left, top, width, and the image's own size.
// Left, top and width are in units of a 470 by 384 board.
export const logos: [string, string, number, number, number, number, number][] = [
  ["L'Oréal", 'loreal', 15, 9, 128, 268, 49], ['Lazada', 'lazada', 156, 2, 147, 270, 72], ['Shu Uemura', 'shu', 326, 9, 131, 247, 54],
  ['Vaseline', 'vaseline', 43, 42, 100, 269, 182], ['Kundal', 'kundal', 168, 65, 111, 234, 42], ["Kiehl's", 'kiehls', 292, 50, 113, 270, 136],
  ['Moody', 'moody', 9, 130, 106, 202, 58], ['V Medi Aesthetics', 'vmedi', 121, 114, 72, 214, 244], ['Charles & Keith', 'charles-keith', 207, 125, 168, 244, 17],
  ['Panasonic', 'panasonic', 291, 158, 158, 270, 42], ['Emart', 'emart', 0, 180, 109, 270, 77], ['3CE Stylenanda', '3ce', 199, 152, 84, 186, 178],
  ['Lululemon', 'lululemon', 388, 194, 69, 210, 210], ['Relax', 'relax', 298, 215, 79, 185, 65], ['Calpis', 'calpis', 18, 230, 112, 268, 219],
  ['Farm Skin', 'farmskin', 141, 252, 131, 234, 24], ['Rimmel London', 'rimmel', 149, 280, 114, 262, 69], ['Niud', 'niud', 292, 254, 79, 270, 270],
  ['VT Cosmetics', 'vt', 393, 275, 74, 270, 270], ['Saborino', 'saborino', 26, 332, 96, 255, 48], ['Nihon', 'nihon', 156, 317, 83, 269, 152],
  ['The Ordinary', 'ordinary', 262, 343, 105, 244, 88],
]
