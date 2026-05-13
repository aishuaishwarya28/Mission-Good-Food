"use client"

import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import Image from "next/image"
import eventbanner from "../../../public/banners/eventsbg.webp"
import eventbg from '../../../public/banners/waves.webp'
import eventleaf from '../../../public/leaves.webp'
import styles from '../../styles/common.module.css'

export default function MissionGoodFood() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAutoPlay, setIsAutoPlay] = useState(true)

  const galleryImages = [
    { id: 1, src: "/event1.jpg" },
    { id: 2, src: "/event2.jpg" },
    { id: 3, src: "/event3.jpg" },
    { id: 4, src: "/event4.jpg" },
    { id: 5, src: "/event5.jpg" },
    { id: 6, src: "/event6.jpg" },
    { id: 7, src: "/event7.jpg" },
    { id: 8, src: "/event8.jpg" },
    { id: 9, src: "/event9.jpg" },
    { id: 10, src: "/event10.jpg" },
    { id: 11, src: "/event11.jpg" },
    { id: 12, src: "/event12.jpg" },
  ]

  /* ---------- Auto-play ---------- */
  useEffect(() => {
    if (!isAutoPlay) return
    const id = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % galleryImages.length)
    }, 4000)
    return () => clearInterval(id)
  }, [isAutoPlay, galleryImages.length])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % galleryImages.length)
    setIsAutoPlay(false)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + galleryImages.length) % galleryImages.length)
    setIsAutoPlay(false)
  }

  /* ---------- Slides to show ---------- */
  const getSlidesToShow = () => {
    if (typeof window === "undefined") return 1
    if (window.innerWidth < 640) return 1          // mobile
    if (window.innerWidth < 1024) return 3         // tablet
    return 5                                       // desktop
  }

  const getVisibleSlides = () => {
    const count = getSlidesToShow()
    const slides = []
    for (let i = 0; i < count; i++) {
      slides.push(galleryImages[(currentSlide + i) % galleryImages.length])
    }
    return slides
  }

  const [visibleSlides, setVisibleSlides] = useState<typeof galleryImages>([])

  useEffect(() => {
    setVisibleSlides(getVisibleSlides())
    const onResize = () => setVisibleSlides(getVisibleSlides())
    window.addEventListener("resize", onResize)
    return () => window.removeEventListener("resize", onResize)
  }, [currentSlide])

  /* ---------- Width per slide (percentage) ---------- */
  const slideWidth = () => {
    const count = getSlidesToShow()
    // 100% / count  → equal width, minus gap
    return `calc(${100 / count}% - 0.75rem)`   // 0.75rem = gap/2 on each side
  }

  return (
    <div className="w-full overflow-hidden">
   <section className="relative w-full py-12 md:py-20 lg:py-44 px-4 sm:px-6 lg:px-8 overflow-hidden">
  {/* Background Image */}
  <div className="absolute inset-0 -z-10">
    <Image
      src={eventbanner}
      alt="Community gathering around good food"
      fill
      className="object-cover object-center"
      quality={85}
      priority // Optional: if this is above the fold
    />
    {/* Optional dark overlay for text readability */}
    {/* <div className="absolute inset-0 bg-black/30" /> */}
  </div>

  {/* Content */}
  <div className="relative max-w-4xl mx-auto text-center">
    <h2 className={` ${styles.communityEvent} text-xl sm:text-xl md:text-4xl font-bold text-white drop-shadow-lg mb-8 md:mb-12`}>
    MISSION GOOD FOOD COMMUNITY EVENTS
    </h2>
    <p className="text-base sm:text-lg text-white drop-shadow-md leading-relaxed">
   Celebrating wholesome food, sustainability, and togetherness.
    </p>
  </div>
</section>

      {/* ==================== ABOUT ==================== */}
     <section className="relative w-full py-36 md:py-40 lg:py-40 px-4 sm:px-6 lg:px-8 overflow-hidden">
  {/* Background Image */}
  <div className="absolute inset-0 -z-10">
    <Image
      src={eventbg}
      alt="Community gathering around good food"
      fill
      className="object-cover object-center"
      quality={85}
      priority // Optional: if this is above the fold
    />
    {/* Optional dark overlay for text readability */}
    {/* <div className="absolute inset-0 bg-black/30" /> */}
  </div>

  {/* Content */}
  <div className="relative max-w-4xl mx-auto text-center">
    <h2 className={` ${styles.bringingPeople} text-3xl sm:text-4xl md:text-5xl font-bold  drop-shadow-lg mt-[-5rem]`}>
      Bringing People Together Through Good Food
    </h2>
    <p className="text-base sm:text-lg pt-10 text-black drop-shadow-md leading-relaxed">
      At Mission Good Food, we believe food is more than nourishment – it's a way to connect
      with people and nature. Our community events celebrate traditional wisdom, healthy
      eating, and the joy of sharing fresh, cold-pressed goodness.
    </p>
  </div>
</section>

      {/* ==================== GALLERY ==================== */}
      <section className="w-full bg-[#FAF9F6] py-12 md:py-16 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className={` ${styles.momentEvents} text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-12 md:mb-16`}>
            Moments from Our Events
          </h2>

          <div className="relative">
            {/* ---- Carousel ---- */}
            <div className="flex gap-4 justify-center items-center overflow-hidden">
              {visibleSlides.map((image) => (
                <div
                  key={image.id}
                  className="flex-shrink-0"
                  style={{ width: slideWidth() }}
                >
                  {/* Force square container → same height for every slide */}
                  <div className="aspect-square relative overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
                    <img
                      src={image.src || "/placeholder.svg"}
                      alt={`Event moment ${image.id}`}
                      className="absolute inset-0 w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* ---- Arrows ---- */}
            <button
              onClick={prevSlide}
              className="absolute left-2 top-1/2 -translate-y-1/2 z-20 bg-white rounded-full p-2 shadow-lg hover:bg-gray-100"
              aria-label="Previous slide"
            >
              <ChevronLeft className="w-5 h-5 text-gray-800" />
            </button>

            <button
              onClick={nextSlide}
              className="absolute right-2 top-1/2 -translate-y-1/2 z-20 bg-white rounded-full p-2 shadow-lg hover:bg-gray-100"
              aria-label="Next slide"
            >
              <ChevronRight className="w-5 h-5 text-gray-800" />
            </button>

            {/* ---- Dots ---- */}
            <div className="flex justify-center gap-2 mt-8">
              {galleryImages.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setCurrentSlide(i)
                    setIsAutoPlay(false)
                  }}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === currentSlide
                      ? "bg-green-600 w-8"
                      : "bg-gray-400 w-2 hover:bg-gray-500"
                  }`}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ==================== CTA ==================== */}
   <section className="relative w-full py-36 md:py-40 lg:py-40 px-4 sm:px-6 lg:px-8 overflow-hidden">
  {/* Background Image */}
  <div className="absolute inset-0 -z-10">
    <Image
      src={eventleaf}
      alt="Community gathering around good food"
      fill
      className="object-cover object-center"
      quality={85}
      priority // Optional: if this is above the fold
    />
    {/* Optional dark overlay for text readability */}
    {/* <div className="absolute inset-0 bg-black/30" /> */}
  </div>

  {/* Content */}
  <div className="relative max-w-4xl mx-auto text-center">
    <h2 className={` ${styles.joinFood} text-3xl sm:text-4xl md:text-5xl font-bold  drop-shadow-lg mt-[-5rem]`}>
     Join Our Good Food Movement
    </h2>

<button
  className="
    mt-6 sm:mt-8 md:mt-10
    w-full max-w-xs sm:max-w-none sm:w-auto
    mx-auto sm:mx-0
    inline-flex items-center justify-center
    px-6 sm:px-7 md:px-8
    py-3 sm:py-3.5 md:py-4
    text-sm sm:text-base md:text-lg
    font-semibold tracking-wide
    text-green-900 bg-white
    rounded-full
    shadow-md hover:shadow-lg
    focus:outline-none focus:ring-4 focus:ring-white/50 focus:ring-offset-2 focus:ring-offset-transparent
    transition-all duration-300 ease-out
    whitespace-nowrap
  "
  onClick={() => {
    window.location.href = '/good-food-club/become-a-member';
  }}
>
  BECOME A MEMBER
</button>
 
  </div>
</section>
    </div>
  )
}