


"use client"

import { useState, useRef, useEffect } from "react"
import styles from '../app/styles/common.module.css';
import { ChevronLeft, ChevronRight, X, Volume2, VolumeX, Play, Pause, PlayCircle } from "lucide-react"

interface Story {
  id: number
  title: string
  duration: string
  views: string
  video: string
}

const stories: Story[] = [
  { id: 1, 
    title: "PARATA WITH ALOO", 
    duration: "02:00", 
    views: "1.2M", 
    video: "https://exceloid-image-master.s3.us-east-1.amazonaws.com/story7.mp4" },
  { id: 2,
    title: "PARATA WITH ALOO", 
    duration: "02:00", 
    views: "12.2K", 
    video: "https://exceloid-image-master.s3.us-east-1.amazonaws.com/story1.mp4" },
  { id: 3,
    title: "CHAPATI RECIPE WITH HS", 
    duration: "16:43", 
    views: "56.1K", 
    video: "https://exceloid-image-master.s3.us-east-1.amazonaws.com/story8.mp4" },
  { id: 4,
    title: "MAKE TRADITIONAL BIRYANI",
    duration: "11:56", 
    views: "89.5K", 
    video: "https://exceloid-image-master.s3.us-east-1.amazonaws.com/story4.mp4" },
  { id: 5, 
    title: "SAMOSA RECIPE TUTORIAL", 
    duration: "08:30", 
    views: "234K", 
    video: "https://exceloid-image-master.s3.us-east-1.amazonaws.com/story5.mp4" },
  { id: 7,
    title: "BUTTER CHICKEN MASALA", 
    duration: "14:20", 
    views: "567K", 
    video: "https://exceloid-image-master.s3.us-east-1.amazonaws.com/story2.mp4" },
  { id: 8,
    title: "BUTTER CHICKEN MASALA", 
    duration: "14:20", 
    views: "567K", 
    video: "https://exceloid-image-master.s3.us-east-1.amazonaws.com/story3.mp4" },
]

