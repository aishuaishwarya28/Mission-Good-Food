



"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Check, Gift, Truck, Star, Heart, Bell } from "lucide-react"
import Image from "next/image"
import GFclub from '../../../public/banners/GFclub.png'
import gfcbanner from '../../../public/gfcbanner.png'


interface FormField {
  id: string
  type: string
  label: string
  placeholder?: string
  required?: boolean
}

interface FormData {
  [key: string]: string
}

interface FormError {
  [key: string]: string
}

interface FormConfig {
  id: string
  title: string
  description: string
  fields: FormField[]
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export default function BecomePartner() {
  const [formConfig, setFormConfig] = useState<FormConfig | null>(null)
  const [formData, setFormData] = useState<FormData>({})
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [errors, setErrors] = useState<FormError>({})
  const [loading, setLoading] = useState(true)
  const [fetchError, setFetchError] = useState<string | null>(null)

  // Fetch form configuration from API
  useEffect(() => {
    const fetchForm = async () => {
      try {
        let formTitle = "Join Good Food Club"
        const response = await fetch(`/api/forms/${encodeURIComponent(formTitle)}`)
        if (!response.ok) {
          throw new Error("Failed to fetch form data")
        }
        const forms = await response.json()
        const activeForm = forms.find((form: FormConfig) => form.isActive)
        if (activeForm) {
          setFormConfig(activeForm)
          const initialFormData = activeForm.fields.reduce((acc: FormData, field: FormField) => {
            acc[field.label] = ""
            return acc
          }, {})
          setFormData(initialFormData)
        } else {
          setFetchError("No active form found")
        }
      } catch (error) {
        console.error("Error fetching form:", error)
        setFetchError("Failed to load form. Please try again later.")
      } finally {
        setLoading(false)
      }
    }
    fetchForm()
  }, [])

  const validateForm = () => {
    if (!formConfig) return false
    const newErrors: FormError = {}

    formConfig.fields.forEach((field: FormField) => {
      if (field.required && !formData[field.label]?.trim()) {
        newErrors[field.label] = `${field.label} is required`
      } else if (field.type === "tel" && formData[field.label] && !/^[6-9]\d{9}$/.test(formData[field.label])) {
        newErrors[field.label] = `Please enter a valid 10-digit ${field.label.toLowerCase()}`
      } else if (field.type === "email" && formData[field.label] && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData[field.label])) {
        newErrors[field.label] = `Please enter a valid ${field.label.toLowerCase()}`
      }
    })

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (validateForm()) {
      try {
        const payload = {
          formId: formConfig!.id,
          formTitle: formConfig!.title,
          data: formData,
        }

        const response = await fetch("/api/submissions", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        })

        if (!response.ok) {
          const errorData = await response.json()
          throw new Error(errorData.error || "Failed to submit form")
        }

        const result = await response.json()
      
        const initialFormData = formConfig!.fields.reduce((acc: Record<string, string>, field) => {
          acc[field.label] = ""
          return acc
        }, {} as Record<string, string>)
        setFormData(initialFormData)
        setIsSubmitted(true)
      } catch (error) {
        console.error("Error submitting form:", error)
        setErrors({ submit: error instanceof Error ? error.message : "An unexpected error occurred" })
      }
    }
  }

  const handleChange = (fieldLabel: string, value: string) => {
    setFormData((prev) => ({ ...prev, [fieldLabel]: value }))
    if (errors[fieldLabel]) {
      setErrors((prev) => ({ ...prev, [fieldLabel]: "" }))
    }
  }

  const perks = [
    {
      icon: Gift,
      title: "Exclusive Discounts",
      description: "Get up to 15% off on all products as a club member",
    },
    {
      icon: Truck,
      title: "Free Delivery",
      description: "Enjoy free delivery on all orders above ₹299",
    },
    {
      icon: Star,
      title: "Early Access",
      description: "Be the first to try new products and seasonal specials",
    },
    {
      icon: Heart,
      title: "Health Tips",
      description: "Receive monthly newsletters with nutrition tips and recipes",
    },
    {
      icon: Bell,
      title: "Priority Support",
      description: "Get priority customer service and faster order processing",
    },
    {
      icon: Check,
      title: "Quality Guarantee",
      description: "100% satisfaction guarantee on all purchases",
    },
  ]

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-green-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-b from-background to-muted/20">
      {/* Hero Section */}
      {/* <section className="bg-primary text-primary-foreground py-12 md:py-20">
        <div className="px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-3xl md:text-5xl font-bold mb-4 text-balance">Welcome to Good Food Club</h1>
            <p className="text-lg md:text-xl opacity-90 text-pretty">
              Join our community of health-conscious food lovers and enjoy exclusive benefits
            </p>
          </div>
        </div>
      </section> */}


      <section className="relative py-12 md:py-24">
      {/* Background Image */}
      <div className="absolute inset-0">
       <Image
          src={gfcbanner} // Imported image
          alt="Good Food Club Background"
          fill
          className="object-center" // Tailwind classes replacing style
          quality={80} // Adjust quality for optimization
          priority // Optional: Prioritize loading for above-the-fold images
        />
        {/* Overlay for text readability */}
        <div className="absolute inset-0 bg-black/20"></div>
      </div>
      {/* Content */}
      <div className="relative px-4">
        <div className="max-w-3xl mx-auto text-center text-primary-foreground">
          <h1 className="text-2xl md:text-3xl font-normal mb-4 text-balance">
         WELCOME TO
          </h1>
          <p className="text-lg md:text-7xl font-bold opacity-90 text-pretty">
           Good Food Club
          </p>
         <p className="text-lg md:text-xl opacity-90 text-pretty">
          Join our community of health-conscious food 
           lovers and enjoy exclusive benefits
         </p>
        </div>
      </div>
    </section>

      <section className="py-12 md:py-16">
        <div className="px-4">
          <div className="max-w-4xl mx-auto">
            <Card className="border-2">
              <CardHeader>
                <CardTitle className="text-2xl md:text-3xl">About Good Food Club</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Good Food Club is our way of saying thank you to our loyal customers who believe in the power of
                  wholesome, nutritious food. We are committed to bringing you the finest quality flours and chapatis,
                  made with traditional methods and modern hygiene standards.
                </p>
                <p>
                  Our mission is to make healthy eating accessible and affordable for every family in Hyderabad. By
                  joining the Good Food Club, you become part of a community that values quality, health, and
                  sustainability.
                </p>
                <p className="font-medium text-foreground">
                  As a member, you'll enjoy exclusive perks, special offers, and be the first to know about our new
                  products and seasonal specials.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Membership Perks */}
      <section className="py-12 md:py-16 bg-muted/30">
        <div className="px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-center mb-8 md:mb-12">Membership Perks</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {perks.map((perk, index) => {
                const Icon = perk.icon
                return (
                  <Card key={index} className="border-2 hover:border-primary transition-colors">
                    <CardHeader>
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-3">
                        <Icon className="w-6 h-6 text-primary" />
                      </div>
                      <CardTitle className="text-lg">{perk.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground text-sm leading-relaxed">{perk.description}</p>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Membership Form - Only show if fetch is successful */}
      {!fetchError && formConfig && (
        <section className="py-12 md:py-16">
          <div className="px-4">
            <div className="max-w-2xl mx-auto">
              <Card className="border-2">
                <CardHeader>
                  <CardTitle className="text-2xl md:text-3xl text-center">{formConfig.title}</CardTitle>
                  <CardDescription className="text-center text-base">{formConfig.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  {isSubmitted ? (
                    <div className="text-center py-8">
                      <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                        <Check className="w-8 h-8 text-primary" />
                      </div>
                      <h3 className="text-xl font-semibold mb-2">Welcome to Good Food Club!</h3>
                      <p className="text-muted-foreground mb-6">
                        Thank you for joining. We've sent a confirmation email to {formData.email || "your email"}
                      </p>
                      <Button onClick={() => setIsSubmitted(false)} variant="outline">
                        Register Another Member
                      </Button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      {formConfig.fields.map((field: FormField) => (
                        <div key={field.label} className="space-y-2">
                          <Label htmlFor={field.label}>{field.label}{field.required ? " *" : ""}</Label>
                          <Input
                            id={field.label}
                            type={field.type}
                            placeholder={field.placeholder || `Enter your ${field.label.toLowerCase()}`}
                            value={formData[field.label] || ""}
                            onChange={(e) => handleChange(field.label, e.target.value)}
                            maxLength={field.type === "tel" ? 10 : undefined}
                            className={errors[field.label] ? "border-destructive" : ""}
                          />
                          {errors[field.label] && <p className="text-sm text-destructive">{errors[field.label]}</p>}
                        </div>
                      ))}
                      {errors.submit && <p className="text-sm text-destructive">{errors.submit}</p>}
                      <Button type="submit" className="w-full" size="lg">
                        Join Good Food Club
                      </Button>
                      <p className="text-xs text-muted-foreground text-center">
                        By joining, you agree to receive promotional emails and updates from Mission Good Food
                      </p>
                    </form>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      )}

      {/* Display fetch error if it occurs */}
      {fetchError && (
        <section className="py-12 md:py-16 text-center">
          <div className="px-4">
            <p className="text-destructive">{fetchError}</p>
          </div>
        </section>
      )}
    </div>
  )
}



