'use client'

import Link from "next/link"
import LineSeperator from "../utils/LineSeperator"
import { useTranslations, useLocale } from 'next-intl'

export default function About() {
  const t = useTranslations('About')
  const locale = useLocale()
  const serviceKeys = [
  "customWebsite",
  "wordpress",
  "webApp",
  "development",
  "maintenance",
] as const

  const diffYearsAccurate = (start:string, end = new Date()) => {
    const s = new Date(start);
    const e = new Date(end);

    let years = e.getFullYear() - s.getFullYear();

    const m = e.getMonth() - s.getMonth();

    if (m < 0 || (m === 0 && e.getDate() < s.getDate())) {
      years--;
    }

    return locale === "id"
      ? terbilangId(years)
      : terbilangEn(years);
  };

  const terbilangId = (n: number): string => {
    const angka = [
      "", "satu", "dua", "tiga", "empat",
      "lima", "enam", "tujuh", "delapan",
      "sembilan", "sepuluh", "sebelas"
    ];

    n = Math.floor(n);

    if (n < 12) return angka[n];
    if (n < 20) return `${terbilangId(n - 10)} belas`;
    if (n < 100)
      return `${terbilangId(Math.floor(n / 10))} puluh ${terbilangId(n % 10)}`.trim();
    if (n < 200)
      return `seratus ${terbilangId(n - 100)}`.trim();
    if (n < 1000)
      return `${terbilangId(Math.floor(n / 100))} ratus ${terbilangId(n % 100)}`.trim();
    if (n < 2000)
      return `seribu ${terbilangId(n - 1000)}`.trim();
    if (n < 1000000)
      return `${terbilangId(Math.floor(n / 1000))} ribu ${terbilangId(n % 1000)}`.trim();

    return n.toString();
  };

  const terbilangEn = (n: number): string => {
    const ones = [
      "", "one", "two", "three", "four",
      "five", "six", "seven", "eight",
      "nine", "ten", "eleven", "twelve",
      "thirteen", "fourteen", "fifteen",
      "sixteen", "seventeen", "eighteen", "nineteen"
    ];

    const tens = [
      "", "", "twenty", "thirty", "forty",
      "fifty", "sixty", "seventy", "eighty", "ninety"
    ];

    n = Math.floor(n);

    if (n < 20) return ones[n];

    if (n < 100) {
      const ten = tens[Math.floor(n / 10)];
      const one = ones[n % 10];

      return one ? `${ten}-${one}` : ten;
    }

    if (n < 1000) {
      const hundred = `${ones[Math.floor(n / 100)]} hundred`;
      const rest = n % 100;

      return rest ? `${hundred} ${terbilangEn(rest)}` : hundred;
    }

    if (n < 1000000) {
      const thousand = `${terbilangEn(Math.floor(n / 1000))} thousand`;
      const rest = n % 1000;

      return rest ? `${thousand} ${terbilangEn(rest)}` : thousand;
    }

    return n.toString();
  };

  const services = serviceKeys.map((key) => ({
    title: t(`services.${key}.title`),
    href: "javascript:void(0)",
    desc: [
      t.rich(`services.${key}.desc-1`, {
        b: (chunks) => <b>{chunks}</b>,
      }),
      t.rich(`services.${key}.desc-2`, {
        b: (chunks) => <b>{chunks}</b>,
      }),
    ],
  }))

  return (
    <section id="about" className="relative md-full py-8 md:py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 md:gap-16">
          <div>
            <h2 className="font-sora text-gray-700 dark:text-gray-300 text-2xl md:text-3xl/relaxed font-semibold" data-aos="fade-up">
              {t('title')}
            </h2>
            <Link href="https://wa.me/62895339947610?text=Halo%2C%20Saya ingin tanya-tanya dulu mengenai pembuatan website.%0ABoleh dibantu untuk penjelasan lebih lanjut?%0ATerima kasih." target="_blank" className="inline-block mt-4 mb-10 rounded-md bg-primary px-4 py-2 text-sm font-medium cursor-pointer text-white hover:bg-blue-600" data-aos="fade-up">
              {t('actionButton')}
            </Link>
            <img src="/images/home/banner-about.jpg" alt="Image About" className="rounded-lg shadow-lg w-full" data-aos="fade-up" />
          </div>
          <div className="col-span-2">
            <p className="text-base text-gray-600 dark:text-gray-100 mt-3 md:mt-0" data-aos="fade-up">
              {t('intro', {
                years: diffYearsAccurate('2021-07-18')
              })}
            </p>
            {services.map((service, i) => (
              <div key={i} data-aos="fade-up">
                <LineSeperator className="my-6 md:my-8" />
                <Link href={service.href} className="font-sora flex justify-between text-xl md:text-2xl font-bold text-gray-700 dark:text-gray-300 hover:text-primary dark:hover:text-primary transition">
                  <span>{service.title}</span>
                  <i className="pi pi-arrow-up-right"></i>
                </Link>
                {service.desc.map((desc, idx) => (
                  <p key={idx} className={`text-base text-gray-600 dark:text-gray-100 ${idx === 0 ? "mt-5" : ""}`}>
                    {desc}
                  </p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}