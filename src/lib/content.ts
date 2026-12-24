export const EMAIL = 'denz.ssq@gmail.com'
export type Clip = { id: string; name: string; place?: string; sideways?: boolean }
export type Folder = { id: string; label: string; quote: string; clips: Clip[] }

export const folders: Folder[] = [
  { id: 'brands', label: 'Brand videos',
    quote: "I create relatable, ready-to-post content for beauty, fashion, lifestyle and travel brands. Each video shows your product in real life, so customers can see how it looks, how it works and why they'd want it.",
    clips: [
      { id: 'waig', name: 'Waig by Chipta 11a', place: 'Food, Malaysia' },
      { id: 'calpis', name: 'Calpis', place: 'Food, Malaysia' },
      { id: 'nike', name: 'Nike via Lazada.MY', place: 'Fashion, Malaysia' },
      { id: 'aurous', name: 'Aurous Jewellery', place: 'Fashion, Hong Kong' },
      { id: 'savan-1', name: 'Savan Baths', place: 'Lifestyle, Singapore' },
      { id: 'savan-2', name: 'Savan Baths', place: 'Lifestyle, Singapore' },
    ] },
  { id: 'travel', label: 'Travel vlogs',
    quote: "Travelling is one of the things that made me who I am today. It taught me a lot, so I create Reels and vlogs that show new audiences and businesses what's possible around the world.",
    clips: [
      { id: 'danang', name: 'Danang', place: 'Vietnam' }, { id: 'london', name: 'London', place: 'UK' },
      { id: 'europe', name: 'Europe', sideways: true }, { id: 'brussels', name: 'Brussels', place: 'Belgium' },
      { id: 'tahoe', name: 'Lake Tahoe', place: 'USA' }, { id: 'krabi', name: 'Krabi', place: 'Thailand' },
    ] },
  { id: 'beauty', label: 'Beauty',
    quote: 'Beauty was how I started my career in content creation. It was something I felt confident about. Real textures, real application, real results: beauty content that helps customers buy with confidence.',
    clips: [
      { id: 'kundal', name: 'Kundal', place: 'South Korea' }, { id: 'vmedi', name: 'V Medi Aesthetics', place: 'Singapore' },
      { id: 'loreal', name: "L'Oréal", place: 'Malaysia' }, { id: 'moody', name: 'Moody Lenses', place: 'China' },
      { id: 'chloe', name: 'Chloé', place: 'Malaysia' }, { id: 'shu', name: 'Shu Uemura', place: 'Malaysia' },
    ] },
  { id: 'fashion', label: 'Fashion', quote: '',
    clips: [
      { id: 'sundays', name: 'Sundays Fit', place: 'Malaysia' }, { id: 'zalora-1', name: 'Zalora', place: 'Malaysia' },
      { id: 'lululemon', name: 'Lululemon', place: 'Malaysia' }, { id: 'zalora-2', name: 'Zalora', place: 'Malaysia' },
    ] },
  { id: 'kiehls', label: "Kiehl's", quote: '',
    clips: [1, 2, 3, 4].map((n) => ({ id: `kiehls-${n}`, name: "Kiehl's", place: `Video ${n} of 4` })) },
]

export const nav = [
  { id: 'home', label: 'home' }, { id: 'about', label: 'about me', short: 'about' }, { id: 'services', label: 'services' },
  { id: 'work', label: 'my work', short: 'work' }, { id: 'contact', label: 'contact me', short: 'contact' },
]

export const proof = [
  { to: 'work', app: 'Views', title: '3M+ organic views', text: 'No paid ads behind them' },
  { to: 'brands', app: 'Brands', title: '30+ global brands', text: 'Across different niches' },
  { to: 'kage', app: 'Kage Media', title: '200+ to 3.9k followers', text: 'For Kage Media, in 4 months' },
  { to: 'kiehls', app: "Kiehl's", title: "1M+ views for Kiehl's", text: 'On top performing content' },
]

export const services = [
  { icon: '💻', title: 'Social media strategy', to: 'kage', hint: 'Opens the Kage Media story',
    items: ['Content planning and calendar', 'Moodboarding', 'Custom content pillars and 30-day roadmap', 'Performance tracking and insights'] },
  { icon: '📷', title: 'Content creation', to: 'work', hint: 'Opens my video folders',
    items: ['End-to-end short-form video production (UGC)', 'Producing high-value visuals', 'Carousel design and copywriting'] },
  { icon: '📱', title: 'Influencer marketing', to: 'contact', hint: 'Starts a message to me',
    items: ['Influencer sourcing and vetting', 'Campaign briefs and creator outreach', 'Collaboration management and reporting'] },
]

export const tools = ['CapCut', 'Canva', 'Final Cut Pro X', 'Claude', 'Illustrator', 'DaVinci Resolve']
export const skills = ['Instagram', 'TikTok', 'YouTube', 'Influencer marketing', 'Content creation', 'Creative strategy', 'Social media management', 'UGC creation']

// name, file, width, height (intrinsic size keeps the row from shifting while logos load)
export const logos: [string, string, number][] = [
  ["L'Oréal", 'loreal', 26], ['Lazada', 'lazada', 40], ['Shu Uemura', 'shu', 34], ['Vaseline', 'vaseline', 62], ['Kundal', 'kundal', 26],
  ["Kiehl's", 'kiehls', 58], ['Moody', 'moody', 34], ['V Medi Aesthetics', 'vmedi', 76], ['Charles & Keith', 'charles-keith', 13], ['Panasonic', 'panasonic', 24],
  ['Emart', 'emart', 38], ['Calpis', 'calpis', 68], ['3CE Stylenanda', '3ce', 70], ['Lululemon', 'lululemon', 66], ['Relax', 'relax', 36],
  ['Nihon', 'nihon', 62], ['Saborino', 'saborino', 28], ['Niud', 'niud', 64], ['Farm Skin', 'farmskin', 15], ['Rimmel London', 'rimmel', 38],
  ['VT Cosmetics', 'vt', 70], ['The Ordinary', 'ordinary', 46],
]
