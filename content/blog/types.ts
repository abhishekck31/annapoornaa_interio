import type { FaqItem } from "@/lib/seo/schema"

export interface BlogSection {
  heading: string
  paragraphs?: string[]
  bullets?: string[]
  /** Paragraphs shown after the bullet list. */
  after?: string[]
}

export interface BlogLink {
  label: string
  /** Root-relative path. The build fails if it is not a live route. */
  href: string
}

/**
 * One guide on /blog/[slug].
 *
 * Guides answer the questions people search before they call a contractor, and
 * hand them on to the service page that matches. Nothing here may state a price,
 * a rate, a timeline in weeks or a project count that ACIPL has not confirmed:
 * where a figure would help, say what drives it and offer the itemised quote.
 */
export interface BlogPost {
  slug: string
  /** <title>, kept under ~60 characters. */
  title: string
  h1: string
  /** Meta description, under ~155 characters. */
  description: string
  /** Card text on /blog. */
  excerpt: string
  category: "Home Interiors" | "Office Interiors" | "Renovation" | "Construction" | "Materials"
  /** ISO date. */
  published: string
  updated: string
  image: string
  imageAlt: string
  intro: string[]
  sections: BlogSection[]
  faqs: FaqItem[]
  /** The commercial pages this guide supports; the first is the main one. */
  related: BlogLink[]
  /** Pre-fills the site visit form, e.g. "Home Renovation". */
  ctaService: string
}
