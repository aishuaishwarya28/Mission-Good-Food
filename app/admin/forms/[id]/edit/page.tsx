"use client"

import { useEffect, useState } from "react"
import { FormBuilder } from "@/components/form-builder"
import { useParams } from "next/navigation"
import { Card, CardContent } from "@/components/ui/card"

export default function EditFormPage() {
  const params = useParams()
  const [form, setForm] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchForm = async () => {

   

      try {
        const response = await fetch(`/api/forms/${encodeURIComponent(params.id as string)}`)
        if (!response.ok) throw new Error("Failed to fetch form")

        const forms = await response.json()
        const activeForm = forms.find((form: any) => form.isActive) || forms[0]

        if (activeForm) {
          setForm(activeForm)
        } else {
          setError("No form found")
        }
      } catch (err) {
        console.error(err)
        setError("Failed to load form")
      } finally {
        setLoading(false)
      }
    }

    fetchForm()
  }, [params.id])

  if (loading) {
    return (
      <Card>
        <CardContent className="py-12 text-center">
          <p className="text-muted-foreground">Loading...</p>
        </CardContent>
      </Card>
    )
  }

  if (error || !form) {
    return (
      <Card>
        <CardContent className="py-12 text-center">
          <p className="text-muted-foreground">{error || "Form not found"}</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Edit Form</h1>
        <p className="text-muted-foreground">Update your form fields and settings</p>
      </div>
      <FormBuilder existingForm={form} />
    </div>
  )
}
