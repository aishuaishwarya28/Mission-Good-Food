
"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"
import type { ProductSubscription } from "./types"

interface ProductSubscriptionContextType {
  productSubscriptions: ProductSubscription[]
  addProductSubscription: (subscription: Omit<ProductSubscription, "id" | "createdAt" | "updatedAt">) => void
  updateProductSubscription: (id: string, subscription: Partial<ProductSubscription>) => void
  cancelProductSubscription: (id: string) => void
  pauseProductSubscription: (id: string) => void
  resumeProductSubscription: (id: string) => void
  getProductSubscriptionById: (id: string) => ProductSubscription | undefined
  getProductSubscriptionsByEmail: (email: string) => ProductSubscription[]
  getActiveProductSubscriptions: () => ProductSubscription[]
}

const ProductSubscriptionContext = createContext<ProductSubscriptionContextType | undefined>(undefined)

export function ProductSubscriptionProvider({ children }: { children: React.ReactNode }) {
  const [productSubscriptions, setProductSubscriptions] = useState<ProductSubscription[]>([])

  // Load from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem("product_subscriptions")
    if (stored) {
      setProductSubscriptions(JSON.parse(stored))
    }
  }, [])

  // Save to localStorage whenever subscriptions change
  useEffect(() => {
    if (productSubscriptions.length > 0) {
      localStorage.setItem("product_subscriptions", JSON.stringify(productSubscriptions))
    }
  }, [productSubscriptions])

  const addProductSubscription = (subscription: Omit<ProductSubscription, "id" | "createdAt" | "updatedAt">) => {
    const newSubscription: ProductSubscription = {
      ...subscription,
      id: `prod-sub-${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    setProductSubscriptions([...productSubscriptions, newSubscription])
  }

  const updateProductSubscription = (id: string, subscriptionUpdate: Partial<ProductSubscription>) => {
    setProductSubscriptions(
      productSubscriptions.map((sub) =>
        sub.id === id ? { ...sub, ...subscriptionUpdate, updatedAt: new Date().toISOString() } : sub,
      ),
    )
  }

  const cancelProductSubscription = (id: string) => {
    updateProductSubscription(id, { status: "cancelled" })
  }

  const pauseProductSubscription = (id: string) => {
    updateProductSubscription(id, { status: "paused" })
  }

  const resumeProductSubscription = (id: string) => {
    updateProductSubscription(id, { status: "active" })
  }

  const getProductSubscriptionById = (id: string) => {
    return productSubscriptions.find((sub) => sub.id === id)
  }

  const getProductSubscriptionsByEmail = (email: string) => {
    return productSubscriptions.filter((sub) => sub.customerInfo.email === email)
  }

  const getActiveProductSubscriptions = () => {
    return productSubscriptions.filter((sub) => sub.status === "active")
  }

  return (
    <ProductSubscriptionContext.Provider
      value={{
        productSubscriptions,
        addProductSubscription,
        updateProductSubscription,
        cancelProductSubscription,
        pauseProductSubscription,
        resumeProductSubscription,
        getProductSubscriptionById,
        getProductSubscriptionsByEmail,
        getActiveProductSubscriptions,
      }}
    >
      {children}
    </ProductSubscriptionContext.Provider>
  )
}

export function useProductSubscription() {
  const context = useContext(ProductSubscriptionContext)
  if (context === undefined) {
    throw new Error("useProductSubscription must be used within a ProductSubscriptionProvider")
  }
  return context
}
