import SectionHeading from '@/components/ui/SectionHeading'
import Accordion from '@/components/ui/Accordion'
import { faqs } from '@/data/faq'

export default function FaqSection({ muted = true }: { muted?: boolean }) {
  return (
    <section className={muted ? 'bg-neutral-50 py-20 md:py-28 dark:bg-dark-surface' : 'bg-white py-20 md:py-28 dark:bg-dark-bg'}>
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading title="Frequently Asked Questions" subtitle="Quick answers for students and parents." />
        <Accordion items={faqs} />
      </div>
    </section>
  )
}
