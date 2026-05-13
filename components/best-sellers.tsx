



'use client';

import { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ProductCard } from "@/components/product-card";
import { getRandomProductsData } from '../app/utils/products/randomProducts';
import styles from '../app/styles/common.module.css'

interface Product {
  isbest_seller?: boolean;
  id: string | number;
  name: string;
  description: string;
  price: number;
  memberPrice?: number;
  weight: string;
  image: string;
  category: string;
  stock: number;
  rating?: number;
  reviews?: number;
  featured?: boolean;
  quantity?: number;
  isCustom?: boolean;
}

export function BestSellers() {
  const [products, setProducts] = useState<Product[]>([]);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Fetch best sellers
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const productData = await getRandomProductsData();
        const allProducts = productData?.hits?.map((hit: any) => hit.document) || [];
      

        // Filter only best-seller products
        const bestSellers = allProducts.filter((product: Product) => product.isbest_seller).sort((a: { name: string; }, b: { name: any; }) => a.name.localeCompare(b.name));;
        
        setProducts(bestSellers);
      } catch (error) {
        console.error('Error fetching best sellers:', error);
      }
    };

    fetchProducts();
  }, []);

  // Update scroll buttons visibility
  useEffect(() => {
    const element = scrollRef.current;
    if (!element || products.length === 0) return;

    const updateScrollButtons = () => {
      const { scrollLeft, scrollWidth, clientWidth } = element;
      setCanScrollLeft(scrollLeft > 5);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 5);
    };

    updateScrollButtons();
    element.addEventListener('scroll', updateScrollButtons);
    window.addEventListener('resize', updateScrollButtons);

    return () => {
      element.removeEventListener('scroll', updateScrollButtons);
      window.removeEventListener('resize', updateScrollButtons);
    };
  }, [products]);

  // Scroll function
  const scrollContainer = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 320; // Approx card width + gap
      const offset = direction === 'left' ? -scrollAmount : scrollAmount;
      scrollRef.current.scrollBy({ left: offset, behavior: 'smooth' });
    }
  };

  if (products.length === 0) {
    return null; // Or a skeleton loader
  }

  return (
    <section className="pt-[3rem] px-7">
      <div className="text-center mb-8">
      <h2 className={` ${styles.bestsellingheading} text-2xl lg:text-3xl font-bold mb-3`}>Best Sellers</h2>
    
        {/* <p className="text-muted-foreground text-pretty max-w-2xl mx-auto">
          Our most loved products, trusted by thousands of customers
        </p> */}
      </div>

      {/* Scrollable Container with Arrows */}
      <div className="relative">
        {/* Left Arrow */}
        {canScrollLeft && (
          <button
            onClick={() => scrollContainer('left')}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-20 bg-white shadow-md rounded-full p-2 hover:bg-gray-50 transition-all duration-200 border"
            aria-label="Scroll left"
          >
            <ChevronLeft className="h-5 w-5 text-gray-700" />
          </button>
        )}

        {/* Right Arrow */}
        {canScrollRight && (
          <button
            onClick={() => scrollContainer('right')}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-20 bg-white shadow-md rounded-full p-2 hover:bg-gray-50 transition-all duration-200 border"
            aria-label="Scroll right"
          >
            <ChevronRight className="h-5 w-5 text-gray-700" />
          </button>
        )}

        {/* Horizontal Scrollable Area */}
        <div
          ref={scrollRef}
          className="flex gap-3 overflow-x-auto scrollbar-hide scroll-smooth px-10 py-2"
          style={{
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
          }}
        >
          {products.map((product) => (
            <div
              key={product.id}
              className="flex-shrink-0 w-full sm:w-64 lg:w-72"
            >
              <ProductCard product={product} />
            </div>
          ))}
          
        </div>
      </div>

      {/* Hide scrollbar (CSS) */}
      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
}