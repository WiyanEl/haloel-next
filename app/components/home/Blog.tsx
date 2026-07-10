'use client'

import LineSeperator from "../utils/LineSeperator"
import { useTranslations } from 'next-intl'

export default function Blog() {
  const t = useTranslations('Blog')

  return (
    <section id="blog" className="relative md-full py-8 md:py-20 bg-white dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="font-sora text-center text-3xl md:text-4xl font-bold text-gray-800 dark:text-gray-300 mb-8 md:mb-16" data-aos="fade-up">
          {t('title')}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-12">
          <div>
            <img src="/images/blog/blog-1.jpg" alt="Blog 1" className="rounded-lg w-full h-64 mb-4 md:mb-5" data-aos="fade-up" />
            <p className="text-primary text-sm mb-3 md:mb-4" data-aos="fade-up">{t('article-1.date')}</p>
            <h3 className="text-lg md:text-xl font-semibold text-gray-800 dark:text-gray-300" data-aos="fade-up">
              {t('article-1.desc')}
            </h3>
          </div>
          <LineSeperator className="md:hidden" />
          <div>
            <img src="/images/blog/blog-2.jpg" alt="Blog 2" className="rounded-lg w-full h-64 mb-4 md:mb-5" data-aos="fade-up" />
            <p className="text-primary text-sm mb-3 md:mb-4" data-aos="fade-up">{t('article-2.date')}</p>
            <h3 className="text-lg md:text-xl font-semibold text-gray-800 dark:text-gray-300" data-aos="fade-up">
              {t('article-2.desc')}
            </h3>
          </div>
          <LineSeperator className="md:hidden" />
          <div>
            <img src="/images/blog/blog-3.jpg" alt="Blog 3" className="rounded-lg w-full h-64 mb-4 md:mb-5" data-aos="fade-up" />
            <p className="text-primary text-sm mb-3 md:mb-4" data-aos="fade-up">{t('article-3.date')}</p>
            <h3 className="text-lg md:text-xl font-semibold text-gray-800 dark:text-gray-300" data-aos="fade-up">
              {t('article-3.desc')}
            </h3>
          </div>
        </div>
      </div>
    </section>
  )
}