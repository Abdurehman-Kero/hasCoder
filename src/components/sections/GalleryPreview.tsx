import { useState } from 'react'
import { motion } from 'framer-motion'
import SectionHeading from '@/components/ui/SectionHeading'
import ScrollReveal from '@/components/ui/ScrollReveal'
import Button from '@/components/ui/Button'
import Lightbox from '@/components/ui/Lightbox'
import { allPhotos } from '@/data/gallery'
import { ArrowRight } from 'lucide-react'

export default function GalleryPreview() {
  const [open, setOpen] = useState<number | null>(null)
  return (
    <section className="bg-neutral-50 py-20 md:py-28 dark:bg-dark-surface">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading title="Gallery" subtitle="Moments of learning, practising and growing together in the lab." />
        <div className="grid grid-cols-2 gap-4 pt-2 pb-6 sm:gap-6 md:grid-cols-3">
          {allPhotos.map((p, i) => (
            <ScrollReveal key={p.src} delay={i * 0.08} className={i === 0 ? 'col-span-2 md:col-span-1' : ''}>
              <motion.button
                whileHover={{ scale: 1.03 }}
                onClick={() => setOpen(i)}
                aria-label={`Open photo: ${p.alt}`}
                className="group relative block aspect-[3/2] w-full cursor-pointer overflow-hidden rounded-2xl border border-neutral-200/60 shadow-sm dark:border-neutral-800"
              >
                <img src={p.src} alt={p.alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/60 via-black/20 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <div className="text-left">
                    <span className="mb-1 inline-block rounded-full bg-secondary px-2.5 py-0.5 text-[10px] font-semibold text-neutral-950">{p.tag}</span>
                    <p className="text-sm font-semibold text-white drop-shadow">{p.caption}</p>
                  </div>
                </div>
              </motion.button>
            </ScrollReveal>
          ))}
        </div>
        <div className="mt-10 pt-2 text-center">
          <Button variant="outline" to="/gallery">
            Open the full gallery <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
      <Lightbox photos={allPhotos} index={open} onClose={() => setOpen(null)} onChange={setOpen} />
    </section>
  )
}
