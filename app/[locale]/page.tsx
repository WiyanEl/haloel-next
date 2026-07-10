'use client'

import { useEffect } from "react"
import AOS from "aos"
import NavbarHeader from "@/app/components/common/NavbarHeader"
import Hero from "@/app/components/home/Hero"
import RunningImageBar from "@/app/components/home/RunningImageBar"
import About from "@/app/components/home/About"
import WorkingProcess from "@/app/components/home/WorkingProcess"
import Portfolio from "@/app/components/home/Portfolio"
import Testimonials from "@/app/components/home/Testimonials"
import Blog from "@/app/components/home/Blog"
import Footer from "@/app/components/common/Footer"

export default function Home() {
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true
    })
  }, [])

  return (
    <>
      <NavbarHeader />
      <Hero />
      <RunningImageBar />
      <About />
      <WorkingProcess />
      <Portfolio />
      <Testimonials />
      <Blog />
      <Footer />
    </>
  );
}
