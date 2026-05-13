"use client"

import { useEffect, useState } from "react"
import { useForms } from "../../../lib/forms-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Plus, Edit, Trash2, Eye, Copy } from "lucide-react"
import Link from "next/link"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { useToast } from "@/hooks/use-toast"
import { Skeleton } from "@/components/ui/skeleton" // 👈 make sure you have this component

export default function FormsPage() {
  const { getFormSubmissions } = useForms()
  const [forms, setForms] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const { toast } = useToast()

  // 🔁 Fetch all forms
  const fetchForms = async () => {
    try {
      setLoading(true)
      const response = await fetch("/api/forms")
      if (!response.ok) {
        throw new Error("Failed to fetch form data")
      }
      const forms = await response.json()
      setForms(forms)
    } catch (error) {
      console.error("Error fetching form:", error)
      toast({
        title: "Error",
        description: "Failed to load forms. Please try again.",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchForms()
  }, [])

  // 🗑️ Delete handler
  const handleDelete = async () => {
    if (deleteId) {
      try {
        const response = await fetch(`/api/forms/${deleteId}`, { method: "DELETE" })
        if (!response.ok) {
          const errorData = await response.json()
          throw new Error(errorData.error || "Failed to delete form")
        }

        toast({
          title: "Form deleted",
          description: "The form has been successfully deleted.",
        })

        // Refetch forms after delete
        await fetchForms()
      } catch (error) {
        console.error("Error deleting form:", error)
        toast({
          title: "Error",
          description: "Failed to delete the form.",
          variant: "destructive",
        })
      } finally {
        setDeleteId(null)
      }
    }
  }

  // 📋 Copy link
  const copyFormLink = (formId: string) => {
    const link = `${window.location.origin}/forms/${formId}`
    navigator.clipboard.writeText(link)
    toast({
      title: "Link copied",
      description: "Form link has been copied to clipboard.",
    })
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Forms</h1>
          <p className="text-muted-foreground">Create and manage your custom forms</p>
        </div>
        <Button asChild>
          <Link href="/admin/forms/new">
            <Plus className="mr-2 h-4 w-4" />
            Create Form
          </Link>
        </Button>
      </div>

      {/* 🦴 Skeleton Loader */}
      {loading ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[...Array(6)].map((_, i) => (
            <Card key={i}>
              <CardHeader>
                <Skeleton className="h-6 w-3/4 mb-2 bg-gray-300" />
                <Skeleton className="h-4 w-1/2 bg-gray-300" />
              </CardHeader>
              <CardContent className="space-y-3">
                <Skeleton className="h-4 w-1/3 bg-gray-300" />
                <Skeleton className="h-4 w-1/4 bg-gray-300" />
                <div className="flex gap-2">
                  <Skeleton className="h-8 w-full bg-gray-300" />
                  <Skeleton className="h-8 w-8 bg-gray-300" />
                  <Skeleton className="h-8 w-8 bg-gray-300" />
                  <Skeleton className="h-8 w-8 bg-gray-300" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : forms.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <p className="text-muted-foreground mb-4">No forms created yet</p>
            <Button asChild>
              <Link href="/admin/forms/new">
                <Plus className="mr-2 h-4 w-4" />
                Create Your First Form
              </Link>
            </Button>
          </CardContent>
        </Card>
      ) : (
        // ✅ Render forms
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {forms.map((form) => {
            const submissionCount = getFormSubmissions(form.id)?.length || 0
            return (
              <Card key={form.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-lg">{form.title}</CardTitle>
                      {form.description && (
                        <CardDescription className="mt-1 line-clamp-2">{form.description}</CardDescription>
                      )}
                    </div>
                    <Badge variant={form.isActive ? "default" : "secondary"}>
                      {form.isActive ? "Active" : "Inactive"}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Fields:</span>
                      <span className="font-medium">{form.fields.length}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Submissions:</span>
                      <span className="font-medium">{submissionCount}</span>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1 bg-transparent"
                        onClick={() => copyFormLink(form.id)}
                      >
                        <Copy className="mr-2 h-3 w-3" />
                        Copy Link
                      </Button>
                      <Button variant="outline" size="sm" asChild>
                        <Link href={`/forms/${form.id}`}>
                          <Eye className="h-3 w-3" />
                        </Link>
                      </Button>
                      <Button variant="outline" size="sm" asChild>
                        <Link href={`/admin/forms/${form.id}/edit`}>
                          <Edit className="h-3 w-3" />
                        </Link>
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => setDeleteId(form.id)}>
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      )}

      {/* 🗑️ Delete Confirmation Dialog */}
      <AlertDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the form and all its submissions.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete}>Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
