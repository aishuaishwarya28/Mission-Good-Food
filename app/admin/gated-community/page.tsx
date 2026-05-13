
"use client"

import { useState, useEffect } from "react"
import { Plus, Pencil, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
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
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import { RecordForm } from "@/components/record-form"
import type { ProductDocument } from "@/lib/typesense"
import { Database } from "lucide-react" // Declared the Database variable

export default function RecordsPage() {
  const [records, setRecords] = useState<ProductDocument[]>([])
  const [loading, setLoading] = useState(true)
  const [formOpen, setFormOpen] = useState(false)
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [selectedRecord, setSelectedRecord] = useState<ProductDocument | null>(null)
  const [recordToDelete, setRecordToDelete] = useState<string | null>(null)

  const fetchRecords = async () => {
    try {
      const response = await fetch("/api/records")
      const data = await response.json()
      setRecords(data.records || [])
    } catch (error) {
      console.error("[v0] Error fetching records:", error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchRecords()
  }, [])

  const handleCreate = () => {
    setSelectedRecord(null)
    setFormOpen(true)
  }

  const handleEdit = (record: ProductDocument) => {
    setSelectedRecord(record)
    setFormOpen(true)
  }

  const handleDeleteClick = (id: string) => {
    setRecordToDelete(id)
    setDeleteDialogOpen(true)
  }

  const handleDeleteConfirm = async () => {
    if (!recordToDelete) return

    try {
      const response = await fetch(`/api/records/${recordToDelete}`, {
        method: "DELETE",
      })

      if (!response.ok) throw new Error("Failed to delete record")

      await fetchRecords()
      setDeleteDialogOpen(false)
      setRecordToDelete(null)
    } catch (error) {
      console.error("[v0] Error deleting record:", error)
      alert("Failed to delete record")
    }
  }

  return (
    <SidebarProvider>
      {/* <AppSidebar /> */}
      <main className="flex-1 w-full">
        <div className="flex flex-col h-screen">
          <header className="border-b bg-background sticky top-0 z-10">
            <div className="flex items-center gap-4 px-6 py-4">
              {/* <SidebarTrigger /> */}
              <h1 className="text-2xl font-semibold">Records Management</h1>
            </div>
          </header>

          <div className="flex-1 overflow-auto p-6">
            <div className="max-w-7xl mx-auto space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-semibold">Product Records</h2>
                  <p className="text-sm text-muted-foreground">Manage your Typesense collection records</p>
                </div>
                <Button onClick={handleCreate}>
                  <Plus className="mr-2 h-4 w-4" />
                  Create Record
                </Button>
              </div>

              {loading ? (
                <div className="flex items-center justify-center py-12">
                  <p className="text-muted-foreground">Loading records...</p>
                </div>
              ) : records.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 border rounded-lg bg-muted/20">
                  <Database className="h-12 w-12 text-muted-foreground mb-4" />
                  <p className="text-lg font-medium mb-2">No records found</p>
                  <p className="text-sm text-muted-foreground mb-4">Get started by creating your first record</p>
                  <Button onClick={handleCreate}>
                    <Plus className="mr-2 h-4 w-4" />
                    Create Record
                  </Button>
                </div>
              ) : (
                <div className="border rounded-lg">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>area</TableHead>
                        <TableHead>pincode</TableHead>
                        {/* <TableHead>Category</TableHead> */}
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {records.map((record) => (
                        <TableRow key={record.id}>
                          <TableCell className="font-medium">{record.name}</TableCell>
                          <TableCell className="max-w-md truncate">{record.area}</TableCell>
                          {/* <TableCell>${record.price.toFixed(2)}</TableCell> */}
                          <TableCell>{record.pincode}</TableCell>
                          <TableCell className="text-right">
                            <div className="flex items-center justify-end gap-2">
                              {/* <Button variant="ghost" size="icon" onClick={() => handleEdit(record)}>
                                <Pencil className="h-4 w-4" />
                              </Button> */}
                              <Button variant="ghost" size="icon" onClick={() => handleDeleteClick(record.id)}>
                                <Trash2 className="h-4 w-4 text-destructive" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <RecordForm open={formOpen} onOpenChange={setFormOpen} record={selectedRecord} onSuccess={fetchRecords} />

      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the record from your Typesense collection.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteConfirm}>Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </SidebarProvider>
  )
}
