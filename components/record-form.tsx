
"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import type { ProductDocument } from "@/lib/typesense"

interface RecordFormProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  record?: ProductDocument | null
  onSuccess: () => void
}

export function RecordForm({ open, onOpenChange, record, onSuccess }: RecordFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    area: "",
    pincode: "",
   
  })
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (record) {
      setFormData({
        name: record.name,
        area: record.description,
        pincode: record.price.toString()
        // category: record.category,
      })
    } else {
      setFormData({
        name: "",
        area: "",
        pincode: "",
        // category: "",
      })
    }
  }, [record])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const url = record ? `/api/records/${record.id}` : "/api/records"
      const method = record ? "PATCH" : "POST"

      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })
   

      if (!response.ok) throw new Error("Failed to save record")

      onSuccess()
      onOpenChange(false)
    } catch (error) {
      console.error("[v0] Error saving record:", error)
      alert("Failed to save record")
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>{record ? "Edit Record" : "Create New Record"}</DialogTitle>
          <DialogDescription>
            {record ? "Update the record details below." : "Fill in the details to create a new record."}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="area">Area</Label>
              <Textarea
                id="description"
                value={formData.area}
                onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="pincode">Pincode</Label>
              <Input
                id="price"
                type="number"
                step="0.01"
                value={formData.pincode}
                onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                required
              />
            </div>
            {/* <div className="grid gap-2">
              <Label htmlFor="category">Category</Label>
              <Input
                id="category"
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                required
              />
            </div> */}
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? "Saving..." : record ? "Update" : "Create"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
