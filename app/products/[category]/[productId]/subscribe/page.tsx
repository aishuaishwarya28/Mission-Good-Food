"use client";

import React, { useState, useEffect, useMemo } from "react";
import { useRouter, useParams } from "next/navigation";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  RadioGroup,
  RadioGroupItem,
} from "@/components/ui/radio-group";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Calendar, Package, ChevronLeft, ChevronRight, CalendarIcon, Wallet as WalletIcon } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

import { useProductSubscription } from "@/lib/product-subscription-context";
import { useAnalytics } from "@/lib/analytics-context";

/* -------------------------------------------------------------------------- */
/*                                 Types                                      */
/* -------------------------------------------------------------------------- */
interface Addon {
  id: string;
  name: string;
  price: number;
}

interface Product {
  slug: any;
  product_category_name: any;
  parent_category: any;
  id: string;
  name: string;
  description?: string;
  price?: number;
  sale_price?: number;
  uom_name: string;
  image?: string;
  image_url?: string;
  images?: { imageurl: string | null; label?: string }[];
  category?: string;
  stock?: number;
  rating?: number;
  reviews?: number;
  featured?: boolean;
  quantity?: number;
  isCustom?: boolean;
  product_addons?: Addon[];
}

/* -------------------------------------------------------------------------- */
/*                             Mock Related Products                          */
/* -------------------------------------------------------------------------- */
async function getRandomProductsData(): Promise<any> {
  return { hits: [] };
}

/* -------------------------------------------------------------------------- */
/*                              Razorpay Types                                 */
/* -------------------------------------------------------------------------- */
declare global {
  interface Window {
    Razorpay: any;
  }
}

interface RazorpayOptions {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  order_id: string;
  handler: (response: any) => void;
  prefill: { name: string; email: string; contact: string };
  notes: Record<string, string>;
  theme: { color: string };
  modal: { ondismiss: () => void };
}

