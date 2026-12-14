import Image from "next/image"
import Link from "next/link"
import { ArrowRight, CalendarDays, Clock, Phone } from "lucide-react"

import Footer from "@/components/footer"
import Navbar from "@/components/navbar"
import JsonLd from "@/components/seo/json-ld"
import { Button } from "@/components/ui/button"
import { blogPosts, readingMinutes } from "@/content/blog"
import { breadcrumbSchema } from "@/lib/seo/schema"
import { absoluteUrl, siteConfig } from "@/lib/seo/site"

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })
}

/**
 * Lists the real guides in `content/blog`. The previous version showed three
 * placeholder cards that linked nowhere, so the blog had no indexable content.
 */
export default function BlogPage() {
  const [featured, ...rest] = blogPosts

  return (
    <>
      <JsonLd
        id="schema-blog-list"
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          itemListElement: blogPosts.map((post, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: absoluteUrl(`/blog/${post.slug}`),
            name: post.title,
          })),
        }}
      />
      <JsonLd
        id="schema-breadcrumb-blog"
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
        ])}
      />
      <Navbar />
      <main className="min-h-screen bg-white">
        <section className="bg-gradient-to-b from-navy-50 via-white to-white pb-16 pt-32">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[0.95fr_1.05fr]">
              <div>
                <span className="text-sm font-semibold uppercase tracking-wider text-secondary md:text-base">
                  ACIPL Guides
                </span>
                <h1 className="mt-4 text-4xl font-bold leading-tight text-primary md:text-6xl">
                  Interior, Renovation and Construction Guides for Bangalore
                </h1>
                <p className="mt-6 max-w-2xl text-lg text-gray-700">
                  Practical answers to the questions our clients ask before they start: what to check, what to
                  ask, and the order things should happen in. Written by the team at Annapoorneshwari
                  Constructions Interiors Pvt Ltd in Yelahanka New Town.
                </p>
                <div className="mt-8 flex flex-col gap-4 sm:flex-row" data-cta="hero">
                  <Button asChild className="rounded-md bg-navy-900 px-6 py-3 text-white shadow-md hover:bg-navy-800">
                    <a href={`tel:${siteConfig.telephone}`}>
                      <Phone className="mr-2 h-4 w-4" /> Call {siteConfig.telephoneDisplay}
                    </a>
                  </Button>
                  <Button asChild variant="outline" className="rounded-md border-secondary px-6 py-3 text-primary">
                    <Link href="/featured-projects">View Projects</Link>
                  </Button>
                </div>
              </div>

              <Link
                href={`/blog/${featured.slug}`}
                className="group block overflow-hidden rounded-lg border border-gray-100 bg-white shadow-xl"
              >
                <div className="relative h-72 md:h-96">
                  <Image
                    src={featured.image}
                    alt={featured.imageAlt}
                    fill
                    priority
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-6 md:p-8">
                  <div className="mb-4 flex flex-wrap gap-4 text-sm text-gray-600">
                    <span className="font-semibold text-secondary">{featured.category}</span>
                    <span className="flex items-center">
                      <CalendarDays className="mr-1.5 h-4 w-4" />
                      {formatDate(featured.updated)}
                    </span>
                    <span className="flex items-center">
                      <Clock className="mr-1.5 h-4 w-4" />
                      {readingMinutes(featured)} min read
                    </span>
                  </div>
                  <h2 className="mb-3 text-2xl font-bold text-primary group-hover:text-gold-600 md:text-3xl">
                    {featured.h1}
                  </h2>
                  <p className="text-gray-700">{featured.excerpt}</p>
                </div>
              </Link>
            </div>
          </div>
        </section>

        <section className="bg-white py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="mb-10 text-3xl font-bold text-primary md:text-5xl">All guides</h2>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {rest.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="group overflow-hidden rounded-lg border border-gray-100 bg-white shadow-lg transition-shadow duration-300 hover:shadow-xl"
                >
                  <div className="relative h-56">
                    <Image
                      src={post.image}
                      alt={post.imageAlt}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <div className="mb-4 flex items-center justify-between gap-3">
                      <span className="text-sm font-semibold text-secondary">{post.category}</span>
                      <span className="text-sm text-gray-500">{readingMinutes(post)} min read</span>
                    </div>
                    <h3 className="mb-3 text-xl font-bold text-primary group-hover:text-gold-600">{post.title}</h3>
                    <p className="mb-5 text-gray-600">{post.excerpt}</p>
                    <span className="inline-flex items-center text-sm font-semibold text-navy-900">
                      Read the guide <ArrowRight className="ml-2 h-4 w-4" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-navy-900 py-14 text-white" data-cta="closing">
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
            <div>
              <h2 className="text-2xl font-bold md:text-3xl">Have a project in mind?</h2>
              <p className="mt-2 text-gray-300">Free site visit and an itemised quote, with no obligation.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button asChild size="lg" className="bg-gold-600 text-navy-900 hover:bg-gold-700">
                <a href={`tel:${siteConfig.telephone}`}>
                  <Phone className="mr-2 h-5 w-5" /> {siteConfig.telephoneDisplay}
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-white/40 bg-transparent text-white hover:bg-white/10 hover:text-white">
                <Link href="/contact">Contact us</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
