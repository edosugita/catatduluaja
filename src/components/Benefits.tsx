import FadeIn from "./FadeIn"
import type { ContentType } from "../types/content"

interface Props { t: ContentType }

export default function Benefits({ t }: Props) {
  return (
    <section className="py-28 px-[5%] border-t border-gray-200">
      <div className="max-w-300 mx-auto">
        <FadeIn>
          <p className="uppercase text-[11px] tracking-[0.22em] text-gray-400 mb-4 font-medium">
            {t.benefitsLabel}
          </p>
        </FadeIn>
        <FadeIn delay={0.1}>
          <h2 className="text-[clamp(2rem,4vw,3.8rem)] leading-[1.1] tracking-[-0.03em] mb-14">
            {t.benefitsTitle}
          </h2>
        </FadeIn>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-7">
          {t.benefits.map((b, i) => (
            <FadeIn key={i} delay={i * 0.08}>
              <div className="border-t border-gray-200 pt-5">
                <div className="text-[11px] text-gray-400 mb-4 font-medium">{b.n}</div>
                <h3 className="text-base font-semibold mb-2">{b.h}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{b.p}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}