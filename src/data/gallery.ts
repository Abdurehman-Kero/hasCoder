export interface GalleryPhoto {
  src: string
  alt: string
  caption: string
  tag: string
}

export interface Album {
  id: string
  title: string
  subtitle: string
  photos: GalleryPhoto[]
}

/** Add a new album per cohort (the same way AddisCoder keeps a photo album per year). */
export const albums: Album[] = [
  {
    id: '2026',
    title: 'Cohort 1 · 2026',
    subtitle: 'Kotebe University STEM Center, Addis Ababa',
    photos: [
      {
        src: '/images/class-hands-on.webp',
        alt: 'High school students working at computers in the Kotebe University STEM Center lab',
        caption: 'Hands-on practice in the computer lab — students work on problems side by side.',
        tag: 'Hands-on practice',
      },
      {
        src: '/images/class-teaching.webp',
        alt: 'An instructor leaning over to help a student with the code on their screen',
        caption: 'One-to-one help: instructors walk the room and unblock students as they code.',
        tag: 'One-on-one help',
      },
      {
        src: '/images/class-lab.webp',
        alt: 'A full computer lab of students attending a HAS Coders session, with a student presenting from a laptop',
        caption: 'A full lab on a Cohort 1 session day — students teaching, asking and answering.',
        tag: 'In the lab',
      },
    ],
  },
]

export const allPhotos: GalleryPhoto[] = albums.flatMap((a) => a.photos)
