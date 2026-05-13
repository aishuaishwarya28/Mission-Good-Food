"use client";

import { useState, useEffect } from "react";
import { useCart } from "@/lib/cart-context";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";
import type { CartItem, Product, Addon } from "@/lib/types";

export function CartContent() {
  const { cart, updateQuantity, removeFromCart, getCartTotal } = useCart();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading delay (replace with actual data fetching logic if needed)
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000); // Adjust delay as needed

    return () => clearTimeout(timer);
  }, []);

  const subtotal = getCartTotal();
  const deliveryFee = subtotal > 0 ? (subtotal >= 500 ? 0 : 40) : 0;
  const total = subtotal + deliveryFee;

  if (isLoading) {
    return (
      <main className="flex-1 py-8 lg:py-12">
        <div className="container px-4">
          <h1 className="text-2xl lg:text-3xl font-bold mb-6 lg:mb-8">Shopping Cart</h1>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
            {/* Loading Skeleton for Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {[...Array(3)].map((_, index) => (
                <Card key={index}>
                  <CardContent className="p-4 lg:p-6">
                    <div className="flex gap-4">
                      <div className="w-20 h-20 lg:w-24 lg:h-24 rounded-lg bg-gray-200 animate-pulse" />
                      <div className="flex-1 space-y-3">
                        <div className="h-4 bg-gray-200 rounded w-3/4 animate-pulse" />
                        <div className="h-3 bg-gray-200 rounded w-1/2 animate-pulse" />
                        <div className="flex items-center justify-between gap-4">
                          <div className="flex items-center border rounded-lg">
                            <div className="h-8 w-8 bg-gray-200 animate-pulse" />
                            <div className="w-10 h-4 bg-gray-200 rounded animate-pulse" />
                            <div className="h-8 w-8 bg-gray-200 animate-pulse" />
                          </div>
                          <div className="space-y-2 text-right">
                            <div className="h-4 bg-gray-200 rounded w-16 animate-pulse" />
                            <div className="h-3 bg-gray-200 rounded w-12 animate-pulse" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Loading Skeleton for Order Summary */}
            <div className="lg:col-span-1">
              <Card className="sticky top-20">
                <CardContent className="p-6">
                  <div className="h-5 bg-gray-200 rounded w-1/3 mb-4 animate-pulse" />
                  <div className="space-y-3 mb-4">
                    <div className="flex justify-between">
                      <div className="h-4 bg-gray-200 rounded w-1/4 animate-pulse" />
                      <div className="h-4 bg-gray-200 rounded w-16 animate-pulse" />
                    </div>
                    <div className="flex justify-between">
                      <div className="h-4 bg-gray-200 rounded w-1/4 animate-pulse" />
                      <div className="h-4 bg-gray-200 rounded w-16 animate-pulse" />
                    </div>
                    <div className="h-3 bg-gray-200 rounded w-3/4 animate-pulse" />
                  </div>
                  <div className="my-4 h-px bg-gray-200" />
                  <div className="flex justify-between mb-6">
                    <div className="h-5 bg-gray-200 rounded w-1/4 animate-pulse" />
                    <div className="h-5 bg-gray-200 rounded w-16 animate-pulse" />
                  </div>
                  <div className="h-10 bg-gray-200 rounded w-full animate-pulse" />
                  <div className="h-10 bg-gray-200 rounded w-full mt-3 animate-pulse" />
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    );
  }

  if (cart.length === 0) {
    return (
      <main className="flex-1 flex items-center justify-center py-12">
        <div className="px-4">
          <Card className="max-w-md mx-auto">
            <CardContent className="p-8 lg:p-12 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 lg:w-20 lg:h-20 rounded-full bg-muted mb-4">
                <ShoppingBag className="h-8 w-8 lg:h-10 lg:w-10 text-muted-foreground" />
              </div>
              <h2 className="text-xl lg:text-2xl font-bold mb-2">Your cart is empty</h2>
              <p className="text-muted-foreground mb-6 text-pretty">Add some delicious products to get started!</p>
              <Button asChild size="lg">
                <Link href="/">Continue Shopping</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </main>
    );
  }

  return (
    <main className="flex-1 py-8 lg:py-12">
      <div className="px-4">
        <h1 className="text-2xl lg:text-3xl font-bold mb-6 lg:mb-8">Shopping Cart</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item) => {
              
              // Use stored item price
              const price = item.price;

              return (
                <Card key={`${item.product.id}-${item.addon?.mProductAddOnId || ''}`}>
                  <CardContent className="p-4 lg:p-6">
                    <div className="flex gap-4">
                      {/* Product Image */}
                      {/* <Link href={`/products/${item.product.parent_category || item.product.product_category_name}/${item.product.slug}`} className="shrink-0"> */}
                      <Link
  href={`/products/${
    (item.product.parent_category ||
      item.product.product_category_name)?.toLowerCase() === "flour"
      ? "flour"
      : (item.product.parent_category ||
          item.product.product_category_name)?.toLowerCase()
  }/${item.product.slug}`}
  className="shrink-0"
>

                        <div className="w-20 h-20 lg:w-24 lg:h-24 relative rounded-lg overflow-hidden bg-muted">
                          <Image
                            src={item.product.image_url || "/placeholder.svg"}
                            alt={item.product.name || "Product image"}
                            fill
                            className="object-cover"
                          />
                        </div>
                      </Link>

                      {/* Product Info */}
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between gap-4 mb-2">
                          <Link
                            href={`/products/${item.product.category}/${item.product.id}`}
                            className="hover:text-primary transition-colors"
                          >
                            <h3 className="font-semibold text-sm lg:text-base line-clamp-2">
                              {item.product.name}
                              {item.addon?.name ? ` (${item.addon.name})` : ""}
                            </h3>
                          </Link>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => removeFromCart(item.product.id)}
                            className="shrink-0 h-8 w-8 text-destructive hover:text-destructive"
                          >
                            <Trash2 className="h-4 w-4" />
                            <span className="sr-only">Remove item</span>
                          </Button>
                        </div>

                        <p className="text-sm text-muted-foreground mb-3">
                          {item.addon?.name || item.product.unit}
                        </p>

                        <div className="flex items-center justify-between gap-4">
                          {/* Quantity Controls */}
                          <div className="flex items-center border rounded-lg">
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                              disabled={item.quantity <= 1}
                              className="h-8 w-8"
                            >
                              <Minus className="h-3 w-3" />
                            </Button>
                            <span className="w-10 text-center text-sm font-semibold">{item.quantity}</span>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                              className="h-8 w-8"
                            >
                              <Plus className="h-3 w-3" />
                            </Button>
                          </div>

                          {/* Price */}
                          <div className="text-right">
                            <p className="font-bold text-base lg:text-lg text-primary">
                              ₹{price * item.quantity}
                            </p>
                            {item.quantity > 1 && (
                              <p className="text-xs text-muted-foreground">₹{price} each</p>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card className="sticky top-20">
              <CardContent className="p-6">
                <h2 className="text-lg font-bold mb-4">Order Summary</h2>

                <div className="space-y-3 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span className="font-medium">₹{subtotal}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Delivery Fee</span>
                    <span className="font-medium">
                      {deliveryFee === 0 ? <span className="text-accent">FREE</span> : `₹${deliveryFee}`}
                    </span>
                  </div>
                  {subtotal < 500 && subtotal > 0 && (
                    <p className="text-xs text-muted-foreground">Add ₹{500 - subtotal} more for free delivery</p>
                  )}
                </div>

                <Separator className="my-4" />

                <div className="flex justify-between mb-6">
                  <span className="font-bold text-lg">Total</span>
                  <span className="font-bold text-lg text-primary">₹{total}</span>
                </div>

                <Button asChild className="w-full" size="lg">
                  <Link href="/checkout">
                    Proceed to Checkout
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Link>
                </Button>

                <Button asChild variant="outline" className="w-full mt-3 bg-transparent">
                  <Link href="/">Continue Shopping</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </main>
  );
}