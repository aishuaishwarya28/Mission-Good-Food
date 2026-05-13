
// "use client"

// import { useState, useEffect } from "react"
// import Image from "next/image"
// import { ChevronLeft, ChevronRight } from "lucide-react"
// import { Button } from "@/components/ui/button"
// import illustrator from '../public/Illustrator.png'


// const banners = [
//   {
//     id: 1,
//     image: "/banners/recipesbanner.png",
//     alt: "Mission Good Food Banner 1",
//   },
// ]

// interface Recipe {
//   id: number
//   name: string
//   image: string
//   video: string
//   steps: string[]
// }

// export function RecipesPage() {
//   const [currentIndex, setCurrentIndex] = useState(0)
//   const [flipped, setFlipped] = useState<Record<number, boolean>>({})

//   const recipes: Recipe[] = [
//     {
//       id: 1,
//       name: "Keto Pan Pizza",
//       image: "/keto-pan-pizza-healthy-dish.jpg",
//       video: "/videos/video3.mp4",
//       steps: [
//         "Place the tortilla on a heated pan and toast lightly on both sides for about a minute.",
//         "Transfer it to a plate, spread homemade pizza sauce, and layer with veggies and cheese.",
//         "Return it to the pan, cover with a lid, and cook until the cheese melts.",
//         "Sprinkle oregano and chili flakes. Serve hot.",
       
//       ],
//     },
//     {
//       id: 2,
//       name: "Baked Chaat",
//       image: "/baked-chaat-indian-appetizer.jpg",
//       video: "/videos/video4.mp4",
//       steps: [
//         "Take beetroot and spinach wraps, and cut them into fun shapes (stars, moons) using a cookie cutter.",
//         "Preheat the air fryer, place butter paper inside, and arrange the cut tortilla chips.",
//         "Spray lightly with oil and bake for 6 minutes until crisp.",
//         "Serve with a topping of boiled sweet potato, sev, pumpkin seeds, and pomegranate.",
//         "Drizzle sweet chutney, green chut."
//       ],
//     },
//     {
//       id: 3,
//       name: "Triangular Wrap",
//       image: "/triangular-wrap-healthy-food.jpg",
//       video: "/videos/video2.mp4",
//       steps: [
//         "Heat a carrot wrap on both sides in a pan.",
//         "Make a slit in the wrap and spread southwest sauce.",
//         "Add rajma, avocado slices, and a cheese slice.",
//         "Fold into a triangular shape and cook in a sandwich maker until golden and crisp.",
      
//       ],
//     },
//     {
//       id: 4,
//       name: "Tofu Wrap",
//       image: "/tofu-wrap-vegetarian-meal.jpg",
//       video: "/videos/video1.mp4",
//       steps: [
//         "Marinate tofu and veggies, then cook them in a pan until done.",
//         "Heat a diabetic-friendly wrap on both sides.",
//         "Spread pudina chutney dressing, add the tofu-veggie filling, and roll it up.",
//         "A light, high-protein, low-calorie wrap ready to serve!",
//       ],
//     },
//   ]

//   // ---- Banner auto-slide -------------------------------------------------
//   useEffect(() => {
//     if (banners.length <= 1) return
//     const timer = setInterval(() => {
//       setCurrentIndex((i) => (i + 1) % banners.length)
//     }, 5000)
//     return () => clearInterval(timer)
//   }, [])

//   const goToPrevious = () => {
//     setCurrentIndex((i) => (i - 1 + banners.length) % banners.length)
//   }
//   const goToNext = () => setCurrentIndex((i) => (i + 1) % banners.length)
//   const goToSlide = (i: number) => setCurrentIndex(i)

//   // ---- Flip handling ----------------------------------------------------
//   const toggleFlip = (id: number) => {
//     setFlipped((prev) => ({ ...prev, [id]: !prev[id] }))
//   }

