import { WHATSAPP_LINK } from "../config/app"

const id = {
  nav: [
    { label: "Template", href: "#templates" },
    { label: "Filosofi", href: "#philosophy" },
    { label: "Testimoni", href: "#testimonials" },
    { label: "Kontak", href: WHATSAPP_LINK }
  ],
  heroLabel: "Produktivitas yang Penuh Makna",
  heroTitle: ["Catat dulu.", "Pikiran lebih jernih.", "Hidup lebih baik."],
  heroDesc: "Template minimalis yang dirancang untuk membantu kamu mengatur pikiran, keuangan, kebiasaan, tujuan, dan kehidupan sehari-hari melalui refleksi yang penuh niat.",
  heroBtn: "Jelajahi Template",
  benefitsLabel: "Manfaat",
  benefitsTitle: "Dirancang untuk kejernihan sehari-hari.",
  benefits: [
    { n: "01", h: "Catat Keuangan", p: "Lihat ke mana uangmu pergi dan buat keputusan yang lebih bijak." },
    { n: "02", h: "Bangun Kebiasaan", p: "Ciptakan rutinitas kecil yang berkembang menjadi kemajuan berarti." },
    { n: "03", h: "Kelola Tujuan", p: "Ubah ide menjadi rencana nyata dengan sistem yang terstruktur." },
    { n: "04", h: "Atur Hidup", p: "Bawa ketenangan dan keteraturan pada aktivitas dan prioritas harianmu." },
  ],
  featuredLabel: "Template Unggulan",
  featuredTitle: "Sistem sederhana untuk hidup yang lebih baik.",
  templates: [
    {
      h: "MoneyMap Starter",
      p: "Atur keuanganmu dengan template yang dirancang untuk membantu kamu melacak pengeluaran, mengelola anggaran, dan merencanakan masa depan finansial.",
      thumbnail: "moneymap_starter",
      links: {
        tokopedia: "https://tokopedia.com/...",
        shopee: "https://shopee.co.id/...",
        whatsapp: WHATSAPP_LINK
      }
    },
    {
      h: "MoneyMap Pro",
      p: "Dapatkan semua fitur lengkap untuk mengelola pengeluaran, membuat anggaran, dan melacak tabunganmu.",
      thumbnail: "moneymap_pro",
      links: {
        tokopedia: "https://tokopedia.com/...",
        shopee: "https://shopee.co.id/...",
        whatsapp: WHATSAPP_LINK
      }
    },
    {
      h: "MoneyMap Advanced",
      p: "Dapatkan semua fitur lengkap untuk mengelola pengeluaran, membuat anggaran, melacak tabunganmu, dan mendapatkan laporan keuangan yang lebih mendalam.",
      thumbnail: "moneymap_advanced",
      links: {
        tokopedia: "https://tokopedia.com/...",
        shopee: "https://shopee.co.id/...",
        whatsapp: WHATSAPP_LINK
      }
    }
  ],
  quote: '"Apa yang dicatat, akan terus berkembang."',
  quoteDesc: "CatatDuluAja percaya bahwa perubahan bermakna dimulai dari kesadaran. Menulis menciptakan kejernihan, dan kejernihan menciptakan kemajuan.",
  testimonialsLabel: "Testimoni",
  testimonialsTitle: "Dipercaya oleh mereka yang membangun kebiasaan lebih baik.",
  testimonials: [
    { q: '"Kesederhanaannya membuat saya benar-benar menggunakannya setiap hari."', a: "— Profesional Kreatif" },
    { q: '"Akhirnya punya sistem yang terasa tenang, bukan membebani."', a: "— Pekerja Lepas" },
    { q: '"Kemajuan kecil mulai terlihat setelah konsisten mencatat."', a: "— Pengusaha" },
  ],
  ctaTitle: ["Jadilah lebih penuh niat,", "satu catatan setiap hari."],
  ctaDesc: "Ciptakan kejernihan melalui refleksi harian, pencatatan, dan sistem penuh makna yang dirancang untuk kehidupan nyata.",
  ctaBtn: "Mulai Atur Hidupmu",
  footerRight: "Hidup Bermakna Melalui Catatan yang Lebih Baik",
} as const

export default id