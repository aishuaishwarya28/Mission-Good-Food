
"use client"

import { FormBuilder } from "@/components/form-builder"

export default function NewFormPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Create New Form</h1>
        <p className="text-muted-foreground">Build a custom form with drag-and-drop fields</p>
      </div>
      <FormBuilder />
    </div>
  )
}
