
"use client"

import { useState } from "react"
import { useSubscription } from "@/lib/subscription-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Calendar, CreditCard, MapPin, Phone, Mail, Check, X, Pause, Play } from "lucide-react"
import Link from "next/link"

export default function MySubscriptionsPage() {
  const { subscriptions, plans, getPlanById, updateSubscription, cancelSubscription } = useSubscription()
  const [email, setEmail] = useState("")
  const [userSubscriptions, setUserSubscriptions] = useState<typeof subscriptions>([])
  const [isSearched, setIsSearched] = useState(false)
  const [selectedSubscription, setSelectedSubscription] = useState<(typeof subscriptions)[0] | null>(null)
  const [showCancelDialog, setShowCancelDialog] = useState(false)

  const handleSearch = () => {
    if (!email) return
    const found = subscriptions.filter((sub) => sub.customerInfo.email.toLowerCase() === email.toLowerCase())
    setUserSubscriptions(found)
    setIsSearched(true)
  }

  const handlePauseResume = (subId: string, currentStatus: string) => {
    const newStatus = currentStatus === "active" ? "paused" : "active"
    updateSubscription(subId, { status: newStatus })
    setUserSubscriptions(
      userSubscriptions.map((sub) => (sub.id === subId ? { ...sub, status: newStatus as any } : sub)),
    )
  }

  const handleCancelConfirm = () => {
    if (selectedSubscription) {
      cancelSubscription(selectedSubscription.id)
      setUserSubscriptions(
        userSubscriptions.map((sub) =>
          sub.id === selectedSubscription.id ? { ...sub, status: "cancelled", autoRenew: false } : sub,
        ),
      )
      setShowCancelDialog(false)
      setSelectedSubscription(null)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "default"
      case "cancelled":
        return "destructive"
      case "expired":
        return "secondary"
      case "paused":
        return "outline"
      default:
        return "secondary"
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-IN", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  const getDurationLabel = (duration: string) => {
    return duration.charAt(0).toUpperCase() + duration.slice(1)
  }

  return (
    <div className="container py-12">
      <div className="mx-auto max-w-4xl space-y-8">
        <div>
          <h1 className="text-3xl font-bold">My Subscriptions</h1>
          <p className="text-muted-foreground mt-2">Manage your active subscriptions and delivery preferences</p>
        </div>

        {/* Email Search */}
        {!isSearched && (
          <Card>
            <CardHeader>
              <CardTitle>Find Your Subscriptions</CardTitle>
              <CardDescription>Enter your email address to view and manage your subscriptions</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <div className="flex gap-2">
                  <Input
                    id="email"
                    type="email"
                    placeholder="your@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                  />
                  <Button onClick={handleSearch}>Search</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Subscriptions List */}
        {isSearched && (
          <>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">
                  Showing subscriptions for: <span className="font-medium text-foreground">{email}</span>
                </p>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setIsSearched(false)
                  setEmail("")
                  setUserSubscriptions([])
                }}
              >
                Search Again
              </Button>
            </div>

            {userSubscriptions.length > 0 ? (
              <div className="space-y-6">
                {userSubscriptions.map((subscription) => {
                  const plan = getPlanById(subscription.planId)
                  if (!plan) return null

                  return (
                    <Card key={subscription.id}>
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div className="space-y-1">
                            <CardTitle className="text-xl">{plan.name}</CardTitle>
                            <CardDescription>{getDurationLabel(plan.duration)} Subscription</CardDescription>
                          </div>
                          <Badge variant={getStatusColor(subscription.status)}>{subscription.status}</Badge>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-6">
                        {/* Plan Details */}
                        <div className="grid gap-4 sm:grid-cols-2">
                          <div className="space-y-3">
                            <div className="flex items-start gap-3">
                              <CreditCard className="h-5 w-5 text-muted-foreground mt-0.5" />
                              <div>
                                <div className="text-sm font-medium">Price</div>
                                <div className="text-sm text-muted-foreground">
                                  ₹{plan.price}/{getDurationLabel(plan.duration).toLowerCase()}
                                </div>
                              </div>
                            </div>
                            <div className="flex items-start gap-3">
                              <Calendar className="h-5 w-5 text-muted-foreground mt-0.5" />
                              <div>
                                <div className="text-sm font-medium">Start Date</div>
                                <div className="text-sm text-muted-foreground">
                                  {formatDate(subscription.startDate)}
                                </div>
                              </div>
                            </div>
                            <div className="flex items-start gap-3">
                              <Calendar className="h-5 w-5 text-muted-foreground mt-0.5" />
                              <div>
                                <div className="text-sm font-medium">End Date</div>
                                <div className="text-sm text-muted-foreground">{formatDate(subscription.endDate)}</div>
                              </div>
                            </div>
                          </div>

                          <div className="space-y-3">
                            <div className="flex items-start gap-3">
                              <MapPin className="h-5 w-5 text-muted-foreground mt-0.5" />
                              <div>
                                <div className="text-sm font-medium">Delivery Address</div>
                                <div className="text-sm text-muted-foreground">
                                  {subscription.customerInfo.address}, {subscription.customerInfo.city},{" "}
                                  {subscription.customerInfo.pincode}
                                </div>
                              </div>
                            </div>
                            <div className="flex items-start gap-3">
                              <Phone className="h-5 w-5 text-muted-foreground mt-0.5" />
                              <div>
                                <div className="text-sm font-medium">Phone</div>
                                <div className="text-sm text-muted-foreground">{subscription.customerInfo.phone}</div>
                              </div>
                            </div>
                            <div className="flex items-start gap-3">
                              <Mail className="h-5 w-5 text-muted-foreground mt-0.5" />
                              <div>
                                <div className="text-sm font-medium">Email</div>
                                <div className="text-sm text-muted-foreground">{subscription.customerInfo.email}</div>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Features */}
                        <div className="space-y-2 pt-4 border-t">
                          <div className="text-sm font-medium">Plan Features:</div>
                          <div className="grid gap-2 sm:grid-cols-2">
                            {plan.features.map((feature, index) => (
                              <div key={index} className="flex items-start gap-2 text-sm">
                                <Check className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                                <span>{feature}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Auto-Renew Status */}
                        <div className="flex items-center gap-2 pt-4 border-t">
                          {subscription.autoRenew ? (
                            <>
                              <Check className="h-4 w-4 text-green-500" />
                              <span className="text-sm">Auto-renewal enabled</span>
                            </>
                          ) : (
                            <>
                              <X className="h-4 w-4 text-muted-foreground" />
                              <span className="text-sm text-muted-foreground">Auto-renewal disabled</span>
                            </>
                          )}
                        </div>

                        {/* Actions */}
                        {subscription.status !== "cancelled" && subscription.status !== "expired" && (
                          <div className="flex gap-2 pt-4 border-t">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handlePauseResume(subscription.id, subscription.status)}
                              className="bg-transparent"
                            >
                              {subscription.status === "active" ? (
                                <>
                                  <Pause className="mr-2 h-4 w-4" />
                                  Pause
                                </>
                              ) : (
                                <>
                                  <Play className="mr-2 h-4 w-4" />
                                  Resume
                                </>
                              )}
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => {
                                setSelectedSubscription(subscription)
                                setShowCancelDialog(true)
                              }}
                              className="bg-transparent"
                            >
                              <X className="mr-2 h-4 w-4" />
                              Cancel Subscription
                            </Button>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            ) : (
              <Card>
                <CardContent className="flex flex-col items-center justify-center py-12 text-center">
                  <CreditCard className="h-12 w-12 text-muted-foreground mb-4" />
                  <h3 className="text-lg font-semibold mb-2">No subscriptions found</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    We couldn't find any subscriptions associated with this email address.
                  </p>
                  <Link href="/subscriptions">
                    <Button>Browse Subscription Plans</Button>
                  </Link>
                </CardContent>
              </Card>
            )}
          </>
        )}

        {/* Cancel Confirmation Dialog */}
        <Dialog open={showCancelDialog} onOpenChange={setShowCancelDialog}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Cancel Subscription</DialogTitle>
              <DialogDescription>
                Are you sure you want to cancel this subscription? You will continue to receive deliveries until the end
                of your current billing period.
              </DialogDescription>
            </DialogHeader>
            <div className="flex gap-3 justify-end">
              <Button variant="outline" onClick={() => setShowCancelDialog(false)}>
                Keep Subscription
              </Button>
              <Button variant="destructive" onClick={handleCancelConfirm}>
                Cancel Subscription
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}
