import { apartmentRenovationChecklist } from "./apartment-renovation-checklist"
import { chooseInteriorDesigner } from "./choose-interior-designer"
import { falseCeilingTypes } from "./false-ceiling-types"
import { kitchenRenovation } from "./kitchen-renovation"
import { officeInteriorPlanning } from "./office-interior-planning"
import { turnkeyInteriorProcess } from "./turnkey-interior-process"
import type { BlogPost } from "./types"
import { villaConstructionGuide } from "./villa-construction-guide"

export type { BlogPost, BlogSection, BlogLink } from "./types"

/** Newest first. The first post is featured on /blog. */
export const blogPosts: BlogPost[] = [
  chooseInteriorDesigner,
  apartmentRenovationChecklist,
  kitchenRenovation,
  falseCeilingTypes,
  officeInteriorPlanning,
  villaConstructionGuide,
  turnkeyInteriorProcess,
]

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug)
}

/** Rough reading time at 220 words a minute. */
export function readingMinutes(post: BlogPost): number {
  const text = [
    ...post.intro,
    ...post.sections.flatMap((s) => [s.heading, ...(s.paragraphs ?? []), ...(s.bullets ?? []), ...(s.after ?? [])]),
    ...post.faqs.flatMap((f) => [f.question, f.answer]),
  ].join(" ")
  return Math.max(3, Math.round(text.split(/\s+/).length / 220))
}

/** Guides that support a given service page, for "Related guides" links on it. */
export function guidesForPath(path: string): BlogPost[] {
  return blogPosts.filter((post) => post.related.some((link) => link.href === path))
}
