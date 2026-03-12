'use client'

import LineSeperator from "../utils/LineSeperator"

export default function WorkingProcess() {
  return (
    <section id="working-process" className="relative md-full py-8 md:py-20 bg-primary-soft dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="font-sora text-center text-3xl md:text-4xl font-bold text-gray-800 dark:text-gray-300 mb-8 md:mb-16" data-aos="fade-up">Proses Kerja Saya</h2>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 items-center">
          <div className="text-center px-3" data-aos="fade-up">
            <p className="text-primary text-sm">Step 01</p>
            <div className="bg-primary rounded-xl p-4 mt-3 inline-flex w-fit mx-auto items-center justify-center">
              <i className="pi pi-cloud text-4xl text-white"></i>
            </div>
            <h3 className="font-semibold text-lg text-gray-700 dark:text-gray-300 mt-3">Analisis</h3>
            <p className="text-sm text-gray-600 mt-3">Memahami kebutuhan bisnis, user flow, dan tujuan sistem</p>
          </div>
          <LineSeperator className="md:hidden" />
          <div className="text-center px-3" data-aos="fade-up">
            <p className="text-primary text-sm">Step 02</p>
            <div className="bg-primary rounded-xl p-4 mt-3 inline-flex w-fit mx-auto items-center justify-center">
              <i className="pi pi-desktop text-4xl text-white"></i>
            </div>
            <h3 className="font-semibold text-lg text-gray-700 dark:text-gray-300 mt-3">Desain</h3>
            <p className="text-sm text-gray-600 mt-3">Mendesain arstitektur, database, API, dan struktur aplikasi</p>
          </div>
          <LineSeperator className="md:hidden" />
          <div className="text-center px-3" data-aos="fade-up">
            <p className="text-primary text-sm">Step 03</p>
            <div className="bg-primary rounded-xl p-4 mt-3 inline-flex w-fit mx-auto items-center justify-center">
              <i className="pi pi-code text-4xl text-white"></i>
            </div>
            <h3 className="font-semibold text-lg text-gray-700 dark:text-gray-300 mt-3">Pengembangan</h3>
            <p className="text-sm text-gray-600 mt-3">Mengimplementasi fitur dengan kode yang efisien dan terstruktur</p>
          </div>
          <LineSeperator className="md:hidden" />
          <div className="text-center px-3" data-aos="fade-up">
            <p className="text-primary text-sm">Step 04</p>
            <div className="bg-primary rounded-xl p-4 mt-3 inline-flex w-fit mx-auto items-center justify-center">
              <i className="pi pi-check-circle text-4xl text-white"></i>
            </div>
            <h3 className="font-semibold text-lg text-gray-700 dark:text-gray-300 mt-3">Pengujian</h3>
            <p className="text-sm text-gray-600 mt-3">Melakukan testing untuk memastikan fitur berjalan baik, aman, dan minim bug</p>
          </div>
          <LineSeperator className="md:hidden" />
          <div className="text-center px-3" data-aos="fade-up">
            <p className="text-primary text-sm">Step 05</p>
            <div className="bg-primary rounded-xl p-4 mt-3 inline-flex w-fit mx-auto items-center justify-center">
              <i className="pi pi-send text-4xl text-white"></i>
            </div>
            <h3 className="font-semibold text-lg text-gray-700 dark:text-gray-300 mt-3">Penyebaran</h3>
            <p className="text-sm text-gray-600 mt-3">Deploy aplikasi ke server serta monitor performa dan stabilitas sistem.</p>
          </div>
        </div>
      </div>
    </section>
  )
}