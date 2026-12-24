import { useState } from 'react'
import { motion } from 'framer-motion'
import { Camera, Maximize2 } from 'lucide-react'
import PageHero from '@/components/ui/PageHero'
import ScrollReveal from '@/components/ui/ScrollReveal'
import SectionHeading from '@/components/ui/SectionHeading'
import Lightbox from '@/components/ui/Lightbox'
import CTABanner from '@/components/ui/CTABanner'
import { albums } from '@/data/gallery'
import { usePageMeta } from '@/hooks/usePageMeta'
import { cn } from '@/lib/cn'

export default function Gallery() {
  usePageMeta('Gallery', 'Photos from HAS Coders classes at the Kotebe University STEM Center in Addis Ababa.')
  const [albumId, setAlbumId] = useState(albums[0].id)
  const [open, setOpen] = useState<number | null>(null)
  const album = albums.find((a) => a.id === albumId)!

  return (
    <>
      <PageHero
        title="Photo Gallery"
        description="Moments of learning, practising and growing together in the lab."
        image="/images/class-lab.webp"
        imagePosition="center 45%"
        icon={<Camera className="h-9 w-9 text-secondary" />}
      />

      <section className="bg-white py-20 md:py-28 dark:bg-dark-bg">
        <div className="mx-auto max-w-6xl px-4">
          <SectionHeading title={album.title} subtitle={album.subtitle} />

          {albums.length > 1 && (
            <div className="mb-10 flex flex-wrap justify-center gap-3" role="tablist" aria-label="Photo albums">
              {albums.map((a) => (
                <button
                  key={a.id}
                  role="tab"
                  aria-selected={albumId === a.id}
                  onClick={() => setAlbumId(a.id)}
                  className={cn(
                    'cursor-pointer rounded-full border-2 px-5 py-2 text-sm font-semibold',
                    albumId === a.id ? 'border-primary bg-primary text-white' : 'border-neutral-200 text-neutral-600 dark:border-neutral-700 dark:text-neutral-300',
                  )}
                >
                  {a.title}
                </button>
              ))}
            </div>
          )}

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {album.photos.map((p, i) => (
              <ScrollReveal key={p.src} delay={i * 0.08}>
                <motion.figure
                  whileHover={{ y: -4 }}
                  className="overflow-hidden rounded-2xl border border-neutral-100 bg-white shadow-sm dark:border-neutral-800 dark:bg-dark-card"
                >
                  <button
                    onClick={() => setOpen(i)}
                    aria-label={`Open photo: ${p.alt}`}
                    className="group relative block aspect-[3/2] w-full cursor-pointer overflow-hidden"
                  >
                    <img src={p.src} alt={p.alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    <span className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-black/50 text-white opacity-0 transition group-hover:opacity-100">
                      <Maximize2 className="h-4 w-4" />
                    </span>
                  </button>
                  <figcaption className="p-4">
                    <span className="mb-1.5 inline-block rounded-full bg-secondary px-2.5 py-0.5 text-[10px] font-semibold text-neutral-950">{p.tag}</span>
                    <p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">{p.caption}</p>
                  </figcaption>
                </motion.figure>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <Lightbox photos={album.photos} index={open} onClose={() => setOpen(null)} onChange={setOpen} />

      <CTABanner
        title="Have photos from our classes?"
        subtitle="Students, parents and guests — send us your favourite moments and we’ll feature them."
        primaryLabel="Send Photos"
        primaryTo="/contact"
        secondaryLabel="Read Updates"
        secondaryTo="/updates"
      />
    </>
  )
}