//   return (
//     <>
//       {/* ==================== Banner Carousel ==================== */}
//       <div className="relative w-full overflow-hidden bg-muted">
//         <div className="relative aspect-[16/9] sm:aspect-[21/9] lg:aspect-[24/9]">
//           {banners.map((banner, idx) => (
//             <div
//               key={banner.id}
//               className={`absolute inset-0 transition-opacity duration-500 ${
//                 idx === currentIndex ? "opacity-100" : "opacity-0"
//               }`}
//             >
//               <Image
//                 src={banner.image || "/placeholder.svg"}
//                 alt={banner.alt}
//                 fill
//                 className="object-fill"
//                 priority={idx === 0}
//                 sizes="100vw"
//               />
//             </div>
//           ))}
//         </div>

//         {banners.length > 1 && (
//           <>
//             <Button
//               variant="ghost"
//               size="icon"
//               className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full"
//               onClick={goToPrevious}
//             >
//               <ChevronLeft className="h-6 w-6" />
//             </Button>
//             <Button
//               variant="ghost"
//               size="icon"
//               className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full"
//               onClick={goToNext}
//             >
//               <ChevronRight className="h-6 w-6" />
//             </Button>
//           </>
//         )}

//         {banners.length > 1 && (
//           <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
//             {banners.map((_, i) => (
//               <button
//                 key={i}
//                 onClick={() => goToSlide(i)}
//                 className={`w-2 h-2 rounded-full transition-all ${
//                   i === currentIndex ? "bg-white w-8" : "bg-white/50"
//                 }`}
//               />
//             ))}
//           </div>
//         )}
//       </div>

//       {/* ==================== Recipes Section ==================== */}
//       <div className=" bg-gradient-to-b from-[#F3C9CB] to-[#FFFFFF] py-8 px-4 sm:py-12 sm:px-6 lg:px-6">
//         <div className="text-center mb-8 sm:mb-12 lg:mb-16">
//           <h1 className="text-2xl sm:text-3xl lg:text-5xl font-bold text-[#000000] mb-4"
//             style={{ fontFamily: "'Quicksand', sans-serif" }}
//           >
//             Healthy & Delicious Recipes
//           </h1>
//           <p className="text-md sm:text-md lg:text-lg text-[#000000] max-w-2xl mx-auto px-2">
//             Discover Our Collection Of Wholesome Recipes Made With Love And The Finest Ingredients.
//           </p>
//         </div>

//         <div className="max-w-7xl mx-auto">
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
//             {recipes.map((recipe) => (
//               <div key={recipe.id} className="flex flex-col bg-white px-4 py-4 rounded-md">
              
//                 <div
//                   className="relative h-80 sm:h-90 lg:h-90 preserve-3d"
//                   style={{
//                     perspective: "1000px",
//                     transformStyle: "preserve-3d",
//                     transition: "transform 0.7s ease-in-out",
//                     transform: flipped[recipe.id] ? "rotateY(180deg)" : "rotateY(0deg)",
//                   }}
//                 >
               
//                   <div className="absolute inset-0 backface-hidden rounded-lg shadow-lg overflow-hidden">
//                     <video
//                       src={recipe.video}
//                       poster={recipe.image}
//                       autoPlay
//                       muted
//                       loop
//                       playsInline
//                       className="w-full h-full object-fill"
//                     >
//                       Your browser does not support the video tag.
//                     </video>

                 
//                     <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end justify-center pb-4">
//                       <button
//                         onClick={() => toggleFlip(recipe.id)}
//                         className="bg-[#00000066] hover:bg-gray-900 text-white px-6 sm:px-8 py-2 sm:py-2.5 rounded text-sm sm:text-base font-medium transition-colors"
//                       >
//                         View Recipe Steps
//                       </button>
//                     </div>
//                   </div>

//                   <div
//                     className="absolute inset-0 backface-hidden rounded-lg shadow-lg bg-[#FFF9E6] p-4 flex flex-col justify-between"
//                     style={{ transform: "rotateY(180deg)" }}
//                   >
                
