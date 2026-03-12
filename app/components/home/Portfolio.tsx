'use client'

import Link from "next/link"
import LineSeperator from "../utils/LineSeperator"

export default function Portfolio() {
  return (
    <section id="portfolio" className="relative md-full py-8 md:py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="font-sora text-center text-3xl md:text-4xl font-bold text-gray-800 dark:text-gray-300 mb-3" data-aos="fade-up">
          Portofolio
        </h2>
        <p className="text-base text-gray-600 dark:text-gray-100 text-center mb-16" data-aos="fade-up">
          Proyek yang pernah saya kerjakan selama menjadi freelancer, diantaranya:
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-8 md:gap-y-12">
          <div>
            <div className="bg-gray-200 rounded-lg p-4 md:p-8" data-aos="fade-up">
              <img src="/images/project/kbp-admin-1.png" alt="Portofolio 1" className="rounded-2xl w-full" />
            </div>
            <h3 className="text-xl md:text-2xl font-semibold text-gray-800 dark:text-gray-300 mt-5" data-aos="fade-up">
              Kredensial Bidan Pelayanan
            </h3>
            <p className="text-base text-gray-600 dark:text-gray-400 mt-4" data-aos="fade-up">
              Aplikasi verifikasi pengajuan kredensial untuk tenaga kesehatan di bidang kebidanan. Dibangun menggunakan Laravel, NextJS, dan PostgreSQL, dengan UI menggunakan Tailwind.
            </p>
            <Link href="https://app-kbp.cloud/" target="_blank" className="inline-block text-lg mt-6 text-primary hover:text-blue-600 hover:underline transition" data-aos="fade-up">
              Lihat Proyek
            </Link>
          </div>
          <LineSeperator className="md:hidden" />
          <div>
            <div className="bg-gray-200 rounded-lg p-4 md:p-8" data-aos="fade-up">
              <img src="/images/project/somajigals.png" alt="Portofolio 2" className="rounded-2xl w-full" />
            </div>
            <h3 className="text-xl md:text-2xl font-semibold text-gray-800 dark:text-gray-300 mt-5" data-aos="fade-up">
              Somajigals by Shopify
            </h3>
            <p className="text-base text-gray-600 dark:text-gray-400 mt-4" data-aos="fade-up">
              Toko online untuk menjual produk fashion. Dibangun menggunakan Shopify, dengan custom theme dan integrasi payment gateway.
            </p>
            <Link href="https://somajigals.com/" target="_blank" className="inline-block text-lg mt-6 text-primary hover:text-blue-600 hover:underline transition" data-aos="fade-up">
              Lihat Proyek
            </Link>
          </div>
          <LineSeperator className="md:hidden" />
          <div>
            <div className="bg-gray-200 rounded-lg p-4 md:p-8" data-aos="fade-up">
              <img src="/images/project/acm-dashboard.png" alt="Portofolio 3" className="rounded-2xl w-full" />
            </div>
            <h3 className="text-xl md:text-2xl font-semibold text-gray-800 dark:text-gray-300 mt-5" data-aos="fade-up">
              Sistem Informasi Manajemen Alat Kesehatan
            </h3>
            <p className="text-base text-gray-600 dark:text-gray-400 mt-4" data-aos="fade-up">
              Admin panel untuk mengelola data alat kesehatan dan transaksi penjualan. Dibangun menggunakan Laravel, PostgreSQL, dengan UI menggunakan Bootstrap.
            </p>
            <Link href="https://anugerahcoronamedika.web.id/" target="_blank" className="inline-block text-lg mt-6 text-primary hover:text-blue-600 hover:underline transition" data-aos="fade-up">
              Lihat Proyek
            </Link>
          </div>
          <LineSeperator className="md:hidden" />
          <div>
            <div className="bg-gray-200 rounded-lg p-4 md:p-8" data-aos="fade-up">
              <img src="/images/project/acm-admin-1.png" alt="Portofolio 3" className="rounded-2xl w-full" />
            </div>
            <h3 className="text-xl md:text-2xl font-semibold text-gray-800 dark:text-gray-300 mt-5" data-aos="fade-up">
              Sistem Informasi Manajemem Obat
            </h3>
            <p className="text-base text-gray-600 dark:text-gray-400 mt-4" data-aos="fade-up">
              Admin panel untuk mengelola data obat dan transaksi penjualan. Dibangun menggunakan Laravel, PostgreSQL, dengan UI menggunakan Bootstrap.
            </p>
            <Link href="https://www.anugerahpilarpradita.web.id/" target="_blank" className="inline-block text-lg mt-6 text-primary hover:text-blue-600 hover:underline transition" data-aos="fade-up">
              Lihat Proyek
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}