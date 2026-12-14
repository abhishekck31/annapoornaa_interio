import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowRight, CalendarDays, CheckCircle, Clock, MessageCircle, Phone } from "lucide-react"

import Footer from "@/components/footer"
import Navbar from "@/components/navbar"
import JsonLd from "@/components/seo/json-ld"
import MobileContactBar from "@/components/seo/mobile-contact-bar"
import SiteVisitForm from "@/components/seo/site-visit-form"
import { Button } from "@/components/ui/button"
import { blogPosts, getBlogPost, readingMinutes } from "@/content/blog"
import { ORGANIZATION_ID, breadcrumbSchema, faqPageSchema } from "@/lib/seo/schema"
import { absoluteUrl, siteConfig, whatsappLink } from "@/lib/seo/site"

export const dynamicParams = false

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }))
}

type Params = Promise<{ slug: string }>

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params
  const post = getBlogPost(slug)
  if (!post) return {}
  const path = `/blog/${post.slug}`
  return {
    title: { absolute: `${post.title} | ACIPL` },
    description: post.description,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      url: absoluteUrl(path),
      title: post.title,
      description: post.description,
      publishedTime: post.published,
      modifiedTime: post.updated,
      images: [{ url: encodeURI(post.image), alt: post.imageAlt }],
    },
    twitter: { card: "summary_large_image", title: post.title, description: post.description },
  }
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })
}

function anchor(heading: string) {
  return heading
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
}