//                     <h3 className="text-lg font-bold text-[#000000] text-center mb-2 font-quicksand">
//                       {recipe.name}
//                     </h3>

               
//                     <ol className="flex-1 space-y-1 text-xs sm:text-sm text-gray-700 list-decimal list-inside overflow-y-auto scrollbar-hide pr-2">
//                       {recipe.steps.map((step, idx) => (
//                         <li key={idx}>{step}</li>
//                       ))}
//                     </ol>

                
//                     <button
//                       onClick={() => toggleFlip(recipe.id)}
//                       className="mt-3 bg-[#00000066] hover:bg-gray-900 text-white px-4 py-1.5 rounded text-xs sm:text-sm font-medium transition-colors"
//                     >
//                       Back to Video
//                     </button>
//                   </div>
//                 </div>

             
//                 <h3 className="mt-3 text-lg sm:text-xl font-bold text-gray-800 text-center">
//                   {recipe.name}
//                 </h3>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>


//          {/* WhatsApp Banner Section */}
//             <section>
//               <div className="px-4 mt-[-3rem]">
//                 <div className="w-full mx-auto">
//                   <Image
//                     src="/whatsapp-banner.png"
//                     alt="Connect with us on WhatsApp"
//                     width={1200}
//                     height={400}
//                     className="w-full h-auto object-contain rounded-lg"
//                     priority={false}
//                   />
//                 </div>
//               </div>
//             </section>

//       {/* ---------- Tailwind helper classes for 3-D ---------- */}
//       <style jsx>{`
//         .preserve-3d {
//           transform-style: preserve-3d;
//         }
//         .backface-hidden {
//           backface-visibility: hidden;
//           -webkit-backface-visibility: hidden;
//         }
//       `}</style>

//       {/* Hide scrollbar – works in all modern browsers */}
// <style jsx>{`
//   .scrollbar-hide {
//     -ms-overflow-style: none;           /* IE & Edge */
//     scrollbar-width: none;              /* Firefox */
//   }
//   .scrollbar-hide::-webkit-scrollbar {
//     display: none;                      /* Chrome, Safari, Opera */
//   }
// `}</style>
//     </>
//   )
// }


// "use client"

// import { useState, useEffect, useRef } from "react"
// import Image from "next/image"
// import { ChevronLeft, ChevronRight } from "lucide-react"
// import { Button } from "@/components/ui/button"

// const banners = [
//   { id: 1, image: "/banners/recipesbanner.png", alt: "Mission Good Food Banner 1" },
// ]

// interface Recipe {
//   id: number
//   name: string
//   image: string
//   video: string
//   steps: string[]
// }

// export function RecipesPage() {
//   const [currentIndex, setCurrentIndex] = useState(0)
//   const [flipped, setFlipped] = useState<Record<number, boolean>>({})
//   const [playing, setPlaying] = useState<Record<number, boolean>>({})

//   const recipes: Recipe[] = [
//     {
//       id: 1,
//       name: "Keto Pan Pizza",
//       image: "/keto-pan-pizza-healthy-dish.jpg",
//       video: "/videos/panpizza.mp4",
//       steps: [
//         "Place the tortilla on a heated pan and toast lightly on both sides for about a minute.",
//         "Transfer it to a plate, spread homemade pizza sauce, and layer with veggies and cheese.",
//         "Return it to the pan, cover with a lid, and cook until the cheese melts.",
//         "Sprinkle oregano and chili flakes. Serve hot.",
//       ],
//     },
//     {
//       id: 2,
//       name: "Baked Chaat",
//       image: "/baked-chaat-indian-appetizer.jpg",
//       video: "/videos/video4.mp4",
//       steps: [
//         "Take beetroot and spinach wraps, and cut them into fun shapes using a cookie cutter.",
//         "Preheat the air fryer, place butter paper inside, and arrange the cut tortilla chips.",
//         "Spray lightly with oil and bake for 6 minutes until crisp.",
//         "Serve with a topping of boiled sweet potato, sev, pumpkin seeds, and pomegranate.",
//         "Drizzle sweet chutney, green chutney, and enjoy!",
//       ],
//     },
//     {
//       id: 3,
//       name: "Triangular Wrap",
//       image: "/triangular-wrap-healthy-food.jpg",
//       video: "/videos/video2.mp4",
//       steps: [
//         "Heat a carrot wrap on both sides in a pan.",
//         "Make a slit in the wrap and spread southwest sauce.",
//         "Add rajma, avocado slices, and a cheese slice.",
//         "Fold into a triangular shape and cook in a sandwich maker until golden and crisp.",
//       ],
//     },
//     {
//       id: 4,
//       name: "Tofu Wrap",
//       image: "/tofu-wrap-vegetarian-meal.jpg",
//       video: "/videos/video1.mp4",
//       steps: [
//         "Marinate tofu and veggies, then cook them in a pan until done.",
//         "Heat a diabetic-friendly wrap on both sides.",
//         "Spread pudina chutney dressing, add the tofu-veggie filling, and roll it up.",
//         "A light, high-protein, low-calorie wrap ready to serve!",
//       ],
//     },
//   ]

