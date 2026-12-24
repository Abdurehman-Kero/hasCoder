import PageHero from '@/components/ui/PageHero'
import CodeWindow from '@/components/ui/CodeWindow'
import Button from '@/components/ui/Button'
import { usePageMeta } from '@/hooks/usePageMeta'

export default function NotFound() {
  usePageMeta('Page not found')
  return (
    <>
      <PageHero
        title="404 — Page not found"
        description="Even great programmers hit an error now and then. Let’s get you back on track."
        image="/images/class-hands-on.webp"
        badge="NameError"
      />
      <section className="bg-white py-16 md:py-24 dark:bg-dark-bg">
        <div className="mx-auto max-w-xl px-4">
          <CodeWindow
            filename="page.py"
            code={`page = find_page("this-url")\nprint(page)`}
            output={`NameError: page "this-url" is not defined`}
          />
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Button variant="primary" to="/">
              Back to home
            </Button>
            <Button variant="outline" to="/contact">
              Report a broken link
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