/* -------------------------------------------------------------------------- */
/*                              Main Component                                */
/* -------------------------------------------------------------------------- */
export default function ProductSubscribePage() {
  const router = useRouter();
  const params = useParams();
  const { category, productId } = params as {
    category: string;
    productId: string;
  };

  /* ------------------------------- State --------------------------------- */
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedAddon, setSelectedAddon] = useState<Addon | null>(null);
  const [razorpayLoaded, setRazorpayLoaded] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { addProductSubscription } = useProductSubscription();
  const { trackEvent } = useAnalytics();
  const { toast } = useToast();

  const [quantity, setQuantity] = useState(1);
  const [frequency, setFrequency] = useState<"daily" | "weekly" | "custom">(
    "custom"
  );
  const [customDays, setCustomDays] = useState<number[]>([1, 3, 5]); // Mon,Wed,Fri
  const [selectedDates, setSelectedDates] = useState<Date[]>([])
  const [currentMonth, setCurrentMonth] = useState(new Date())
  const [walletBalance, setWalletBalance] = useState<number>(0);
  const [loadingBalance, setLoadingBalance] = useState(false);
  // const [duration, setDuration] = useState<30 | 60 | 90 | 180>(30);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    pincode: "",
  });

  /* ---------------------------- Calculations ------------------------------ */
  const deliveryDates = useMemo(() => {
    if (frequency === "custom") {
      return selectedDates.sort((a, b) => a.getTime() - b.getTime())
    }

    const dates: Date[] = []
    const startDate = new Date()
    startDate.setDate(startDate.getDate() + 1) // Start from tomorrow
    const endDate = new Date(startDate)
    endDate.setMonth(endDate.getMonth() + 2) // 2 months ahead

    if (frequency === "daily") {
      let current = new Date(startDate)
      while (current <= endDate) {
        dates.push(new Date(current))
        current.setDate(current.getDate() + 1)
      }
    } else if (frequency === "weekly") {
      let current = new Date(startDate)
      while (current <= endDate) {
        dates.push(new Date(current))
        current.setDate(current.getDate() + 7)
      }
    }

    return dates
  }, [frequency, selectedDates])

  const calculateDiscount = () => {
    const numDeliveries = deliveryDates.length
    if (numDeliveries >= 50) return 15
    if (numDeliveries >= 30) return 12
    if (numDeliveries >= 15) return 10
    if (numDeliveries >= 7) return 5
    return 0
  }

  /* --------------------------- Load User from localStorage ---------------- */
  useEffect(() => {
    const userJson = localStorage.getItem("user");
    if (!userJson) return;

    try {
      const user = JSON.parse(userJson) as {
        id: number;
        name: string;
        email: string;
        phone: string;
      };

      setFormData((prev) => ({
        ...prev,
        name: user.name ?? prev.name,
        email: user.email ?? prev.email,
        phone: user.phone ?? prev.phone,
      }));
    } catch (e) {
      console.warn("Failed to parse user from localStorage", e);
    }
  }, []);

  /* --------------------------- Load Razorpay Script ---------------------- */
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => setRazorpayLoaded(true);
    script.onerror = () => console.error("Failed to load Razorpay");
    document.body.appendChild(script);

    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);

  /* --------------------------- Fetch Product ----------------------------- */
  useEffect(() => {
    if (!productId || !category) return;

    const fetchProduct = async () => {
      try {
        const res = await fetch(`/api/products/${productId}`);
        if (!res.ok) throw new Error("Product not found");

        const data = await res.json();
        const productData = Array.isArray(data) ? data[0] : data;

        if (!productData) throw new Error("Empty response");

        setProduct(productData);

        if (productData?.product_addons?.length) {
          setSelectedAddon(productData.product_addons[0]);
        }
      } catch (err) {
        console.error(err);
        notFound();
      } finally {
        setLoading(false);
      }
    };

    const fetchRelated = async () => {
      try {
        await getRandomProductsData();
      } catch (e) {
        console.error(e);
      }
    };

    fetchProduct();
    fetchRelated();
  }, [productId, category]);

  /* ------------------------------ Loading UI ----------------------------- */
  if (loading) {
    return (
      <div className="container py-12">
        <div className="mx-auto max-w-5xl">
          <div className="animate-pulse space-y-6">
            <div className="h-8 bg-muted rounded w-64"></div>

            <div className="grid gap-6 lg:grid-cols-3">
              <div className="lg:col-span-1">
                <div className="bg-muted rounded-lg h-96"></div>
              </div>

              <div className="lg:col-span-2 space-y-4">
                <div className="h-32 bg-muted rounded"></div>
                <div className="h-48 bg-muted rounded"></div>
                <div className="h-32 bg-muted rounded"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* --------------------------- Not-found guard --------------------------- */
  if (!product) notFound();

  /* -------------------------- DISPLAY ADDON LOGIC -------------------------- */
  const displayAddon = selectedAddon || {
    price: product.sale_price ?? product.price ?? 0,
    name: product.uom_name ?? "Unit",
  };

  /* -------------------------- PRICE CALCULATIONS -------------------------- */
  const deliveries = deliveryDates.length;
  const discount = calculateDiscount();
  const pricePerUnit = displayAddon.price;
  const subtotal = pricePerUnit * quantity * deliveries;
  const discountAmount = (subtotal * discount) / 100;
  const totalPrice = subtotal - discountAmount;

  const duration =
    deliveryDates.length > 1
      ? Math.ceil((deliveryDates[deliveryDates.length - 1].getTime() - deliveryDates[0].getTime()) / (1000 * 60 * 60 * 24))
      : 0

  /* --------------------------- Create Subscription (API) ------------------- */
  const createProductSubscription = async (paymentId?: string) => {
    const startDate = new Date();
    const endDate = new Date(startDate);
    endDate.setDate(endDate.getDate() + duration);

    const nextDeliveryDate = new Date(startDate);
    nextDeliveryDate.setDate(nextDeliveryDate.getDate() + 1);



    const payload = {
      name: formData.name,                     // product name (used as subscription name)
      plan: {
        id: product.id,
        name: product.name,
        contact: formData.phone,
        price: totalPrice,                   // final price after discount
        duration,
        features: [
          `${frequency} delivery`,
          `Quantity: ${quantity},${displayAddon.name}`,
          `Total deliveries: ${deliveries}`,
          `Discount: ${discount}%`,
        ],
        address: [
          formData.address, formData.city, formData.pincode
        ],
        autoRenew: false,                    // you can add a toggle later
      },
      status: "ACTIVE",
      startDate: startDate.toISOString(),
      endDate: endDate.toISOString(),
      actions: "ACTIVE",                     // same as status, or use "PENDING" if needed
      paymentId,
      orderNo: Math.floor(100000 + Math.random() * 900000).toString(), // optional
      address: `${formData.address}, ${formData.city}, ${formData.pincode}`,
      customer: {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
      },
      // optional: keep for internal tracking
      quantity,
      frequency,
      totalPrice,
    };
    console.log('payload============>', payload)

    const res = await fetch("/api/subscribers", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.error || "Failed to create subscription");
    }

    // Save to context (optional)
    addProductSubscription(payload);

    trackEvent("product_subscribe", {
      product_id: product.id,
      product_name: product.name,
      frequency,
      duration,
      value: totalPrice,
      currency: "INR",
      paymentId,
    });

    return data;
  };

  /* --------------------------- Handle Submit ----------------------------- */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (isSubmitting || (frequency === "custom" && selectedDates.length === 0)) {
      if (frequency === "custom" && selectedDates.length === 0) {
        toast({ title: "No Delivery Dates Selected", description: "Please select at least one delivery date to proceed." });
      }
      return;
    }

    setIsSubmitting(true);

    try {
      // Get user from localStorage
      const userJson = localStorage.getItem("user");
      if (!userJson) {
        toast({ title: "Not logged in", description: "Please log in to continue." });
        const redirectUrl = encodeURIComponent(window.location.pathname + window.location.search);
        router.push(`/login?redirect=${redirectUrl}`);
        return;
      }

      const user = JSON.parse(userJson) as { id: number };

      // Check wallet balance
      const walletRes = await fetch(`/api/wallet?userId=${user.id}`);
      if (!walletRes.ok) {
        throw new Error("Failed to fetch wallet balance");
      }

      const walletData = await walletRes.json();
      const walletBalance = walletData.balance || 0;

      // Minimum balance required: ₹100
      const MIN_BALANCE = 100;

      if (walletBalance < MIN_BALANCE) {
        toast({ title: "Low Wallet Balance", description: `Please add minimum ₹${MIN_BALANCE} to your wallet to proceed.` });
        router.push("/wallet");
        setIsSubmitting(false);
        return;
      }

      // Create subscription
      await createProductSubscription();
      toast({ title: "Subscription Created", description: "Your subscription has been created successfully." });
      router.push("/my-subscriptions");
    } catch (error: any) {
      console.error("Subscription error:", error);
      toast({ title: "Subscription Failed", description: error.message || "Failed to create subscription. Please try again." });
      setIsSubmitting(false);
    }
  };


  const goToPreviousMonth = () => {
    const newMonth = new Date(currentMonth)
    newMonth.setMonth(newMonth.getMonth() - 1)
    setCurrentMonth(newMonth)
  }

  const goToNextMonth = () => {
    const newMonth = new Date(currentMonth)
    newMonth.setMonth(newMonth.getMonth() + 1)
    setCurrentMonth(newMonth)
  }

  // Generate calendar days
  const generateCalendarDays = () => {
    const year = currentMonth.getFullYear()
    const month = currentMonth.getMonth()

    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const startPadding = firstDay.getDay()

    const days: (Date | null)[] = []

    // Add padding for days before the first of the month
    for (let i = 0; i < startPadding; i++) {
      days.push(null)
    }

    // Add all days of the month
    for (let i = 1; i <= lastDay.getDate(); i++) {
      days.push(new Date(year, month, i))
    }

    return days
  }

  const calendarDays = generateCalendarDays()
  const today = new Date()
  today.setHours(0, 0, 0, 0)


  const toggleDate = (date: Date) => {
    const dateStr = date.toISOString().split("T")[0]
    const exists = selectedDates.some((d) => d.toISOString().split("T")[0] === dateStr)

    if (exists) {
      setSelectedDates((prev) => prev.filter((d) => d.toISOString().split("T")[0] !== dateStr))
    } else {
      setSelectedDates((prev) => [...prev, date].sort((a, b) => a.getTime() - b.getTime()))
    }
  }

  const isDateSelected = (date: Date) => {
    const dateStr = date.toISOString().split("T")[0]
    return selectedDates.some((d) => d.toISOString().split("T")[0] === dateStr)
  }

  /* --------------------------------- JSX --------------------------------- */
  return (
    <div className="container py-12">
      <div className="mx-auto max-w-5xl space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Link
            href={`/products/${(product.parent_category?.trim() ? product.parent_category : product.product_category_name)
              .toLowerCase()
              .replace(/\s+/g, '-')
              }/${product.slug}`}>
            <Button variant="ghost" size="sm">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold">
              Subscribe to {product.name}
            </h1>
            <p className="text-muted-foreground mt-2">
              Set up your recurring delivery schedule
            </p>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* ---------- Summary Card ---------- */}
          <div className="lg:col-span-1">
            <Card className="sticky top-6">
              <CardHeader>
                <CardTitle>Subscription Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Image */}
                <div className="aspect-square relative overflow-hidden rounded-lg bg-muted">
                  <Image
                    src={
                      product.image_url ||
                      product.image ||
                      "/placeholder.svg"
                    }
                    alt={product.name}
                    fill
                    className="object-cover"
                  />
                </div>

                {/* Name + UOM */}
                <div>
                  <h3 className="font-semibold">{product.name}</h3>
                  <p className="text-sm text-muted-foreground">
                    {displayAddon.name}
                  </p>
                </div>

                {/* Addon Selector */}
                {product.product_addons && product.product_addons.length > 1 && (
                  <div className="space-y-2">
                    <Label>Pack Size</Label>
                    <RadioGroup
                      value={selectedAddon?.id ?? ""}
                      onValueChange={(id) => {
                        const addon = product.product_addons!.find(
                          (a) => a.id === id
                        );
                        setSelectedAddon(addon ?? null);
                      }}
                    >
                      {product.product_addons.map((addon) => (
                        <div
                          key={addon.id}
                          className="flex items-center space-x-2"
                        >
                          <RadioGroupItem value={addon.id} id={addon.id} />
                          <Label htmlFor={addon.id} className="cursor-pointer">
                            {addon.name} – ₹{addon.price}
                          </Label>
                        </div>
                      ))}
                    </RadioGroup>
                  </div>
                )}

                {/* Delivery Info */}
                <div className="space-y-2 pt-4 border-t text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">
                      Quantity per delivery
                    </span>
                    <span className="font-medium">{quantity}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">
                      Total deliveries
                    </span>
                    <span className="font-medium">{deliveries}</span>
                  </div>
                  {duration > 0 && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Duration</span>
                      <span className="font-medium">{duration} days</span>
                    </div>
                  )}
                </div>

                {/* Pricing */}
                {/* <div className="space-y-2 pt-4 border-t">
                  <div className="flex justify-between text-sm">
                    <span>Subtotal</span>
                    <span>₹{subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm text-green-600">
                    <span>Subscription discount ({discount}%)</span>
                    <span>-₹{discountAmount.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between font-semibold text-lg pt-2 border-t">
                    <span>Total</span>
                    <span>₹{totalPrice.toFixed(2)}</span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    ₹{(totalPrice / deliveries || 0).toFixed(2)} per delivery
                  </p>
                </div> */}

                {/* Selected Dates Preview */}
                {deliveryDates.length > 0 && (
                  <div className="pt-4 border-t">
                    <h4 className="text-sm font-medium mb-2">Selected Delivery Dates</h4>
                    <div className="max-h-32 overflow-y-auto space-y-1">
                      {deliveryDates.slice(0, 5).map((date, i) => (
                        <div key={i} className="text-xs text-muted-foreground flex items-center gap-2">
                          <CalendarIcon className="h-3 w-3" />
                          {date.toLocaleDateString("en-IN", {
                            weekday: "short",
                            day: "numeric",
                            month: "short",
                          })}
                        </div>
                      ))}
                      {deliveryDates.length > 5 && (
                        <p className="text-xs text-muted-foreground">
                          +{deliveryDates.length - 5} more dates
                        </p>
                      )}
                    </div>
                  </div>
                )}

                {/* Benefits */}
                <div className="bg-primary/10 rounded-lg p-3 space-y-2">
                  <div className="flex items-center gap-2 text-sm font-medium">
                    <Package className="h-4 w-4 text-primary" />
                    <span>Benefits</span>
                  </div>
                  <ul className="text-xs text-muted-foreground space-y-1 ml-6">
                    <li>• Save {discount}% on every delivery</li>
                    <li>• Pause or cancel anytime</li>
                    <li>• Priority support</li>
                    <li>• Flexible scheduling</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* ---------- Form ---------- */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* ---- Delivery Schedule ---- */}
              <Card>
                <CardHeader>
                  <CardTitle>Delivery Schedule</CardTitle>
                  <CardDescription>
                    Choose how often you want to receive this product
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Quantity */}
                  <div className="space-y-2">
                    <Label>Quantity per Delivery</Label>
                    <div className="flex items-center gap-3">
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        onClick={() =>
                          setQuantity((q) => Math.max(1, q - 1))
                        }
                      >
                        -
                      </Button>
                      <span className="w-12 text-center font-semibold">
                        {quantity}
                      </span>
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        onClick={() => setQuantity((q) => q + 1)}
                      >
                        +
                      </Button>
                    </div>
                  </div>

                  {/* Frequency */}
                  <div className="space-y-3">
                    <Label>Delivery Frequency</Label>
                    <RadioGroup
                      value={frequency}
                      onValueChange={(
                        v: "daily" | "weekly" | "custom"
                      ) => setFrequency(v)}
                    >
                      {[
                        {
                          value: "daily",
                          title: "Daily",
                          desc: "Delivered every day for 2 months",
                        },
                        {
                          value: "weekly",
                          title: "Weekly",
                          desc: "Delivered once a week for 2 months",
                        },
                        {
                          value: "custom",
                          title: "Select Specific Dates",
                          desc: "Choose exact dates from the calendar",
                        },
                      ].map((opt) => (
                        <div
                          key={opt.value}
                          className="flex items-center space-x-2 rounded-lg border p-4"
                        >
                          <RadioGroupItem
                            value={opt.value}
                            id={opt.value}
                          />
                          <Label
                            htmlFor={opt.value}
                            className="flex-1 cursor-pointer"
                          >
                            <div className="font-medium">{opt.title}</div>
                            <div className="text-sm text-muted-foreground">
                              {opt.desc}
                            </div>
                          </Label>
                        </div>
                      ))}
                    </RadioGroup>
                  </div>
                  {frequency === "custom" && (
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <Label>Select Delivery Dates</Label>
                        <div className="flex items-center gap-2">
                          <Button
                            type="button"
                            variant="outline"
                            size="icon"
                            onClick={goToPreviousMonth}
                            className="h-8 w-8 bg-transparent"
                          >
                            <ChevronLeft className="h-4 w-4" />
                          </Button>
                          <span className="text-sm font-medium min-w-[120px] text-center">
                            {currentMonth.toLocaleDateString("en-IN", { month: "long", year: "numeric" })}
                          </span>
                          <Button
                            type="button"
                            variant="outline"
                            size="icon"
                            onClick={goToNextMonth}
                            className="h-8 w-8 bg-transparent"
                          >
                            <ChevronRight className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>

                      <div className="border rounded-lg p-4">
                        {/* Weekday headers */}
                        <div className="grid grid-cols-7 gap-1 mb-2">
                          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
                            <div key={day} className="text-center text-xs font-medium text-muted-foreground py-2">
                              {day}
                            </div>
                          ))}
                        </div>

                        {/* Calendar days */}
                        <div className="grid grid-cols-7 gap-1">
                          {calendarDays.map((date, index) => {
                            if (!date) {
                              return <div key={`empty-${index}`} className="aspect-square" />
                            }

                            const isPast = date < today
                            const isSelected = isDateSelected(date)
                            const isToday = date.toDateString() === today.toDateString()

                            return (
                              <button
                                key={date.toISOString()}
                                type="button"
                                disabled={isPast}
                                onClick={() => toggleDate(date)}
                                className={`
                                  aspect-square flex items-center justify-center text-sm rounded-lg transition-colors
                                  ${isPast ? "text-muted-foreground/40 cursor-not-allowed" : "hover:bg-muted cursor-pointer"}
                                  ${isSelected ? "bg-primary text-primary-foreground hover:bg-primary/90" : ""}
                                  ${isToday && !isSelected ? "border-2 border-primary" : ""}
                                `}
                              >
                                {date.getDate()}
                              </button>
                            )
                          })}
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">
                          {selectedDates.length} dates selected
                        </span>
                        {selectedDates.length > 0 && (
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={() => setSelectedDates([])}
                          >
                            Clear all
                          </Button>
                        )}
                      </div>

                      {selectedDates.length === 0 && (
                        <p className="text-sm text-destructive">Please select at least one delivery date</p>
                      )}
                    </div>
                  )}

                  {/* Duration */}
                  <div className="rounded-lg border p-4 bg-muted/50">
                    <h4 className="font-medium mb-2">Volume Discounts</h4>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-sm">
                      <div className={`p-2 rounded text-center ${deliveries >= 7 && deliveries < 15 ? "bg-green-100 text-green-800" : ""}`}>
                        <div className="font-semibold">5%</div>
                        <div className="text-xs text-muted-foreground">7+ deliveries</div>
                      </div>
                      <div className={`p-2 rounded text-center ${deliveries >= 15 && deliveries < 30 ? "bg-green-100 text-green-800" : ""}`}>
                        <div className="font-semibold">10%</div>
                        <div className="text-xs text-muted-foreground">15+ deliveries</div>
                      </div>
                      <div className={`p-2 rounded text-center ${deliveries >= 30 && deliveries < 50 ? "bg-green-100 text-green-800" : ""}`}>
                        <div className="font-semibold">12%</div>
                        <div className="text-xs text-muted-foreground">30+ deliveries</div>
                      </div>
                      <div className={`p-2 rounded text-center ${deliveries >= 50 ? "bg-green-100 text-green-800" : ""}`}>
                        <div className="font-semibold">15%</div>
                        <div className="text-xs text-muted-foreground">50+ deliveries</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* ---- Delivery Information ---- */}
              <Card>
                <CardHeader>
                  <CardTitle>Delivery Information</CardTitle>
                  <CardDescription>
                    Where should we deliver your subscription?
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name *</Label>
                      <Input
                        id="name"
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={(e) =>
                          setFormData((f) => ({
                            ...f,
                            name: e.target.value,
                          }))
                        }
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number *</Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="+91 98765 43210"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData((f) => ({
                            ...f,
                            phone: e.target.value,
                          }))
                        }
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData((f) => ({
                          ...f,
                          email: e.target.value,
                        }))
                      }
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="address">Delivery Address *</Label>
                    <Input
                      id="address"
                      placeholder="Street address"
                      value={formData.address}
                      onChange={(e) =>
                        setFormData((f) => ({
                          ...f,
                          address: e.target.value,
                        }))
                      }
                      required
                    />
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="city">City *</Label>
                      <Input
                        id="city"
                        placeholder="Mumbai"
                        value={formData.city}
                        onChange={(e) =>
                          setFormData((f) => ({
                            ...f,
                            city: e.target.value,
                          }))
                        }
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="pincode">Pincode *</Label>
                      <Input
                        id="pincode"
                        placeholder="400001"
                        value={formData.pincode}
                        onChange={(e) =>
                          setFormData((f) => ({
                            ...f,
                            pincode: e.target.value,
                          }))
                        }
                        required
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* ---- Payment Method ----
              <Card>
                <CardHeader>
                  <CardTitle>Payment Method</CardTitle>
                  <CardDescription>
                    Choose your preferred payment method
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <RadioGroup
                    value={paymentMethod}
                    onValueChange={(
                      v: "upi" | "card" | "cod"
                    ) => setPaymentMethod(v)}
                  >
                    {[
                      { value: "upi", label: "UPI Payment" },
                      { value: "card", label: "Credit/Debit Card" },
                      { value: "cod", label: "Cash on Delivery" },
                    ].map((opt) => (
                      <div
                        key={opt.value}
                        className="flex items-center space-x-2 rounded-lg border p-4"
                      >
                        <RadioGroupItem
                          value={opt.value}
                          id={opt.value}
                        />
                        <Label
                          htmlFor={opt.value}
                          className="flex-1 cursor-pointer"
                        >
                          {opt.label}
                        </Label>
                      </div>
                    ))}
                  </RadioGroup>
                </CardContent>
              </Card> */}

              {/* ---- Submit ---- */}
              <Button
                type="submit"
                size="lg"
                className="w-full"
                disabled={
                  isSubmitting ||
                  (frequency === "custom" && customDays.length === 0)
                }
              >
                <Calendar className="h-5 w-5 mr-2" />
                Start Subscription
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
