"use client"

import { useState, useEffect } from "react"
import { useAuth } from "@/lib/auth-context"
import { useWallet } from "@/lib/wallet-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useToast } from "@/hooks/use-toast"
import {
  Wallet,
  Plus,
  ArrowUpRight,
  ArrowDownLeft,
  History,
  CreditCard,
  Gift,
  ShoppingBag,
  RefreshCw,
  Loader2,
  LogOut,
} from "lucide-react"

// Declare Razorpay on window
declare global {
  interface Window {
    Razorpay: any
  }
}

export default function WalletPage() {
  const { user, login, logout, isAuthenticated } = useAuth()
  const { wallet, loading, fetchWallet, addMoney, getBalance, getTransactions } = useWallet()
  const { toast } = useToast()

  const [phone, setPhone] = useState("")
  const [topUpAmount, setTopUpAmount] = useState("")
  const [isProcessing, setIsProcessing] = useState(false)
  const [isInitializing, setIsInitializing] = useState(true)

  // Load Razorpay script
  useEffect(() => {
    const script = document.createElement("script")
    script.src = "https://checkout.razorpay.com/v1/checkout.js"
    script.async = true
    document.body.appendChild(script)
    return () => {
      document.body.removeChild(script)
    }
  }, [])

  // Auto-fetch wallet if user is authenticated
  useEffect(() => {
    const initializeWallet = async () => {
      if (isAuthenticated && user?.id) {
        try {
          await fetchWallet(parseInt(user.id))
        } catch (error) {
          console.error("Error fetching wallet:", error)
        } finally {
          setIsInitializing(false)
        }
      } else {
        setIsInitializing(false)
      }
    }

    initializeWallet()
  }, [isAuthenticated, user?.id])

  const handleLogin = async () => {
    if (!phone) {
      toast({
        title: "Error",
        description: "Please enter your phone number",
        variant: "destructive",
      })
      return
    }

    try {
      setIsProcessing(true)

      // Get or create user by phone
      const response = await fetch("/api/user", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone }),
      })

      if (!response.ok) {
        throw new Error("Failed to authenticate")
      }

      const userData = await response.json()

      // Login using auth context
      login(userData.phone, userData.name, userData.email, userData.id.toString())

      // Fetch wallet
      await fetchWallet(userData.id)

      toast({
        title: "Success",
        description: "Logged in successfully",
      })
    } catch (error) {
      console.error("Login error:", error)
      toast({
        title: "Error",
        description: "Failed to login. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsProcessing(false)
    }
  }

  const handleLogout = () => {
    logout()
    setPhone("")
    toast({
      title: "Logged out",
      description: "You have been logged out successfully",
    })
  }

  const handleTopUp = async () => {
    const amount = Number.parseFloat(topUpAmount)
    if (amount <= 0 || !user?.id) {
      toast({
        title: "Error",
        description: "Please enter a valid amount",
        variant: "destructive",
      })
      return
    }

    setIsProcessing(true)

    try {
      // Create Razorpay order
      const orderResponse = await fetch("/api/razorpay", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount,
          currency: "INR",
          receipt: `wallet_topup_${Date.now()}`,
        }),
      })

      if (!orderResponse.ok) {
        throw new Error("Failed to create order")
      }

      const orderData = await orderResponse.json()

      // Initialize Razorpay
      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: orderData.amount,
        currency: orderData.currency,
        name: "Mission Good Food",
        description: "Wallet Top-up",
        order_id: orderData.id,
        handler: async function (response: any) {
          // Payment successful, add money to wallet
          const success = await addMoney(
            parseInt(user.id),
            amount,
            response.razorpay_order_id,
            response.razorpay_payment_id,
            response.razorpay_signature
          )

          if (success) {
            toast({
              title: "Success",
              description: `₹${amount} added to your wallet`,
            })
            setTopUpAmount("")
          } else {
            toast({
              title: "Error",
              description: "Failed to add money to wallet",
              variant: "destructive",
            })
          }
          setIsProcessing(false)
        },
        prefill: {
          contact: user.phone,
          name: user.name,
          email: user.email,
        },
        theme: {
          color: "#10b981",
        },
        modal: {
          ondismiss: function () {
            setIsProcessing(false)
            toast({
              title: "Cancelled",
              description: "Payment was cancelled",
            })
          },
        },
      }

      const razorpay = new window.Razorpay(options)
      razorpay.open()
    } catch (error) {
      console.error("Error processing payment:", error)
      toast({
        title: "Error",
        description: "Failed to process payment",
        variant: "destructive",
      })
      setIsProcessing(false)
    }
  }

  const balance = getBalance()
  const transactions = getTransactions()

  const getTransactionIcon = (type: string, refType?: string | null) => {
    if (refType === "REFUND") return <RefreshCw className="h-4 w-4 text-green-600" />
    if (refType === "ORDER") return <ShoppingBag className="h-4 w-4 text-orange-600" />
    if (refType === "SUBSCRIPTION") return <CreditCard className="h-4 w-4 text-blue-600" />
    if (refType === "REWARD") return <Gift className="h-4 w-4 text-purple-600" />
    if (type === "CREDIT") return <ArrowDownLeft className="h-4 w-4 text-green-600" />
    return <ArrowUpRight className="h-4 w-4 text-red-600" />
  }

  // Show loading state during initialization
  if (isInitializing) {
    return (
      <div className="container py-12">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <Loader2 className="h-8 w-8 animate-spin text-primary mx-auto mb-4" />
            <p className="text-muted-foreground">Loading your wallet...</p>
          </div>
        </div>
      </div>
    )
  }

  // Show login form if not authenticated
  if (!isAuthenticated) {
    return (
      <div className="container py-12">
        <div className="mx-auto max-w-md">
          <Card>
            <CardHeader className="text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                <Wallet className="h-8 w-8 text-primary" />
              </div>
              <CardTitle className="text-2xl">Access Your Wallet</CardTitle>
              <CardDescription>Enter your phone number to view or create your wallet</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="+91 98765 43210"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && phone) {
                      handleLogin()
                    }
                  }}
                />
              </div>
              <Button className="w-full" onClick={handleLogin} disabled={!phone || isProcessing}>
                {isProcessing ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Logging in...
                  </>
                ) : (
                  "Access Wallet"
                )}
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  // Show loading state while fetching wallet
  if (loading) {
    return (
      <div className="container py-12">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <Loader2 className="h-8 w-8 animate-spin text-primary mx-auto mb-4" />
            <p className="text-muted-foreground">Loading wallet details...</p>
          </div>
        </div>
      </div>
    )
  }

  // Show wallet dashboard
  return (
    <div className="container py-12">
      <div className="mx-auto max-w-3xl space-y-6">
        <div className="flex items-center justify-between">
          <div className="text-center flex-1">
            <h1 className="text-3xl font-bold">My Wallet</h1>
            <p className="text-muted-foreground mt-2">
              {user?.name && <span className="font-medium">Hii {user.name}</span>}
            </p>
          </div>
          <Button variant="outline" size="sm" onClick={handleLogout}>
            <LogOut className="h-4 w-4 mr-2" />
            Logout
          </Button>
        </div>

        {/* Balance Card */}
        <Card className="bg-gradient-to-br from-primary to-primary/80 text-primary-foreground">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm opacity-90">Available Balance</p>
                <p className="text-4xl font-bold mt-1">₹{balance.toFixed(2)}</p>
              </div>
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/20">
                <Wallet className="h-8 w-8" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="topup" className="space-y-4">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="topup">
              <Plus className="h-4 w-4 mr-2" />
              Add Money
            </TabsTrigger>
            <TabsTrigger value="history">
              <History className="h-4 w-4 mr-2" />
              Transaction History
            </TabsTrigger>
          </TabsList>

          <TabsContent value="topup">
            <Card>
              <CardHeader>
                <CardTitle>Add Money to Wallet</CardTitle>
                <CardDescription>Top up your wallet to make quick payments</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-4 gap-2">
                  {[100, 250, 500, 1000].map((amount) => (
                    <Button
                      key={amount}
                      variant={topUpAmount === amount.toString() ? "default" : "outline"}
                      onClick={() => setTopUpAmount(amount.toString())}
                      className={topUpAmount !== amount.toString() ? "bg-transparent" : ""}
                      disabled={isProcessing}
                    >
                      ₹{amount}
                    </Button>
                  ))}
                </div>

                <div className="space-y-2">
                  <Label>Or enter custom amount</Label>
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">₹</span>
                      <Input
                        type="number"
                        placeholder="Enter amount"
                        value={topUpAmount}
                        onChange={(e) => setTopUpAmount(e.target.value)}
                        className="pl-8"
                        min="1"
                        disabled={isProcessing}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" && topUpAmount && Number(topUpAmount) > 0) {
                            handleTopUp()
                          }
                        }}
                      />
                    </div>
                    <Button
                      onClick={handleTopUp}
                      disabled={!topUpAmount || Number(topUpAmount) <= 0 || isProcessing}
                    >
                      {isProcessing ? (
                        <>
                          <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                          Processing...
                        </>
                      ) : (
                        <>
                          <Plus className="h-4 w-4 mr-2" />
                          Add Money
                        </>
                      )}
                    </Button>
                  </div>
                </div>

                <div className="rounded-lg border p-4 bg-muted/50">
                  <h4 className="font-medium mb-2">Benefits of Wallet</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>✓ Faster checkout experience</li>
                    <li>✓ Easy refunds directly to wallet</li>
                    <li>✓ Track all your transactions</li>
                    <li>✓ Pay for subscriptions automatically</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="history">
            <Card>
              <CardHeader>
                <CardTitle>Transaction History</CardTitle>
                <CardDescription>View all your wallet transactions</CardDescription>
              </CardHeader>
              <CardContent>
                {transactions.length === 0 ? (
                  <div className="text-center py-8">
                    <History className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                    <p className="text-muted-foreground">No transactions yet</p>
                    <p className="text-sm text-muted-foreground">Add money to your wallet to get started</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {transactions.map((txn) => (
                      <div key={txn.id} className="flex items-center justify-between p-3 rounded-lg border">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted">
                            {getTransactionIcon(txn.type, txn.referenceType)}
                          </div>
                          <div>
                            <p className="font-medium">{txn.description}</p>
                            <p className="text-sm text-muted-foreground">
                              {new Date(txn.createdAt).toLocaleDateString("en-IN", {
                                day: "numeric",
                                month: "short",
                                year: "numeric",
                                hour: "2-digit",
                                minute: "2-digit",
                              })}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className={`font-semibold ${txn.type === "CREDIT" ? "text-green-600" : "text-red-600"}`}>
                            {txn.type === "CREDIT" ? "+" : "-"}₹{txn.amount.toFixed(2)}
                          </p>
                          <Badge variant="outline" className="text-xs">
                            {txn.referenceType || txn.type}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
