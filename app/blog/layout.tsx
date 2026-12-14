import type { Metadata } from "next"

// Applies to /blog only: each guide under /blog/[slug] sets its own title,
// description and canonical. The breadcrumb schema lives in each page, so the
// guides do not inherit a second, shorter BreadcrumbList from this layout.
export const metadata: Metadata = {
  title: { absolute: "Interior, Renovation & Construction Guides | ACIPL Bangalore" },
  description:
    "Guides for Bangalore homeowners and businesses: choosing an interior designer, apartment renovation, kitchens, false ceilings, office fit-outs and villas.",
  alternates: { canonical: "https://www.ac-ipl.in/blog" },
}

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
