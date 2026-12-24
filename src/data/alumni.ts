/**
 * Graduates, in the style of AddisCoder's alumni list (Year · Student · Hometown · Info).
 * Add real graduates (with their permission) and the Alumni page renders them automatically.
 * Photos go in /public/images/alumni/.
 */
export interface Alumnus {
  name: string
  cohort: number
  hometown: string
  school?: string
  photo?: string
  /** what they're doing now / their story */
  info: string
}

export const alumni: Alumnus[] = []

/** Optional short quotes from students or families, shown on the home page when present. */
export interface Testimonial {
  quote: string
  name: string
  role: string
}
export const testimonials: Testimonial[] = []