export default async function BlogPostPage({ params }: { params: Params }) {
  const { slug } = await params
  const post = getBlogPost(slug)
  if (!post) notFound()

  const path = `/blog/${post.slug}`
  const minutes = readingMinutes(post)
  const enquiry = `Hi, I read your guide "${post.title}" and would like to discuss my project.`
  const others = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 3)
  const [mainService] = post.related

  return (
    <>
      <JsonLd
        id={`schema-article-${post.slug}`}
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          "@id": `${absoluteUrl(path)}#article`,
          headline: post.h1,
          description: post.description,
          image: absoluteUrl(encodeURI(post.image)),
          datePublished: post.published,
          dateModified: post.updated,
          inLanguage: "en-IN",
          mainEntityOfPage: absoluteUrl(path),
          articleSection: post.category,
          author: { "@id": ORGANIZATION_ID },
          publisher: { "@id": ORGANIZATION_ID },
          about: post.related.map((link) => ({ "@type": "Service", name: link.label, url: absoluteUrl(link.href) })),
        }}
      />
      <JsonLd id={`schema-faq-${post.slug}`} data={faqPageSchema(post.faqs)} />
      <JsonLd
        id={`schema-breadcrumb-${post.slug}`}
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: post.title, path },
        ])}
      />

      <Navbar />
      <main className="min-h-screen bg-white">
        {/* Header ------------------------------------------------------------ */}
        <header className="relative mt-20 bg-navy-900 text-white">
          <div className="absolute inset-0">
            <Image src={post.image} alt={post.imageAlt} fill priority sizes="100vw" className="object-cover opacity-20" />
          </div>
          <div className="relative mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
            <nav aria-label="Breadcrumb" className="mb-6">
              <ol className="flex flex-wrap items-center gap-2 text-sm text-gray-300">
                <li>
                  <Link href="/" className="hover:text-gold-400">Home</Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link href="/blog" className="hover:text-gold-400">Blog</Link>
                </li>
                <li aria-hidden="true">/</li>
                <li className="text-gold-400">{post.category}</li>
              </ol>
            </nav>
            <h1 className="mb-6 text-3xl font-bold leading-tight md:text-5xl">{post.h1}</h1>
            <div className="flex flex-wrap items-center gap-5 text-sm text-gray-300">
              <span className="inline-flex items-center gap-2">
                <CalendarDays className="h-4 w-4" />
                <time dateTime={post.updated}>Updated {formatDate(post.updated)}</time>
              </span>
              <span className="inline-flex items-center gap-2">
                <Clock className="h-4 w-4" /> {minutes} min read
              </span>
              <span>By the ACIPL design and site team</span>
            </div>
          </div>
        </header>

        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-14 sm:px-6 lg:grid-cols-[1fr_320px] lg:px-8">
          <article className="min-w-0">
            {post.intro.map((p) => (
              <p key={p.slice(0, 40)} className="mb-5 text-lg leading-relaxed text-gray-700">
                {p}
              </p>
            ))}

            {/* Table of contents */}
            <nav aria-label="In this guide" className="my-10 rounded-xl border border-gray-200 bg-slate-50 p-6">
              <p className="mb-3 font-semibold text-navy-900">In this guide</p>
              <ol className="list-decimal space-y-1.5 pl-5 text-gray-700">
                {post.sections.map((s) => (
                  <li key={s.heading}>
                    <a href={`#${anchor(s.heading)}`} className="hover:text-gold-600 hover:underline">
                      {s.heading}
                    </a>
                  </li>
                ))}
                <li>
                  <a href="#faq" className="hover:text-gold-600 hover:underline">Frequently asked questions</a>
                </li>
              </ol>
            </nav>

            {post.sections.map((section, i) => (
              <section key={section.heading} id={anchor(section.heading)} className="mb-10 scroll-mt-28">
                <h2 className="mb-4 text-2xl font-bold text-navy-900 md:text-3xl">{section.heading}</h2>
                {section.paragraphs?.map((p) => (
                  <p key={p.slice(0, 40)} className="mb-4 text-lg leading-relaxed text-gray-700">
                    {p}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="mb-4 space-y-2.5">
                    {section.bullets.map((b) => (
                      <li key={b} className="flex gap-3 text-lg leading-relaxed text-gray-700">
                        <CheckCircle className="mt-1 h-5 w-5 flex-shrink-0 text-gold-500" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {section.after?.map((p) => (
                  <p key={p.slice(0, 40)} className="mb-4 text-lg leading-relaxed text-gray-700">
                    {p}
                  </p>
                ))}

                {/* One inline call to action, a third of the way down. */}
                {i === Math.floor(post.sections.length / 3) && mainService && (
                  <div data-cta="blog_inline" className="mt-8 rounded-xl border-l-4 border-gold-500 bg-navy-50 p-6">
                    <p className="mb-3 text-lg font-semibold text-navy-900">
                      Planning this for your own home or office?
                    </p>
                    <p className="mb-4 text-gray-700">
                      We offer a free site visit and an itemised quote, with no obligation.
                    </p>
                    <div className="flex flex-wrap gap-3">
                      <Button asChild className="bg-navy-900 hover:bg-navy-800">
                        <a href={`tel:${siteConfig.telephone}`}>
                          <Phone className="mr-2 h-4 w-4" /> Call {siteConfig.telephoneDisplay}
                        </a>
                      </Button>
                      <Button asChild variant="outline">
                        <Link href={mainService.href}>
                          {mainService.label} <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                      </Button>
                    </div>
                  </div>
                )}
              </section>
            ))}

            {/* FAQ: answers are in the HTML, not hidden behind JS. */}
            <section id="faq" className="mb-12 scroll-mt-28">
              <h2 className="mb-6 text-2xl font-bold text-navy-900 md:text-3xl">Frequently asked questions</h2>
              <div className="space-y-4">
                {post.faqs.map((faq) => (
                  <details key={faq.question} className="group rounded-xl border border-gray-200 bg-white p-5" open>
                    <summary className="cursor-pointer list-none text-lg font-semibold text-navy-900">
                      {faq.question}
                    </summary>
                    <p className="mt-3 leading-relaxed text-gray-700">{faq.answer}</p>
                  </details>
                ))}
              </div>
            </section>

            <section id="site-visit" className="scroll-mt-28">
              <h2 className="mb-2 text-2xl font-bold text-navy-900 md:text-3xl">Book a free site visit</h2>
              <p className="mb-6 text-gray-700">
                Leave your number and we will call you back to arrange a visit from our Yelahanka team.
              </p>
              <SiteVisitForm service={post.ctaService} />
            </section>
          </article>

          {/* Sidebar ------------------------------------------------------------ */}
          <aside className="space-y-8">
            <div data-cta="enquiry_card" className="rounded-xl border border-gray-200 bg-slate-50 p-6 shadow-md lg:sticky lg:top-28">
              <p className="mb-2 text-xl font-bold text-navy-900">Talk to ACIPL</p>
              <p className="mb-5 text-gray-600">
                Interior design, renovation and construction across Bangalore, from our Yelahanka New Town office.
              </p>
              <div className="space-y-3">
                <Button asChild className="w-full bg-navy-900 hover:bg-navy-800">
                  <a href={`tel:${siteConfig.telephone}`}>
                    <Phone className="mr-2 h-4 w-4" /> {siteConfig.telephoneDisplay}
                  </a>
                </Button>
                <Button asChild className="w-full bg-green-600 hover:bg-green-700">
                  <a href={whatsappLink(enquiry)} target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="mr-2 h-4 w-4" /> WhatsApp Us
                  </a>
                </Button>
                <Button asChild variant="outline" className="w-full">
                  <a href="#site-visit">Book a Site Visit</a>
                </Button>
              </div>

              <p className="mb-3 mt-8 font-semibold text-navy-900">Related services</p>
              <ul className="space-y-2">
                {post.related.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-navy-700 hover:text-gold-600 hover:underline">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>

        {/* More guides -------------------------------------------------------- */}
        <section className="bg-slate-50 py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="mb-8 text-2xl font-bold text-navy-900 md:text-3xl">More guides</h2>
            <div className="grid gap-6 md:grid-cols-3">
              {others.map((p) => (
                <Link
                  key={p.slug}
                  href={`/blog/${p.slug}`}
                  className="group overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm transition hover:shadow-md"
                >
                  <div className="relative h-44">
                    <Image src={p.image} alt={p.imageAlt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
                  </div>
                  <div className="p-5">
                    <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-gold-600">{p.category}</p>
                    <p className="font-bold text-navy-900 group-hover:text-gold-600">{p.title}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <MobileContactBar enquiryMessage={enquiry} />
    </>
  )
}
