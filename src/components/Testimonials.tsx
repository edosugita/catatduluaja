import { motion } from "framer-motion"
import FadeIn from "./FadeIn"
import type { ContentType } from "../types/content"

interface Props { t: ContentType }

export default function Testimonials({ t }: Props) {
  return (
    <section id="testimonials" className="py-28 px-[5%] border-t border-gray-200">
      <div className="max-w-300 mx-auto">
        <FadeIn><p className="uppercase text-[11px] tracking-[0.22em] text-gray-400 mb-4 font-medium">{t.testimonialsLabel}</p></FadeIn>
        <FadeIn delay={0.1}><h2 className="text-[clamp(2rem,4vw,3.8rem)] leading-[1.1] tracking-[-0.03em] mb-14">{t.testimonialsTitle}</h2></FadeIn>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {t.testimonials.map((tm, i) => (
            <FadeIn key={i} delay={i * 0.1}>
              <motion.div
                className="border border-gray-200 p-8 rounded-xl h-full flex flex-col justify-between"
                whileHover={{ borderColor: "#999" }}
                transition={{ duration: 0.2 }}
              >
                <p className="text-base leading-relaxed mb-5">{tm.q}</p>
                <div className="text-sm text-gray-400">{tm.a}</div>
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}