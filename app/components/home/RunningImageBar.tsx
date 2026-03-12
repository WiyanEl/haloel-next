'use client'

import Image from "next/image"

export default function RunningImageBar() {
  const logos = [
    "/images/logo/html-5.png",
    "/images/logo/css-3.png",
    "/images/logo/bootstrap.png",
    "/images/logo/bulma.png",
    "/images/logo/tailwind.png",
    "/images/logo/javascript.png",
    "/images/logo/typescript.png",
    "/images/logo/jquery.png",
    "/images/logo/angular.png",
    "/images/logo/vue.png",
    "/images/logo/react.png",
    "/images/logo/nextjs.png",
    "/images/logo/php.png",
    "/images/logo/laravel.png",
    "/images/logo/mysql.png",
    "/images/logo/postgresql.png",
    "/images/logo/mongodb.png",
    "/images/logo/git.png",
    "/images/logo/github.png",
    "/images/logo/gitlab.png",
  ];

  return (
    <div className="hidden md:block relative overflow-hidden w-full bg-primary py-6 px-4">
      <div className="flex animate-marquee whitespace-nowrap">
        <div className="flex items-center">
          {[...logos, ...logos].map((src, i) => (
            <Image
              key={i}
              src={src}
              alt="logo"
              width={src == '/images/logo/javascript.png' ? 95 : 80}
              height={src == '/images/logo/javascript.png' ? 95 : 80}
              className="mx-8"
            />
          ))}
        </div>
      </div>
    </div>
  )
}