import type { HotelPlace, VibeResult, ScoutRequest, ScoutResponse, HotelStory } from '@/types'

export const MOCK_PLACES: HotelPlace[] = [
  {
    placeId: 'mock-place-1',
    name: 'The Botanical House',
    address: '12 Garden Lane, Kyoto, Japan',
    lat: 35.0116,
    lng: 135.7681,
    coverPhotoUrl:
      'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&q=80',
    matchReason: 'Design-forward boutique with lush biophilic interiors',
  },
  {
    placeId: 'mock-place-2',
    name: 'Quiet Courtyard Inn',
    address: '8 Alley of Peace, Chengdu, China',
    lat: 30.5723,
    lng: 104.0665,
    coverPhotoUrl:
      'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800&q=80',
    matchReason: 'Secluded garden courtyard, locally curated art collection',
  },
  {
    placeId: 'mock-place-3',
    name: 'Neighborhood Loft Hotel',
    address: '55 Canal Street, Bangkok, Thailand',
    lat: 13.7563,
    lng: 100.5018,
    coverPhotoUrl:
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80',
    matchReason: 'Authentic local neighborhood, architecture by regional studio',
  },
]

export const MOCK_INSTAGRAM_POSTS: string[] = [
  'The rooftop garden at golden hour is something else entirely. Stayed three nights and never wanted to leave.',
  'Morning light through the bamboo screens in the lobby — nobody mentions this but it is the detail that makes the whole place.',
  'Checked in around midnight and the staff remembered my name by morning. Small place, big heart.',
  'The room smells faintly of cedar and hinoki. Either they pipe it in or the furniture is very very old. Both options are fine.',
  'Breakfast is served until 11. The congee is made with aged rice. This matters more than you think.',
  'Ran into a wedding in the courtyard at 7am. Completely surreal and completely perfect.',
  'The pillows are buckwheat hulls. Took one night to adjust; second night was the best sleep of the trip.',
  'Lounge bar opens at 5pm. By 5:15 the regulars are already at their usual stools. Sit near them.',
  'Told them we were celebrating an anniversary. They left a handwritten note and two glasses of Champagne. No upsell. Just a note.',
  'Checked out on a rainy Tuesday. The taxi driver asked if I had stayed there. He said every guest looks a little sad when leaving.',
]

export const MOCK_XHS_DIARIES: string[] = [
  '住了两晚，早上有自助早餐，种类不多但每样都很精致。The matcha latte they serve is genuinely good, not hotel-coffee good, actually good.',
  '房间没有窗帘，只有竹卷帘，早上六点就被光叫醒了。Honestly did not mind at all. The light was too beautiful to be annoyed.',
  '这家酒店的公共区域比房间更好看，推荐下午三点来喝茶，人少，光线好。The staff left us alone completely, which was the right call.',
  '位置在老城区，走路就能到夜市。We got slightly lost on the way back every night and I consider this a feature, not a bug.',
  'Check-in时前台问我们是否有饮食限制，然后第二天早餐桌上就出现了我们提到的东西。这种细节让人印象深刻。The kind of hospitality that is earned not purchased.',
]

export function mockScoutResult(hotels: ScoutRequest['hotels']): ScoutResponse {
  const results = hotels
    .map((h) => ({
      placeId: h.placeId,
      matchScore: Math.round(Math.min(100, Math.max(40, h.googleRating * 18 + h.stars * 4))),
      matchReason: `Rated ${h.googleRating}★ on Google — a solid ${h.category} pick while we wait for a live GPT ranking.`,
    }))
    .sort((a, b) => b.matchScore - a.matchScore)

  const topStories: HotelStory[] = results.slice(0, 3).map((r) => {
    const h = hotels.find((x) => x.placeId === r.placeId)!
    return {
      placeId: r.placeId,
      crowd: `Draws travelers who care about ${h.category} details — expect a mixed, design-aware crowd rather than a package-tour scene.`,
      timing: `Book a few weeks out for the best rate; this is a mock story shown because OPENAI_API_KEY is not set.`,
      warnings: `This is placeholder copy — connect OPENAI_API_KEY to get a real, personalized vibe report.`,
      verdict: ['Mock data', 'Add API key', 'For real report'],
    }
  })

  return { results, topStories }
}

export const MOCK_VIBE_RESULT: VibeResult = {
  crowd:
    'Draws a deliberate traveler crowd — mostly couples and solo creatives in their 30s. Light foot traffic; the kind of place where you recognize fellow guests by day two.',
  timing:
    'Quietest midweek, particularly Tuesday through Thursday. Weekend evenings bring a small surge of local diners to the ground-floor restaurant, but rooms stay calm.',
  warnings:
    'The courtyard rooms facing the atrium get ambient sound from the bar until around 10:30pm. Upper floors are noticeably quieter. No elevator — stairs only above the ground floor.',
  verdict: [
    'Intimate scale keeps service genuinely personal rather than performed.',
    'Design is confident without being loud — spaces feel considered, not curated for Instagram.',
    'The neighborhood has a working-city texture that guests who want full insulation from local life may find jarring.',
  ],
  sources: {
    instagram: 10,
    xhs: 5,
  },
}
