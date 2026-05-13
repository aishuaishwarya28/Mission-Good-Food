



"use client";

import { useState, useEffect } from "react";
import { AddToCartSection } from "@/components/add-to-cart-section";
import Link from "next/link";
import { ChevronRight, Star } from "lucide-react";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";

interface Addon {
  mAddonGroup: any;
  mAddonProduct: any;
  mProductAddOnId: string;
  name: string;
  price: number;
}

interface Product {
  product_id: string;
  id: string;
  name: string;
  description: string;
  price?: number;
  sale_price?: number;
  uom_name: string;
  image?: string;
  image_url?: string;
  images?: { imageurl: string | null; label?: string }[];
  category?: string;
  stock?: number;
  product_addons?: Addon[];
}

interface ProductClientProps {
  product: Product;
  relatedProducts: Product[];
  currentCategory: string;
}

export default function ProductClient({
  product,
  relatedProducts,
  currentCategory,
  
}: ProductClientProps) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [selectedAddon, setSelectedAddon] = useState<Addon | null>(null);

  

    // List of product IDs that must show 5 stars
const FIVE_STAR_PRODUCT_IDS = [
  "94F699DC4F224C7196047111A1ED2A31", // Sharbati Atta
  "DB0FE1C34CA74C8AA1652C4D01A43A4C", // Spinach Wheat Atta Mix
  // add more IDs here in future if needed
];

