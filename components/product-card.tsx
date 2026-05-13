


// "use client"

// import Link from "next/link"
// import Image from "next/image"
// import type { Product } from "@/lib/types"
// import { Card, CardContent, CardFooter } from "@/components/ui/card"
// import { Button } from "@/components/ui/button"
// import { Badge } from "@/components/ui/badge"

// interface ProductCardProps {
//   product: Product
// }

// export function ProductCard({ product }: ProductCardProps) {
//    e.log('product=========>', product)
//   // Determine the display price: use the smallest addon price if addons exist, else fallback to sale_price or price
//   const displayPrice = product.product_addons?.length > 0
//     ? Math.min(...product.product_addons.map((addon: { price: any }) => addon.price))
//     : product.sale_price || product.price || 0;

//   // Optionally, determine the unit of measure (uom) name for display
//   const displayUom = product.product_addons?.length > 0
//     ? product.product_addons.find((addon: { price: number }) => addon.price === displayPrice)?.name || product.uom_name || "Unit"
//     : product.uom_name || "Unit";

//   return (
//     <Card className="overflow-hidden hover:shadow-lg transition-shadow">
//       {/* ✅ Product Image Link */}
//       <Link href={`/products/${product.productCategoryId}/${product.id}`}>
//         <div className="aspect-square relative overflow-hidden bg-muted">
//           <Image
//             src={product.image_url || "/placeholder.svg"}
//             alt={product.name || "Product image"} // Fallback alt text
//             fill
//             className="object-contain hover:scale-105 transition-transform duration-300"
//           />
//         </div>
//       </Link>

//       {/* ✅ Product Details */}
//       <CardContent className="p-4">
//         <Link href={`/products/${product.productCategoryId}/${product.id}`}>
//           <h3 className="font-semibold text-base lg:text-lg mb-1 hover:text-primary truncate transition-colors overflow-hidden">
//             {product.name}
//           </h3>
//         </Link>

//         <p className="text-sm text-muted-foreground line-clamp-2 mb-2">
//           {product.description}
//         </p>

//         <div className="flex items-baseline gap-2">
//           <span className="text-xl font-bold text-primary">
//             ₹{displayPrice}
//           </span>
//           <span className="text-sm text-muted-foreground">/ {displayUom}</span>
//         </div>
//       </CardContent>

//       {/* ✅ View Details Button */}
//       <CardFooter className="p-4 pt-0">
//         <Button asChild className="w-full" disabled={!product.inStock}>
//           <Link href={`/products/${product.productCategoryId}/${product.id}`}>
//             {product.inStock ? "View Details" : "View Details"}
//           </Link>
//         </Button>
//       </CardFooter>
//     </Card>
//   )
// }



"use client";

