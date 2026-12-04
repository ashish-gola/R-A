export const weddingData = {
  couple: {
    groom: 'Rupak Gola',
    bride: 'Anshika Prajapati',
  },
  date: {
    display: '22 February 2027',
    iso: '2027-02-22T12:00:00',
  },
}

export type GalleryCategory =
  | 'Bike Moments'
  | 'Romantic Moments'
  | 'Traditional Looks'
  | 'Behind The Scenes'
  | 'Candid Moments'
  | 'Couple Portraits'
  | 'Outdoor Photoshoot'

export type GalleryPhoto = {
  src: string
  category: GalleryCategory
  caption: string
  size?: 'wide' | 'tall' | 'standard'
}

// Keep engagement and pre-wedding photographs in separate, independently editable collections.
export const preWeddingPhotos: GalleryPhoto[] = [
  { src: '/photos/pre-01.jpeg', category: 'Bike Moments', caption: 'The beginning of forever', size: 'tall' },
  { src: '/photos/pre-2.jpeg', category: 'Romantic Moments', caption: 'A thousand little moments', size: 'wide' },
  { src: '/photos/pre-3.jpeg', category: 'Traditional Looks', caption: 'Tradition, held close', size: 'standard' },
  { src: '/photos/pre-04.jpeg', category: 'Behind The Scenes', caption: 'Where the sky met our story', size: 'tall' },
  { src: '/photos/pre-5.jpeg', category: 'Candid Moments', caption: 'Laughter in between poses', size: 'standard' },
  { src: '/photos/pre-6.jpeg', category: 'Couple Portraits', caption: 'Two souls, one frame', size: 'wide' },
  { src: '/photos/pre-7.jpeg', category: 'Outdoor Photoshoot', caption: 'The moments before the moments', size: 'standard' },
]

export type EngagementCategory =
  | 'Ring Ceremony'
  | 'Couple Portrait'
  | 'Ring Exchange'
  | 'Couple frame'
  | 'Candid Moment'
  | 'Happy Moments'
  | 'Couple Close-up'

export type EngagementPhoto = {
  src: string
  category: EngagementCategory
  caption: string
}

export const engagementPhotos: EngagementPhoto[] = [
  { src: '/photos/eng-01.jpeg', category: 'Ring Ceremony', caption: 'The promise begins' },
  { src: '/photos/eng-2.jpeg', category: 'Couple Portrait', caption: 'Our yes, beautifully captured' },
  { src: '/photos/eng-3.jpeg', category: 'Ring Exchange', caption: 'A ring, a vow, a forever' },
  { src: '/photos/eng-4.jpeg', category: 'Couple frame', caption: 'Blessings all around' },
  { src: '/photos/eng-5.jpeg', category: 'Candid Moment', caption: 'A little laughter, a lot of love' },
  { src: '/photos/eng-6.jpeg', category: 'Happy Moments', caption: 'Made magical for our moment' },
  { src: '/photos/eng-7.jpeg', category: 'Couple Close-up', caption: 'Closer to forever' },
]

export const preWeddingImages = preWeddingPhotos.map(photo => photo.src)
export const engagementImages = engagementPhotos.map(photo => photo.src)

// Backward-compatible alias for existing imports.
export const galleryPhotos = preWeddingPhotos
