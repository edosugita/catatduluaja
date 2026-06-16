import { useState } from "react"
import id from "./lang/id"
import en from "./lang/en"
import type { Lang } from "./types/content"
import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import Benefits from "./components/Benefits"
import Templates from "./components/Templates"
import Philosophy from "./components/Philosophy"
import Testimonials from "./components/Testimonials"
import CTA from "./components/CTA"
import Footer from "./components/Footer"
import './App.css'

export default function App() {
  const [lang, setLang] = useState<Lang>("id")
  const t = lang === "id" ? id : en

  return (
    <div className="font-[Inter] text-[#111] bg-white leading-relaxed">
      <Navbar t={t} lang={lang} setLang={setLang} />
      <main>
        <Hero t={t} />
        <Benefits t={t} />
        <Templates t={t} />
        <Philosophy t={t} />
        <Testimonials t={t} />
        <CTA t={t} />
      </main>
      <Footer t={t} />
    </div>
  )
}