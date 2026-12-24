import { useEffect } from 'react'

const BASE = 'HAS Coders'

/** Sets the document title + meta description for the current page. */
export function usePageMeta(title?: string, description?: string) {
  useEffect(() => {
    document.title = title ? `${title} | ${BASE}` : `${BASE} — Free Python & Algorithms Bootcamp for High School Students`
    if (description) {
      document.querySelector('meta[name="description"]')?.setAttribute('content', description)
    }
  }, [title, description])
}
