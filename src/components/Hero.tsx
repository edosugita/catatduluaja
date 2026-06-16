import type { ContentType } from "../types/content"
import { motion } from "framer-motion"

interface Props { t: ContentType }

export default function Hero({ t }: Props) {
  return (
    <section className="min-h-[90vh] flex items-center py-28 px-[5%]">
      <div className="max-w-300 mx-auto w-full">
        <div className="grid grid-cols-1 md:grid-cols-[1.2fr_0.8fr] gap-16 md:gap-20 items-center">

          <div>
            <motion.p
              className="uppercase text-[11px] tracking-[0.22em] text-gray-400 mb-5 font-medium"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
            >
              {t.heroLabel}
            </motion.p>

            <h1 className="text-[clamp(3rem,7vw,5rem)] leading-[1.02] font-semibold tracking-[-0.04em] mb-7">
              {t.heroTitle.map((line, i) => (
                <motion.span
                  key={i}
                  className="block"
                  initial={{ opacity: 0, y: 22 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, ease: "easeOut", delay: 0.25 + i * 0.12 }}
                >
                  {line}
                </motion.span>
              ))}
            </h1>

            <motion.p
              className="max-w-130 text-gray-500 text-lg mb-9"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: "easeOut", delay: 0.55 }}
            >
              {t.heroDesc}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.7 }}
            >
              <motion.a
                href="#templates"
                className="inline-block bg-[#111] text-white no-underline px-7 py-4 rounded-full text-sm font-medium"
                whileHover={{ opacity: 0.82, y: -2 }}
                transition={{ duration: 0.2 }}
              >
                {t.heroBtn}
              </motion.a>
            </motion.div>
          </div>

          <motion.div
            className="hidden md:flex border border-gray-200 aspect-square items-center justify-center bg-[#fafafa] rounded-xl overflow-hidden"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, ease: "easeOut", delay: 0.3 }}
          >
            <svg width="200" height="200" viewBox="0 0 200 200" fill="none">
              <rect x="40" y="30" width="120" height="145" rx="6" fill="white" stroke="#e0e0e0" strokeWidth="1.5"/>
              <rect x="55" y="55" width="80" height="2" rx="1" fill="#ddd">
                <animate attributeName="width" from="0" to="80" dur="0.8s" begin="0.8s" fill="freeze"/>
              </rect>
              <rect x="55" y="70" width="90" height="2" rx="1" fill="#ddd">
                <animate attributeName="width" from="0" to="90" dur="0.8s" begin="1s" fill="freeze"/>
              </rect>
              <rect x="55" y="85" width="65" height="2" rx="1" fill="#ddd">
                <animate attributeName="width" from="0" to="65" dur="0.8s" begin="1.2s" fill="freeze"/>
              </rect>
              <rect x="55" y="110" width="85" height="2" rx="1" fill="#ccc">
                <animate attributeName="width" from="0" to="85" dur="0.8s" begin="1.4s" fill="freeze"/>
              </rect>
              <rect x="55" y="125" width="70" height="2" rx="1" fill="#ccc">
                <animate attributeName="width" from="0" to="70" dur="0.8s" begin="1.6s" fill="freeze"/>
              </rect>
              <rect x="55" y="140" width="55" height="2" rx="1" fill="#ccc">
                <animate attributeName="width" from="0" to="55" dur="0.8s" begin="1.8s" fill="freeze"/>
              </rect>
              <circle cx="55" cy="56" r="4" fill="#111" opacity="0">
                <animate attributeName="opacity" from="0" to="1" dur="0.3s" begin="0.8s" fill="freeze"/>
              </circle>
              <circle cx="55" cy="71" r="4" fill="#111" opacity="0">
                <animate attributeName="opacity" from="0" to="1" dur="0.3s" begin="1s" fill="freeze"/>
              </circle>
              <circle cx="55" cy="86" r="4" fill="#111" opacity="0">
                <animate attributeName="opacity" from="0" to="1" dur="0.3s" begin="1.2s" fill="freeze"/>
              </circle>
              <line x1="100" y1="30" x2="100" y2="20" stroke="#ccc" strokeWidth="8" strokeLinecap="round"/>
            </svg>
          </motion.div>

        </div>
      </div>
    </section>
  )
}