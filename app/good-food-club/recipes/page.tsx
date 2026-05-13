




// "use client";
// import React from "react";
// import styles from "../../styles/common.module.css";

// interface Recipe {
//     id: number;
//     title: string;
//     steps: string[];
//     videoUrl: string; // <-- make sure it's in the interface
// }

// const recipes: Recipe[] = [
//     {
//         id: 1,
//         title: "KETO PAN PIZZA",
//         steps: [
//             "Place The Tortilla On A Heated Pan And Toast Lightly On Both Sides For About A Minute.",
//             "Transfer It To A Plate, Spread Homemade Pizza Sauce, And Layer With Veggies And Cheese.",
//             "Return It To The Pan, Cover With A Lid, And Cook Until The Cheese Melts.",
//             "Sprinkle Oregano And Chili Flakes. Serve Hot.",
//         ],
//         videoUrl: "/videos/Ketopanpizza.mp4",
//     },
//     {
//         id: 2,
//         title: "BAKED CHAAT",
//         steps: [
//             "Take Beetroot And Spinach Wraps, And Cut Them Into Fun Shapes (Stars, Moons) Using A Cookie Cutter.",
//             "Preheat The Air Fryer, Place Butter Paper Inside, And Arrange The Cut Tortilla Chips.",
//             "Air Fry At 180°C For 8-10 Minutes Until Crispy.",
//             "Serve With Your Favourite Dipping Sauce.",
//         ],
//         videoUrl: "/videos/MGFbakedchat.mp4",
//     },
//     {
//         id: 3,
//         title: "TRIANGULAR WRAP",
//         steps: [
//             "Heat A Carrot Wrap On Both Sides In A Pan",
//             "Make A Slit In The Wrap And Spread Southwest Sauce",
//             "Add Rajma, Avocado Slices, And A Cheese Slice",
//             "Fold Into A Triangular Shape And Cook In A Sandwich Maker Until Golden And Crisp",
//         ],
//         videoUrl: "/videos/Triangularwarp.mp4",
//     },
//     {
//         id: 4,
//         title: "TOFU WRAP",
//         steps: [
//             "Marinate Tofu And Veggies, Then Cook Them In A Pan Until Done",
//             "Heat A Diabetic-Friendly Wrap On Both Sides",
//             "Spread Pudina Chutney Dressing, Add The Tofu-Veggie Filling, And Roll It Up.",
//             "A Light, High-Protein, Low-Calorie Wrap Ready To Serve!",
//         ],
//         videoUrl: "/videos/MGFTofuwarp.mp4",
//     },
// ];

// export default function RecipesPage() {
//     return (
//         <div className="min-h-screen bg-gradient-to-b from-amber-50 via-orange-50 to-amber-50 -px-2 py-8 md:py-12">
//             {/* Header */}
//             <div className="mb-12 md:mb-16 text-center">
//                 <h1
//                     className={`${styles.exploreVarious} text-2xl md:text-2xl lg:text-3xl font-bold text-[#357943] mb-6`}
//                 >
//                     HEALTHY & DELICIOUS RECIPES
//                 </h1>
//             </div>

//             {/* Recipe Cards */}
//             <div className="max-w-6xl mx-8 space-y-8 md:space-y-10 lg:space-y-12">
//                 {recipes.map((recipe, index) => {
//                     const isImageLeft = index % 2 === 0;

//                     return (
//                         <div
//                             key={recipe.id}
//                             className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden border border-gray-100"
//                         >
//                             <div
//                                 className={`flex flex-col ${isImageLeft ? "md:flex-row" : "md:flex-row-reverse"
//                                     } gap-6 md:gap-8 p-6 md:p-5 lg:p-5 px-10`}
//                             >
//                                 {/* ---------- VIDEO CONTAINER ---------- */}
//                                 <div className="flex-shrink-0 w-full md:w-2/5 lg:w-1/4">
//                                     <div className="relative bg-black rounded-lg overflow-hidden shadow-sm aspect-square">
//                                         <video
//                                             src={recipe.videoUrl}
//                                             poster={`/thumbnails/${recipe.title.replace(/\s+/g, "")}.jpg`}
//                                             autoPlay
//                                             muted
//                                             loop
//                                             playsInline
//                                             preload="metadata"
//                                             className="absolute inset-0 w-full h-full object-cover"
//                                         >
//                                             Your browser does not support the video tag.
//                                         </video>
//                                     </div>
//                                 </div>

//                                 {/* ---------- CONTENT ---------- */}
//                                 <div className="flex-1 flex flex-col justify-start">
//                                     <h2
//                                         className={`${styles.exploreVarious} text-xl md:text-xl lg:text-2xl font-bold text-gray-900 mb-4 md:mb-5 tracking-wide`}
//                                     >
//                                         {recipe.title}
//                                     </h2>

//                                     <p className="text-sm md:text-sm font-semibold text-[#000000] mb-3 md:mb-4 uppercase tracking-wider">
//                                         Steps:
//                                     </p>

//                                     <ul className="space-y-1 md:space-y-2">
//                                         {recipe.steps.map((step, stepIndex) => (
//                                             <li
//                                                 key={stepIndex}
//                                                 className="flex gap-3 text-sm md:text-sm text-[#000000] leading-relaxed"
//                                             >
//                                                 <span className="flex-shrink-0">
//                                                     <span className="inline-flex h-2 w-2 rounded-full bg-[#000000] mt-1"></span>
//                                                 </span>
//                                                 <span>{step}</span>
//                                             </li>
//                                         ))}
//                                     </ul>
//                                 </div>
//                             </div>
//                         </div>
//                     );
//                 })}
//             </div>

//             {/* Footer */}
//             {/* <div className="mt-12 md:mt-16 text-center text-gray-500 text-sm md:text-base">
//                 <p>Enjoy these delicious and healthy recipes!</p>
//             </div> */}
//         </div>
//     );
// }



'use client'
import { BannerCarousel } from "@/components/banner-carousel"
import { BestSellers } from "@/components/best-sellers"
import { Button } from "@/components/ui/button"
import { products } from "@/lib/products"
import Link from "next/link"
import { Wheat, ChefHat, Truck, Shield, CircleDot, Coffee, Sun } from "lucide-react"
import Image from "next/image"
import flour from '../public/Left.png'
import chapati from '../public/Right.png'
import qmart from '../public/qmart.jpg'
import stoneground from '../public/Stoneground.png'
import banner1 from '../public/banners/banner1.jpeg'
import Explore from "@/components/explore"
import {RecipesPage} from "@/components/recipe-page"

export default function HomePage() {
  const flourCount = products.filter((p) => p.category === "flours").length
  const chapatiCount = products.filter((p) => p.category === "chapati").length

  return (
    <div>
      {/* Banner Carousel Section */}
      {/* <BannerCarousel /> */}
      <RecipesPage/>

      {/* Hero Section */}


{/* 
      <main className="">
    
        <section className="px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-14">
      
          <style jsx>{`
    @import url('https://fonts.googleapis.com/css2?family=Quicksand:wght@300;400;500;600;700&display=swap');
    
    .font-quicksand {
      font-family: 'Quicksand', sans-serif;
    }
  `}</style>

        
        </section>


      </main> */}

    

 


   
    </div>
  )
}
