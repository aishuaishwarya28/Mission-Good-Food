
"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle } from "lucide-react"
import Link from "next/link"

export default function SubscriptionSuccessPage() {
  return (
    <div className="container py-12">
      <div className="mx-auto max-w-2xl">
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12 text-center space-y-6">
            <CheckCircle className="h-16 w-16 text-green-500" />
            <div className="space-y-2">
              <h1 className="text-3xl font-bold">Subscription Activated!</h1>
              <p className="text-muted-foreground">
                Thank you for subscribing. Your first delivery will be scheduled soon.
              </p>
            </div>
            <div className="space-y-4 w-full max-w-sm">
              <p className="text-sm text-muted-foreground">
                You will receive a confirmation email with your subscription details and delivery schedule.
              </p>
              <div className="flex flex-col gap-3">
                <Link href="/my-subscriptions" className="w-full">
                  <Button className="w-full">View My Subscriptions</Button>
                </Link>
                <Link href="/" className="w-full">
                  <Button variant="outline" className="w-full bg-transparent">
                    Back to Home
                  </Button>
                </Link>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
