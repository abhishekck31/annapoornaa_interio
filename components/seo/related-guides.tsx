import Link from "next/link"
import { BookOpen } from "lucide-react"

import { guidesForPath } from "@/content/blog"

/**
 * "Before you start" links from a service page to the guides that support it.
 * Renders nothing when no guide points at the page. Links in both directions
 * let the guides pass relevance to the service pages and keep readers moving
 * towards an enquiry.
 */
export default function RelatedGuides({ path }: { path: string }) {
  const guides = guidesForPath(path)
  if (guides.length === 0) return null

  return (
    <section className="bg-white py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="mb-6 flex items-center gap-3 text-2xl font-bold text-navy-900 md:text-3xl">
          <BookOpen className="h-7 w-7 text-gold-500" /> Before you start: our guides
        </h2>
        <ul className="grid gap-4 md:grid-cols-2">
          {guides.map((guide) => (
            <li key={guide.slug}>
              <Link
                href={`/blog/${guide.slug}`}
                className="block h-full rounded-xl border border-gray-200 bg-slate-50 p-5 transition hover:border-gold-500 hover:shadow-md"
              >
                <span className="block font-semibold text-navy-900">{guide.title}</span>
                <span className="mt-1 block text-sm text-gray-600">{guide.excerpt}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
