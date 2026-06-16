import FadeIn from "./FadeIn"
import type { ContentType } from "../types/content"

interface Props { t: ContentType }

export default function Philosophy({ t }: Props) {
  return (
    <section id="philosophy" className="py-28 px-[5%] border-t border-gray-200 text-center">
      <div className="max-w-300 mx-auto">
        <FadeIn>
          <blockquote className="text-[clamp(2rem,5vw,4.5rem)] leading-[1.15] max-w-215 mx-auto tracking-[-0.04em] font-semibold not-italic mb-7">
            {t.quote}
          </blockquote>
        </FadeIn>
        <FadeIn delay={0.15}>
          <p className="text-gray-500 max-w-135 mx-auto">
            {t.quoteDesc}
          </p>
        </FadeIn>
      </div>
    </section>
  )
}