//   // Banner auto-slide
//   useEffect(() => {
//     if (banners.length <= 1) return
//     const timer = setInterval(() => {
//       setCurrentIndex((i) => (i + 1) % banners.length)
//     }, 5000)
//     return () => clearInterval(timer)
//   }, [])

//   const goToPrevious = () => setCurrentIndex((i) => (i - 1 + banners.length) % banners.length)
//   const goToNext = () => setCurrentIndex((i) => (i + 1) % banners.length)
//   const goToSlide = (i: number) => setCurrentIndex(i)

//   const toggleFlip = (id: number) => {
//     setFlipped((prev) => ({ ...prev, [id]: !prev[id] }))
//   }

//   return (
//     <>
//       {/* ==================== Banner Carousel ==================== */}
//       <div className="relative w-full overflow-hidden bg-muted">
//         <div className="relative aspect-[16/9] sm:aspect-[21/9] lg:aspect-[24/9]">
//           {banners.map((banner, idx) => (
//             <div
//               key={banner.id}
//               className={`absolute inset-0 transition-opacity duration-500 ${
//                 idx === currentIndex ? "opacity-100" : "opacity-0"
//               }`}
//             >
//               <Image
//                 src={banner.image}
//                 alt={banner.alt}
//                 fill
//                 className="object-fill"
//                 priority={idx === 0}
//                 sizes="100vw"
//               />
//             </div>
//           ))}
//         </div>

//         {banners.length > 1 && (
//           <>
//             <Button
//               variant="ghost"
//               size="icon"
//               className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full"
//               onClick={goToPrevious}
//             >
//               <ChevronLeft className="h-6 w-6" />
//             </Button>
//             <Button
//               variant="ghost"
//               size="icon"
//               className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full"
//               onClick={goToNext}
//             >
//               <ChevronRight className="h-6 w-6" />
//             </Button>

//             <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
//               {banners.map((_, i) => (
//                 <button
//                   key={i}
//                   onClick={() => goToSlide(i)}
//                   className={`w-2 h-2 rounded-full transition-all ${
//                     i === currentIndex ? "bg-white w-8" : "bg-white/50"
//                   }`}
//                 />
//               ))}
//             </div>
//           </>
//         )}
//       </div>

//       {/* ==================== Recipes Section ==================== */}
//       <div className="bg-gradient-to-b from-[#F3C9CB] to-[#FFFFFF] py-8 px-4 sm:py-12 lg:px-6">
//         <div className="text-center mb-8 sm:mb-12 lg:mb-16">
//           <h1
//             className="text-2xl sm:text-3xl lg:text-5xl font-bold text-[#000000] mb-4"
//             style={{ fontFamily: "'Quicksand', sans-serif" }}
//           >
//             Healthy & Delicious Recipes
//           </h1>
//           <p className="text-md sm:text-lg text-[#000000] max-w-2xl mx-auto px-2">
//           Discover our collection of wholesome recipes made with love and the finest ingredients.
//           </p>
//         </div>

//         <div className="max-w-7xl mx-auto">
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
//             {recipes.map((recipe) => {
//               const videoRef = useRef<HTMLVideoElement>(null)

