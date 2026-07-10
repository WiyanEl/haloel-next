'use client'

import Link from "next/link"
import { useScrollSmooth } from "../../hooks/useScrollSmooth"
import LineSeperator from "../utils/LineSeperator"
import { useTranslations } from 'next-intl'

export default function Footer() {
  const { handleScrollDown } = useScrollSmooth()
  const t = useTranslations('Footer')

  return (
    <footer id="footer" className="relative md-full py-8 md:py-20 bg-gray-900 ">
      <div className="max-w-7xl mx-auto px-6">
        <Link href="#hero" onClick={handleScrollDown} className="flex items-center gap-1">
          <img src="/images/logo/logo-icon.svg" alt="Logo HaloEl" className="h-10 w-10" />
          <span className="text-xl font-sora font-bold tracking-tight text-gray-100">
            HaloEl
          </span>
        </Link>
        <h2 className="font-sora text-2xl md:text-5xl text-gray-100 my-4 md:my-8">Turn your brand into great one.</h2>
        <Link href="https://wa.me/62895339947610?text=Halo%2C%20Saya ingin tanya-tanya dulu mengenai pembuatan website.%0ABoleh dibantu untuk penjelasan lebih lanjut?%0ATerima kasih." target="_blank" className="text-primary text-base font-semibold underline">
          {t('link-action')}
        </Link>
        <div className="mt-8 md:mt-12 flex gap-2 flex-col">
          <Link href="https://www.tiktok.com/@wiyanbarkah" target="_blank" className="text-base text-gray-100 cursor-pointer">
            Tiktok
          </Link>
          <Link href="https://instagram.com/wiyann27" target="_blank" className="text-base text-gray-100 cursor-pointer">
            Instagram
          </Link>
          <Link href="https://www.linkedin.com/in/wiyan-barkah-elmansyah/" target="_blank" className="text-base text-gray-100 cursor-pointer">
            LinkedIn
          </Link>
          <Link href="https://wa.me/62895339947610?text=Halo%2C%20Saya ingin tanya-tanya dulu mengenai pembuatan website.%0ABoleh dibantu untuk penjelasan lebih lanjut?%0ATerima kasih." target="_blank" className="text-base text-gray-100 cursor-pointer">
            WhatsApp
          </Link>
        </div>
        <LineSeperator className="mt-8 mb-4 bg-gray-500" />
        <div className="flex justify-between flex-col md:flex-row gap-2">
          <span className="text-sm text-gray-500">© {new Date().getFullYear()} Wiyan Barkah Elmansyah. All Rights Reserved</span>
          <div className="flex gap-2 md:gap-5 flex-col md:flex-row">
            <span className="text-sm text-gray-500">Terms of service</span>
            <span className="text-sm text-gray-500">Privacy Policy</span>
          </div>
        </div>
      </div>
    </footer>
  )
}