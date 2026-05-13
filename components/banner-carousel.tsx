"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const banners = [
  {
    id: 1,
    image: "/banners/Banner1.webp",
    alt: "Mission Good Food Banner 1",
  },
  {
    id: 2,
    image: "/banners/Banner2.webp",
    alt: "Mission Good Food Banner 2",
  },
  {
    id: 3,
    image: "/banners/Banner3.webp",
    alt: "Mission Good Food Banner 3",
  },
]

export function BannerCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % banners.length)
    }, 5000)

    return () => clearInterval(timer)
  }, [])

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + banners.length) % banners.length)
  }

  const goToNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % banners.length)
  }

  const goToSlide = (index: number) => {
    setCurrentIndex(index)
  }

  return (
    <div className="relative w-full overflow-hidden bg-muted">
      {/* Banner Images */}
      <div className="relative aspect-[16/9] sm:aspect-[21/9] lg:aspect-[24/9]">
        {banners.map((banner, index) => (
          <div
            key={banner.id}
            className={`absolute inset-0 transition-opacity duration-500 ${
              index === currentIndex ? "opacity-100" : "opacity-0"
            }`}
          >
            <Image
              src={banner.image || "/placeholder.svg"}
              alt={banner.alt}
              fill
              className="object-fit"
              fetchPriority="high" 
              priority={index === 0}
              sizes="100vw"
             
            />
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <Button
        variant="ghost"
        size="icon"
        className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white/90 text-foreground rounded-full h-8 w-8 lg:h-10 lg:w-10"
        onClick={goToPrevious}
        aria-label="Previous banner"
      >
        <ChevronLeft className="h-4 w-4 lg:h-5 lg:w-5" />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white/90 text-foreground rounded-full h-8 w-8 lg:h-10 lg:w-10"
        onClick={goToNext}
        aria-label="Next banner"
      >
        <ChevronRight className="h-4 w-4 lg:h-5 lg:w-5" />
      </Button>

      {/* Dots Indicator */}
      <div className="absolute bottom-3 lg:bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {banners.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`h-2 w-2 rounded-full transition-all ${
              index === currentIndex ? "bg-white w-6" : "bg-white/60 hover:bg-white/80"
            }`}
            aria-label={`Go to banner ${index + 1}`}
          />
        ))}
      </div>
    </div>
  )
}
