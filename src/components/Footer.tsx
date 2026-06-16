import type { ContentType } from "../types/content"

interface Props { t: ContentType }

export default function Footer({ t }: Props) {
  return (
    <footer className="border-t border-gray-200 py-9 px-[5%]">
      <div className="max-w-300 mx-auto flex justify-between flex-wrap gap-3 text-sm text-gray-400">
        <div>&copy; {new Date().getFullYear()} CatatDuluAja</div>
        <div>{t.footerRight}</div>
      </div>
    </footer>
  )
}