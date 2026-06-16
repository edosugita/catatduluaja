import { motion } from "framer-motion"
import FadeIn from "./FadeIn"
import type { ContentType } from "../types/content"

interface Props { t: ContentType }

export default function Templates({ t }: Props) {
  return (
    <section id="templates" className="py-28 px-[5%] border-t border-gray-200">
      <div className="max-w-300 mx-auto">
        <FadeIn><p className="uppercase text-[11px] tracking-[0.22em] text-gray-400 mb-4 font-medium">{t.featuredLabel}</p></FadeIn>
        <FadeIn delay={0.1}><h2 className="text-[clamp(2rem,4vw,3.8rem)] leading-[1.1] tracking-[-0.03em] mb-14">{t.featuredTitle}</h2></FadeIn>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {t.templates.map((tpl, i) => (
            <FadeIn key={i} delay={i * 0.1}>
              <motion.div
                className="border border-gray-200 bg-white rounded-xl overflow-hidden cursor-pointer"
                whileHover={{ y: -6, boxShadow: "0 16px 40px rgba(0,0,0,0.09)" }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              >
                <div className="aspect-4/3 bg-gray-50 border-b border-gray-200 flex items-center justify-center">
                  <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
                    <rect x="12" y="8" width="36" height="44" rx="3" fill="white" stroke="#ddd" strokeWidth="1" />
                    <rect x="18" y="18" width="24" height="1.5" rx=".75" fill="#e0e0e0" />
                    <rect x="18" y="24" width="20" height="1.5" rx=".75" fill="#e0e0e0" />
                    <rect x="18" y="30" width="16" height="1.5" rx=".75" fill="#e0e0e0" />
                  </svg>
                </div>
                <div className="p-6">
                  <h3 className="text-base font-semibold mb-2">{tpl.h}</h3>
                  <p className="text-sm text-gray-500 mb-5 leading-relaxed">{tpl.p}</p>
                  <div className="flex gap-4 text-sm font-semibold">
                    <div className="flex flex-wrap gap-2">
                      {Object.entries(tpl.links).map(([name, url]) => (
                        <motion.a
                          key={name}
                          href={url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-3 py-2 text-xs font-medium text-[#111] border border-gray-200 rounded-full bg-white no-underline"
                          whileHover={{
                            y: -2,
                            backgroundColor: "#fafafa",
                          }}
                          transition={{ duration: 0.2 }}
                        >
                          <span className="w-4 h-4 flex items-center justify-center">
                            <img
                              src={`/icons/${name}.png`}
                              alt={name}
                              className="w-full h-full object-contain"
                            />
                          </span>

                          <span className="capitalize">{name}</span>
                        </motion.a>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}