//               const togglePlayPause = () => {
//                 if (!videoRef.current) return

//                 if (videoRef.current.paused) {
//                   videoRef.current.play()
//                   setPlaying((prev) => ({ ...prev, [recipe.id]: true }))
//                 } else {
//                   videoRef.current.pause()
//                   setPlaying((prev) => ({ ...prev, [recipe.id]: false }))
//                 }
//               }

//               return (
//                 <div key={recipe.id} className="flex flex-col bg-white rounded-xl shadow-xl overflow-hidden">
//                 <div
//                     className="relative h-96 sm:h-96 preserve-3d"
//                     style={{
//                       perspective: "1200px",
//                       transformStyle: "preserve-3d",
//                       transition: "transform 0.9s cubic-bezier(0.175, 0.885, 0.32, 1.275)", 
//                       transform: flipped[recipe.id] ? "rotateY(180deg)" : "rotateY(0deg)",
//                     }}
//                   >
//                     {/* Front: Video + Play/Pause */}
//                     <div className="absolute inset-0 backface-hidden rounded-t-xl overflow-hidden">
//                       <video
//                         ref={videoRef}
//                         src={recipe.video}
//                         poster={recipe.image}
//                         autoPlay
//                         // muted
//                         loop
//                         playsInline
//                         className="w-full h-full object-cover"
//                         preload="metadata"
//                       />

//                       {/* Play Button (when paused) */}
//                       {!playing[recipe.id] && (
//                         <div className="absolute inset-0 flex items-center justify-center bg-black/40 cursor-pointer">
//                           <button
//                             onClick={togglePlayPause}
//                             className="bg-white/90 hover:bg-white rounded-full p-3 shadow-xl"
//                             aria-label="Play"
//                           >
//                             <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
//                               <path d="M8 5v14l11-7L8 5z" />
//                             </svg>
//                           </button>
//                         </div>
//                       )}

//                       {/* Pause Button (hover when playing) */}
//                       {playing[recipe.id] && (
//                         <div className="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity cursor-pointer">
//                           <button
//                             onClick={togglePlayPause}
//                             className="bg-white/90 hover:bg-white rounded-full p-5 shadow-xl"
//                             aria-label="Pause"
//                           >
//                             <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
//                               <path d="M6 4h4v16H6zM14 4h4v16h-4z" />
//                             </svg>
//                           </button>
//                         </div>
//                       )}

//                       {/* View Recipe Button */}
//                       <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 flex justify-center">
//                         <button
//                           onClick={() => toggleFlip(recipe.id)}
//                           className="bg-white/20 backdrop-blur-md hover:bg-white/30 text-white px-8 py-3 rounded-full font-semibold border border-white/40 transition"
//                         >
//                           View Recipe Steps
//                         </button>
//                       </div>
//                     </div>

//                     {/* Back: Recipe Steps */}
//                     <div
//                       className="absolute inset-0 backface-hidden bg-[#FFF9E6] p-6 flex flex-col rounded-xl"
//                       style={{ transform: "rotateY(180deg)" }}
//                     >
//                       <h3 className="text-xl font-bold text-center mb-4">{recipe.name}</h3>
//                       <ol className="flex-1 space-y-2 text-sm text-gray-800 list-decimal list-inside overflow-y-auto scrollbar-hide">
//                         {recipe.steps.map((step, idx) => (
//                           <li key={idx}>{step}</li>
//                         ))}
//                       </ol>
//                       <button
//                         onClick={() => toggleFlip(recipe.id)}
//                         className="mt-6 bg-black/80 hover:bg-black text-white px-6 py-3 rounded-full font-medium transition"
//                       >
//                         Back to Video
//                       </button>
//                     </div>
//                   </div>

//                   <h3 className="mt-4 text-xl font-bold text-center text-gray-800 pb-4">
//                     {recipe.name}
//                   </h3>
//                 </div>
//               )
//             })}
//           </div>
//         </div>
//       </div>

