export interface MockHotelPrice {
  season: string
  cost: number
  peak: boolean
}

export interface MockHotelVibe {
  crowd: string
  timing: string
  warnings: string
  verdict: [string, string, string]
}

export type HotelCategory = 'boutique' | 'modern' | 'design' | 'ryokan' | 'wellness' | 'luxury' | 'budget'

export const CATEGORY_CONFIG: Record<HotelCategory, {
  icon: string
  label: string
  color: string
  bg: string
  shape: 'circle' | 'hexagon' | 'diamond' | 'pentagon' | 'leaf' | 'shield' | 'star'
}> = {
  boutique: { icon: '🏠', label: 'Boutique',  color: '#D4845A', bg: '#FFF0E8', shape: 'hexagon'  },
  modern:   { icon: '🏢', label: 'Modern',    color: '#5A8F6A', bg: '#F0FAF0', shape: 'shield'   },
  design:   { icon: '🎨', label: 'Design',    color: '#9B7EC8', bg: '#F5F0FF', shape: 'diamond'  },
  ryokan:   { icon: '⛩',  label: 'Ryokan',   color: '#C4403C', bg: '#FFF0EE', shape: 'pentagon' },
  wellness: { icon: '🌿', label: 'Wellness',  color: '#2A8B60', bg: '#F0FFF5', shape: 'leaf'     },
  luxury:   { icon: '👑', label: 'Luxury',    color: '#C4A000', bg: '#FFFBE8', shape: 'star'     },
  budget:   { icon: '🎒', label: 'Budget',    color: '#6B8FBF', bg: '#F0F4FF', shape: 'circle'   },
}

export const SHAPE_CLIP: Record<string, string> = {
  hexagon:  'polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)',
  diamond:  'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)',
  pentagon: 'polygon(50% 0%, 100% 38%, 82% 100%, 18% 100%, 0% 38%)',
  shield:   'polygon(0% 0%, 100% 0%, 100% 70%, 50% 100%, 0% 70%)',
  star:     'polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)',
  leaf:     'none',
  circle:   'none',
}

export interface MockHotel {
  placeId: string
  name: string
  location: string
  category: HotelCategory
  stars: number
  googleRating: number
  bookingRating: number
  description: string
  coverImage: string
  matchReason: string
  experience: string
  images: [string, string, string, string]
  vibe: MockHotelVibe
  prices: MockHotelPrice[]
  lat?: number
  lng?: number
  matchScore?: number
}

