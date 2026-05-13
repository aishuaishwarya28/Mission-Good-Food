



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
import qmart from '../public/qmart.webp'
import swiggy from '../public/swiggy.webp'
import blinkit from '../public/blinkit.webp'
import vijetha from '../public/vijethalogo.webp'
import vijetha2 from '../public/vijetha2.webp'
import stoneground from '../public/Stoneground.png'
import banner1 from '../public/banners/banner1.jpeg'
import Explore from "@/components/explore"
import styles from '../app/styles/common.module.css'
import GoodFoodStories from "@/components/good-food-stories"

export default function HomePage() {
  const flourCount = products.filter((p) => p.category === "flours").length
  const chapatiCount = products.filter((p) => p.category === "chapati").length

  return (
    <div>
      {/* Banner Carousel Section */}
      <BannerCarousel />

         <section className="bg-amber-50 to-background text-center py-8" >
        <div className="container px-4 mx-auto">
          <h2 className={` ${styles.bestsellingheading} text-xl md:text-2l lg:text-3xl font-bold mb-4 text-[#3D3129]`}>Available In</h2>
          <p className="text-md lg:text-lg mb-6">Get your favorite products directly from</p>
          <div className="w-full flex justify-center">
      <div className="grid grid-cols-4 sm:grid-cols-4 lg:grid-cols-4 gap-6 sm:gap-8 items-center">
        
        <div className="flex justify-center">
          <Image
            src={qmart}
            alt="QMart Logo"
            width={80}
            height={80}
            fetchPriority="high" 
            className="w-14 h-14 sm:w-14 sm:h-14 md:h-16 md:w-16 lg:h-16 lg:w-16 rounded-lg object-contain"
          />
        </div>

        <div className="flex justify-center">

             <Link
            href="https://www.swiggy.com/instamart/city/hyderabad/b/mission-good-food"
            target="_blank"
            rel="noopener noreferrer"
          >

          <Image
            src={swiggy}
            alt="Swiggy Logo"
            width={80}
            height={80}
            className="w-14 h-14 sm:w-14 sm:h-14 md:h-16 md:w-16 lg:h-16 lg:w-16  rounded-lg object-contain"
          />
          </Link>
        </div>

        <div className="flex justify-center">

             <Link
            href="https://blinkit.com/prn/mission-good-food-spinach-wheat-atta-mix/"
            target="_blank"
            rel="noopener noreferrer"
          >
          <Image
            src={blinkit}
            alt="Blinkit Logo"
            width={80}
            height={80}
            className="w-14 h-14 sm:w-14 sm:h-14 md:h-16 md:w-16 lg:h-16 lg:w-16   rounded-lg object-contain"
          />
          </Link>
        </div>

        <div className="flex justify-center">
          <Image
            src={vijetha2}
            alt="Vijetha Logo"
            width={80}
            height={80}
            className="w-14 h-14 sm:w-14 sm:h-14 md:h-16 md:w-16 lg:h-16 lg:w-16   rounded-lg object-contain"
          />
        </div>

      </div>
    </div>
        </div>

      </section>

      {/* Hero Section */}

      



      <main className=" bg-gradient-to-b px-5 from-amber-50 to-background">
        {/* Header Section */}
        <section className="px-4 sm:px-6 lg:px-8 py-3 sm:py-3 lg:py-3">
          {/* Load Quicksand font inline */}
          <style jsx>{`
    @import url('https://fonts.googleapis.com/css2?family=Quicksand:wght@300;400;500;600;700&display=swap');
    
    .font-quicksand {
      font-family: 'Quicksand', sans-serif;
    }
  `}</style>

          <h1 className="text-center text-2xl sm:text-3xl lg:text-4xl font-bold text-[#3D3129] leading-tight font-quicksand">
            {/* <span className="block">OUR MISSION</span> */}
            <span className="block">Healthy Multigrain Chapati & Atta for Everyday Nutrition</span>
          </h1>
          <p className="text-center text-lg pt-5 sm:text-lg lg:text-lg font-semibold text-[#3D3129]" >
            To bring good food back to its rightful place — in our homes, our hearts, and our habits. <br />
            Rooted in tradition, crafted with care, and made for today’s life.
          </p>
        </section>


        {/* Products Section */}
        <section className="px-4 sm:px-6 lg:px-8 pb-2 sm:pb-2 lg:pb-2 py-6 space-y-8 sm:space-y-12 lg:space-y-6">
          {/* Product 1: Atta - Image Left, Text Right */}
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-200">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
              {/* Image */}
              {/* Video */}
              <div className="flex items-center justify-center bg-[#D9D9D9] min-h-64 md:min-h-80 lg:min-h-96 order-2 md:order-1 overflow-hidden px-5 pt-5 pb-5">
                {/* <div className="relative w-full h-full rounded-xl overflow-hidden px-5">
    <iframe
      className="absolute top-0 left-0 w-full h-full"
      src="https://www.youtube.com/embed/PCVwBjsscok?autoplay=1&mute=1&loop=1&playlist=PCVwBjsscok&playsinline=1&controls=0&modestbranding=1"
      title="Pouring Flour Into Bowl"
      frameBorder="0"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowFullScreen
    ></iframe>
  </div> */}

                <div className="relative w-full h-full rounded-xl overflow-hidden px-5">
                  {/* 1. The <video> tag replaces the <iframe> */}
                  <video
                    className="absolute top-0 left-0 w-full h-full object-fill"
                    src="https://exceloid-image-master.s3.us-east-1.amazonaws.com/MGF1.mp4"          // <-- path relative to /public
                    autoPlay
                    muted
                    loop
                    playsInline
                    controls={false}  
                    preload="none"  
                                 // hide native controls
                  // optional: poster="/videos/flour-poster.jpg"
                  />
                </div>
              </div>

              {/* Content */}
              <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10 order-1 md:order-2">
                <h2
                  className="text-xl sm:text-2xl lg:text-3xl font-bold text-[#3D3129] mb-4 sm:mb-5"
                  style={{ fontFamily: "'Quicksand', sans-serif" }}
                >
                  The Purest Form Of Atta
                </h2>
                <p className="text-sm sm:text-base text-[#000000] leading-relaxed mb-6 sm:mb-8">
                  Our flours are slow stone-ground to preserve natural fiber, taste, and aroma. Crafted with care,
                  inspired by tradition — for the goodness your meals deserve.
                </p>
                <div>
                  <button className="bg-[#4FA56F] hover:bg-green-700 text-white font-semibold py-2 sm:py-3 px-4 sm:px-6 rounded transition-colors duration-200 text-sm sm:text-base">
                    {/* EXPLORE FLOURS */}
                    <Link href="/products/flours">EXPLORE FLOURS</Link>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Product 2: Chapati - Text Left, Image Right */}
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200 mb-[-1rem]">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
              {/* Content */}
              <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
                <h2
                  className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 mb-4 sm:mb-5"
                  style={{ fontFamily: "'Quicksand', sans-serif" }}
                >
                  {/* VERSATILE READY - TO - COOK CHAPATIS */}
                  Versatile Ready - To - Cook Chapatis

                </h2>
                <p className="text-sm sm:text-base text-[#000000] leading-relaxed mb-6 sm:mb-8">
                  Flavourful yet subtle — it complements your food without ever overpowering it. Made only with clean, good ingredients.
                </p>
                <div>
                  <button className="bg-[#4FA56F] hover:bg-green-700 text-white font-semibold py-2 sm:py-3 px-4 sm:px-6 rounded transition-colors duration-200 text-sm sm:text-base">
                    {/* EXPLORE CHAPATIS / WRAPS */}
                    <Link href="/products/chapati">EXPLORE CHAPATIS / WRAPS</Link>
                  </button>
                </div>
              </div>

              {/* Image */}
              <div className="flex items-center justify-center bg-[#D9D9D9] min-h-64 md:min-h-80 lg:min-h-96 order-2 md:order-1 overflow-hidden px-5 pt-5 pb-5">
                {/* <div className="relative w-full h-full rounded-xl overflow-hidden px-5">
    <iframe
      className="absolute top-0 left-0 w-full h-full"
      src="https://www.youtube.com/embed/k8_3TWlsRTA?autoplay=1&mute=1&loop=1&playlist=k8_3TWlsRTA&playsinline=1&controls=0&modestbranding=1&rel=0"
      title="Pouring Flour Into Bowl"
      frameBorder="0"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowFullScreen
    ></iframe>
  </div> */}
                <div className="relative w-full h-full rounded-xl overflow-hidden px-5">

                  <video
                    className="absolute top-0 left-0 w-full h-full object-fill"
                    src="https://exceloid-image-master.s3.us-east-1.amazonaws.com/MGF2.mp4"
                    autoPlay
                    muted
                    loop
                    playsInline
                    controls={false}
                    preload="none" />
                </div>
              </div>

            </div>
          </div>
        </section>
      </main>

      {/* Categories Section */}

      <BestSellers />

      {/* Features Section */}
      <section className="py-12 lg:py-16 bg-muted/50">
        <div className=" px-4">
          <h2 className={` ${styles.bestsellingheading} text-2xl lg:text-3xl font-bold mb-8 lg:mb-12 text-center`}>Why Choose Us</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-8">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 lg:w-16 lg:h-16 rounded-full bg-primary/10 text-primary mb-4">
                <Wheat className="h-6 w-6 lg:h-8 lg:w-8" />
              </div>
              <h3 className="font-semibold text-base lg:text-lg mb-2">100% Natural</h3>
              <p className="text-sm text-muted-foreground text-pretty">No preservatives or artificial additives</p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 lg:w-16 lg:h-16 rounded-full bg-primary/10 text-primary mb-4">
                <ChefHat className="h-6 w-6 lg:h-8 lg:w-8" />
              </div>
              <h3 className="font-semibold text-base lg:text-lg mb-2">Freshly Made to Order</h3>
              <p className="text-sm text-muted-foreground text-pretty">Freshly prepared after you place your order</p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 lg:w-16 lg:h-16 rounded-full bg-primary/10 text-primary mb-4">
                <CircleDot className="h-6 w-6 lg:h-8 lg:w-8" />
                {/* <Image
                src={stoneground}// your image path or dynamic URL
                alt="Chef Hat"
                width={32} // same as w-8 (8 * 4 = 32px)
                height={32} // same as h-8
                className="h-6 w-6 lg:h-8 lg:w-8 object-contain"
                /> */}
              </div>
              <h3 className="font-semibold text-base lg:text-lg mb-2">Stone-Ground</h3>
              <p className="text-sm text-muted-foreground text-pretty">Stone-ground, cold-pressed not commercially processed</p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 lg:w-16 lg:h-16 rounded-full bg-primary/10 text-primary mb-4">
                <Truck className="h-6 w-6 lg:h-8 lg:w-8" />
              </div>
              <h3 className="font-semibold text-base lg:text-lg mb-2">Fast Delivery</h3>
              <p className="text-sm text-muted-foreground text-pretty">Quick and reliable delivery to your door</p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 lg:w-16 lg:h-16 rounded-full bg-primary/10 text-primary mb-4">
                <Shield className="h-6 w-6 lg:h-8 lg:w-8" />
              </div>
              <h3 className="font-semibold text-base lg:text-lg mb-2">Quality Assured</h3>
              <p className="text-sm text-muted-foreground text-pretty">Rigorous quality checks at every step</p>
            </div>
          </div>
        </div>
      </section>

      {/* WhatsApp Banner Section */}
      <section>
        <div className=" px-4">
          <div className="max-w-4xl mx-auto">
            <Image
              src="/Illustration.webp"
              alt="Connect with us on WhatsApp"
              width={1200}
              height={400}
              className="w-full h-auto rounded-lg"
              priority={false}
            />
          </div>
        </div>
      </section>
      <Explore />
      {/* <section className="bg-[#E2F1E8] text-center py-12 lg:py-16 mt-[-3.5rem] md:mt-[-5rem] lg:mt-[-2.2rem]" >
        <div className="container px-4 mx-auto">
          <h2 className={` ${styles.bestsellingheading} text-xl md:text-2l lg:text-3xl font-bold mb-4`}>Available In</h2>
          <p className="text-md lg:text-lg mb-6">Get your favorite products directly from Qmart.</p>
          <div className="flex justify-center">
            <Image
              src={qmart}
              alt="Qmart Logo"
              width={96}
              height={96}
              className="w-24 h-24 rounded-lg"
            />
          </div>
        </div>

      </section> */}
      < GoodFoodStories />
    </div>
  )
}