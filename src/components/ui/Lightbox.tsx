import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'

export interface Photo {
  src: string
  alt: string
  caption?: string
  tag?: string
}

interface Props {
  photos: Photo[]
  index: number | null
  onClose: () => void
  onChange: (i: number) => void
}

export default function Lightbox({ photos, index, onClose, onChange }: Props) {
  const open = index !== null
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onChange(((index as number) + 1) % photos.length)
      if (e.key === 'ArrowLeft') onChange(((index as number) - 1 + photos.length) % photos.length)
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, index, photos.length, onClose, onChange])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
          onClick={onClose}
        >
          <button
            aria-label="Close"
            onClick={onClose}
            className="absolute top-4 right-4 cursor-pointer rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
          >
            <X className="h-6 w-6" />
          </button>
          {photos.length > 1 && (
            <>
              <button
                aria-label="Previous photo"
                onClick={(e) => {
                  e.stopPropagation()
                  onChange(((index as number) - 1 + photos.length) % photos.length)
                }}
                className="absolute left-3 cursor-pointer rounded-full bg-white/10 p-2 text-white hover:bg-white/20 sm:left-8"
              >
                <ChevronLeft className="h-7 w-7" />
              </button>
              <button
                aria-label="Next photo"
                onClick={(e) => {
                  e.stopPropagation()
                  onChange(((index as number) + 1) % photos.length)
                }}
                className="absolute right-3 cursor-pointer rounded-full bg-white/10 p-2 text-white hover:bg-white/20 sm:right-8"
              >
                <ChevronRight className="h-7 w-7" />
              </button>
            </>
          )}
          <motion.figure
            key={index}
            initial={{ scale: 0.96, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="max-h-full max-w-5xl"
            onClick={(e) => e.stopPropagation()}
          >
            <img src={photos[index as number].src} alt={photos[index as number].alt} className="max-h-[78vh] w-auto rounded-xl object-contain" />
            {photos[index as number].caption && (
              <figcaption className="mt-3 text-center text-sm text-white/80">{photos[index as number].caption}</figcaption>
            )}
          </motion.figure>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