// Check if this product should show 5 stars
const showFiveStars = FIVE_STAR_PRODUCT_IDS.includes(product.id || product.product_id);

  // Set initial image
  useEffect(() => {
    if (product.images?.[0]?.imageurl) {
      setSelectedImage(product.images[0].imageurl);
    } else if (product.image_url || product.image) {
      setSelectedImage(product.image_url ?? product.image ?? "/placeholder.svg?height=500&width=500");
    }
  }, [product]);

  // Auto-select first addon
  useEffect(() => {
    if (product.product_addons && product.product_addons.length > 0) {
      setSelectedAddon(product.product_addons[0]);
    }
  }, [product.product_addons]);

  const displayAddon = selectedAddon || {
    price: product.sale_price || product.price || 0,
    name: product.uom_name || "Unit",
    mProductAddOnId: "",
  };

  const handleAddonChange = (addon: Addon) => {
    setSelectedAddon(addon);
  };


  const renderStars = (rating: number) => {
  const fullStars = Math.floor(rating);
  const hasHalf = rating === 4.5 || rating === 3.5 || rating === 2.5 || rating === 1.5;

  return (
    <div className="flex items-center gap-1 pt-2">
      {[...Array(5)].map((_, i) => {
        if (i < fullStars) {
          return <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400"/>;
        }
        if (i === fullStars && hasHalf) {
          return (
            <div key={i} className="relative gap-2">
              <Star className="w-5 h-5 fill-gray-300 text-gray-300 gap-2" />
              <div className="absolute inset-0 overflow-hidden w-1/2 ">
                <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
              </div>
            </div>
          );
        }
        return <Star key={i} className="w-5 h-5 fill-gray-300 text-gray-300" />;
      })}
    </div>
  );
};

  return (
    <main className="flex-1">
      {/* Breadcrumb */}
      <div className="border-b bg-gray-100">
        <div className="mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <nav className="flex items-center gap-2 text-sm flex-wrap">
            <Link href="/" className="text-gray-600 hover:text-gray-900 transition-colors">
              Home
            </Link>
            <ChevronRight className="h-4 w-4 text-gray-400" />
            {/* <Link
              href={`/products/${currentCategory.toLowerCase()}`}
              className="font-medium text-gray-900 hover:text-gray-600 transition-colors"
            >
              {currentCategory === "flour" ? "Flours" : "Chapati"}
            </Link> */}

            <Link
  href={
    currentCategory === "flour"
      ? "/products/flours"
      : `/products/${currentCategory.toLowerCase()}`
  }
  className="font-medium text-gray-900 hover:text-gray-600 transition-colors"
>
  {currentCategory === "flour" ? "Flours" : "Chapati"}
</Link>

            <ChevronRight className="h-4 w-4 text-gray-400" />
            <span className="font-medium truncate">{product.name}</span>
          </nav>
        </div>
      </div>

      {/* Product Details */}
      <section className="py-6 sm:py-8 lg:py-12">
        <div className="mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-12">
            {/* Image Gallery */}
            <div className="space-y-4">
              <div className="relative aspect-square overflow-hidden rounded-xl bg-gray-50 shadow-lg">
                {selectedImage ? (
                  selectedImage.endsWith(".gif") ? (
                    <img
                      src={selectedImage}
                      alt={product.name}
                      className="w-full h-full object-fill"
                      loading="eager"
                    />
                  ) : selectedImage.includes("video") || selectedImage.endsWith(".mp4") ? (
                    <video
                      src={selectedImage}
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <Image
                      src={selectedImage}
                      alt={product.name}
                      fill
                      priority
                      className="object-cover hover:scale-105 transition-transform duration-300"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  )
                ) : (
                  <Image
                    src="/placeholder.svg?height=500&width=500"
                    alt="placeholder"
                    fill
                    className="object-contain"
                  />
                )}

                {product.stock === 0 && (
                  <div className="absolute top-4 right-4 bg-red-500 text-white px-4 py-2 rounded-full text-sm font-bold shadow">
                    Out of Stock
                  </div>
                )}
              </div>

              {/* Thumbnails */}
              {product.images && product.images.length > 1 && (
                <div className="flex flex-wrap justify-center gap-3 pt-4">
                  {product.images.map((img, index) => {
                    const url = img.imageurl;
                    if (!url) return null;

                    const isActive = selectedImage === url;
                    const isGif = url.endsWith(".gif");

                    return (
                      <button
                        key={index}
                        onClick={() => setSelectedImage(url)}
                        className={`group focus:outline-none transition-all ${
                          isActive ? "ring-2 ring-green-500" : ""
                        }`}
                      >
                        {isGif ? (
                          <img
                            src={url}
                            alt={`thumb ${index + 1}`}
                            className="w-20 h-20 object-cover rounded-lg border-2 border-gray-300 group-hover:border-green-500 shadow-md"
                          />
                        ) : (
                          <Image
                            src={url}
                            width={80}
                            height={80}
                            alt={`thumb ${index + 1}`}
                            className="w-20 h-20 object-cover rounded-lg border-2 border-gray-300 group-hover:border-green-500 shadow-md"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Product Info */}
            <div className="space-y-6">
              <div>
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-3">
                  {product.name}
                </h1>
                <p className="text-sm sm:text-base lg:text-lg text-gray-600 leading-relaxed">
                  {product.description}
                </p>

                {/* Star Rating */}
                {/* <div className="flex items-center gap-1 pt-3">
                  {[...Array(4)].map((_, i) => (
                    <svg key={i} className="w-7 h-7 text-amber-200 fill-current" viewBox="0 0 24 24">
                      <path d="M12 .587l3.668 7.568 8.332 1.151-6.064 5.828 1.48 8.279-7.416-3.967-7.417 3.967 1.481-8.279-6.064-5.828 8.332-1.151z" />
                    </svg>
                  ))}
                  <div className="relative">
                    <svg className="w-7 h-7 text-amber-100 fill-current" viewBox="0 0 24 24">
                      <path d="M12 .587l3.668 7.568 8.332 1.151-6.064 5.828 1.48 8.279-7.416-3.967-7.417 3.967 1.481-8.279-6.064-5.828 8.332-1.151z" />
                    </svg>
                    <div className="absolute inset-0 overflow-hidden w-1/2">
                      <svg className="w-7 h-7 text-amber-200 fill-current" viewBox="0 0 24 24">
                        <path d="M12 .587l3.668 7.568 8.332 1.151-6.064 5.828 1.48 8.279-7.416-3.967-7.417 3.967 1.481-8.279-6.064-5.828 8.332-1.151z" />
                      </svg>
                    </div>
                  </div>
                </div> */}

                <div className="flex items-center gap-3">
  {showFiveStars ? renderStars(5) : renderStars(4.5)}
  <span className="text-sm text-muted-foreground -ml-2 pt-2">
    ({showFiveStars ? "5.0" : "4.5"})
  </span>
</div>
              </div>

              <div className="flex items-baseline gap-3">
                <span className="text-2xl sm:text-3xl lg:text-4xl font-bold text-primary">
                  ₹{displayAddon.price}
                </span>
                <span className="text-sm sm:text-base text-gray-500">
                  / {displayAddon.name}
                </span>
              </div>

              {/* Pack Sizes */}
              {product.product_addons && product.product_addons.length > 0 && (
                <div className="mb-4">
                  <label className="text-sm font-medium text-gray-700">Pack Sizes</label>
                  <div className="mt-2 space-y-2">
                    {product.product_addons.map((addon) => (
                      <div
                        key={addon.mProductAddOnId}
                        onClick={() => handleAddonChange(addon)}
                        className={`flex items-center justify-between p-4 border rounded-lg cursor-pointer transition-all ${
                          displayAddon.mProductAddOnId === addon.mProductAddOnId
                            ? "border-green-500 bg-green-50 shadow-sm"
                            : "border-gray-300 hover:border-gray-400"
                        }`}
                      >
                        <span className="text-sm text-gray-700">
                          {addon.name} - ₹{addon.price}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <AddToCartSection product={product} selectedAddon={selectedAddon} />
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="py-6 sm:py-8 lg:py-12 bg-gray-100">
          <div className="mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold mb-6">You May Also Like</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
              {relatedProducts.slice(0, 4).map((relatedProduct) => (
                <Link
                  key={relatedProduct.id}
                  href={`/products/${relatedProduct.category?.toLowerCase()}/${relatedProduct.id}`}
                  className="group"
                >
                  <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                    <div className="relative aspect-square overflow-hidden bg-gray-100">
                      <Image
                        src={relatedProduct.image || relatedProduct.image_url || "/placeholder.svg"}
                        alt={relatedProduct.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                        sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
                      />
                    </div>
                    <CardContent className="p-3 sm:p-4">
                      <h3 className="font-semibold text-sm sm:text-base lg:text-lg mb-1 line-clamp-1">
                        {relatedProduct.name}
                      </h3>
                      <p className="text-base sm:text-lg font-bold text-primary">
                        ₹{relatedProduct.sale_price || relatedProduct.price}
                      </p>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}