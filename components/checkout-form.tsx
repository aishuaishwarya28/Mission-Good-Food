
"use client"

import type React from "react"
import { v4 as uuid } from 'uuid';
import { useState, useEffect } from "react"
import { useCart } from "@/lib/cart-context"
import { useAuth } from "@/lib/auth-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { useRouter } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import type { GatedCommunity } from "@/lib/gated-communities"
import { CommunitySelector } from "@/components/community-selector"
import { Sparkles, ArrowRight, Smartphone, CreditCard, Banknote } from "lucide-react"
import axios from "axios"
import { LoginForm } from "@/components/login-form"
import { sendFbConversion } from "@/lib/facebook";


// Razorpay types
declare global {
  interface Window {
    Razorpay: any
  }
}

// Loading Spinner Component
const LoadingSpinner: React.FC = () => (
  <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
    <div className="flex flex-col items-center gap-4">
      <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent"></div>
      <p className="text-white text-lg font-medium">Loading...</p>
    </div>
  </div>
)

export function CheckoutForm() {
  const { cart, getCartTotal, clearCart } = useCart()
  const { user, isAuthenticated, login } = useAuth()
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [step, setStep] = useState(1)
  const [mobileNumber, setMobileNumber] = useState("")
  const [selectedCommunity, setSelectedCommunity] = useState<GatedCommunity | null>(null)
  const [isManualAddress, setIsManualAddress] = useState(false)
  const [paymentMethod, setPaymentMethod] = useState<"upi" | "card" | "cod">("card")
  const [selectedUpiProvider, setSelectedUpiProvider] = useState<string>("")
  const [razorpayLoaded, setRazorpayLoaded] = useState(false)
  const [allCartData, setAllCartData] = useState<any>()

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    flatNumber: "",
    block: "",
    landmark: "",
    manualAddress: "",
    pincode: "",
  })



  const [errors, setErrors] = useState<Record<string, string>>({})

  useEffect(() => {
    if (cart.length === 0) {
      router.push("/cart")
    }
  }, [cart, router])

  useEffect(() => {
    if (isAuthenticated && user) {
      setFormData((prev) => ({
        ...prev,
        name: user.name || "",
        email: user.email || "",
        phone: user.phone,
      }))
      setMobileNumber(user.phone)
      setStep(2)
    }
  }, [isAuthenticated, user])

  useEffect(() => {
    if (selectedCommunity && !isManualAddress) {
      setFormData((prev) => ({ ...prev, pincode: selectedCommunity.pincode }))
    }
  }, [selectedCommunity, isManualAddress])

  useEffect(() => {
    const script = document.createElement("script")
    script.src = "https://checkout.razorpay.com/v1/checkout.js"
    script.onload = () => setRazorpayLoaded(true)
    script.onerror = () => console.error("Failed to load Razorpay script")
    document.body.appendChild(script)
  }, [])

  const subtotal = getCartTotal()
  const deliveryFee = subtotal >= 500 ? 0 : 40
  const total = subtotal + deliveryFee

  const validateForm = () => {
    const newErrors: Record<string, string> = {}
    if (!formData.name.trim()) newErrors.name = "Name is required"
    if (!formData.email.trim()) {
      newErrors.email = "Email is required"
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Invalid email address"
    }
    if (isManualAddress) {
      if (!formData.manualAddress.trim()) newErrors.manualAddress = "Address is required"
    } else {
      if (!selectedCommunity) newErrors.community = "Please select a gated community or enter address manually"
      if (!formData.flatNumber.trim()) newErrors.flatNumber = "Flat/House number is required"
    }
    if (!formData.pincode.trim()) {
      newErrors.pincode = "Pincode is required"
    } else if (!/^\d{6}$/.test(formData.pincode)) {
      newErrors.pincode = "Pincode must be 6 digits"
    }
    if (paymentMethod === "upi" && !selectedUpiProvider) {
      newErrors.payment = "Please select a UPI provider"
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateForm()) return
    setIsSubmitting(true)

    const completeAddress = isManualAddress
      ? formData.manualAddress
      : `${formData.flatNumber}${formData.block ? `, Block ${formData.block}` : ""}, ${selectedCommunity?.name}, ${selectedCommunity?.area}${formData.landmark ? `, Near ${formData.landmark}` : ""}`

    const addressObj = {
      address1: isManualAddress ? formData.manualAddress : formData.flatNumber,
      address2: isManualAddress ? "" : `${selectedCommunity?.name}${formData.block ? `, Block ${formData.block}` : ""}${formData.landmark ? `, Near ${formData.landmark}` : ""}`,
      postal_code: formData.pincode,
      phone: formData.phone,
      city: "Hyderabad",
      country: "India",
      region: "Telangana",
      name: formData.name,
      email: formData.email,
    }

    const order = {
      userId: user?.id,
      checkout: {
        orderNo: Math.floor(100000 + Math.random() * 900000).toString(),
        orderId: uuid().replace(/-/g, '').toUpperCase(),
        customerCode: formData.phone,
        customerName: formData.name,
        customer: {
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
        },
        billing_address: addressObj,
        shipping_address: addressObj,
        items: cart.map((item) => ({
          product_title: item.product.name,
          sku: item.product.value,
          unit_price: item.product.sale_price.toString(),
          tax_rate: "18",
          total_discount: "0",
          line_price: (item.product.sale_price * item.quantity).toString(),
          quantity: item.quantity,
        })),
        order_summary: {
          subtotal,
          deliveryFee,
          tax_amount: 0,
          grand_total: total,
        },
      },
      customerInfo: {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        address: completeAddress,
        city: "Hyderabad",
        pincode: formData.pincode,
        gatedCommunity: selectedCommunity?.name,
      },
      paymentMethod,
      paymentDetails: undefined as any,
      orderDate: new Date().toISOString(),
      status: "pending" as "pending" | "confirmed",
      estimatedDelivery: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
      trackingUpdates: [
        {
          status: "Order Placed",
          message: "Your order has been received and is being processed",
          timestamp: new Date().toISOString(),
        },
      ],
    }

    if (paymentMethod === "cod") {
      try {
        const cwResponse = await fetch(`/api/createOrderIncw`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ orderData: order }),
        })
        const cwData = await cwResponse.json()
        if (cwData.message !== "Order created successfully") {
          throw new Error(cwData.error || "Failed to create order in CW")
        }
        const cwOrderNo = cwData.data.documentNo

        const orderResponse = await fetch(`/api/order`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ orderData: order, cwOrderNo }),
        })
        const orderData = await orderResponse.json()
        if (orderData.message === "Order created successfully") {

   // ---------- 3. FIRE FACEBOOK PURCHASE ----------
      const fbEventData = {
      value: total,
      currency: "INR",
      order_id: cwOrderNo,
      contents: cart.map((i) => ({
        id:  i.product.value,
        quantity: i.quantity,
        // item_price: i.unit_price,
      })),
    };

        // Grab _fbp / _fbc from cookies (next-cookies or document.cookie)
    const getCookie = (name: string) =>
      document.cookie
        .split("; ")
        .find((row) => row.startsWith(`${name}=`))
        ?.split("=")[1];

    await sendFbConversion("Purchase", fbEventData, {
      fbp: getCookie("_fbp") ?? undefined,
      fbc: getCookie("_fbc") ?? undefined,
    });
          router.push(`/success?orderid=${cwOrderNo}`)
        } else {
          throw new Error(orderData.error || "Failed to store order locally")
        }
      } catch (error) {
        console.error("Error creating order:", error)
        alert("Failed to create order. Please try again.")
      } finally {
        setIsSubmitting(false)
      }
      return
    }

    if (!razorpayLoaded) {
      alert("Payment gateway is loading. Please try again.")
      setIsSubmitting(false)
      return
    }

    try {
      const response = await fetch("/api/razorpay", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: total,
          currency: "INR",
          receipt: order.checkout.orderNo,
        }),
      })

      if (!response.ok) {
        throw new Error("Failed to create payment order")
      }

      const orderData = await response.json()
      const razorpayKey = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID

      const options: any = {
        key: razorpayKey,
        amount: total * 100,
        currency: "INR",
        name: "Mission Good Food",
        description: "Order Payment",
        image: "/logo.png",
        order_id: orderData.id,
        handler: async function (response: any) {
          try {
            const verifyResp = await fetch("/api/razorpay/verify", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ payment_id: response.razorpay_payment_id, expected_method: paymentMethod }),
            })

            const verifyData = await verifyResp.json()

            order.paymentDetails = {
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_order_id: response.razorpay_order_id,
              razorpay_signature: response.razorpay_signature,
              verifiedMethod: verifyData.method,
              verified: verifyData.ok,
            }

            order.status = verifyData.ok ? "confirmed" : "pending"

            const cwResponse = await fetch(`/api/createOrderIncw`, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ orderData: order }),
            })
            const cwData = await cwResponse.json()

            if (cwData.message !== "Order created successfully") {
              throw new Error(cwData.error || "Failed to create order in CW")
            }

            const cwOrderNo = cwData.data.documentNo

            const res = await fetch(`/api/order`, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ orderData: order, cwOrderNo }),
            })
            const data = await res.json()

            if (data.message === "Order created successfully") {
              router.push(`/success?orderid=${cwOrderNo}`)
            } else {
              throw new Error(data.error || "Failed to create order")
            }
          } catch (error) {
            console.error("Error in createOrderIncw API call:", error)
            alert("Payment was successful but order creation failed. Please contact support.")
          } finally {
            setIsSubmitting(false)
          }
        },
        prefill: {
          name: formData.name,
          email: formData.email,
          contact: formData.phone,
        },
        notes: {
          address: completeAddress,
        },
        theme: {
          color: "#10b981",
        },
        modal: {
          ondismiss: function () {
            setIsSubmitting(false)
          },
        },
      }

      if (paymentMethod === "upi") {
        options.method = "upi"
        options.display = {
          blocks: {
            upi: {
              name: "UPI",
              instruments: [{ method: "upi", type: "upi" }],
            },
          },
          preferences: { show_default_blocks: false },
        }
      } else if (paymentMethod === "card") {
        options.method = "card"
        options.display = {
          blocks: {
            card: {
              name: "Card",
              instruments: [{ method: "card", type: "card" }],
            },
          },
          preferences: { show_default_blocks: false },
        }
      }

      try {
        console.log("[razorpay] checkout options:", options)
      } catch (e) {
        /* ignore logging errors */
      }

      const rzp = new window.Razorpay(options)
      rzp.open()

      try {
        const autoSelectMethod = (method: string) => {
          const label = method === "upi" ? "upi" : method === "card" ? "card" : method
          const deadline = Date.now() + 8000
          const interval = setInterval(() => {
            try {
              const candidates = Array.from(document.querySelectorAll("button, a, div, span, li, input")) as HTMLElement[]
              const el = candidates.find((el) => {
                const text = (el.textContent || "").toLowerCase()
                const aria = ((el.getAttribute && el.getAttribute("aria-label")) || "").toLowerCase()
                const title = ((el.getAttribute && el.getAttribute("title")) || "").toLowerCase()
                const dataMethod = ((el.getAttribute && (el.getAttribute("data-method") || el.getAttribute("data-payment-method"))) || "").toLowerCase()
                const value = ((el.getAttribute && el.getAttribute("value")) || "").toLowerCase()
                return (
                  dataMethod.includes(label) ||
                  aria.includes(label) ||
                  title.includes(label) ||
                  value.includes(label) ||
                  text.includes(label)
                )
              })

              if (el) {
                if (el.tagName.toLowerCase() === "input") {
                  try {
                    (el as HTMLInputElement).checked = true
                    const ev = new Event("change", { bubbles: true })
                    el.dispatchEvent(ev)
                    clearInterval(interval)
                    return
                  } catch (e) { }
                }
                try {
                  el.click()
                  clearInterval(interval)
                  return
                } catch (e) { }
              }
            } catch (e) { }

            if (Date.now() > deadline) {
              clearInterval(interval)
            }
          }, 300)
        }

        if (paymentMethod === "upi" || paymentMethod === "card") {
          setTimeout(() => autoSelectMethod(paymentMethod), 300)
        }
      } catch (e) { }
    } catch (error) {
      console.error("Payment initialization failed:", error)
      alert("Failed to initialize payment. Please try again.")
      setIsSubmitting(false)
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }))
    }
  }

  if (cart.length === 0) return null

  if (isSubmitting || (paymentMethod !== "cod" && !razorpayLoaded)) {
    return <LoadingSpinner />
  }

  if (step === 1) {
    return (
      // <main className="flex-1 py-8 lg:py-12">
      //   <div className="container mx-auto px-4 py-8">
      //     <LoginForm />
      //   </div>
      // </main>

      <main className="flex-1 py-8 lg:py-12">
      <div className="container mx-auto px-4 py-8">
        {/* NEW PROP */}
        <LoginForm isQuickCheckout />
      </div>
    </main>
    )
  }

  return (
    <main className="flex-1 py-8 lg:py-12">
      <div className="px-4">
        <h1 className="text-2xl lg:text-3xl font-bold mb-6 lg:mb-8">Complete Your Order</h1>
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
            <div className="lg:col-span-2 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Customer Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="phone">Mobile Number</Label>
                    <Input id="phone" name="phone" value={formData.phone} disabled className="bg-muted" />
                    <p className="text-xs text-muted-foreground">Verified ✓</p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">
                        Full Name <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Enter your full name"
                        className={errors.name ? "border-destructive" : ""}
                      />
                      {errors.name && <p className="text-sm text-red-500">{errors.name}</p>}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">
                        Email Address <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="your.email@example.com"
                        className={errors.email ? "border-destructive" : ""}
                      />
                      {errors.email && <p className="text-sm text-red-500">{errors.email}</p>}
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Delivery Address</CardTitle>
                  <p className="text-sm text-muted-foreground">Delivering to Hyderabad, India</p>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="manual-address"
                      checked={isManualAddress}
                      onCheckedChange={(checked) => {
                        setIsManualAddress(checked as boolean)
                        setErrors((prev) => ({ ...prev, community: "", manualAddress: "" }))
                      }}
                    />
                    <Label htmlFor="manual-address" className="text-sm font-normal cursor-pointer">
                      Enter address manually (not in a gated community)
                    </Label>
                  </div>
                  {!isManualAddress ? (
                    <>
                      <div className="space-y-2">
                        <Label htmlFor="community">
                          Gated Community <span className="text-destructive">*</span>
                        </Label>
                        <CommunitySelector
                          selectedCommunity={selectedCommunity}
                          onSelect={(community) => {
                            setSelectedCommunity(community)
                            setErrors((prev) => ({ ...prev, community: "" }))
                          }}
                          error={errors.community}
                        />
                        {errors.community && <p className="text-sm text-red-500">{errors.community}</p>}
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="flatNumber">
                            Flat/House Number <span className="text-destructive">*</span>
                          </Label>
                          <Input
                            id="flatNumber"
                            name="flatNumber"
                            value={formData.flatNumber}
                            onChange={handleInputChange}
                            placeholder="e.g., A-101, Villa 23"
                            className={errors.flatNumber ? "border-destructive" : ""}
                          />
                          {errors.flatNumber && <p className="text-sm text-red-500">{errors.flatNumber}</p>}
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="block">Block/Tower (Optional)</Label>
                          <Input
                            id="block"
                            name="block"
                            value={formData.block}
                            onChange={handleInputChange}
                            placeholder="e.g., Tower A, Block 3"
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="landmark">Landmark (Optional)</Label>
                        <Input
                          id="landmark"
                          name="landmark"
                          value={formData.landmark}
                          onChange={handleInputChange}
                          placeholder="e.g., Near main gate, Behind clubhouse"
                        />
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="space-y-2">
                        <Label htmlFor="manualAddress">
                          Complete Address <span className="text-destructive">*</span>
                        </Label>
                        <Textarea
                          id="manualAddress"
                          name="manualAddress"
                          value={formData.manualAddress}
                          onChange={handleInputChange}
                          placeholder="House/Flat No., Building Name, Street, Area, Landmark"
                          rows={4}
                          className={errors.manualAddress ? "border-destructive" : ""}
                        />
                        {errors.manualAddress && <p className="text-sm text-red-500">{errors.manualAddress}</p>}
                      </div>
                    </>
                  )}
                  <div className="space-y-2">
                    <Label htmlFor="pincode">
                      Pincode <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="pincode"
                      name="pincode"
                      value={formData.pincode}
                      onChange={handleInputChange}
                      placeholder="6-digit pincode"
                      className={errors.pincode ? "border-destructive" : ""}
                      disabled={!isManualAddress && !!selectedCommunity}
                    />
                    {errors.pincode && <p className="text-sm">{errors.pincode}</p>}
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Payment Method</CardTitle>
                  <p className="text-sm text-muted-foreground">Choose your preferred payment option</p>
                </CardHeader>
                <CardContent className="space-y-4">
                  <RadioGroup value={paymentMethod} onValueChange={(value: any) => setPaymentMethod(value)}>
                    <div className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-accent/50 transition-colors cursor-pointer">
                      <RadioGroupItem value="card" id="card" />
                      <Label htmlFor="card" className="flex items-center gap-2 cursor-pointer flex-1">
                        <CreditCard className="h-5 w-5 text-primary" />
                        <span className="font-medium">UPI/Credit Debit Card or Net Banking</span>
                      </Label>
                    </div>
                    <div className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-accent/50 transition-colors cursor-pointer">
                      <RadioGroupItem value="cod" id="cod" />
                      <Label htmlFor="cod" className="flex items-center gap-2 cursor-pointer flex-1">
                        <Banknote className="h-5 w-5 text-primary" />
                        <span className="font-medium">Cash on Delivery</span>
                      </Label>
                    </div>
                  </RadioGroup>
                  {paymentMethod === "card" && (
                    <div className="p-4 bg-muted/50 rounded-lg border">
                      <p className="text-sm text-muted-foreground">
                        You will be redirected to Razorpay secure payment gateway to complete your payment after placing the order.
                      </p>
                    </div>
                  )}
                  {paymentMethod === "cod" && (
                    <div className="p-4 bg-muted/50 rounded-lg border">
                      <p className="text-sm text-muted-foreground">
                        Pay with cash when your order is delivered. Please keep exact change handy.
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
            <div className="lg:col-span-1">
              <Card className="sticky top-20">
                <CardHeader>
                  <CardTitle>Order Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3 max-h-64 overflow-y-auto">
                    {cart.map((item) => (
                      <div key={item.product.id} className="flex gap-3">
                        <div className="w-16 h-16 relative rounded-lg overflow-hidden bg-muted shrink-0">
                          <Image
                            src={item.product.image_url || "/placeholder.svg"}
                            alt={item.product.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="text-sm font-medium line-clamp-1">{item.product.name}</h4>
                          <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <Separator />
                  <div className="space-y-2">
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
                  </div>
                  <Separator />
                  <div className="flex justify-between">
                    <span className="font-bold text-lg">Total</span>
                    <span className="font-bold text-lg text-primary">₹{total}</span>
                  </div>
                  <Button type="submit" className="w-full" size="lg" disabled={isSubmitting || (paymentMethod !== "cod" && !razorpayLoaded)}>
                    {isSubmitting ? "Processing..." : paymentMethod === "cod" ? "Place Order" : "Pay Now"}
                  </Button>
                  <Button asChild variant="outline" className="w-full bg-transparent" type="button">
                    <Link href="/cart">Back to Cart</Link>
                  </Button>
                  <p className="text-xs text-muted-foreground text-center text-pretty">
                    By placing your order, you agree to our terms and conditions.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </form>
      </div>
    </main>
  )
}
