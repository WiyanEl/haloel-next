'use client'

import { Swiper, SwiperSlide } from "swiper/react"
import { Pagination, Autoplay } from "swiper/modules"
import { useTranslations, useLocale } from 'next-intl'

import "swiper/css"
import "swiper/css/pagination"

export default function Testimonials() {
  const t = useTranslations('Testimonial')
  const locale = useLocale()
  let testimonials = []

  if (locale === "id") {
    testimonials = [
      {
        name: "Helmi Sulaemi",
        role: "Project Manager",
        image: "/images/testimonial/helmi-su.png",
        rating: 5,
        text: "Wiyan membantu kami dalam pengembangan aplikasi kredensial bidan pelayanan. Proses pengerjaan sangat terstruktur, komunikatif, dan selalu memberikan solusi ketika ada kebutuhan tambahan pada sistem. Hasil akhirnya sangat membantu tim kami dalam mengelola data kredensial dengan lebih rapi dan efisien."
      },
      {
        name: "Maria Thalia",
        role: "Business Owner",
        image: "/images/testimonial/maria-thalia.png",
        rating: 5,
        text: "Wiyan membantu saya dalam pembuatan layout Shopify untuk toko online saya. Desain yang dibuat sangat menarik, responsif di berbagai perangkat, dan sesuai dengan kebutuhan branding bisnis saya. Proses revisi juga berjalan lancar karena komunikasinya sangat baik."
      },
      {
        name: "Rizky Febrianto",
        role: "Project Manager",
        image: "/images/testimonial/rizki-feb.png",
        rating: 5,
        text: "Kami bekerja sama dengan Wiyan untuk membangun sistem manajemen penjualan obat dan alat kesehatan. Sistem yang dibuat membantu proses pencatatan stok, transaksi penjualan, dan pelaporan menjadi jauh lebih mudah. Wiyan juga sangat detail dalam memahami kebutuhan sistem kami."
      },
    ]
  } else {
    testimonials = [
      {
        name: "Helmi Sulaemi",
        role: "Project Manager",
        image: "/images/testimonial/helmi-su.png",
        rating: 5,
        text: "Wiyan assisted us in developing the midwife credential application. The process was highly structured, communicative, and consistently provided solutions when additional system requirements arose. The end result significantly helped our team manage credential data more efficiently and effectively."
      },
      {
        name: "Maria Thalia",
        role: "Business Owner",
        image: "/images/testimonial/maria-thalia.png",
        rating: 5,
        text: "Wiyan assisted me in creating the Shopify layout for my online store. The design created was very appealing, responsive across various devices, and aligned with the branding needs of my business. The revision process also went smoothly due to their excellent communication."
      },
      {
        name: "Rizky Febrianto",
        role: "Project Manager",
        image: "/images/testimonial/rizki-feb.png",
        rating: 5,
        text: "Wiyan assisted us in developing the pharmaceutical sales management system. The system created made inventory tracking, sales transactions, and reporting much easier. Wiyan was also very detailed in understanding our system requirements."
      },
    ]
  }

  return (
    <section id="testimonial" className="relative md-full py-8 md:py-20 bg-primary-soft dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-primary font-semibold text-base mb-2 md:mb-4" data-aos="fade-up">{t('title')}</p>
        <h2 className="font-sora text-xl md:text-3xl font-bold text-gray-800 dark:text-gray-300 mb-8 md:mb-10" data-aos="fade-up">{t('desc')}</h2>

        <Swiper
          modules={[Pagination, Autoplay]}
          autoplay={{ delay: 10000 }}
          loop={true}
          pagination={{ clickable: true }}
          className="testimonial-swiper"
          data-aos="fade-up"
        >
          {testimonials.map((item, index) => (
            <SwiperSlide key={index}>
              <div className="flex flex-col md:flex-row gap-8">
                <img src={item.image} className="w-32 h-32 rounded-full object-cover" />
                <div className="max-w-xl">
                  <h3 className="font-semibold text-lg text-gray-800 dark:text-gray-200">
                    {item.name}
                  </h3>
                  <p className="text-gray-500 text-sm">
                    {item.role}
                  </p>
                  <div className="flex mb-3 text-yellow-400">
                    {"★★★★★"}
                  </div>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                    {item.text}
                  </p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

      </div>
    </section>
  )
}