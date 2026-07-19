import { WHATSAPP_LINK } from "../config/app"

const en = {
  nav: [
    { label: "Templates", href: "#templates" },
    { label: "Philosophy", href: "#philosophy" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "Contact", href: WHATSAPP_LINK }
  ],
  heroLabel: "Thoughtful Productivity",
  heroTitle: ["Small notes.", "Better decisions.", "Better life."],
  heroDesc: "Minimalist templates designed to help you organize your thoughts, finances, habits, goals, and everyday life through intentional reflection and simple systems.",
  heroBtn: "Explore Templates",
  benefitsLabel: "Benefits",
  benefitsTitle: "Designed for everyday clarity.",
  benefits: [
    { n: "01", h: "Track Finances", p: "See where your money goes and make more intentional decisions." },
    { n: "02", h: "Build Habits", p: "Create small routines that compound into meaningful progress." },
    { n: "03", h: "Manage Goals", p: "Turn ideas into actionable plans with structured systems." },
    { n: "04", h: "Organize Life", p: "Bring calm and order to your daily activities and priorities." },
  ],
  featuredLabel: "Featured Templates",
  featuredTitle: "Simple systems for a better life.",
  templates: [
    {
      h: "MoneyMap Starter",
      p: "Organize your finances with a template designed to help you track expenses, manage budgets, and plan for your financial future.",
      thumbnail: "moneymap_starter",
      links: {
        tokopedia: "https://tokopedia.com/...",
        shopee: "https://shopee.co.id/...",
        whatsapp: WHATSAPP_LINK
      }
    },
    {
      h: "MoneyMap Pro",
      p: "Get all the complete features to manage expenses, create budgets, and track your savings.",
      thumbnail: "moneymap_pro",
      links: {
        tokopedia: "https://tokopedia.com/...",
        shopee: "https://shopee.co.id/...",
        whatsapp: WHATSAPP_LINK
      }
    },
    {
      h: "MoneyMap Advanced",
      p: "Get all the complete features to manage expenses, create budgets, track your savings, and get more in-depth financial reports.",
      thumbnail: "moneymap_advanced",
      links: {
        tokopedia: "https://tokopedia.com/...",
        shopee: "https://shopee.co.id/...",
        whatsapp: WHATSAPP_LINK
      }
    }
  ],
  quote: '"What gets written down gets improved."',
  quoteDesc: "CatatDuluAja believes that meaningful change starts with awareness. Writing things down creates clarity, and clarity creates progress.",
  testimonialsLabel: "Testimonials",
  testimonialsTitle: "Trusted by people building better habits.",
  testimonials: [
    { q: '"The simplicity makes me actually use it every day."', a: "— Creative Professional" },
    { q: '"I finally have a system that feels calm instead of overwhelming."', a: "— Freelancer" },
    { q: '"Small improvements became visible after tracking consistently."', a: "— Entrepreneur" },
  ],
  ctaTitle: ["Become more intentional,", "one note at a time."],
  ctaDesc: "Create clarity through daily reflection, tracking, and thoughtful systems designed for real life.",
  ctaBtn: "Start Organizing Today",
  footerRight: "Thoughtful Living Through Better Notes",
} as const

export default en