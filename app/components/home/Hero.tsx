'use client'

import Link from "next/link"
import { useTranslations } from 'next-intl'

export default function Hero() {
  const t = useTranslations('Hero')

  return (
    <section id="hero" className="relative md-full md:min-h-[90vh] pt-26 pb-10 md:pt-0 md:pb-0 flex items-center bg-[url('/images/home/bg-light.jpg')] dark:bg-[url('/images/home/bg-dark.jpg')] bg-cover bg-center bg-fixed">
      <div className="absolute inset-0 bg-[#00000040] backdrop-blur-[11.1px]" />
      <div className="max-w-7xl mx-auto px-6 w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="text-center md:text-left" data-aos="zoom-in">
            <h1 className="font-sora text-4xl md:text-6xl font-bold mb-4 text-gray-100">Wiyan El</h1>
            <p className="text-lg md:text-xl text-primary">{t('subtitle-1')}</p>
            <p className="text-lg md:text-xl text-gray-100">{t('subtitle-2')}</p>
            <p className="text-lg md:text-xl text-gray-100">{t('subtitle-3')}</p>
            <div className="mt-6 flex gap-2 justify-center md:justify-start">
              <Link href="https://www.tiktok.com/@wiyanbarkah" target="_blank" className="inline-flex items-center justify-center h-11 w-12 rounded-full text-lg font-medium bg-primary text-white hover:bg-white hover:text-primary transition">
                <i className="pi pi-tiktok"></i>
              </Link>
              <Link href="https://instagram.com/wiyann27" target="_blank" className="inline-flex items-center justify-center h-11 w-12 rounded-full text-lg font-medium bg-primary text-white hover:bg-white hover:text-primary transition">
                <i className="pi pi-instagram"></i>
              </Link>
              <Link href="https://www.linkedin.com/in/wiyan-barkah-elmansyah/" target="_blank" className="inline-flex items-center justify-center h-11 w-12 rounded-full text-lg font-medium bg-primary text-white hover:bg-white hover:text-primary transition">
                <i className="pi pi-linkedin"></i>
              </Link>
              <Link href="https://wa.me/62895339947610?text=Halo%2C%20Saya ingin tanya-tanya dulu mengenai pembuatan website.%0ABoleh dibantu untuk penjelasan lebih lanjut?%0ATerima kasih." target="_blank" className="inline-flex items-center justify-center h-11 w-12 rounded-full text-lg font-medium bg-primary text-white hover:bg-white hover:text-primary transition">
                <i className="pi pi-whatsapp"></i>
              </Link>
            </div>
          </div>
          <div className="flex justify-end" data-aos="zoom-in">
            <img src="/images/home/profile-hero.png" alt="Hero Image" className="rounded-lg shadow-lg w-full max-w-md" />
          </div>
        </div>
      </div>
    </section>
  )
}