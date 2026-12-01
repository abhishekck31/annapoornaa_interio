import { Metadata } from 'next'
import Script from 'next/script'

export const metadata: Metadata = {
  title: { absolute: "About ACIPL | Interior & Construction Company in Yelahanka, Bangalore" },
  description: 'Annapoorneshwari Constructions Interiors Pvt Ltd (ACIPL): interior design and construction company in Yelahanka New Town, Bangalore. Call +91 99000 94942.',
  alternates: { canonical: 'https://www.ac-ipl.in/about' }
}

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "https://www.ac-ipl.in/"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "About",
      "item": "https://www.ac-ipl.in/about"
    }
  ]
}

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <Script
        id="schema-breadcrumb-about"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
    </>
  )
}
