
"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useSubscription } from "@/lib/subscription-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Check } from "lucide-react"

export default function SubscriptionsPage() {
  const router = useRouter()
  const { plans } = useSubscription()
  const [selectedDuration, setSelectedDuration] = useState<"monthly" | "quarterly" | "yearly">("monthly")
 

  const activePlans = plans.filter((plan) => plan.isActive)
  const filteredPlans = activePlans.filter((plan) => plan.duration === selectedDuration)

  const getDurationLabel = (duration: string) => {
    return duration.charAt(0).toUpperCase() + duration.slice(1)
  }

  const handleSubscribe = (planId: string) => {
    router.push(`/subscriptions/${planId}/checkout`)
  }

  return (
    <div className="container py-12">
      <div className="mx-auto max-w-6xl space-y-12">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold tracking-tight">Choose Your Subscription Plan</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Get fresh, premium quality flours delivered to your doorstep regularly. Save time and never run out of
            essentials.
          </p>
        </div>

        {/* Duration Selector */}
        <div className="flex justify-center">
          <div className="inline-flex rounded-lg border p-1 bg-muted/50">
            <Button
              variant={selectedDuration === "monthly" ? "default" : "ghost"}
              size="sm"
              onClick={() => setSelectedDuration("monthly")}
              className="rounded-md"
            >
              Monthly
            </Button>
            <Button
              variant={selectedDuration === "quarterly" ? "default" : "ghost"}
              size="sm"
              onClick={() => setSelectedDuration("quarterly")}
              className="rounded-md"
            >
              Quarterly
            </Button>
            <Button
              variant={selectedDuration === "yearly" ? "default" : "ghost"}
              size="sm"
              onClick={() => setSelectedDuration("yearly")}
              className="rounded-md"
            >
              Yearly
            </Button>
          </div>
        </div>

        {/* Plans Grid */}
        {filteredPlans.length > 0 ? (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filteredPlans.map((plan, index) => (
              <Card key={plan.id} className={index === 1 ? "border-primary shadow-lg scale-105" : ""}>
                <CardHeader>
                  {index === 1 && <Badge className="w-fit mb-2">Most Popular</Badge>}
                  <CardTitle className="text-2xl">{plan.name}</CardTitle>
                  <CardDescription>{plan.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-4xl font-bold">₹{plan.price}</span>
                      <span className="text-muted-foreground">/{getDurationLabel(plan.duration).toLowerCase()}</span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {plan.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-start gap-3">
                        <Check className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <span className="text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
                <CardFooter>
                  <Button
                    className="w-full"
                    variant={index === 1 ? "default" : "outline"}
                    onClick={() => handleSubscribe(plan.id)}
                  >
                    Subscribe Now
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        ) : (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <h3 className="text-lg font-semibold mb-2">No plans available</h3>
              <p className="text-sm text-muted-foreground">
                No {selectedDuration} subscription plans are currently available. Try selecting a different duration.
              </p>
            </CardContent>
          </Card>
        )}

        {/* Benefits Section */}
        <div className="bg-muted/50 rounded-lg p-8 space-y-6">
          <h2 className="text-2xl font-bold text-center">Why Subscribe?</h2>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="space-y-2">
              <h3 className="font-semibold">Convenience</h3>
              <p className="text-sm text-muted-foreground">
                Never worry about running out of flour. Get regular deliveries on your schedule.
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold">Savings</h3>
              <p className="text-sm text-muted-foreground">
                Save up to 20% compared to one-time purchases with our subscription plans.
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold">Flexibility</h3>
              <p className="text-sm text-muted-foreground">
                Pause, modify, or cancel your subscription anytime. No long-term commitments.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
