'use client'

import { useState, useEffect } from "react"
import Link from "next/link"
import { ThemeToggleButton } from "../common/ThemeToggleButton"
import { useScrollSmooth } from "../../hooks/useScrollSmooth"

export default function NavbarHeader() {
  const { handleScrollDown } = useScrollSmooth()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [showHeader, setShowHeader] = useState(true)
  const [lastScrollY, setLastScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY

      if (currentScrollY > lastScrollY && currentScrollY > 80) {
        setShowHeader(false)
      } else {
        setShowHeader(true)
      }

      setLastScrollY(currentScrollY)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [lastScrollY])

  return (
    <header className={`
        w-full bg-white transition-all duration-300 ease-out dark:bg-hero md:sticky md:top-0
        ${lastScrollY == 0 ? "md:bg-hero" : ""}
        ${showHeader ? "md:translate-y-0 md:opacity-100" : "md:-translate-y-full md:opacity-0"}
        fixed md:relative top-0 z-50
      `}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid h-20 grid-cols-2 items-center">
          <Link href="#hero" onClick={handleScrollDown} className="flex items-center gap-1">
            <img src="/images/logo/logo-icon.svg" alt="Logo HaloEl" className="h-10 w-10" />
            <span className={`text-xl font-sora font-bold tracking-tight text-gray-800 md:text-gray-100 dark:text-gray-100 ${lastScrollY > 0 ? "md:text-gray-800" : ""}`}>
              HaloEl
            </span>
          </Link>

          <nav className="hidden md:flex items-center space-x-6">
            <Link href="#about" className={`text-sm dark:text-gray-100 hover:text-blue-500 dark:hover:text-blue-100 ${lastScrollY == 0 ? "text-gray-100" : ""}`} onClick={handleScrollDown}>
              Tentang Saya
            </Link>
            <Link href="#about" className={`text-sm dark:text-gray-100 hover:text-blue-500 dark:hover:text-blue-100 ${lastScrollY == 0 ? "text-gray-100" : ""}`} onClick={handleScrollDown}>
              Layanan
            </Link>
            <Link href="#portfolio" className={`text-sm dark:text-gray-100 hover:text-blue-500 dark:hover:text-blue-100 ${lastScrollY == 0 ? "text-gray-100" : ""}`} onClick={handleScrollDown}>
              Portofolio
            </Link>
            <Link href="#testimonial" className={`text-sm dark:text-gray-100 hover:text-blue-500 dark:hover:text-blue-100 ${lastScrollY == 0 ? "text-gray-100" : ""}`} onClick={handleScrollDown}>
              Testimoni
            </Link>
            <Link href="#blog" className={`text-sm dark:text-gray-100 hover:text-blue-500 dark:hover:text-blue-400 ${lastScrollY == 0 ? "text-gray-100" : ""}`} onClick={handleScrollDown}>
              Blog
            </Link>
            <Link href="https://wa.me/62895339947610?text=Halo%2C%20Saya ingin tanya-tanya dulu mengenai pembuatan website.%0ABoleh dibantu untuk penjelasan lebih lanjut?%0ATerima kasih." target="_blank" className="ml-4 rounded-md bg-primary px-4 py-2 text-sm font-medium cursor-pointer text-white hover:bg-blue-600">
              Kontak
            </Link>
            <ThemeToggleButton />
          </nav>

          <div className="flex items-center justify-end md:hidden">
            <ThemeToggleButton />
            <button className="inline-flex items-center justify-end rounded-md p-2 hover:bg-zinc-100 dark:text-gray-400 dark:hover:bg-zinc-800" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              <span className="text-2xl">{isMenuOpen ? "✕" : "☰"}</span>
            </button>
          </div>

          <div
            className={`fixed inset-0 z-40 bg-black/40 transition-opacity duration-300 ${
              isMenuOpen ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
            onClick={() => setIsMenuOpen(false)}
          />

          <aside
            className={`fixed left-0 top-0 z-50 h-full w-1/2 max-w-xs bg-white dark:bg-gray-900
            transform transition-transform duration-300 ease-out
            ${isMenuOpen ? "translate-x-0" : "-translate-x-full"}`}
          >
            <div className="flex h-20 items-center justify-between px-6 border-b border-zinc-200 dark:border-zinc-700">
              <span className="font-poppins text-lg font-bold dark:text-gray-400">Menu</span>
              <button onClick={() => setIsMenuOpen(false)}>✕</button>
            </div>

            <nav className="flex flex-col space-y-5 px-6 pt-6 text-sm">
              <Link href="#about" className="dark:text-gray-400 hover:text-blue-500 dark:hover:text-blue-400" onClick={handleScrollDown}>
                Tentang Saya
              </Link>
              <Link href="#about" className="dark:text-gray-400 hover:text-blue-500 dark:hover:text-blue-400" onClick={handleScrollDown}>
                Layanan
              </Link>
              <Link href="#portfolio" className="dark:text-gray-400 hover:text-blue-500 dark:hover:text-blue-400" onClick={handleScrollDown}>
                Portofolio
              </Link>
              <Link href="#testimonial" className="dark:text-gray-400 hover:text-blue-500 dark:hover:text-blue-400" onClick={handleScrollDown}>
                Testimoni
              </Link>
              <Link href="#blog" className="dark:text-gray-400 hover:text-blue-500 dark:hover:text-blue-400" onClick={handleScrollDown}>
                Blog
              </Link>

              <Link
                href="https://wa.me/62895339947610"
                target="_blank"
                className="w-full rounded-md bg-primary px-4 py-2 text-sm font-medium text-white text-center"
              >
                Kontak
              </Link>
            </nav>
          </aside>
        </div>
      </div>
    </header>
  )
}