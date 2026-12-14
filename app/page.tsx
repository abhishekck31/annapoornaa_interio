import { Metadata } from 'next'
import JsonLd from '@/components/seo/json-ld'
import { faqPageSchema, offerCatalogSchema } from '@/lib/seo/schema'
import { absoluteUrl, siteConfig } from '@/lib/seo/site'
import { homepageFaqs } from '@/lib/seo/homepage-faqs'
import Navbar from '@/components/navbar'
import HeroSection from '@/components/hero-section'
import ServicesSection from '@/components/services-section'
import AboutSection from '@/components/about-section'
import ProcessTimeline from '@/components/process-timeline'
import DifferenceSection from '@/components/difference-section'
import TestimonialsSection from '@/components/testimonials-section'
import ProjectsSection from '@/components/projects-section'
import Footer from '@/components/footer'
import MobileContactBar from "@/components/seo/mobile-contact-bar"
import CTASection from '@/components/cta-section'
import StatsSection from '@/components/stats-section'
import FAQSection from '@/components/faq-section'
import ClientLogosSection from '@/components/client-logos-section'

export const metadata: Metadata = {
  title: { absolute: 'Interior Designers & Home Builders in Yelahanka, Bangalore | ACIPL' },
  description: 'Interior designers and house builders in Yelahanka New Town, Bangalore: home and office interiors, renovation, turnkey construction. Call +91 99000 94942.',
  keywords: [
    'Interior Designers in Bangalore',
    'Interior Designers in Yelahanka',
    'Best Interior Designers Bangalore',
    'Construction Company Bangalore',
    'House Construction in Bangalore',
    'Turnkey Interior Solutions',
    'Modular Kitchen Bangalore',
    'Home Renovation Services Bangalore',
    'Office Interior Designers Bangalore',
    'Civil Contractors Bangalore',
    'Annapoornaa Interio',
    'Annapoorneshwari Constructions'
  ],
  // Canonical must use the www host — the bare host 307-redirects.
  alternates: {
    canonical: absoluteUrl('/'),
  },
  openGraph: {
    title: 'Interior Designers & Home Builders in Yelahanka, Bangalore | ACIPL',
    description: 'Home and office interiors, renovation and turnkey house construction from our Yelahanka New Town office, serving all of Bangalore.',
    url: absoluteUrl('/'),
    siteName: siteConfig.name,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: 'ACIPL - Premium Interior Design & Construction in Bangalore',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Interior Designers & Home Builders in Yelahanka, Bangalore | ACIPL',
    description: 'Home and office interiors, renovation and turnkey house construction from our Yelahanka New Town office, serving all of Bangalore.',
    images: [siteConfig.ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}


/**
 * The business (LocalBusiness) entity itself is declared once in the root
 * layout and already carries the address, phones, opening hours, geo and the
 * full service catalogue. This page only adds what is specific to it: a
 * standalone OfferCatalog and the FAQ markup for the section rendered below.
 * Both reference the organisation by @id rather than restating it.
 */

export default function Home() {
  return (
    <>
      <JsonLd id="schema-service-catalogue" data={offerCatalogSchema()} />
      <JsonLd id="schema-homepage-faq" data={faqPageSchema(homepageFaqs)} />

      <main className="min-h-screen">
        <Navbar />
        <HeroSection />
        <StatsSection />
        <ServicesSection />
        <ProjectsSection />
        <AboutSection />
        <ClientLogosSection />
        <ProcessTimeline />
        <DifferenceSection />
        <TestimonialsSection />
        <FAQSection />
        <CTASection />
        <Footer />
        <MobileContactBar enquiryMessage="Hi, I'd like to discuss an interior or construction project." siteVisitHref="/contact" />
      </main>
    </>
  )
}
