"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"

interface WalletTransaction {
  id: number
  type: "CREDIT" | "DEBIT"
  amount: number
  description: string
  referenceId?: string | null
  referenceType?: "ORDER" | "REFUND" | "SUBSCRIPTION" | "TOPUP" | "REWARD" | null
  createdAt: string
}

interface Wallet {
  id: number
  hash: string
  userId: number
  balance: number
  transactions: WalletTransaction[]
  createdAt: string
  updatedAt: string
}

interface WalletContextType {
  wallet: Wallet | null
  loading: boolean
  fetchWallet: (userId: number) => Promise<void>
  addMoney: (
    userId: number,
    amount: number,
    razorpayOrderId: string,
    razorpayPaymentId: string,
    razorpaySignature: string
  ) => Promise<boolean>
  deductMoney: (
    userId: number,
    amount: number,
    description: string,
    referenceId?: string,
    referenceType?: string
  ) => Promise<boolean>
  refundMoney: (
    userId: number,
    amount: number,
    description: string,
    referenceId?: string
  ) => Promise<boolean>
  getBalance: () => number
  getTransactions: () => WalletTransaction[]
}

const WalletContext = createContext<WalletContextType | undefined>(undefined)

export function WalletProvider({ children }: { children: React.ReactNode }) {
  const [wallet, setWallet] = useState<Wallet | null>(null)
  const [loading, setLoading] = useState(false)

  const fetchWallet = async (userId: number) => {
    try {
      setLoading(true)
      const response = await fetch(`/api/wallet?userId=${userId}`)
      if (!response.ok) throw new Error("Failed to fetch wallet")
      const data = await response.json()
      setWallet(data)
    } catch (error) {
      console.error("Error fetching wallet:", error)
    } finally {
      setLoading(false)
    }
  }

  const addMoney = async (
    userId: number,
    amount: number,
    razorpayOrderId: string,
    razorpayPaymentId: string,
    razorpaySignature: string
  ): Promise<boolean> => {
    try {
      const response = await fetch("/api/wallet/add-money", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId,
          amount,
          razorpay_order_id: razorpayOrderId,
          razorpay_payment_id: razorpayPaymentId,
          razorpay_signature: razorpaySignature,
        }),
      })

      if (!response.ok) {
        const error = await response.json()
        console.error("Error adding money:", error)
        return false
      }

      const data = await response.json()
      setWallet(data.wallet)
      return true
    } catch (error) {
      console.error("Error adding money:", error)
      return false
    }
  }

  const deductMoney = async (
    userId: number,
    amount: number,
    description: string,
    referenceId?: string,
    referenceType?: string
  ): Promise<boolean> => {
    try {
      const response = await fetch("/api/wallet/transactions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId,
          type: "DEBIT",
          amount,
          description,
          referenceId,
          referenceType,
        }),
      })

      if (!response.ok) {
        const error = await response.json()
        console.error("Error deducting money:", error)
        return false
      }

      const data = await response.json()
      setWallet(data.wallet)
      return true
    } catch (error) {
      console.error("Error deducting money:", error)
      return false
    }
  }

  const refundMoney = async (
    userId: number,
    amount: number,
    description: string,
    referenceId?: string
  ): Promise<boolean> => {
    try {
      const response = await fetch("/api/wallet/transactions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId,
          type: "CREDIT",
          amount,
          description,
          referenceId,
          referenceType: "REFUND",
        }),
      })

      if (!response.ok) {
        const error = await response.json()
        console.error("Error refunding money:", error)
        return false
      }

      const data = await response.json()
      setWallet(data.wallet)
      return true
    } catch (error) {
      console.error("Error refunding money:", error)
      return false
    }
  }

  const getBalance = (): number => {
    return wallet?.balance || 0
  }

  const getTransactions = (): WalletTransaction[] => {
    return wallet?.transactions || []
  }

  return (
    <WalletContext.Provider
      value={{
        wallet,
        loading,
        fetchWallet,
        addMoney,
        deductMoney,
        refundMoney,
        getBalance,
        getTransactions,
      }}
    >
      {children}
    </WalletContext.Provider>
  )
}

export function useWallet() {
  const context = useContext(WalletContext)
  if (context === undefined) {
    throw new Error("useWallet must be used within a WalletProvider")
  }
  return context
}
