


"use client"

import React, { useState, useEffect } from "react"
import { useRouter, useParams } from "next/navigation"
import { useSubscription } from "@/lib/subscription-context"
import { useAnalytics } from "@/lib/analytics-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Checkbox } from "@/components/ui/checkbox"
import { ArrowLeft, Check } from "lucide-react"
import Link from "next/link"

// Extend Razorpay type
declare global {
  interface Window {
    Razorpay: any
  }
}

interface RazorpayOptions {
  key: string
  amount: number
  currency: string
  name: string
  description: string
  order_id: string
  handler: (response: any) => void
  prefill: { name: string; email: string; contact: string }
  notes: Record<string, string>
  theme: { color: string }
  modal: { ondismiss: () => void }
}

export default function SubscriptionCheckoutPage() {
  const router = useRouter()
  const params = useParams()
  const { getPlanById } = useSubscription()
  const { trackEvent } = useAnalytics()
  const [razorpayLoaded, setRazorpayLoaded] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const [plan, setPlan] = useState<ReturnType<typeof getPlanById>>()
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    pincode: "",
  })
  const [paymentMethod, setPaymentMethod] = useState<"upi" | "card" | "cod">("upi")
  const [autoRenew, setAutoRenew] = useState(true)

  // Load plan
  useEffect(() => {
    const foundPlan = getPlanById(params.id as string)
    if (foundPlan) {
      setPlan(foundPlan)
    } else {
      router.push("/subscriptions")
    }
  }, [params.id, getPlanById, router])

  // Load Razorpay script
  useEffect(() => {
    const script = document.createElement("script")
    script.src = "https://checkout.razorpay.com/v1/checkout.js"
    script.onload = () => setRazorpayLoaded(true)
    script.onerror = () => console.error("Failed to load Razorpay")
    document.body.appendChild(script)

    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script)
      }
    }
  }, [])

  // Helper: Create subscriber via API
  const createSubscriber = async (paymentId?: string) => {
  
    const completeAddress = `${formData.address}, ${formData.city}, ${formData.pincode}`
    const orderNo = Math.floor(100000 + Math.random() * 900000).toString()

    const payload = {
      name: formData.name,
      plan: {
        id: plan?.id,
        name: plan?.name,
        price: plan?.price,
        duration: plan?.duration,
        features: plan?.features,
        autoRenew,
      },
      status: "ACTIVE",
      startDate: new Date().toISOString(),
      endDate: null,
      actions: "ACTIVE",
      paymentId,
      orderNo,
      address: completeAddress,
    }

   

    const res = await fetch("/api/subscribers", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    })

    const data = await res.json()
  

    if (!res.ok) {
      throw new Error(data.error || "Failed to create subscription")
    }

    trackEvent("subscription_created", {
      plan: plan?.name,
      price: plan?.price,
      method: paymentMethod,
      autoRenew,
      paymentId,
    })

    return data
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!plan || isSubmitting) return
    setIsSubmitting(true)

    const completeAddress = `${formData.address}, ${formData.city}, ${formData.pincode}`
    const orderNo = Math.floor(100000 + Math.random() * 900000).toString()

    try {
      // COD: Create subscriber immediately
      if (paymentMethod === "cod") {
        await createSubscriber()
        alert("Order placed successfully! We'll contact you soon.")
        router.push("/my-subscriptions")
        return
      }

      // Razorpay: Create order
      if (!razorpayLoaded) {
        alert("Payment gateway loading. Please wait.")
        setIsSubmitting(false)
        return
      }

      const razorpayRes = await fetch("/api/razorpay", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: plan.price,
          currency: "INR",
          receipt: orderNo,
        }),
      })

      if (!razorpayRes.ok) throw new Error("Failed to create payment order")
      const razorpayOrder = await razorpayRes.json()

      const options: RazorpayOptions = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID!,
        amount: plan.price * 100,
        currency: "INR",
        name: "Mission Good Food",
        description: `${plan.name} – ${plan.duration} Subscription`,
        order_id: razorpayOrder.id,
        handler: async (response) => {
          try {
            // Verify payment
            const verifyRes = await fetch("/api/razorpay/verify", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                payment_id: response.razorpay_payment_id,
                razorpay_order_id: response.razorpay_order_id,
                razorpay_signature: response.razorpay_signature,
              }),
            })


            const verifyData = await verifyRes.json()
            // if (!verifyRes.ok || !verifyData.success) {
            //   throw new Error(verifyData.error || "Payment verification failed")
            // }
          

            // Create subscriber
            await createSubscriber(response.razorpay_payment_id)

            // Success
            router.push("/my-subscriptions")
          } catch (err: any) {
            console.error("Post-payment error:", err)
            alert("Payment succeeded but subscription failed. Contact support.")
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
          plan: plan.name,
          autoRenew: autoRenew.toString(),
        },
        theme: { color: "#10b981" },
        modal: {
          ondismiss: () => {
            console.warn("Payment dismissed")
            setIsSubmitting(false)
          },
        },
      }

      const rzp = new window.Razorpay(options)
      rzp.open()
    } catch (error: any) {
      console.error("Checkout error:", error)
      alert(error.message || "Something went wrong.")
      setIsSubmitting(false)
    }
  }

  if (!plan) return <div className="container py-12">Loading...</div>

  const getDurationLabel = (d: string) => d.charAt(0).toUpperCase() + d.slice(1)

  return (
    <div className="container py-12">
      <div className="mx-auto max-w-4xl space-y-6">
        <div className="flex items-center gap-4">
          <Link href="/subscriptions">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold">Complete Your Subscription</h1>
            <p className="text-muted-foreground mt-2">Fill in your details to start your subscription</p>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card className="sticky top-6">
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="font-semibold">{plan.name}</div>
                  <div className="text-sm text-muted-foreground">
                    {getDurationLabel(plan.duration)} Subscription
                  </div>
                </div>

                <div className="space-y-2 pt-4 border-t">
                  {plan.features.map((feature, i) => (
                    <div key={i} className="flex items-start gap-2 text-sm">
                      <Check className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-4 border-t space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Subtotal</span>
                    <span>₹{plan.price}</span>
                  </div>
                  <div className="flex justify-between font-semibold text-lg">
                    <span>Total</span>
                    <span>₹{plan.price}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Checkout Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Customer Information</CardTitle>
                  <CardDescription>Enter your details for subscription delivery</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name *</Label>
                      <Input
                        id="name"
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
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
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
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
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="address">Delivery Address *</Label>
                    <Input
                      id="address"
                      placeholder="Flat, House no., Building"
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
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
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="pincode">Pincode *</Label>
                      <Input
                        id="pincode"
                        placeholder="400001"
                        value={formData.pincode}
                        onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                        required
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Payment Method</CardTitle>
                  <CardDescription>Choose your preferred payment method</CardDescription>
                </CardHeader>
                <CardContent>
                  <RadioGroup value={paymentMethod} onValueChange={(v) => setPaymentMethod(v as any)}>
                    <div className="flex items-center space-x-2 rounded-lg border p-4">
                      <RadioGroupItem value="upi" id="upi" />
                      <Label htmlFor="upi" className="flex-1 cursor-pointer">UPI Payment</Label>
                    </div>
                    <div className="flex items-center space-x-2 rounded-lg border p-4">
                      <RadioGroupItem value="card" id="card" />
                      <Label htmlFor="card" className="flex-1 cursor-pointer">Credit/Debit Card</Label>
                    </div>
                    <div className="flex items-center space-x-2 rounded-lg border p-4">
                      <RadioGroupItem value="cod" id="cod" />
                      <Label htmlFor="cod" className="flex-1 cursor-pointer">Cash on Delivery</Label>
                    </div>
                  </RadioGroup>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-start space-x-3">
                    <Checkbox
                      id="autoRenew"
                      checked={autoRenew}
                      onCheckedChange={(c) => setAutoRenew(c as boolean)}
                    />
                    <div className="space-y-1">
                      <Label htmlFor="autoRenew" className="cursor-pointer font-medium">
                        Enable Auto-Renewal
                      </Label>
                      <p className="text-sm text-muted-foreground">
                        Automatically renew your subscription. Cancel anytime.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
                {isSubmitting
                  ? paymentMethod === "cod"
                    ? "Placing Order..."
                    : "Opening Payment..."
                  : "Complete Subscription"}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