import Link from "next/link";
import Image from "next/image";
import type { Product } from "@/lib/types";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/cart-context";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Minus, Plus, ChevronDown, Star } from "lucide-react"; // Added ChevronDown
import { useState, useEffect, JSXElementConstructor, Key, ReactElement, ReactNode, ReactPortal } from "react";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {



  // State to track the selected addon
  const [selectedAddon, setSelectedAddon] = useState(
    product.product_addons?.[0] || { name: product.uom_name || "Unit", price: product.sale_price || product.price || 0 }
  );
  const [isAdded, setIsAdded] = useState(false);
  const { addToCart, updateQuantity, removeFromCart, cart } = useCart();
  const [quantity, setQuantity] = useState(1);

  const price = selectedAddon?.price || product.sale_price || product.price || 0;

  // List of product IDs that must show 5 stars
const FIVE_STAR_PRODUCT_IDS = [
  "94F699DC4F224C7196047111A1ED2A31", // Sharbati Atta
  "DB0FE1C34CA74C8AA1652C4D01A43A4C", // Spinach Wheat Atta Mix
  // add more IDs here in future if needed
];

// Check if this product should show 5 stars
const showFiveStars = FIVE_STAR_PRODUCT_IDS.includes(product.id || product.product_id);

  // Check if the product is in the cart
  useEffect(() => {
    const itemInCart = cart.find(
      (item) =>
        item.product.id === product.id &&
        item.addon?.mProductAddOnId === selectedAddon?.mProductAddOnId
    );
    if (!itemInCart) {
      setIsAdded(false);
      setQuantity(1); // Reset quantity to default when removed from cart
    } else {
      setQuantity(itemInCart.quantity); // Sync local quantity with cart
      setIsAdded(true);
    }
  }, [cart, product.id, selectedAddon?.mProductAddOnId]);

  const incrementQuantity = () => {
    const newQuantity = quantity + 1;
    setQuantity(newQuantity);
    updateQuantity(product.product_id, newQuantity);
  };

  const decrementQuantity = () => {
    const newQuantity = quantity > 1 ? quantity - 1 : 0;
    if (newQuantity === 0) {
      removeFromCart(product.product_id);
    } else {
      setQuantity(newQuantity);
      updateQuantity(product.product_id, newQuantity);
    }
  };

  const handleAddToCart = () => {
    addToCart(product, price, quantity, selectedAddon || undefined);
    setIsAdded(true);
  };

const renderStars = (rating: number) => {
  const fullStars = Math.floor(rating);
  const hasHalf = rating === 4.5 || rating === 3.5 || rating === 2.5 || rating === 1.5;

  return (
    <div className="flex items-center gap-1">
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
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      {/* ✅ Product Image Link */}
      <Link
        href={`/products/${(product.parent_category?.trim() ? product.parent_category : product.product_category_name)
          // Lower-case & slugify (optional but recommended)
          .toLowerCase()
          .replace(/\s+/g, '-')
          }/${product.slug}`}
      >
        <div className="aspect-square relative overflow-hidden bg-muted">
          <Image
            src={product.image_url || "/placeholder.svg"}
            alt={product.name || "Product image"}
            fill
            className="object-contain hover:scale-105 transition-transform duration-300"
          />
        </div>
      </Link>

      {/* ✅ Product Details */}
      <CardContent className="p-4">
        <Link
          href={`/products/${(product.parent_category?.trim() ? product.parent_category : product.product_category_name)
            .toLowerCase()
            .replace(/\s+/g, '-')
            }/${product.slug}`}>
          <h3 className="font-semibold text-base lg:text-lg mb-1 hover:text-primary truncate transition-colors overflow-hidden">
            {product.name}
          </h3>
        </Link>

        <p className="text-sm text-muted-foreground line-clamp-2 mb-2">
          {product.description}
        </p>

<div className="flex items-center gap-3 mb-3">
  {showFiveStars ? renderStars(5) : renderStars(4.5)}
  <span className="text-sm text-muted-foreground -ml-2">
    ({showFiveStars ? "5.0" : "4.5"})
  </span>
</div>

        <div className="flex items-baseline gap-2 pt-3">
          <span className="text-xl font-bold text-primary">₹{price}</span>
          <span className="text-sm text-muted-foreground">/ {selectedAddon.name}</span>
        </div>
      </CardContent>

      {/* Addon Dropdown (or empty placeholder) */}
      <CardFooter className="p-4 pt-0">
        {product.product_addons && product.product_addons.length > 0 ? (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="w-full flex justify-between items-center">
                {selectedAddon.name} - ₹{price}
                <ChevronDown className="h-4 w-4 ml-2" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="bg-white w-full">
              {product.product_addons.map((addon: { name: string | number | bigint | boolean | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | ReactPortal | Promise<string | number | bigint | boolean | ReactPortal | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | null | undefined; price: string | number | bigint | boolean | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | ReactPortal | Promise<string | number | bigint | boolean | ReactPortal | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | null | undefined; }, index: Key | null | undefined) => (
                <DropdownMenuItem key={index} onSelect={() => setSelectedAddon(addon)}>
                  {addon.name} - ₹{addon.price}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        ) : (
          // Empty div to preserve space
          <div className="h-9" />
        )}
      </CardFooter>

      {/* Add to Cart / Quantity Controls */}
      <CardFooter className="p-4 pt-0">
        {isAdded ? (
          <Button
            className="flex-1 h-12 text-base sm:text-sm flex items-center justify-between bg-green-600 hover:green-700"

          >
            <span
              onPointerDown={(e) => e.stopPropagation()}
              onClick={(e) => {
                e.stopPropagation();
                e.preventDefault();
                decrementQuantity();
              }}
              className="h-4 w-4 cursor-pointer flex items-center justify-center select-none text-white"
              role="button"
              aria-label="Decrease quantity"
            >
              <Minus className="h-14 w-14" />
            </span>

            <span className="w-24 h-8 text-center pt-1.5 rounded-md font-semibold bg-white text-black">
              {quantity}
            </span>

            <span
              onPointerDown={(e) => e.stopPropagation()}
              onClick={(e) => {
                e.stopPropagation();
                e.preventDefault();
                incrementQuantity();
              }}
              className="h-4 w-4 cursor-pointer flex items-center justify-center select-none text-white"
              role="button"
              aria-label="Increase quantity"
            >
              <Plus className="h-14 w-14" />
            </span>
          </Button>
        ) : (
          <Button onClick={handleAddToCart} className="flex-1 h-12 text-base sm:text-sm">
            Add to Cart
          </Button>
        )}
      </CardFooter>

    </Card>
  );
}





