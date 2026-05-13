



"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Minus, Plus, ShoppingCart, Check, FileText, Calendar } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { useCart } from "@/lib/cart-context";
import type { Product, Addon } from "@/lib/types";
import { useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import ingredients from '../public/ingredients.png';
import description from '../public/description.png';
import qmart from '../public/qmart.webp'
import swiggy from '../public/swiggy.webp'
import blinkit from '../public/blinkit.webp'
import vijetha from '../public/vijethalogo.webp'
import vijetha2 from '../public/vijetha2.webp'
import styles from '../app/styles/common.module.css'
import Link from "next/link"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@radix-ui/react-tabs";


interface AddToCartSectionProps {
  product: Product;
  selectedAddon?: Addon | null; // Optional addon prop
}

export function AddToCartSection({ product, selectedAddon }: AddToCartSectionProps) {
  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);
  const { addToCart, updateQuantity } = useCart();
  const [purchaseOption, setPurchaseOption] = useState("subscription")
  const [deliveryFrequency, setDeliveryFrequency] = useState("")
  // const [selectedDuration, setSelectedDuration] = useState<"monthly" | "quarterly" | "yearly">("monthly")
  const router = useRouter();
  const searchParams = useSearchParams()
  const [activeTab, setActiveTab] = useState<"onetime" | "subscribe">(
    "onetime"
  );

  const defaultDuration =
    searchParams.get("frequency") === "monthly" ||
      searchParams.get("frequency") === "quarterly" ||
      searchParams.get("frequency") === "yearly"
      ? (searchParams.get("frequency") as "monthly" | "quarterly" | "yearly")
      : "monthly"

  const [selectedDuration, setSelectedDuration] =
    useState<"monthly" | "quarterly" | "yearly">(defaultDuration)

  // Use selectedAddon's price, fallback to product.sale_price if no addon
  const price = selectedAddon?.price || product.sale_price || product.price || 0;

  const handleAddToCart = () => {
    addToCart(product, price, quantity, selectedAddon || undefined);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  const handleBuyNow = () => {
    addToCart(product, price, quantity, selectedAddon || undefined);
    router.push("/cart");
  };

  const incrementQuantity = () => {
    // setQuantity((prev) => {
    //   const newQuantity = prev + 1;
    //   addToCart(product, price, newQuantity, selectedAddon || undefined); // Update cart
    //   setIsAdded(true); // Show "Added to Cart" feedback
    //   setTimeout(() => setIsAdded(false), 2000);
    //   return newQuantity;
    // });
    //  updateQuantity(product, price, quantity + 1, selectedAddon || undefined);
    setQuantity(quantity + 1);
  };

  const decrementQuantity = () => {
    // setQuantity((prev) => {
    //   const newQuantity = prev > 1 ? prev - 1 : 1;
    //   addToCart(product, price, newQuantity, selectedAddon || undefined); // Update cart
    //   if (prev > 1) {
    //     setIsAdded(true); // Show "Added to Cart" feedback only if quantity changes
    //     setTimeout(() => setIsAdded(false), 2000);
    //   }
    //   return newQuantity;
    // });
    if (quantity > 1) {
      setQuantity(quantity - 1);
    } else {
      setQuantity(1);
    }
  };

  const handleChange = (value: any) => {
    setSelectedDuration(value)
    setDeliveryFrequency(value);
    // Navigate to /subscriptions with selected plan
    router.push(`/subscriptions?frequency=${value}`);
  };

  const handleSubscribe = async () => {

    try {
      const category = product.parent_category?.trim()
        ? product.parent_category
        : product.product_category_name;

      const url = `/products/${category}/${product.slug}/subscribe`;

      // Optional: Add any async logic here (e.g., API call)
      // await someAsyncFunction();

      router.push(url);
    } catch (error) {
      console.error("Failed to navigate to subscription:", error);
    }
  };


  useEffect(() => {
    const duration = searchParams.get("frequency")
    if (
      duration === "monthly" ||
      duration === "quarterly" ||
      duration === "yearly"
    ) {
      setSelectedDuration(duration)
    }
  }, [searchParams])

  return (
    <div className="space-y-4">
      {/* Quantity Selector */}

      {/* <label className="w-full border  border-gray-300 py-4 px-4 text-lg flex items-center justify-start gap-3 rounded-md cursor-pointer hover:bg-gray-50 transition-colors">
                <input
                  type="radio"
                  name="purchaseOption"
                  value="onetime"
                  checked={purchaseOption === "onetime"}
                  onChange={() => setPurchaseOption("onetime")}
                  className="w-5 h-5"
                />
                <span className= "text-base sm:text-md">One-time purchase</span>
    </label> */}

      {/* <div className="space-y-2">
                <div className="w-full border border-gray-300 py-4 px-4 text-lg rounded-md">
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="radio"
                      name="purchaseOption"
                      value="subscription"
                      checked={purchaseOption === "subscription"}
                      onChange={() => setPurchaseOption("subscription")}
                      className="w-5 h-5 mt-1"
                    />

                    <div className="flex flex-col gap-1 flex-1">

                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-base sm:text-md">Subscribe and deliver every</span>

                     <Select value={deliveryFrequency} onValueChange={handleChange}>
      <SelectTrigger className="w-30 h-8 text-base">
        <SelectValue placeholder="Select" />
      </SelectTrigger>

      <SelectContent className="bg-white">
        <SelectItem value="monthly">Monthly</SelectItem>
        <SelectItem value="quarterly">Quarterly</SelectItem>
        <SelectItem value="yearly">Yearly</SelectItem>
      </SelectContent>
    </Select>

                        <span className="text-base sm:text-lg">days</span>
                      </div>


                      {purchaseOption === "subscription" && (
                        <div className="mt-1">
                          <p className="text-sm text-gray-600 italic">
                            You will get a 5% discount on every recurring order.
                          </p>
                          <button className="text-sm text-gray-500 underline hover:text-gray-700">
                          
                          </button>
                        </div>
                      )}
                    </div>




                  </label>
                </div>
              </div> */}


      <div className="flex flex-col sm:flex-row sm:items-center sm:gap-4 w-full">
        <label className="text-sm font-medium">Quantity</label>
        <div className="flex items-center gap-3">
          <div className="flex items-center border rounded-lg">
            <Button
              variant="ghost"
              size="icon"
              onClick={decrementQuantity}
              className="h-10 w-10"
            >
              <Minus className="h-4 w-4" />
            </Button>
            <span className="w-12 text-center font-semibold">{quantity}</span>
            <Button
              variant="ghost"
              size="icon"
              onClick={incrementQuantity}
              className="h-10 w-10"
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>
          {/* Uncomment if you want to include the total price */}
          {/* <span className="text-sm text-muted-foreground">
            Total: <span className="font-semibold text-foreground">₹{price * quantity}</span>
          </span> */}
        </div>
      </div>
      <Tabs
        value={activeTab}
        onValueChange={(v) => setActiveTab(v as 'onetime' | 'subscribe')}
        className="w-full"
      >
        <TabsList className="grid w-full grid-cols-2 bg-gray-50 p-2 rounded-md">
          <TabsTrigger
            value="onetime"
            className="data-[state=active]:bg-white  data-[state=active]:shadow-sm p-2 rounded-md"
          >
            One-Time Purchase
          </TabsTrigger>
          <TabsTrigger
            value="subscribe"
            className="data-[state=active]:bg-white data-[state=active]:shadow-sm rounded-md"
          >
            Subscribe & Save
          </TabsTrigger>
        </TabsList>

        {/* ---------- One-Time Purchase (empty – price already shown) ---------- */}
        <TabsContent value="onetime" className="mt-4">
          {/* You can put any extra one-time UI here if needed */}
        </TabsContent>

        {/* -------------------- Subscribe & Save -------------------- */}
        <TabsContent value="subscribe" className="mt-4 space-y-4">
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 space-y-3">
            <div className="flex items-start gap-3">
              <Calendar className="h-5 w-5 text-green-600 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h4 className="font-semibold text-sm text-green-900">
                  Subscribe & Save up to 15%
                </h4>
                <p className="text-sm text-green-700">
                  Get regular deliveries and never run out. Choose daily,
                  weekly, or custom delivery schedule.
                </p>
              </div>
            </div>

            <ul className="space-y-1 text-sm text-green-700 ml-8">
              <li>• Flexible delivery frequency</li>
              <li>• Pause or cancel anytime</li>
              <li>• Priority customer support</li>
            </ul>
          </div>

          <Button
            onClick={handleSubscribe}
            className="w-full h-12 bg-green-600 hover:bg-green-700 text-white"
            size="lg"
          >
            <Calendar className="h-5 w-5 mr-2" />
            Set Up Subscription
          </Button>
        </TabsContent>
      </Tabs>
      {activeTab === "onetime" && (
        <div className="flex flex-col sm:flex-row gap-3 mt-4">
          <Button
            onClick={handleAddToCart}
            className="flex-1 h-12 text-base sm:text-sm"
          >
            {isAdded ? (
              <>
                <Check className="h-5 w-5 mr-2" />
                Added to Cart
              </>
            ) : (
              <>
                <ShoppingCart className="h-5 w-5 mr-2" />
                Add to Cart
              </>
            )}
          </Button>

          <Button
            onClick={handleBuyNow}
            variant="outline"
            className="flex-1 h-12 text-base sm:text-sm bg-transparent"
          >
            Buy Now
          </Button>
        </div>
      )}
      {/* Description and Ingredients */}
      <div className="space-y-4">
        <details className="group">
          <summary className="flex justify-between items-center cursor-pointer text-md font-normal text-[#357943] py-2">
            <div className="flex items-center gap-2">
              <Image
                src={description}
                alt="Description Icon"
                className="h-5 w-5"
              />
              Description
            </div>
            <span className="transition-transform group-open:rotate-180">
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </span>
          </summary>
          <p className="text-sm text-[#357943] mt-2">
            {product.name2 || "No description available."}
          </p>
          <hr className="border-t border-[#52A06F33] my-4" />
        </details>
        <details className="group">
          <summary className="flex justify-between items-center cursor-pointer text-md font-normal text-[#357943] py-2">
            <div className="flex items-center gap-2">
              <Image
                src={ingredients}
                alt="Ingredients Icon"
                className="h-5 w-5"
              />
              Ingredients
            </div>
            <span className="transition-transform group-open:rotate-180">
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </span>
          </summary>
          {product?.product_attributes?.length > 0 && (
            <p className="text-sm text-[#357943] mt-2">
              {product.product_attributes[0].value}
            </p>
          )}
        </details>
      </div>

      <div className="space-y-2">
        {(() => {
          const category = product.product_category_name?.toLowerCase();
          const parent = product.parent_category?.toLowerCase();

          if (category === "chapati") {
            return (
              <p className="text-sm md:text-lg text-[#4FA56F] font-quicksand">
                Freshly prepared wraps made to order and delivered regularly as per
                your chosen schedule. Also available at stores for instant
                purchase.
              </p>
            );
          }

          if (parent === "flour") {
            return (
              <p className="text-sm md:text-lg text-[#4FA56F] font-quicksand">
                Freshly milled flours made to order and delivered regularly as per your
                chosen schedule. Also available at stores for instant purchase.
              </p>
            );
          }
          return null; // Hide if no condition matches
        })()}


      </div>
      {/* <hr className="border-t border-[#52A06F33] my-4" /> */}

      <section className=" justify-items-start py-2" >
        <div className="container px-4 mx-auto">

          <div className="w-full flex justify-center">
            <div className="grid grid-cols-4 sm:grid-cols-4 lg:grid-cols-4 gap-5 sm:gap-5 justify-items-start">

              <div className="flex justify-left">
                <Image
                  src={qmart}
                  alt="QMart Logo"
                  width={80}
                  height={80}
                  className="w-10 h-10 sm:w-10 sm:h-10 md:h-10 md:w-10 lg:h-10 lg:w-10 rounded-lg object-contain"
                  fetchPriority="high"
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
                    className="w-10 h-10 sm:w-10 sm:h-10 md:h-10 md:w-10 lg:h-10 lg:w-10 rounded-lg object-contain"
                    fetchPriority="high"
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
                    className="w-10 h-10 sm:w-10 sm:h-10 md:h-10 md:w-10 lg:h-10 lg:w-10  rounded-lg object-contain"
                    fetchPriority="high"
                  />
                </Link>
              </div>

              <div className="flex justify-center">
                <Image
                  src={vijetha2}
                  alt="Vijetha Logo"
                  width={80}
                  height={80}
                  className="w-10 h-10 sm:w-10 sm:h-10 md:h-10 md:w-10 lg:h-10 lg:w-10  rounded-lg object-contain"
                  fetchPriority="high"
                />
              </div>

            </div>
          </div>
        </div>

      </section>


    </div>
  );
}




















