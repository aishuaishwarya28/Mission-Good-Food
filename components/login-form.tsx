"use client"

import type React from "react"
import { useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useAuth } from "@/lib/auth-context"
import { Phone, KeyRound } from "lucide-react"
import axios from "axios"


interface LoginFormProps {
  /** When true the heading becomes “Quick Checkout” */
  isQuickCheckout?: boolean
}
export type { LoginFormProps }
export function LoginForm({ isQuickCheckout = false }: LoginFormProps) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const redirect = searchParams.get("redirect")
  const { login } = useAuth()
  const [step, setStep] = useState<"phone" | "otp">("phone")
  const [phone, setPhone] = useState("")
  const [otp, setOtp] = useState("")
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isLoading, setIsLoading] = useState(false)

  const validatePhone = () => {
    if (!phone || !/^[6-9]\d{9}$/.test(phone)) {
      setErrors({ phone: "Please enter a valid 10-digit mobile number" })
      return false
    }
    setErrors({})
    return true
  }

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validatePhone()) return

    setIsLoading(true)
    try {
      const response = await axios.post("/api/auth/otp", { mobileNumber: phone })
      if (response.data.success) {
        setStep("otp")
      } else {
        setErrors({ phone: response.data.error || "Failed to send OTP" })
      }
    } catch (error: any) {
      setErrors({ phone: error.response?.data?.error || "Error sending OTP" })
    } finally {
      setIsLoading(false)
    }
  }

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault()
    // if (!otp || otp.length !== 6) {
    //   setErrors({ otp: "Please enter a valid 6-digit OTP" })
    //   return
    // }

    setIsLoading(true)
    try {
      const response = await axios.post("/api/auth/verifyOtp", { phone, otp })
      if (response.data.success) {

        const { id, name, email } = response.data.data.user
        login(phone, name, email, id)
        router.push(redirect || "/account")
      } else {
        setErrors({ otp: response.data.error || "Invalid OTP" })
      }
    } catch (error: any) {
      setErrors({ otp: error.response?.data?.error || "Error verifying OTP" })
    } finally {
      setIsLoading(false)
    }
  }

  const handleResendOtp = async () => {
    setIsLoading(true)
    setOtp("")
    setErrors({})
    try {
      const response = await axios.post("/api/auth/otp", { mobileNumber: phone })
      if (!response.data.success) {
        setErrors({ phone: response.data.error || "Failed to resend OTP" })
      }
    } catch (error: any) {
      setErrors({ phone: error.response?.data?.error || "Error resending OTP" })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-200px)] px-4">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-1">
          {/* <CardTitle className="text-2xl font-bold text-center">
            {step === "phone" ? "Welcome Back" : "Verify OTP"}
          </CardTitle> */}

          <CardTitle className="text-2xl font-bold text-center">
            {/* NEW LOGIC */}
            {isQuickCheckout
              ? (step === "phone" ? "Quick Checkout" : "Verify OTP")
              : (step === "phone" ? "Welcome" : "Verify OTP")}
          </CardTitle>
          <CardDescription className="text-center">
            {step === "phone" ? "Enter your mobile number to continue" : `We've sent a 4-digit OTP to +91 ${phone}`}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {step === "phone" ? (
            <form onSubmit={handleSendOtp} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="phone">Mobile Number</Label>
                <div className="relative">
                  <Phone className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="Enter 10-digit mobile number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="pl-10"
                    maxLength={10}
                    disabled={isLoading}
                  />
                </div>
                {errors.phone && <p className="text-sm text-destructive">{errors.phone}</p>}
              </div>

              <Button type="submit" className="w-full h-12 text-base" disabled={isLoading}>
                {isLoading ? "Sending..." : "Send OTP"}
              </Button>

              <p className="text-sm text-center text-muted-foreground">
                By continuing, you agree to our{" "}
                <Link href="/terms" className="text-primary hover:underline">
                  Terms of Service
                </Link>{" "}
                and{" "}
                <Link href="/privacy" className="text-primary hover:underline">
                  Privacy Policy
                </Link>
              </p>
            </form>
          ) : (
            <form onSubmit={handleVerifyOtp} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="otp">Enter OTP</Label>
                <div className="relative">
                  <KeyRound className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="otp"
                    type="text"
                    placeholder="Enter 4-digit OTP"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    className="pl-10 text-center text-lg tracking-widest"
                    maxLength={6}
                    disabled={isLoading}
                  />
                </div>
                {errors.otp && <p className="text-sm text-destructive">{errors.otp}</p>}
              </div>

              <Button type="submit" className="w-full h-12 text-base" disabled={isLoading}>
                {isLoading ? "Verifying..." : "Verify & Login"}
              </Button>

              <div className="flex items-center justify-between text-sm">
                <button type="button" onClick={() => setStep("phone")} className="text-primary hover:underline" disabled={isLoading}>
                  Change Number
                </button>
                <button type="button" onClick={handleResendOtp} className="text-primary hover:underline" disabled={isLoading}>
                  Resend OTP
                </button>
              </div>
            </form>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