export default function GoodFoodStories() {
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)

  const checkScroll = () => {
    if (!scrollContainerRef.current) return
    const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current
    setCanScrollLeft(scrollLeft > 10)
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10)
  }

  useEffect(() => {
    checkScroll()
    const container = scrollContainerRef.current
    container?.addEventListener("scroll", checkScroll)
    window.addEventListener("resize", checkScroll)
    return () => {
      container?.removeEventListener("scroll", checkScroll)
      window.removeEventListener("resize", checkScroll)
    }
  }, [])


  

  const scroll = (direction: "left" | "right") => {
    scrollContainerRef.current?.scrollBy({
      left: direction === "left" ? -340 : 340,
      behavior: "smooth",
    })
    setTimeout(checkScroll, 400)
  }

  const openStory = (index: number) => setSelectedIndex(index)
  const closeStory = () => setSelectedIndex(null)
  const goNext = () => selectedIndex !== null && selectedIndex < stories.length - 1 && setSelectedIndex(selectedIndex + 1)
  const goPrev = () => selectedIndex !== null && selectedIndex > 0 && setSelectedIndex(selectedIndex - 1)

  return (
    <>
      <main className="py-2">
        <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className={`${styles.exploreVarious} text-2xl md:text-3xl lg:text-4xl font-bold text-center text-[#357943] mb-6`}>
            Good Food Stories
          </h1>

          <div className="relative pt-3">
            <div
              ref={scrollContainerRef}
              className="flex gap-4 sm:gap-6 overflow-x-auto scroll-smooth pb-8 hide-scrollbar"
            >
              {stories.map((story, index) => (
                <StoryCard key={story.id} story={story} onClick={() => openStory(index)} />
              ))}
            </div>

            {/* Horizontal Scroll Arrows - Kept as is (your current UI) */}
            {canScrollLeft && (
              <button
                onClick={() => scroll("left")}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-sm rounded-full p-2 shadow-xl z-10 hover:scale-110 transition"
              >
                <ChevronLeft className="w-5 h-5 text-gray-800" />
              </button>
            )}
            {canScrollRight && (
              <button
                onClick={() => scroll("right")}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-sm rounded-full p-2 shadow-xl z-10 hover:scale-110 transition"
              >
                <ChevronRight className="w-5 h-5 text-gray-800" />
              </button>
            )}
          </div>
        </div>
      </main>

      {/* Full-Screen Story with Happikery-Style Arrows */}
      {selectedIndex !== null && (
        <FullScreenStory
          story={stories[selectedIndex]}
          hasPrev={selectedIndex > 0}
          hasNext={selectedIndex < stories.length - 1}
          onClose={closeStory}
          onPrev={goPrev}
          onNext={goNext}
        />
      )}

      <style jsx>{`
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </>
  )
}

function StoryCard({ story, onClick }: { story: Story; onClick: () => void }) {
  const videoRef = useRef<HTMLVideoElement>(null)

  return (
    <button
      onClick={onClick}
      className="flex-shrink-0 w-64 sm:w-72 pt-1 relative rounded-3xl overflow-hidden"
    >
      <div
        className="relative h-[25rem] bg-black"
      
      >
        <video
          ref={videoRef}
          src={story.video}
          className="w-full h-full object-fill"
          muted
          autoPlay
          loop
          playsInline
          preload="metadata"
          
        />
        <div className="absolute  inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
        <div className="absolute bottom-11 left-6 text-left">
      
        </div>
      </div>
    </button>
  )
}

// HAPPIKERY-STYLE FULL SCREEN STORY ARROWS (EXACT MATCH)
function FullScreenStory({
  story,
  hasPrev,
  hasNext,
  onClose,
  onPrev,
  onNext,
}: {
  story: Story
  hasPrev: boolean
  hasNext: boolean
  onClose: () => void
  onPrev: () => void
  onNext: () => void
}) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isMuted, setIsMuted] = useState(true)
  const [isPaused, setIsPaused] = useState(true)


  useEffect(() => {
    videoRef.current?.play()
  }, [story])

    // function setIsPaused(arg0: boolean): void {
    //     throw new Error("Function not implemented.")
    // }

  return (
    <div className="fixed inset-0 z-50 pt-3 pb-3 bg-black flex items-center justify-center">
      {/* Close Button */}
      <button onClick={onClose} className="absolute top-6 right-6 z-50">
        <X className="w-8 h-8 text-white" />
      </button>

      {/* LEFT ARROW - EXACT HAPPIKERY STYLE */}
      {hasPrev && (
        <button onClick={onPrev} className="absolute left-3 top-1/2 -translate-y-1/2 z-50">
          <svg width="20" height="40" viewBox="0 0 50 90" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M42 77 L10 45 L42 13" stroke="black" strokeWidth="12" opacity="0.35" />
            <path d="M40 74 L10 45 L40 16" stroke="white" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      )}

      {/* RIGHT ARROW - EXACT HAPPIKERY STYLE */}
      {hasNext && (
        <button onClick={onNext} className="absolute right-3 top-1/2 -translate-y-1/2 z-50">
          <svg width="20" height="40" viewBox="0 0 50 90" fill="none" xmlns="http://www.w3.org/2000/svg" className="scale-x-[-1]">
            <path d="M42 77 L10 45 L42 13" stroke="black" strokeWidth="12" opacity="0.35" />
            <path d="M40 74 L10 45 L40 16" stroke="white" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      )}

      {/* Video */}
      <div className="relative w-full h-full max-w-md mx-auto">
        <video
          ref={videoRef}
          src={story.video}
          className="w-full h-full object-contain"
          autoPlay
          loop
          playsInline
          muted={isMuted}
          onClick={() => setIsPaused(!isPaused)}
        />

    
{/* Controls Group – Bottom Right */}
<div className="absolute bottom-20 left-14 flex flex-col gap-3 z-20">
  {/* Play / Pause Button */}
  <button
    onClick={() => {
      if (videoRef.current) {
        if (videoRef.current.paused) {
          videoRef.current.play();
        } else {
          videoRef.current.pause();
        }
      }
      setIsPaused(prev => !prev);
    }}
    className="bg-black/50 backdrop-blur-sm rounded-full p-3 hover:bg-black/70 transition-all"
  >
    {isPaused ? (
      <Pause className="w-5 h-5 text-white fill-white" />
    ) : (
      <Play className="w-5 h-5 text-white fill-white" />
    )}
  </button>

  {/* Mute / Unmute Button */}
  <button
    onClick={() => {
      if (videoRef.current) {
        videoRef.current.muted = !isMuted;
      }
      setIsMuted(!isMuted);
    }}
    className="bg-black/50 backdrop-blur-sm rounded-full p-3 hover:bg-black/70 transition-all"
  >
    {isMuted ? (
      <VolumeX className="w-5 h-5 text-white" />
    ) : (
      <Volume2 className="w-5 h-5 text-white" />
    )}
  </button>
</div>

     
      </div>
    </div>
  )
}
