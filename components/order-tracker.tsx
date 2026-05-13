"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import type { Order } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { Package, Truck, CheckCircle, Clock, MapPin, Phone, Mail, ArrowLeft } from "lucide-react"

interface OrderTrackerProps {
  orderId: string
}

export function OrderTracker({ orderId }: OrderTrackerProps) {
  const router = useRouter()
  const [order, setOrder] = useState<Order | null>(null)

  useEffect(() => {
    const storedOrders = localStorage.getItem("orders")
    if (storedOrders) {
      const allOrders: Order[] = JSON.parse(storedOrders)
      const foundOrder = allOrders.find((o) => o.id === orderId)
      if (foundOrder) {
        setOrder(foundOrder)
      }
    }
  }, [orderId])

  if (!order) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-2xl">
        <Card>
          <CardContent className="py-12 text-center">
            <Package className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <p className="text-muted-foreground mb-4">Order not found</p>
            <Button asChild>
              <Link href="/">Go to Home</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  const statusSteps = [
    { status: "pending", label: "Order Placed", icon: Clock },
    { status: "processing", label: "Processing", icon: Package },
    { status: "shipped", label: "Shipped", icon: Truck },
    { status: "delivered", label: "Delivered", icon: CheckCircle },
  ]

  const currentStatusIndex = statusSteps.findIndex((step) => step.status === order.status)

  const getStatusColor = (status: string) => {
    switch (status) {
      case "delivered":
        return "bg-green-500"
      case "shipped":
        return "bg-blue-500"
      case "processing":
        return "bg-yellow-500"
      case "cancelled":
        return "bg-red-500"
      default:
        return "bg-gray-500"
    }
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl">
      <Button variant="ghost" className="mb-4" asChild>
        <Link href="/account">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Orders
        </Link>
      </Button>

      <div className="space-y-6">
        <Card>
          <CardHeader>
            <div className="flex items-start justify-between">
              <div>
                <CardTitle className="text-2xl">Track Order</CardTitle>
                <CardDescription className="mt-1">Order #{order.id.slice(-8).toUpperCase()}</CardDescription>
              </div>
              <Badge className={getStatusColor(order.status)}>{order.status.toUpperCase()}</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Placed on{" "}
              {new Date(order.orderDate).toLocaleDateString("en-IN", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </p>
            {order.estimatedDelivery && (
              <p className="text-sm text-muted-foreground mt-1">
                Estimated Delivery: {new Date(order.estimatedDelivery).toLocaleDateString("en-IN")}
              </p>
            )}
          </CardContent>
        </Card>

        {order.status !== "cancelled" && (
          <Card>
            <CardHeader>
              <CardTitle>Order Status</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="relative">
                {statusSteps.map((step, index) => {
                  const Icon = step.icon
                  const isCompleted = index <= currentStatusIndex
                  const isCurrent = index === currentStatusIndex

                  return (
                    <div key={step.status} className="flex items-start mb-8 last:mb-0">
                      <div className="relative flex flex-col items-center mr-4">
                        <div
                          className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                            isCompleted
                              ? "bg-primary border-primary text-primary-foreground"
                              : "bg-background border-muted-foreground text-muted-foreground"
                          }`}
                        >
                          <Icon className="h-5 w-5" />
                        </div>
                        {index < statusSteps.length - 1 && (
                          <div
                            className={`w-0.5 h-16 mt-2 ${
                              isCompleted && index < currentStatusIndex ? "bg-primary" : "bg-muted"
                            }`}
                          />
                        )}
                      </div>
                      <div className="flex-1 pt-1">
                        <p className={`font-medium ${isCurrent ? "text-primary" : ""}`}>{step.label}</p>
                        {isCurrent && (
                          <p className="text-sm text-muted-foreground mt-1">
                            Your order is currently being {step.status}
                          </p>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        )}

        {order.trackingUpdates && order.trackingUpdates.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Tracking Updates</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {order.trackingUpdates.map((update, index) => (
                  <div key={index}>
                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-primary mt-2" />
                      <div className="flex-1">
                        <p className="font-medium">{update.status}</p>
                        <p className="text-sm text-muted-foreground">{update.message}</p>
                        <p className="text-xs text-muted-foreground mt-1">
                          {new Date(update.timestamp).toLocaleString("en-IN")}
                        </p>
                      </div>
                    </div>
                    {index < order.trackingUpdates!.length - 1 && <Separator className="my-4" />}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        <Card>
          <CardHeader>
            <CardTitle>Order Items</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {order.items.map((item, index) => (
                <div key={index} className="flex items-center gap-4">
                  <img
                    src={item.product.image_url || "/placeholder.svg"}
                    alt={item.product.name}
                    className="w-16 h-16 object-cover rounded-md"
                  />
                  <div className="flex-1">
                    <p className="font-medium">{item.product.name}</p>
                    <p className="text-sm text-muted-foreground">
                      Quantity: {item.quantity} × ₹{item.product.sale_price}
                    </p>
                  </div>
                  <p className="font-semibold">₹{(item.product.sale_price * item.quantity).toFixed(2)}</p>
                </div>
              ))}
              <Separator className="my-4" />
              <div className="flex justify-between font-semibold text-lg">
                <span>Total</span>
                <span>₹{order.total.toFixed(2)}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Delivery Address</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-start gap-3">
              <MapPin className="h-5 w-5 text-muted-foreground mt-0.5" />
              <div>
                <p className="font-medium">{order.customerInfo.name}</p>
                <p className="text-sm text-muted-foreground">{order.customerInfo.address}</p>
                {order.customerInfo.gatedCommunity && (
                  <p className="text-sm text-muted-foreground">{order.customerInfo.gatedCommunity}</p>
                )}
                <p className="text-sm text-muted-foreground">Pincode: {order.customerInfo.pincode}</p>
              </div>
            </div>
            <Separator />
            <div className="flex items-center gap-3">
              <Phone className="h-5 w-5 text-muted-foreground" />
              <p className="text-sm">{order.customerInfo.phone}</p>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="h-5 w-5 text-muted-foreground" />
              <p className="text-sm">{order.customerInfo.email}</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
