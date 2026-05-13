"use client"
import { useSubscription } from "@/lib/subscription-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Plus, Edit, Trash2, ToggleLeft, ToggleRight, CreditCard } from "lucide-react"
import Link from "next/link"

export default function SubscriptionPlansPage() {
  const { plans, deletePlan, updatePlan } = useSubscription()

  const handleToggleActive = (planId: string, currentStatus: boolean) => {
    updatePlan(planId, { isActive: !currentStatus })
  }

  const handleDelete = (planId: string) => {
    if (confirm("Are you sure you want to delete this plan?")) {
      deletePlan(planId)
    }
  }

  const getDurationLabel = (duration: string) => {
    return duration.charAt(0).toUpperCase() + duration.slice(1)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Subscription Plans</h1>
          <p className="text-muted-foreground mt-2">Manage your subscription plans and pricing</p>
        </div>
        <Link href="/admin/subscriptions/new">
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Create Plan
          </Button>
        </Link>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {plans.map((plan) => (
          <Card key={plan.id} className={!plan.isActive ? "opacity-60" : ""}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle>{plan.name}</CardTitle>
                  <CardDescription className="mt-2">{plan.description}</CardDescription>
                </div>
                <Badge variant={plan.isActive ? "default" : "secondary"}>{plan.isActive ? "Active" : "Inactive"}</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="text-3xl font-bold">₹{plan.price}</div>
                <div className="text-sm text-muted-foreground">{getDurationLabel(plan.duration)}</div>
              </div>

              <div className="space-y-2">
                <div className="text-sm font-medium">Features:</div>
                <ul className="space-y-1">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="text-sm text-muted-foreground flex items-start">
                      <span className="mr-2">•</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex gap-2 pt-4">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1 bg-transparent"
                  onClick={() => handleToggleActive(plan.id, plan.isActive)}
                >
                  {plan.isActive ? (
                    <>
                      <ToggleRight className="mr-2 h-4 w-4" />
                      Deactivate
                    </>
                  ) : (
                    <>
                      <ToggleLeft className="mr-2 h-4 w-4" />
                      Activate
                    </>
                  )}
                </Button>
                <Link href={`/admin/subscriptions/${plan.id}/edit`}>
                  <Button variant="outline" size="sm">
                    <Edit className="h-4 w-4" />
                  </Button>
                </Link>
                <Button variant="outline" size="sm" onClick={() => handleDelete(plan.id)}>
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {plans.length === 0 && (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <CreditCard className="h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">No subscription plans yet</h3>
            <p className="text-sm text-muted-foreground mb-4">Create your first subscription plan to get started</p>
            <Link href="/admin/subscriptions/new">
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Create Plan
              </Button>
            </Link>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
