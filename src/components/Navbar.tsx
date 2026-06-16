import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import type { ContentType, Lang } from "../types/content"

interface Props {
  t: ContentType
  lang: Lang
  setLang: (l: Lang) => void
}

export default function Navbar({ t, lang, setLang }: Props) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <motion.nav
      className={`sticky py-3 top-0 z-50 backdrop-blur-md transition-all duration-300 ${scrolled ? "bg-white/95 border-b border-gray-200" : "bg-white/80 border-b border-transparent"}`}
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <div className="max-w-300 mx-auto flex justify-between items-center h-15">

        {/* Logo */}
        <div className="flex items-center gap-3">
          <img
            src="/logo.jpeg"
            alt="CatatDuluAja"
            className="w-9 h-9 rounded-lg object-contain"
          />
          <span className="text-sm font-bold tracking-wider">CatatDuluAja</span>
        </div>

        {/* Right */}
        <div className="flex items-center gap-8">
          <div className="hidden md:flex gap-8">
            {t.nav.map((n, i) => (
              <motion.a
                key={i}
                href={n.href}
                target={n.href.startsWith("http") ? "_blank" : undefined}
                rel={n.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="text-sm text-[#111] no-underline"
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 + i * 0.07 }}
                whileHover={{ opacity: 0.5 }}
              >
                {n.label}
              </motion.a>
            ))}
          </div>

          {/* Lang Toggle */}
          <div className="flex border border-gray-200 rounded-full overflow-hidden">
            {(["id", "en"] as Lang[]).map(l => (
              <motion.button
                key={l}
                onClick={() => setLang(l)}
                className={`px-4 py-1.5 text-xs font-semibold border-none cursor-pointer ${lang === l ? "bg-[#111] text-white" : "bg-transparent text-gray-500"}`}
                style={{ fontFamily: "Inter, sans-serif" }}
                whileHover={{ opacity: 0.85 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.15 }}
              >
                {l === "id" ? "ID" : "EN"}
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    </motion.nav>
  )
}