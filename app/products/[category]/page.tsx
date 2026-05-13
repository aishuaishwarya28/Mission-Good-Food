



'use client'

import { use, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useState, useEffect } from 'react'
import { ChevronRight } from 'lucide-react'
import { notFound } from 'next/navigation'
import { ProductCard } from '@/components/product-card'
import { FlourFeatures } from '@/components/flour-features'
import { ChapatiFeatures } from '@/components/chapati-features'
import { getRandomProductsData } from '../../utils/products/randomProducts'
import shopall from '../../../public/shopall.png'
import styles from '../../styles/common.module.css'

interface CategoryPageProps {
  params: { category: string }
}

interface Product {
  parent_category: string
  product_category_name: string
  isbest_seller: any
  id: string | number
  name: string
  description: string
  price: number
  image_url: string
  category: string
  stock: number
}

export default function CategoryPage({ params }: CategoryPageProps) {
  const { category } = use(params)
  const scrollRef = useRef<HTMLDivElement>(null)

  if (category !== 'flours' && category !== 'chapati') notFound()

  const [loading, setLoading] = useState(true)
  const [products, setProducts] = useState<Product[]>([])
 
  const [selectedSubCategory, setSelectedSubCategory] = useState<string>('')
  const [showSubCategory, setShowSubCategory] = useState(true)

  // FETCH PRODUCTS
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const productData = await getRandomProductsData()
        const finalProduct = productData?.hits?.map((hit: any) => hit.document) || []

        const categoryMap: { [key: string]: string } = {
          flours: 'Flour',
          chapati: 'Chapati',
        }

        const targetCategory = categoryMap[category]
        const filteredProducts = finalProduct.filter((product: Product) => {
          const categoryToCheck = product.parent_category?.trim() || product.product_category_name
          return categoryToCheck === targetCategory
        })

        setProducts(filteredProducts)

        const usingFallback = filteredProducts.every(
          (p) => !p.parent_category || p.parent_category.trim() === ''
        )
        setShowSubCategory(!usingFallback)

        // DO NOT auto-select first category — we want Shop All
        // Remove any line that sets selectedSubCategory here
      } catch (error) {
        console.error('Error fetching products:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [category])

  // FORCE SHOP ALL AS DEFAULT
  useEffect(() => {
    setSelectedSubCategory('') // '' = Shop All
  }, [])

  // AUTO-SCROLL TO SHOP ALL ON LOAD
  useEffect(() => {
    if (!loading && scrollRef.current) {
      const shopAllBtn = document.querySelector('button[data-sub="shopall"]') as HTMLElement
      if (shopAllBtn) {
        shopAllBtn.scrollIntoView({ behavior: 'smooth', inline: 'nearest' })
      }
    }
  }, [loading, products])

  const visibleProducts = selectedSubCategory
    ? products.filter((p) => p.product_category_name === selectedSubCategory)
    : products
    .sort((a, b) => a.name.localeCompare(b.name));

  const subCategories = [...new Set(products.map(p => p.product_category_name))]

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-green-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading products...</p>
        </div>
      </div>
    )
  }

  return (
    <main className="flex-1">
      <div className=" bg-muted/30"></div>

      {/* SUBCATEGORY BAR */}
      {category !== 'chapati' && showSubCategory && (
        <section className="py-6 bg-white">
          {/* <h3 className={` ${styles.bannerText} text-center text-sm font-bold mb-4`}>
            OUR ATTA RANGE
          </h3> */}
          <h3 className={`${styles.bannerText} text-center text-md font-bold mb-4`}>
            Healthy Atta & Flour for Daily Nutrition
          </h3>

          <div className="relative px-4">
            <div
              ref={scrollRef}
              className="overflow-x-auto no-scrollbar scroll-smooth"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              <div className="flex justify-center gap-7 py-3 min-w-max">
                {/* SHOP ALL FIRST */}
                <button
                  data-sub="shopall"
                  onClick={() => setSelectedSubCategory('')}
                  className="flex flex-col items-center gap-2 transition-all hover:scale-105"
                >
                  <div className={`w-16 h-16 ml-2 rounded-full border-2 flex-center shadow-sm transition-all ${
                    selectedSubCategory === '' 
                      ? 'border-[#4FA56F] ring-4 ring-[#4FA56F]/20 scale-110' 
                      : 'border-gray-300'
                  }`}>
                    <Image 
                      src={shopall} 
                      alt="Shop All" 
                      width={60} 
                      height={60} 
                      className="rounded-full object-contain" 
                      loading='lazy'
                    />
                  </div>
                  <span className={`text-xs font-medium whitespace-nowrap ${
                    selectedSubCategory === '' ? 'text-[#4FA56F]' : 'text-muted-foreground'
                  }`}>
                    Shop All
                  </span>
                </button>

                {/* OTHER CATEGORIES */}
                {subCategories.map(sub => {
                  const img = products.find(p => p.product_category_name === sub)?.image_url
                  return (
                    <button
                      key={sub}
                      data-sub={sub}
                      onClick={() => setSelectedSubCategory(sub)}
                      className="flex flex-col items-center gap-2 transition-all hover:scale-105"
                    >
                      <div className={`w-16 h-16 rounded-full  flex-center shadow-sm transition-all ${
                        selectedSubCategory === sub 
                          ? 'border-[#4FA56F] ring-4 ring-[#4FA56F]/20 scale-110' 
                          : 'border-gray-300'
                      }`}>
                        <Image
                          src={img || '/placeholder.svg'}
                          alt={sub}
                          width={64}
                          height={64}
                          className="rounded-full object-cover"
                          loading='lazy'
                        />
                      </div>
                      <span className={`text-[13px] font-medium text-center whitespace-nowrap ${
                        selectedSubCategory === sub ? 'text-[#4FA56F]' : 'text-muted-foreground'
                      }`}>
                        {sub}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* FEATURES */}
      {/* {category === "flours" && <FlourFeatures />}
      {category === "chapati" && <ChapatiFeatures />} */}

      {/* PRODUCT GRID */}
      <section className="py-8 lg:py-12">
        <div className="px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {visibleProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {category === "flours" && <FlourFeatures />}
      {category === "chapati" && <ChapatiFeatures />}
    </main>
  )
}
