
"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"
import type { SubscriptionPlan, Subscription } from "./types"

interface SubscriptionContextType {
  plans: SubscriptionPlan[]
  subscriptions: Subscription[]
  addPlan: (plan: Omit<SubscriptionPlan, "id" | "createdAt" | "updatedAt">) => void
  updatePlan: (id: string, plan: Partial<SubscriptionPlan>) => void
  deletePlan: (id: string) => void
  getPlanById: (id: string) => SubscriptionPlan | undefined
  addSubscription: (subscription: Omit<Subscription, "id" | "createdAt" | "updatedAt">) => void
  updateSubscription: (id: string, subscription: Partial<Subscription>) => void
  cancelSubscription: (id: string) => void
  getSubscriptionById: (id: string) => Subscription | undefined
  getActiveSubscriptions: () => Subscription[]
  getSubscriptionsByEmail: (email: string) => Subscription[]
}

const SubscriptionContext = createContext<SubscriptionContextType | undefined>(undefined)

export function SubscriptionProvider({ children }: { children: React.ReactNode }) {
  const [plans, setPlans] = useState<SubscriptionPlan[]>([])
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([])

  // Load data from localStorage on mount
  useEffect(() => {
    const storedPlans = localStorage.getItem("subscription_plans")
    const storedSubscriptions = localStorage.getItem("subscriptions")

    if (storedPlans) {
      setPlans(JSON.parse(storedPlans))
    } else {
      // Initialize with sample plans
      const samplePlans: SubscriptionPlan[] = [
        {
          id: "plan-1",
          name: "Basic Monthly",
          description: "Perfect for small families",
          price: 499,
          duration: "monthly",
          features: ["5kg Whole Wheat Flour", "2kg Multigrain Flour", "Free Home Delivery", "Cancel Anytime"],
          isActive: true,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        {
          id: "plan-2",
          name: "Premium Quarterly",
          description: "Best value for regular users",
          price: 1299,
          duration: "quarterly",
          features: [
            "15kg Whole Wheat Flour",
            "6kg Multigrain Flour",
            "3kg Specialty Flours",
            "Priority Delivery",
            "10% Discount on Extra Orders",
            "Cancel Anytime",
          ],
          isActive: true,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        {
          id: "plan-3",
          name: "Family Yearly",
          description: "Maximum savings for large families",
          price: 4499,
          duration: "yearly",
          features: [
            "60kg Whole Wheat Flour",
            "24kg Multigrain Flour",
            "12kg Specialty Flours",
            "Free Premium Delivery",
            "20% Discount on Extra Orders",
            "Dedicated Support",
            "Flexible Delivery Schedule",
          ],
          isActive: true,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
      ]
      setPlans(samplePlans)
      localStorage.setItem("subscription_plans", JSON.stringify(samplePlans))
    }

    if (storedSubscriptions) {
      setSubscriptions(JSON.parse(storedSubscriptions))
    }
  }, [])

  // Save plans to localStorage whenever they change
  useEffect(() => {
    if (plans.length > 0) {
      localStorage.setItem("subscription_plans", JSON.stringify(plans))
    }
  }, [plans])

  // Save subscriptions to localStorage whenever they change
  useEffect(() => {
    if (subscriptions.length > 0) {
      localStorage.setItem("subscriptions", JSON.stringify(subscriptions))
    }
  }, [subscriptions])

  const addPlan = (plan: Omit<SubscriptionPlan, "id" | "createdAt" | "updatedAt">) => {
    const newPlan: SubscriptionPlan = {
      ...plan,
      id: `plan-${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    setPlans([...plans, newPlan])
  }

  const updatePlan = (id: string, planUpdate: Partial<SubscriptionPlan>) => {
    setPlans(
      plans.map((plan) => (plan.id === id ? { ...plan, ...planUpdate, updatedAt: new Date().toISOString() } : plan)),
    )
  }

  const deletePlan = (id: string) => {
    setPlans(plans.filter((plan) => plan.id !== id))
  }

  const getPlanById = (id: string) => {
    return plans.find((plan) => plan.id === id)
  }

  const addSubscription = (subscription: Omit<Subscription, "id" | "createdAt" | "updatedAt">) => {
    const newSubscription: Subscription = {
      ...subscription,
      id: `sub-${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    setSubscriptions([...subscriptions, newSubscription])
  }

  const updateSubscription = (id: string, subscriptionUpdate: Partial<Subscription>) => {
    setSubscriptions(
      subscriptions.map((sub) =>
        sub.id === id ? { ...sub, ...subscriptionUpdate, updatedAt: new Date().toISOString() } : sub,
      ),
    )
  }

  const cancelSubscription = (id: string) => {
    updateSubscription(id, { status: "cancelled", autoRenew: false })
  }

  const getSubscriptionById = (id: string) => {
    return subscriptions.find((sub) => sub.id === id)
  }

  const getActiveSubscriptions = () => {
    return subscriptions.filter((sub) => sub.status === "active")
  }

  const getSubscriptionsByEmail = (email: string) => {
    return subscriptions.filter((sub) => sub.customerInfo.email === email)
  }

  return (
    <SubscriptionContext.Provider
      value={{
        plans,
        subscriptions,
        addPlan,
        updatePlan,
        deletePlan,
        getPlanById,
        addSubscription,
        updateSubscription,
        cancelSubscription,
        getSubscriptionById,
        getActiveSubscriptions,
        getSubscriptionsByEmail,
      }}
    >
      {children}
    </SubscriptionContext.Provider>
  )
}

export function useSubscription() {
  const context = useContext(SubscriptionContext)
  if (context === undefined) {
    throw new Error("useSubscription must be used within a SubscriptionProvider")
  }
  return context
}
