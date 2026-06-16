import { motion } from "framer-motion"
import FadeIn from "./FadeIn"
import type { ContentType } from "../types/content"
import { WHATSAPP_LINK } from "../config/app"

interface Props { t: ContentType }

export default function CTA({ t }: Props) {
  return (
    <section className="py-28 px-[5%] border-t border-gray-200 text-center">
      <div className="max-w-300 mx-auto">
        <FadeIn>
          <h2 className="text-[clamp(2.5rem,5vw,4.8rem)] leading-[1.1] tracking-[-0.04em] mb-5 font-semibold">
            {t.ctaTitle[0]}<br />{t.ctaTitle[1]}
          </h2>
        </FadeIn>
        <FadeIn delay={0.1}>
          <p className="max-w-145 mx-auto text-gray-500 mb-9">{t.ctaDesc}</p>
        </FadeIn>
        <FadeIn delay={0.2}>
          <motion.a
            href={WHATSAPP_LINK}
            className="inline-block bg-[#111] text-white no-underline px-7 py-4 rounded-full text-sm font-medium"
            whileHover={{ opacity: 0.82, y: -2 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.2 }}
          >
            {t.ctaBtn}
          </motion.a>
        </FadeIn>
      </div>
    </section>
  )
}