//       {/* WhatsApp Banner */}
//      {/* WhatsApp Banner Section */}
//              <section>
//                <div className="px-4 mt-[-2rem]">
//                  <div className="w-full mx-auto">
//                    <Image
//                     src="/whatsapp-banner.png"
//                     alt="Connect with us on WhatsApp"
//                      width={1200}
//                     height={400}
//                     className="w-full h-auto object-contain rounded-lg"
//                     priority={false}
//                   />
//                 </div>
//               </div>
//             </section>

//       {/* CSS for 3D + Hide Scrollbar */}
//       <style jsx>{`
//         .preserve-3d { transform-style: preserve-3d; }
//         .backface-hidden { backface-visibility: hidden; -webkit-backface-visibility: hidden; }
//         .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
//         .scrollbar-hide::-webkit-scrollbar { display: none; }
//       `}</style>
//     </>
//   )
// }


"use client"

import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const banners = [
  { id: 1, image: "/banners/recipebanner.webp", alt: "Mission Good Food Banner 1" },
]

interface Recipe {
  id: number
  name: string
  image: string
  video: string
  steps: string[]
}

export function RecipesPage() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [flipped, setFlipped] = useState<Record<number, boolean>>({})
  const [playing, setPlaying] = useState<Record<number, boolean>>({})

  const recipes: Recipe[] = [
    {
      id: 1,
      name: "Keto Pan Pizza",
      image: "/keto-pan-pizza-healthy-dish.jpg",
      video: "https://exceloid-image-master.s3.us-east-1.amazonaws.com/panpizza.mp4",
      steps: [
        "Place the tortilla on a heated pan and toast lightly on both sides for about a minute.",
        "Transfer it to a plate, spread homemade pizza sauce, and layer with veggies and cheese.",
        "Return it to the pan, cover with a lid, and cook until the cheese melts.",
        "Sprinkle oregano and chili flakes. Serve hot.",
      ],
    },
    {
      id: 2,
      name: "Baked Chaat",
      image: "/baked-chaat-indian-appetizer.jpg",
      video: "https://exceloid-image-master.s3.us-east-1.amazonaws.com/video4.mp4",
      steps: [
        "Take beetroot and spinach wraps, and cut them into fun shapes using a cookie cutter.",
        "Preheat the air fryer, place butter paper inside, and arrange the cut tortilla chips.",
        "Spray lightly with oil and bake for 6 minutes until crisp.",
        "Serve with a topping of boiled sweet potato, sev, pumpkin seeds, and pomegranate.",
        "Drizzle sweet chutney, green chutney, and enjoy!",
      ],
    },
    {
      id: 3,
      name: "Triangular Wrap",
      image: "/triangular-wrap-healthy-food.jpg",
      video: "https://exceloid-image-master.s3.us-east-1.amazonaws.com/video2.mp4",
      steps: [
        "Heat a carrot wrap on both sides in a pan.",
        "Make a slit in the wrap and spread southwest sauce.",
        "Add rajma, avocado slices, and a cheese slice.",
        "Fold into a triangular shape and cook in a sandwich maker until golden and crisp.",
      ],
    },
    {
      id: 4,
      name: "Tofu Wrap",
      image: "/tofu-wrap-vegetarian-meal.jpg",
      video: "https://exceloid-image-master.s3.us-east-1.amazonaws.com/video1.mp4",
      steps: [
        "Marinate tofu and veggies, then cook them in a pan until done.",
        "Heat a diabetic-friendly wrap on both sides.",
        "Spread pudina chutney dressing, add the tofu-veggie filling, and roll it up.",
        "A light, high-protein, low-calorie wrap ready to serve!",
      ],
    },
  ]

  // Banner auto-slide
  useEffect(() => {
    if (banners.length <= 1) return
    const timer = setInterval(() => {
      setCurrentIndex((i) => (i + 1) % banners.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const goToPrevious = () => setCurrentIndex((i) => (i - 1 + banners.length) % banners.length)
  const goToNext = () => setCurrentIndex((i) => (i + 1) % banners.length)
  const goToSlide = (i: number) => setCurrentIndex(i)

  const toggleFlip = (id: number) => {
    setFlipped((prev) => ({ ...prev, [id]: !prev[id] }))
    // Pause video when flipping away
    if (playing[id]) {
      setPlaying((prev) => ({ ...prev, [id]: false }))
    }
  }

  return (
    <>
      {/* ==================== Banner Carousel ==================== */}
      <div className="relative w-full overflow-hidden bg-muted">
        <div className="relative aspect-[16/9] sm:aspect-[21/9] lg:aspect-[24/9]">
          {banners.map((banner, idx) => (
            <div
              key={banner.id}
              className={`absolute inset-0 transition-opacity duration-500 ${
                idx === currentIndex ? "opacity-100" : "opacity-0"
              }`}
            >
              <Image
                src={banner.image}
                alt={banner.alt}
                fill
                className="object-fill"
                priority={idx === 0}
                sizes="100vw"
              />
            </div>
          ))}
        </div>

        {banners.length > 1 && (
          <>
            <Button
              variant="ghost"
              size="icon"
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full"
              onClick={goToPrevious}
            >
              <ChevronLeft className="h-6 w-6" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full"
              onClick={goToNext}
            >
              <ChevronRight className="h-6 w-6" />
            </Button>

            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
              {banners.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goToSlide(i)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    i === currentIndex ? "bg-white w-8" : "bg-white/50"
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* ==================== Recipes Section ==================== */}
      <div className="bg-gradient-to-b from-[#F3C9CB] to-[#FFFFFF] py-8 px-4 sm:py-12 lg:px-6">
        <div className="text-center mb-8 sm:mb-12 lg:mb-16">
          <h1
            className="text-2xl sm:text-3xl lg:text-5xl font-bold text-[#000000] mb-4"
            style={{ fontFamily: "'Quicksand', sans-serif" }}
          >
            Healthy & Delicious Recipes
          </h1>
          <p className="text-md sm:text-lg text-[#000000] max-w-2xl mx-auto px-2">
            Discover our collection of wholesome recipes made with love and the finest ingredients.
          </p>
        </div>

        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {recipes.map((recipe) => {
              const videoRef = useRef<HTMLVideoElement>(null)

              const togglePlayPause = () => {
                if (!videoRef.current) return
                if (videoRef.current.paused) {
                  videoRef.current.play()
                  setPlaying((prev) => ({ ...prev, [recipe.id]: true }))
                } else {
                  videoRef.current.pause()
                  setPlaying((prev) => ({ ...prev, [recipe.id]: false }))
                }
              }

              // Sync state with actual video events
              useEffect(() => {
                const video = videoRef.current
                if (!video) return
                const handlePlay = () => setPlaying((prev) => ({ ...prev, [recipe.id]: true }))
                const handlePause = () => setPlaying((prev) => ({ ...prev, [recipe.id]: false }))
                video.addEventListener("play", handlePlay)
                video.addEventListener("pause", handlePause)
                video.addEventListener("ended", handlePause)
                return () => {
                  video.removeEventListener("play", handlePlay)
                  video.removeEventListener("pause", handlePause)
                  video.removeEventListener("ended", handlePause)
                }
              }, [recipe.id])

              return (
                <div key={recipe.id} className="flex flex-col bg-white rounded-xl shadow-xl overflow-hidden">
                  <div
                    className="relative h-96 preserve-3d"
                    style={{
                      perspective: "1200px",
                      transformStyle: "preserve-3d",
                      transition: "transform 0.9s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
                      transform: flipped[recipe.id] ? "rotateY(180deg)" : "rotateY(0deg)",
                    }}
                  >
                    {/* Front: Video + Poster + Play Button */}
     <div className="absolute inset-0 backface-hidden rounded-t-xl overflow-hidden">
          <video
          ref={videoRef}
          src={recipe.video}
          loop
          //muted
          playsInline
          preload="metadata"
         className="w-full h-full object-cover"
         // Remove poster completely → shows real video frame instantly
  />

                      {/* Big Play Button (shown when NOT playing) */}
       {(!playing[recipe.id] || playing[recipe.id] === undefined) && (
       <div
       className="absolute inset-0 flex items-center justify-center bg-black/40 cursor-pointer hover:bg-black/50 transition-all"
       onClick={togglePlayPause}
       >
      <div className="bg-white rounded-full p-1 shadow-2xl hover:scale-110 transition-transform">
        <svg className="w-8 h-8 text-gray-900" fill="currentColor" viewBox="0 0 24 24">
          <path d="M8 5v14l11-7L8 5z" />
        </svg>
      </div>
    </div>
  )}
                      {/* Pause Button on hover (when playing) */}
                    {playing[recipe.id] && (
    <div
      className="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-300 cursor-pointer"
      onClick={togglePlayPause}
    >
      <div className="bg-white/90 rounded-full p-2 shadow-2xl">
        <svg className="w-8 h-8 text-gray-900" fill="currentColor" viewBox="0 0 24 24">
          <path d="M6 4h4v16H6zM14 4h4v16h-4z" />
        </svg>
      </div>
    </div>
  )}

                      {/* View Recipe Button */}
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                        {/* <button
                          onClick={() => toggleFlip(recipe.id)}
                          className="w-full bg-white/20 backdrop-blur-md hover:bg-white/30 text-white font-semibold py-3 rounded-full border border-white/40 transition"
                        >
                          View Recipe Steps
                        </button> */}


<button
  onClick={() => toggleFlip(recipe.id)}
  className="relative w-full overflow-hidden rounded-full  transition hover:scale-[1.02]"
>
  <Image
    src="/recipebutton.webp"
    alt="Recipe Button"
    fill
    priority
    className="object-fill"
  />

  <span
    className="relative z-10 block text-center text-white font-semibold py-3"
  >
    View Recipe Steps
  </span>
</button>

                      </div>
                    </div>

                    {/* Back: Recipe Steps */}
                    <div
                      className="absolute inset-0 backface-hidden bg-[#FFF9E6] p-6 flex flex-col rounded-xl"
                      style={{ transform: "rotateY(180deg)" }}
                    >
                      <h3 className="text-xl font-bold text-center mb-4">{recipe.name}</h3>
                      <ol className="flex-1 space-y-2 text-sm text-gray-800 list-decimal list-inside overflow-y-auto scrollbar-hide">
                        {recipe.steps.map((step, idx) => (
                          <li key={idx}>{step}</li>
                        ))}
                      </ol>
                      {/* <button
                        onClick={() => toggleFlip(recipe.id)}
                        className="mt-6 bg-black/80 hover:bg-black text-white px-6 py-3 rounded-full font-medium transition"
                      >
                        Back to Video
                      </button> */}

                      <button
  onClick={() => toggleFlip(recipe.id)}
  className="relative w-full overflow-hidden rounded-full  transition hover:scale-[1.02]"
>
  <Image
    src="/recipebutton.webp"
    alt="Recipe Button"
    fill
    priority
    className="object-fill"
  />

  <span
    className="relative z-10 block text-center text-white font-semibold py-3"
  >
    Back to Video
  </span>
</button>
                    </div>
                  </div>

                  <h3 className="mt-4 text-xl font-bold text-center text-gray-800 pb-4">
                    {recipe.name}
                  </h3>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* WhatsApp Banner Section */}
      <section>
        <div className="px-4 mt-[-2rem]">
          <div className="w-full mx-auto">
            <Image
              src="/Illustration.webp"
              alt="Connect with us on WhatsApp"
              width={1200}
              height={400}
              className="w-full h-auto object-contain rounded-lg"
              priority={false}
            />
          </div>
        </div>
      </section>

      {/* CSS for 3D + Hide Scrollbar */}
      <style jsx>{`
        .preserve-3d { transform-style: preserve-3d; }
        .backface-hidden { backface-visibility: hidden; -webkit-backface-visibility: hidden; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
        .scrollbar-hide::-webkit-scrollbar { display: none; }
      `}</style>
    </>
  )
}