export const MOCK_HOTELS: MockHotel[] = [
  {
    placeId: 'mock-1',
    name: 'Ace Hotel Kyoto',
    category: 'design' as HotelCategory,
    stars: 4.7,
    googleRating: 4.6,
    bookingRating: 8.8,
    description: "A brilliant blend of retro Americana and traditional Japanese joinery 🎨. Features in-room vinyl turntables and a historic brick courtyard designed by Kengo Kuma 🎵. Fashion-forward creatives and vinyl enthusiasts make this their creative home away from home ✨.",
    location: 'Nakagyo Ward, Kyoto',
    coverImage: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=600&auto=format&fit=crop&q=60',
    matchReason: 'Features in-room vinyl turntables and a historic brick courtyard designed by Kengo Kuma.',
    experience: 'A brilliant blend of retro Americana and traditional Japanese joinery.',
    images: [
      'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=500&q=60',
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=500&q=60',
      'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=500&q=60',
      'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=500&q=60',
    ],
    vibe: { crowd: 'Fashion-forward creatives, designers, and vinyl enthusiasts. Canvas tote bags and laptops everywhere.', timing: 'Morning coffee in the plant-filled greenhouse; late-night lo-fi vinyl sessions in the bar.', warnings: 'Street-facing rooms catch city traffic echo. Rooftop bar needs 3-day advance booking.', verdict: ['Creative', 'Soulful', 'Artisanal'] },
    prices: [{ season: '🌸 Spring', cost: 420, peak: true }, { season: '🌿 Summer', cost: 280, peak: false }, { season: '🍁 Autumn', cost: 390, peak: true }, { season: '❄️ Winter', cost: 210, peak: false }],
    lat: 35.0089, lng: 135.7573,
  },
  {
    placeId: 'mock-2',
    name: 'Sowaka Ryokan',
    category: 'ryokan' as HotelCategory,
    stars: 4.9,
    googleRating: 4.8,
    bookingRating: 9.4,
    description: "Ancient sukiya-style teahouse reborn as a silent luxury oasis 🍃. Private micro-gardens attached to every historical suite where absolute silence is guaranteed 🌙. Solo literary travelers and couples seeking total peace whisper through the bamboo corridors 🕯️.",
    location: 'Gion, Kyoto',
    coverImage: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=600&q=60',
    matchReason: 'Private micro-gardens attached to historical suites. Absolute silence guaranteed.',
    experience: 'Ancient sukiya-style teahouse reborn as a silent luxury oasis.',
    images: [
      'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=500&q=60',
      'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=500&q=60',
      'https://images.unsplash.com/photo-1498503182468-3b51cbb6cb24?w=500&q=60',
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=500&q=60',
    ],
    vibe: { crowd: 'Solo literary travelers and couples seeking absolute silence. Guests whisper in common hallways.', timing: 'Purely a slow-paced morning haven. Sunset tea viewing over moss-lined stone arrangements.', warnings: 'No nightlife nearby. Wooden sliding screens offer minimal acoustic insulation.', verdict: ['Meditative', 'Timeless', 'Secret'] },
    prices: [{ season: '🌸 Spring', cost: 650, peak: true }, { season: '🌿 Summer', cost: 410, peak: false }, { season: '🍁 Autumn', cost: 620, peak: true }, { season: '❄️ Winter', cost: 350, peak: false }],
    lat: 35.0038, lng: 135.7736,
  },
  {
    placeId: 'mock-3',
    name: 'Hotel Kanra Kyoto',
    category: 'boutique' as HotelCategory,
    stars: 4.5,
    googleRating: 4.4,
    bookingRating: 8.6,
    description: "Industrial-chic meets traditional Kyoto townhouse with rough concrete walls and warm wood floors 🏯. A raw concrete machiya with a hidden basement jazz bar that comes alive at 9pm 🎷. Architecture students and jazz lovers find their tribe in this underground creative haven 🌙.",
    location: 'Shimogyo, Kyoto',
    coverImage: 'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=600&q=60',
    matchReason: 'Raw concrete machiya townhouse with a hidden basement jazz bar.',
    experience: 'Industrial-chic meets traditional townhouse. Rough concrete walls, warm wood floors.',
    images: [
      'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=500&q=60',
      'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=500&q=60',
      'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=500&q=60',
      'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=500&q=60',
    ],
    vibe: { crowd: 'Architecture students, jazz lovers, and design-forward solo travelers.', timing: 'Morning light through bamboo screens; basement bar comes alive at 9pm.', warnings: 'Breakfast is not included. Limited English-speaking staff.', verdict: ['Raw', 'Intimate', 'Underground'] },
    prices: [{ season: '🌸 Spring', cost: 310, peak: true }, { season: '🌿 Summer', cost: 220, peak: false }, { season: '🍁 Autumn', cost: 295, peak: true }, { season: '❄️ Winter', cost: 180, peak: false }],
    lat: 34.9977, lng: 135.7590,
  },
  {
    placeId: 'mock-4',
    name: 'The Millennials Kyoto',
    category: 'modern' as HotelCategory,
    stars: 4.2,
    googleRating: 4.1,
    bookingRating: 8.2,
    description: "Tokyo-style hyper-efficient pod design meets Kyoto aesthetics in this social capsule hotel 🏢. A rooftop communal lounge with panoramic city views and a fully equipped shared kitchen 🌅. Young digital nomads and design-curious backpackers share stories over communal breakfast every morning ☕.",
    location: 'Kawaramachi, Kyoto',
    coverImage: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=600&q=60',
    matchReason: 'Pod-style capsule hotel with a rooftop lounge and communal kitchen.',
    experience: 'Tokyo-style hyper-efficient design meets Kyoto aesthetics.',
    images: [
      'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=500&q=60',
      'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=500&q=60',
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=500&q=60',
      'https://images.unsplash.com/photo-1631049552057-403cdb8f0658?w=500&q=60',
    ],
    vibe: { crowd: 'Young digital nomads, solo backpackers, and design-curious travelers.', timing: 'Rooftop lounge peaks at sunset. Communal kitchen is busy from 7-9am.', warnings: 'Very small personal space. Shared bathrooms. Thin walls.', verdict: ['Efficient', 'Social', 'Compact'] },
    prices: [{ season: '🌸 Spring', cost: 85, peak: true }, { season: '🌿 Summer', cost: 60, peak: false }, { season: '🍁 Autumn', cost: 80, peak: true }, { season: '❄️ Winter', cost: 55, peak: false }],
    lat: 35.0058, lng: 135.7716,
  },
  {
    placeId: 'mock-5',
    name: 'Noku Kyoto',
    category: 'wellness' as HotelCategory,
    stars: 4.8,
    googleRating: 4.7,
    bookingRating: 9.1,
    description: "Old world Kyoto experience wrapped in contemporary Japanese minimalism and absolute quiet 🌿. A traditional machiya with private onsen and a strict zero-noise policy after 9pm 🛁. Honeymooners and wellness seekers wake before dawn for the magical morning onsen ritual 🌸.",
    location: 'Fushimi, Kyoto',
    coverImage: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=600&q=60',
    matchReason: 'Traditional machiya with private onsen and zero-noise policy after 9pm.',
    experience: 'Old world Kyoto experience with contemporary Japanese minimalism.',
    images: [
      'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=500&q=60',
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=500&q=60',
      'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=500&q=60',
      'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=500&q=60',
    ],
    vibe: { crowd: 'Honeymooners, wellness seekers, and quiet luxury travelers.', timing: 'Morning onsen ritual before 7am is magical. Dead silent evenings.', warnings: 'Strictly no outside guests. No late checkout. Very traditional rules.', verdict: ['Serene', 'Ceremonial', 'Healing'] },
    prices: [{ season: '🌸 Spring', cost: 520, peak: true }, { season: '🌿 Summer', cost: 380, peak: false }, { season: '🍁 Autumn', cost: 495, peak: true }, { season: '❄️ Winter', cost: 290, peak: false }],
    lat: 34.9465, lng: 135.7726,
  },
  {
    placeId: 'mock-6',
    name: 'Anteroom Kyoto',
    category: 'design' as HotelCategory,
    stars: 4.6,
    googleRating: 4.5,
    bookingRating: 8.7,
    description: "A working art gallery you can sleep inside with rotating contemporary exhibitions 🎨. Every corridor features new works by emerging Kyoto artists changed quarterly 🖼️. Artists, collectors, and creative professionals gather for unmissable Thursday evening vernissages 🍷.",
    location: 'Higashiyama, Kyoto',
    coverImage: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&q=60',
    matchReason: 'Gallery hotel featuring rotating contemporary art exhibitions in every corridor.',
    experience: 'A working art gallery you can sleep inside.',
    images: [
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=500&q=60',
      'https://images.unsplash.com/photo-1560347876-aeef00ee58a1?w=500&q=60',
      'https://images.unsplash.com/photo-1578898887932-dce23a595ad4?w=500&q=60',
      'https://images.unsplash.com/photo-1585543805890-6051f7829f98?w=500&q=60',
    ],
    vibe: { crowd: 'Artists, collectors, and creative industry professionals.', timing: 'Gallery hours 10am-6pm. Evening vernissages on Thursdays are unmissable.', warnings: 'Noise from gallery events can carry to some rooms. No room service.', verdict: ['Curatorial', 'Bold', 'Intellectual'] },
    prices: [{ season: '🌸 Spring', cost: 240, peak: true }, { season: '🌿 Summer', cost: 175, peak: false }, { season: '🍁 Autumn', cost: 230, peak: true }, { season: '❄️ Winter', cost: 155, peak: false }],
    lat: 35.0008, lng: 135.7804,
  },
  {
    placeId: 'mock-7',
    name: 'Piece Hostel Sanjo',
    category: 'budget' as HotelCategory,
    stars: 4.4,
    googleRating: 4.3,
    bookingRating: 8.4,
    description: "The world's best-designed hostel with award-winning minimalist wooden architecture 🏯. Private zen pods open onto a communal courtyard garden that glows at dawn 🌅. Design-appreciating backpackers and architecture students on a budget find soul here 🎒.",
    location: 'Nakagyo, Kyoto',
    coverImage: 'https://images.unsplash.com/photo-1566195992011-5f6b21e539aa?w=600&q=60',
    matchReason: 'Award-winning hostel design with private pods and a zen garden courtyard.',
    experience: 'The worlds best-designed hostel. Minimalist wooden architecture throughout.',
    images: [
      'https://images.unsplash.com/photo-1566195992011-5f6b21e539aa?w=500&q=60',
      'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=500&q=60',
      'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=500&q=60',
      'https://images.unsplash.com/photo-1471497706396-14b5c91e1b39?w=500&q=60',
    ],
    vibe: { crowd: 'Backpackers who appreciate good design. Architecture students on a budget.', timing: 'Courtyard is stunning at dawn before other guests wake up.', warnings: 'Still a hostel — communal everything. Light sleepers should bring earplugs.', verdict: ['Zen', 'Affordable', 'Designed'] },
    prices: [{ season: '🌸 Spring', cost: 45, peak: true }, { season: '🌿 Summer', cost: 32, peak: false }, { season: '🍁 Autumn', cost: 43, peak: true }, { season: '❄️ Winter', cost: 28, peak: false }],
    lat: 35.0067, lng: 135.7614,
  },
  {
    placeId: 'mock-8',
    name: 'The Blossom Kyoto',
    category: 'luxury' as HotelCategory,
    stars: 4.3,
    googleRating: 4.2,
    bookingRating: 8.5,
    description: "Contemporary luxury tower hotel with the most dramatic Higashiyama mountain skyline views 🏔️. A rooftop infinity pool at golden hour (5–7pm) is the spectacular daily highlight 🌇. Affluent leisure travelers and business visitors enjoy the exceptional kaiseki breakfast spread 👑.",
    location: 'Karasuma, Kyoto',
    coverImage: 'https://images.unsplash.com/photo-1611892441796-ae6af0ec2cc8?w=600&q=60',
    matchReason: 'Rooftop infinity pool with views of Higashiyama mountains.',
    experience: 'Contemporary luxury tower hotel with dramatic mountain skyline views.',
    images: [
      'https://images.unsplash.com/photo-1611892441796-ae6af0ec2cc8?w=500&q=60',
      'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=500&q=60',
      'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=500&q=60',
      'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=500&q=60',
    ],
    vibe: { crowd: 'Affluent leisure travelers and business class visitors. Smart casual dress code enforced.', timing: 'Rooftop pool golden hour (5-7pm) is spectacular. Breakfast is exceptional.', warnings: 'Expensive minibar. Pool gets crowded on weekends. Impersonal large-hotel feel.', verdict: ['Luxurious', 'Panoramic', 'Polished'] },
    prices: [{ season: '🌸 Spring', cost: 750, peak: true }, { season: '🌿 Summer', cost: 520, peak: false }, { season: '🍁 Autumn', cost: 720, peak: true }, { season: '❄️ Winter', cost: 410, peak: false }],
    lat: 35.0116, lng: 135.7600,
  },
  {
    placeId: 'mock-9',
    name: 'Tune Hotel Kyoto',
    category: 'boutique' as HotelCategory,
    stars: 4.6,
    googleRating: 4.5,
    bookingRating: 8.8,
    description: "Every room is a dedicated listening session with 3,000+ records curated by local DJs 🎵. Music-themed hotel with in-room vinyl turntables and a communal listening lounge open until midnight 🌙. Audiophiles and local creative scene regulars observe strict acoustic etiquette and low noise tolerance 🎧.",
    location: 'Shimogyo, Kyoto',
    coverImage: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=60',
    matchReason: 'Music-themed hotel with vinyl record library and in-room turntables.',
    experience: 'Every room is a listening session. 3,000+ records curated by local DJs.',
    images: [
      'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=500&q=60',
      'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=500&q=60',
      'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=500&q=60',
      'https://images.unsplash.com/photo-1415201364774-f6f0bb35f28f?w=500&q=60',
    ],
    vibe: { crowd: 'Music lovers, audiophiles, and local creative scene. Very low noise tolerance despite the theme.', timing: 'Communal listening room open until midnight. Morning browsing the record library is peaceful.', warnings: 'No Bluetooth speakers allowed. Very specific acoustic etiquette enforced.', verdict: ['Sonic', 'Curated', 'Obsessive'] },
    prices: [{ season: '🌸 Spring', cost: 195, peak: true }, { season: '🌿 Summer', cost: 140, peak: false }, { season: '🍁 Autumn', cost: 185, peak: true }, { season: '❄️ Winter', cost: 115, peak: false }],
    lat: 34.9972, lng: 135.7590,
  },
  {
    placeId: 'mock-10',
    name: 'Kyoto Brighton Hotel',
    category: 'luxury' as HotelCategory,
    stars: 4.1,
    googleRating: 4.0,
    bookingRating: 8.1,
    description: "Classic grand hotel adjacent to the Imperial Palace with an enormous private Japanese garden 🌸. Pre-dawn walks through 65 acres of palace gardens before tourists arrive are the ultimate privilege 🌅. Older affluent families and foreign dignitaries treasure the ceremonial kaiseki dinner tradition 👘.",
    location: 'Kamigyo, Kyoto',
    coverImage: 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=600&q=60',
    matchReason: 'Adjacent to the Imperial Palace Garden — morning walks through 65 acres of private gardens.',
    experience: 'Classic grand hotel adjacent to the Imperial Palace. Enormous Japanese garden.',
    images: [
      'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=500&q=60',
      'https://images.unsplash.com/photo-1563911302283-d2bc129e7570?w=500&q=60',
      'https://images.unsplash.com/photo-1455587734955-081b22074882?w=500&q=60',
      'https://images.unsplash.com/photo-1522798514-97ceb8c4f1c8?w=500&q=60',
    ],
    vibe: { crowd: 'Older affluent Japanese families, foreign dignitaries, and traditional luxury seekers.', timing: 'Pre-dawn garden walks before tourists arrive. Kaiseki dinner is the evening highlight.', warnings: 'Very traditional and formal. Young solo travelers may feel out of place. No trendy vibes.', verdict: ['Imperial', 'Grand', 'Ceremonial'] },
    prices: [{ season: '🌸 Spring', cost: 580, peak: true }, { season: '🌿 Summer', cost: 420, peak: false }, { season: '🍁 Autumn', cost: 560, peak: true }, { season: '❄️ Winter', cost: 330, peak: false }],
    lat: 35.0293, lng: 135.7576,
  },
]
