
import React, { useState, useEffect, useRef } from 'react'; // ← Add useEffect & useRef
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import styles from '../app/styles/common.module.css';
import Link from "next/link";
import wholewheat from '../public/wholewheat.png';
import chapati from '../public/chapati.png';
import bchapati from '../public/bchapati.png';
import betroot from '../public/Betroot.png';
import carrot from '../public/carrot.png';
import diabetic from '../public/diabetic.png';
import pchapati from '../public/pchapati.png';
import healthy from '../public/healthy.jpg';
import rural from '../public/rural.avif';
import image3 from '../public/image3.png';
import baseimg from '../public/ellipse.webp';
import keto from '../public/Keto.png';
import animation from '../public/Leftanimationcompressed.webp';
import animation2 from '../public/Rightanimationleavecompressed.webp';
import spinach from '../public/spinach.png'
import beetroot1 from '../public/beetroot1.png'
import carrot4 from '../public/carrot4.png'
import beetroot3 from '../public/beetroot3.png'
import keto2 from '../public/keto2.png'
import keto3 from '../public/Keto3.png'
import diabetic3 from '../public/diabetic3.png'
import diabetic4 from '../public/Diabetic4.png'
import carrot5 from '../public/Carrot5.png'
import beetroot5 from '../public/Beetroot5.png'
import beetroot6 from '../public/Beetroot6.png'
import latestcarrot from '../public/carrotcompressed.webp'
import latestbeetroot from '../public/beetrootcompressed.webp'
import latestdiabetic from '../public/diabeticcompressed.webp'
import latestketo from '../public/ketocompressed.webp'
import latestspinach from '../public/spinachcompressed.webp'

import { Margarine } from 'next/font/google';

const items = [
  {
    image: latestspinach,
    link: "products/Chapati/spinach-wrap-chapati",
    title: 'SPINACH CHAPATI',
    buttonText: 'Shop Now',
    ingredients: ['Vitamin A Rich, High Fibre', '100% Natural Ingredients'],
    textColor: "#7D7D33",
  },
  {
    image: latestbeetroot,
    link: "products/Chapati/betroot-wrap-chapati",
    title: 'BEETROOT CHAPATI',
    buttonText: 'Shop Now',
    ingredients: ['Immunity Booster, High Fibre', '100% Natural Ingredients'],
    textColor: "#DA485D",
  },
  {
    image: latestdiabetic,
    title: 'DIABETIC CHAPATI',
    link: "products/Chapati/diabetic-care-wrap-chapati",
    buttonText: 'Shop Now',
    ingredients: ['Low GI, Sugar Control', '100% Natural Ingredients'],
    textColor: "#E1B829",
  },
  {
    image: latestketo,
    title: 'KETO CHAPATI',
    link: "products/Chapati/keto-wrap-chapati",
    buttonText: 'Shop Now',
    ingredients: ['High Protein, Low GI', '100% Natural Ingredients'],
    textColor: "#FFC167",
  },
  {
    image: latestcarrot,
    title: 'CARROT CHAPATI',
    link: "products/chapati",
    buttonText: 'Shop Now',
    ingredients: ['Vitamin A Rich, High Fibre', '100% Natural Ingredients'],
    textColor: "#B25422",
  },
];



const margarine = Margarine({
  subsets: ["latin"],
  weight: "400",
});

