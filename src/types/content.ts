export type Lang = "id" | "en"

export interface ContentType {
  nav: readonly { label: string; href: string }[]
  heroLabel: string
  heroTitle: readonly string[]
  heroDesc: string
  heroBtn: string
  benefitsLabel: string
  benefitsTitle: string
  benefits: readonly { n: string; h: string; p: string }[]
  featuredLabel: string
  featuredTitle: string
  templates: readonly { h: string; p: string; links: { tokopedia: string; shopee: string; whatsapp: string } }[]
  viewLink: string
  quote: string
  quoteDesc: string
  testimonialsLabel: string
  testimonialsTitle: string
  testimonials: readonly { q: string; a: string }[]
  ctaTitle: readonly string[]
  ctaDesc: string
  ctaBtn: string
  footerRight: string
}