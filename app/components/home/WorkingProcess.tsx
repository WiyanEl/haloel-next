'use client'

import LineSeperator from "../utils/LineSeperator"
import { useTranslations } from 'next-intl'

export default function WorkingProcess() {
  const t = useTranslations('WorkingProcess')

  return (
    <section id="working-process" className="relative md-full py-8 md:py-20 bg-primary-soft dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="font-sora text-center text-3xl md:text-4xl font-bold text-gray-800 dark:text-gray-300 mb-8 md:mb-16" data-aos="fade-up">{t('title')}</h2>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 items-center">
          <div className="text-center px-3" data-aos="fade-up">
            <p className="text-primary text-sm">{t('step-1.title')}</p>
            <div className="bg-primary rounded-xl p-4 mt-3 inline-flex w-fit mx-auto items-center justify-center">
              <i className="pi pi-cloud text-4xl text-white"></i>
            </div>
            <h3 className="font-semibold text-lg text-gray-700 dark:text-gray-300 mt-3">{t('step-1.sub-title')}</h3>
            <p className="text-sm text-gray-600 mt-3">{t('step-1.desc-2')}</p>
          </div>
          <LineSeperator className="md:hidden" />
          <div className="text-center px-3" data-aos="fade-up">
            <p className="text-primary text-sm">{t('step-2.title')}</p>
            <div className="bg-primary rounded-xl p-4 mt-3 inline-flex w-fit mx-auto items-center justify-center">
              <i className="pi pi-desktop text-4xl text-white"></i>
            </div>
            <h3 className="font-semibold text-lg text-gray-700 dark:text-gray-300 mt-3">{t('step-2.sub-title')}</h3>
            <p className="text-sm text-gray-600 mt-3">{t('step-2.desc-2')}</p>
          </div>
          <LineSeperator className="md:hidden" />
          <div className="text-center px-3" data-aos="fade-up">
            <p className="text-primary text-sm">{t('step-3.title')}</p>
            <div className="bg-primary rounded-xl p-4 mt-3 inline-flex w-fit mx-auto items-center justify-center">
              <i className="pi pi-code text-4xl text-white"></i>
            </div>
            <h3 className="font-semibold text-lg text-gray-700 dark:text-gray-300 mt-3">{t('step-3.sub-title')}</h3>
            <p className="text-sm text-gray-600 mt-3">{t('step-3.desc-2')}</p>
          </div>
          <LineSeperator className="md:hidden" />
          <div className="text-center px-3" data-aos="fade-up">
            <p className="text-primary text-sm">{t('step-4.title')}</p>
            <div className="bg-primary rounded-xl p-4 mt-3 inline-flex w-fit mx-auto items-center justify-center">
              <i className="pi pi-check-circle text-4xl text-white"></i>
            </div>
            <h3 className="font-semibold text-lg text-gray-700 dark:text-gray-300 mt-3">{t('step-4.sub-title')}</h3>
            <p className="text-sm text-gray-600 mt-3">{t('step-4.desc-2')}</p>
          </div>
          <LineSeperator className="md:hidden" />
          <div className="text-center px-3" data-aos="fade-up">
            <p className="text-primary text-sm">{t('step-5.title')}</p>
            <div className="bg-primary rounded-xl p-4 mt-3 inline-flex w-fit mx-auto items-center justify-center">
              <i className="pi pi-send text-4xl text-white"></i>
            </div>
            <h3 className="font-semibold text-lg text-gray-700 dark:text-gray-300 mt-3">{t('step-5.sub-title')}</h3>
            <p className="text-sm text-gray-600 mt-3">{t('step-5.desc-2')}</p>
          </div>
        </div>
      </div>
    </section>
  )
}