export default function Explore() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<'left' | 'right'>('left');
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Autoplay Logic
  // useEffect(() => {
  //   timeoutRef.current = setTimeout(() => {
  //     setDirection('left');
  //     setIndex((prev) => (prev + 1) % items.length);
  //   }, 2000);


  //   return () => {
  //     if (timeoutRef.current) {
  //       clearTimeout(timeoutRef.current);
  //     }
  //   };
  // }, [index]);


  useEffect(() => {
    timeoutRef.current = setTimeout(() => {
      setIndex((prev) => (prev + 1) % items.length);
    }, 3000); // ← perfect rhythm

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [index]);

  const current = items[index];

  // Manual click handler (resets autoplay timer)
  const handleClick = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setDirection('left');
    setIndex((prev) => (prev + 1) % items.length);
  };

  return (
    <div className="w-full py-9 bg-white text-center">
      {/* Hero Section */}
      <section className="relative w-full overflow-hidden">
        <div className="px-4 py-8 md:py-10 lg:py-2 relative z-10">

          <div className="absolute left-0 bottom-0 top-[26rem] w-24 md:w-32 z-0">
            <Image
              src={animation}
              alt="Decorative plant"
              width={150}
              height={200}
              className="object-contain"
            />
          </div>
          <div className="absolute right-0 top-0 w-24 md:w-32 z-0 mt-5">
            <Image
              src={animation2}
              alt="Decorative plant"
              width={150}
              height={200}
              className="object-contain mt-5"
            />
          </div>

          <h2 className={`${styles.exploreVarious} text-2xl md:text-3xl lg:text-4xl font-bold text-center text-[#357943] mb-6`}>
            {/* Explore the various choices */}
            Meet our chapatis
          </h2>

        </div>

        <div className="grid grid-cols-1 mt-[-10rem] lg:grid-cols-3 gap-8 lg:gap-12 items-center mx-auto">
          {/* Left section - Title and Button */}
          <div className="flex flex-col items-center mt-32 lg:items-start justify-center order-1 lg:order-1 text-center lg:text-left pl-0 lg:pl-20">
            <h3 className="text-2xl md:text-4xl lg:text-5xl xl:text-6xl font-extrabold tracking-tight uppercase leading-tight mb-6 mt-10 sm:mt-10 lg:mt-0">
              <AnimatePresence mode="wait">
                <motion.span
                  key={`title-${index}`}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}

                  transition={{ duration: 0.4 }}
                  style={{ color: current.textColor }}
                  className="block whitespace-pre-line"
                >
                  {current.title}
                </motion.span>
              </AnimatePresence>
            </h3>
            {/* <Link href="/products">
              <button
                onClick={handleClick} // Optional: allow click to advance
                className="bg-[#204C31] hover:bg-green-700 text-white px-12 py-3 rounded-xl text-lg font-medium transition-colors duration-200"
              >
                {current.buttonText}
              </button>
            </Link> */}

            <Link href={current.link} passHref>
              <button
                onClick={handleClick}   // still advances carousel
                className="bg-[#4FA56F] hover:bg-green-700 text-white px-12 py-3 rounded-xl text-lg font-medium transition-colors duration-200"
              >
                {current.buttonText}
              </button>
            </Link>
          </div>

          {/* Right section - Ingredients */}
          <div className="flex flex-col items-center lg:items-end justify-center text-center lg:text-right order-2 lg:order-3 pr-0 lg:pr-48 mt-4 lg:mb-0">
            <div className='space-y-2'>
              {current.ingredients.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  className="text-lg sm:text-lg md:text-lg lg:text-xl font-medium"
                  style={{ color: current.textColor }}
                >
                  {item}
                </motion.div>
              ))}
            </div>
          </div>

          {/* Center section - Image */}
          {/* <div className="relative w-full flex justify-center order-4 lg:order-2">
            <div className="relative flex flex-col items-center mt-10 md:mt-16 lg:mt-20 xl:mt-32">
             
              <AnimatePresence mode="wait">
                <motion.div
                  key={index}
                  className="absolute -top-16 sm:top-26 md:-top-26 lg:top-[8rem] xl:top-7 z-20"
                  initial={{ x: direction === 'left' ? 300 : -300, opacity: 0, scale: 0.8 }}
                  animate={{ x: 0, opacity: 1, scale: 1 }}
                  exit={{ x: direction === 'left' ? -300 : 300, opacity: 0, scale: 0.8 }}
                  transition={{
                    x: { type: "spring", stiffness: 300, damping: 30 },
                    opacity: { duration: 0.2 },
                    scale: { duration: 0.4 }
                  }}
                >
                  <div className="w-60 h-60 md:w-80 md:h-80 lg:w-96 lg:h-96 pt-1 relative">
                    <Image
                      src={current.image || '/placeholder.svg'}
                      alt={`Product ${index + 1}`}
                      fill
                      className="object-contain  drop-shadow-xl"
                    />
                  </div>
                </motion.div>
              </AnimatePresence>

          
              <div className="relative w-[450px] h-[200px] md:w-[850px] md:h-[400px] lg:w-[900px] lg:h-[500px] top-[2rem] md:top-16 lg:top-48 mt-2.5">
                <Image
                  src={baseimg || '/placeholder.svg'}
                  alt="Base Background"
                  fill
                  className="object-contain"
                />
              </div>
            </div>
          </div> */}

          {/* Center section - Image */}
          {/* Center section - Image */}
          {/* Center section - Image → KEEP ALL YOUR ORIGINAL UI */}
          <div className="relative w-full flex justify-center order-4 lg:order-2">
            <div className="relative flex flex-col items-center mt-10 md:mt-16 lg:mt-20 xl:mt-32">

              {/* ←←← YOUR ORIGINAL FLOATING CHAPATI (now with silky L→R slide) */}
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  transition={{
                    x: {
                      type: "spring",
                      stiffness: 280,
                      damping: 28,
                      mass: 0.9
                    },
                    rotateY: { duration: 0.6 },
                    opacity: { duration: 0.5 },
                    scale: { duration: 0.5 },
                    y: { duration: 4, repeat: Infinity, ease: "easeInOut" }
                  }}

                  className="absolute -top-16 sm:top-26 md:-top-26 lg:top-[8rem] xl:top-7 z-20"
                >
                  <div className="w-60 h-60 md:w-80 md:h-80 lg:w-96 lg:h-96 pt-1 relative">
                    <Image
                      src={current.image || '/placeholder.svg'}
                      alt={`Product ${index + 1}`}
                      fill
                      className="object-contain drop-shadow-xl"
                      priority
                    />
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* ←←← YOUR ORIGINAL BASE IMAGE (untouched) */}
              <div className="relative w-[450px] h-[200px] md:w-[850px] md:h-[400px] lg:w-[900px] lg:h-[500px] top-[2rem] md:top-16 lg:top-48 mt-2.5">
                <Image
                  src={baseimg || '/placeholder.svg'}
                  alt="Base Background"
                  fill
                  className="object-contain"
                />
              </div>

            </div>
          </div>
        </div>
      </section>
    </div>

  )
}



