"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { CheckCircle2, Package, MapPin, Phone, Mail } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import type { Order } from "@/lib/types"
import { useRouter } from "next/navigation"

export function OrderSuccessContent() {
  const [order, setOrder] = useState<Order | null>(null)
  const router = useRouter()

  useEffect(() => {
    const lastOrder = localStorage.getItem("lastOrder")
    if (lastOrder) {
      setOrder(JSON.parse(lastOrder))
    } else {
      router.push("/")
    }
  }, [router])

  if (!order) {
    return null
  }

  const orderDate = new Date(order.orderDate).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  })

  const deliveryFee = order.total - order.items.reduce((sum, item) => sum + item.product.price * item.quantity, 0)

  return (
    <main className="flex-1 py-8 lg:py-12">
      <div className="container px-4">
        <div className="max-w-3xl mx-auto">
          {/* Success Message */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 lg:w-20 lg:h-20 rounded-full bg-accent/10 text-accent mb-4">
              <CheckCircle2 className="h-8 w-8 lg:h-10 lg:w-10" />
            </div>
            <h1 className="text-2xl lg:text-3xl font-bold mb-2">Order Placed Successfully!</h1>
            <p className="text-muted-foreground text-pretty">
              Thank you for your order. We'll send you a confirmation email shortly.
            </p>
          </div>

          {/* Order Details */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="flex items-center justify-between flex-wrap gap-2">
                <span>Order Details</span>
                <span className="text-base font-normal text-muted-foreground">#{order.id}</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Package className="h-4 w-4" />
                <span>Order placed on {orderDate}</span>
              </div>

              <Separator />

              {/* Order Items */}
              <div className="space-y-3">
                <h3 className="font-semibold">Items Ordered</h3>
                {order.items.map((item) => (
                  <div key={item.product.id} className="flex gap-3">
                    <div className="w-16 h-16 relative rounded-lg overflow-hidden bg-muted shrink-0">
                      <Image
                        src={item.product.image || "/placeholder.svg"}
                        alt={item.product.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-sm line-clamp-1">{item.product.name}</h4>
                      <p className="text-xs text-muted-foreground">
                        {item.product.unit} × {item.quantity}
                      </p>
                      <p className="text-sm font-semibold text-primary">₹{item.product.price * item.quantity}</p>
                    </div>
                  </div>
                ))}
              </div>

              <Separator />

              {/* Price Summary */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-medium">₹{order.total - deliveryFee}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Delivery Fee</span>
                  <span className="font-medium">
                    {deliveryFee === 0 ? <span className="text-accent">FREE</span> : `₹${deliveryFee}`}
                  </span>
                </div>
                <Separator />
                <div className="flex justify-between">
                  <span className="font-bold">Total Amount</span>
                  <span className="font-bold text-lg text-primary">₹{order.total}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Delivery Information */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Delivery Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-muted-foreground shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium mb-1">Delivery Address</p>
                  <p className="text-sm text-muted-foreground">
                    {order.customerInfo.address}
                    <br />
                    {order.customerInfo.city}, {order.customerInfo.pincode}
                  </p>
                </div>
              </div>

              <Separator />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-muted-foreground shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium mb-1">Phone</p>
                    <p className="text-sm text-muted-foreground">{order.customerInfo.phone}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="h-5 w-5 text-muted-foreground shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium mb-1">Email</p>
                    <p className="text-sm text-muted-foreground break-all">{order.customerInfo.email}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Next Steps */}
          <Card className="mb-6">
            <CardContent className="p-6">
              <h3 className="font-semibold mb-3">What happens next?</h3>
              <ol className="space-y-2 text-sm text-muted-foreground">
                <li className="flex gap-2">
                  <span className="font-semibold text-foreground">1.</span>
                  <span>You'll receive an order confirmation email at {order.customerInfo.email}</span>
                </li>
                <li className="flex gap-2">
                  <span className="font-semibold text-foreground">2.</span>
                  <span>We'll prepare your order with care and quality checks</span>
                </li>
                <li className="flex gap-2">
                  <span className="font-semibold text-foreground">3.</span>
                  <span>Your order will be delivered to your address within 2-3 business days</span>
                </li>
                <li className="flex gap-2">
                  <span className="font-semibold text-foreground">4.</span>
                  <span>You'll receive tracking updates via SMS and email</span>
                </li>
              </ol>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Button asChild className="flex-1" size="lg">
              <Link href="/">Continue Shopping</Link>
            </Button>
            <Button asChild variant="outline" className="flex-1 bg-transparent" size="lg">
              <Link href={`/products/${order.items[0].product.category}`}>Browse More Products</Link>
            </Button>
          </div>
        </div>
      </div>
    </main>
  )
}
