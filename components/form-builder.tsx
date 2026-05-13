
// "use client"

// import { useState } from "react"
// import { useForms, type Form, type FormField, type FormFieldType } from "@/lib/forms-context"
// import { Button } from "@/components/ui/button"
// import { Input } from "@/components/ui/input"
// import { Label } from "@/components/ui/label"
// import { Textarea } from "@/components/ui/textarea"
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
// import { Switch } from "@/components/ui/switch"
// import { Plus, Trash2, GripVertical, Save } from "lucide-react"
// import { useRouter } from "next/navigation"
// import { useToast } from "@/hooks/use-toast"

// interface FormBuilderProps {
//   existingForm?: Form
// }

// export function FormBuilder({ existingForm }: FormBuilderProps) {
//   const { addForm, updateForm } = useForms()
//   const router = useRouter()
//   const { toast } = useToast()

//   const [title, setTitle] = useState(existingForm?.title || "")
//   const [description, setDescription] = useState(existingForm?.description || "")
//   const [isActive, setIsActive] = useState(existingForm?.isActive ?? true)
//   const [fields, setFields] = useState<FormField[]>(existingForm?.fields || [])

//   const addField = () => {
//     const newField: FormField = {
//       id: `field-${Date.now()}`,
//       type: "text",
//       label: "New Field",
//       placeholder: "",
//       required: false,
//     }
//     setFields([...fields, newField])
//   }

//   const updateField = (id: string, updates: Partial<FormField>) => {
//     setFields(fields.map((field) => (field.id === id ? { ...field, ...updates } : field)))
//   }

//   const deleteField = (id: string) => {
//     setFields(fields.filter((field) => field.id !== id))
//   }

//   const moveField = (index: number, direction: "up" | "down") => {
//     const newFields = [...fields]
//     const targetIndex = direction === "up" ? index - 1 : index + 1
//     if (targetIndex < 0 || targetIndex >= newFields.length) return
//     ;[newFields[index], newFields[targetIndex]] = [newFields[targetIndex], newFields[index]]
//     setFields(newFields)
//   }

//   const handleSave = () => {
//     if (!title.trim()) {
//       toast({
//         title: "Error",
//         description: "Please enter a form title",
//         variant: "destructive",
//       })
//       return
//     }

//     if (fields.length === 0) {
//       toast({
//         title: "Error",
//         description: "Please add at least one field",
//         variant: "destructive",
//       })
//       return
//     }

//     if (existingForm) {
//       updateForm(existingForm.id, {
//         title,
//         description,
//         fields,
//         isActive,
//       })
//       toast({
//         title: "Form updated",
//         description: "Your form has been successfully updated.",
//       })
//     } else {
//       addForm({
//         title,
//         description,
//         fields,
//         isActive,
//       })
//       toast({
//         title: "Form created",
//         description: "Your form has been successfully created.",
//       })
//     }

//     router.push("/admin/forms")
//   }

//   return (
//     <div className="grid gap-6 lg:grid-cols-2">
//       {/* Form Settings */}
//       <div className="space-y-6">
//         <Card>
//           <CardHeader>
//             <CardTitle>Form Settings</CardTitle>
//             <CardDescription>Configure your form details</CardDescription>
//           </CardHeader>
//           <CardContent className="space-y-4">
//             <div className="space-y-2">
//               <Label htmlFor="title">Form Title</Label>
//               <Input id="title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Contact Form" />
//             </div>

//             <div className="space-y-2">
//               <Label htmlFor="description">Description (Optional)</Label>
//               <Textarea
//                 id="description"
//                 value={description}
//                 onChange={(e) => setDescription(e.target.value)}
//                 placeholder="Brief description of your form"
//                 rows={3}
//               />
//             </div>

//             <div className="flex items-center justify-between">
//               <div className="space-y-0.5">
//                 <Label htmlFor="active">Active Status</Label>
//                 <p className="text-sm text-muted-foreground">Make this form available to users</p>
//               </div>
//               <Switch id="active" checked={isActive} onCheckedChange={setIsActive} />
//             </div>
//           </CardContent>
//         </Card>

//         {/* Form Fields */}
//         <Card>
//           <CardHeader>
//             <div className="flex items-center justify-between">
//               <div>
//                 <CardTitle>Form Fields</CardTitle>
//                 <CardDescription>Add and configure form fields</CardDescription>
//               </div>
//               <Button onClick={addField} size="sm">
//                 <Plus className="mr-2 h-4 w-4" />
//                 Add Field
//               </Button>
//             </div>
//           </CardHeader>
//           <CardContent>
//             {fields.length === 0 ? (
//               <p className="text-sm text-muted-foreground text-center py-8">
//                 No fields added yet. Click "Add Field" to start building your form.
//               </p>
//             ) : (
//               <div className="space-y-4">
//                 {fields.map((field, index) => (
//                   <Card key={field.id}>
//                     <CardContent className="pt-6 space-y-4">
//                       <div className="flex items-start gap-2">
//                         <div className="flex flex-col gap-1 mt-2">
//                           <Button
//                             variant="ghost"
//                             size="sm"
//                             className="h-6 w-6 p-0"
//                             onClick={() => moveField(index, "up")}
//                             disabled={index === 0}
//                           >
//                             <GripVertical className="h-4 w-4" />
//                           </Button>
//                         </div>
//                         <div className="flex-1 space-y-3">
//                           <div className="grid grid-cols-2 gap-3">
//                             <div className="space-y-2">
//                               <Label>Field Type</Label>
//                               <Select
//                                 value={field.type}
//                                 onValueChange={(value: FormFieldType) => updateField(field.id, { type: value })}
//                               >
//                                 <SelectTrigger>
//                                   <SelectValue />
//                                 </SelectTrigger>
//                                 <SelectContent>
//                                   <SelectItem value="text">Text</SelectItem>
//                                   <SelectItem value="email">Email</SelectItem>
//                                   <SelectItem value="tel">Phone</SelectItem>
//                                   <SelectItem value="number">Number</SelectItem>
//                                   <SelectItem value="date">Date</SelectItem>
//                                   <SelectItem value="textarea">Textarea</SelectItem>
//                                   <SelectItem value="select">Select</SelectItem>
//                                   <SelectItem value="checkbox">Checkbox</SelectItem>
//                                   <SelectItem value="radio">Radio</SelectItem>
//                                 </SelectContent>
//                               </Select>
//                             </div>
//                             <div className="space-y-2">
//                               <Label>Label</Label>
//                               <Input
//                                 value={field.label}
//                                 onChange={(e) => updateField(field.id, { label: e.target.value })}
//                                 placeholder="Field label"
//                               />
//                             </div>
//                           </div>

//                           <div className="space-y-2">
//                             <Label>Placeholder (Optional)</Label>
//                             <Input
//                               value={field.placeholder || ""}
//                               onChange={(e) => updateField(field.id, { placeholder: e.target.value })}
//                               placeholder="Enter placeholder text"
//                             />
//                           </div>

//                           {(field.type === "select" || field.type === "radio" || field.type === "checkbox") && (
//                             <div className="space-y-2">
//                               <Label>Options (comma-separated)</Label>
//                               <Input
//                                 value={field.options?.join(", ") || ""}
//                                 onChange={(e) =>
//                                   updateField(field.id, {
//                                     options: e.target.value.split(",").map((o) => o.trim()),
//                                   })
//                                 }
//                                 placeholder="Option 1, Option 2, Option 3"
//                               />
//                             </div>
//                           )}

//                           <div className="flex items-center justify-between">
//                             <div className="flex items-center gap-2">
//                               <Switch
//                                 id={`required-${field.id}`}
//                                 checked={field.required}
//                                 onCheckedChange={(checked) => updateField(field.id, { required: checked })}
//                               />
//                               <Label htmlFor={`required-${field.id}`} className="text-sm">
//                                 Required field
//                               </Label>
//                             </div>
//                             <Button variant="ghost" size="sm" onClick={() => deleteField(field.id)}>
//                               <Trash2 className="h-4 w-4 text-destructive" />
//                             </Button>
//                           </div>
//                         </div>
//                       </div>
//                     </CardContent>
//                   </Card>
//                 ))}
//               </div>
//             )}
//           </CardContent>
//         </Card>

//         <div className="flex gap-3">
//           <Button onClick={handleSave} className="flex-1">
//             <Save className="mr-2 h-4 w-4" />
//             {existingForm ? "Update Form" : "Create Form"}
//           </Button>
//           <Button variant="outline" onClick={() => router.push("/admin/forms")}>
//             Cancel
//           </Button>
//         </div>
//       </div>

//       {/* Preview */}
//       <div className="lg:sticky lg:top-6 lg:h-fit">
//         <Card>
//           <CardHeader>
//             <CardTitle>Preview</CardTitle>
//             <CardDescription>How your form will look to users</CardDescription>
//           </CardHeader>
//           <CardContent>
//             <div className="space-y-4 p-4 border rounded-lg bg-muted/50">
//               <div>
//                 <h3 className="text-xl font-semibold">{title || "Form Title"}</h3>
//                 {description && <p className="text-sm text-muted-foreground mt-1">{description}</p>}
//               </div>

//               {fields.length === 0 ? (
//                 <p className="text-sm text-muted-foreground text-center py-8">Add fields to see preview</p>
//               ) : (
//                 <div className="space-y-4">
//                   {fields.map((field) => (
//                     <div key={field.id} className="space-y-2">
//                       <Label>
//                         {field.label}
//                         {field.required && <span className="text-destructive ml-1">*</span>}
//                       </Label>
//                       {field.type === "textarea" ? (
//                         <Textarea placeholder={field.placeholder} disabled />
//                       ) : field.type === "select" ? (
//                         <Select disabled>
//                           <SelectTrigger>
//                             <SelectValue placeholder={field.placeholder || "Select an option"} />
//                           </SelectTrigger>
//                         </Select>
//                       ) : field.type === "checkbox" || field.type === "radio" ? (
//                         <div className="space-y-2">
//                           {field.options?.map((option, i) => (
//                             <div key={i} className="flex items-center gap-2">
//                               <input type={field.type} disabled />
//                               <Label className="font-normal">{option}</Label>
//                             </div>
//                           ))}
//                         </div>
//                       ) : (
//                         <Input type={field.type} placeholder={field.placeholder} disabled />
//                       )}
//                     </div>
//                   ))}
//                   <Button className="w-full" disabled>
//                     Submit
//                   </Button>
//                 </div>
//               )}
//             </div>
//           </CardContent>
//         </Card>
//       </div>
//     </div>
//   )
// }



"use client"

import { useState } from "react"
import { useForms, type Form, type FormField, type FormFieldType } from "@/lib/forms-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Plus, Trash2, GripVertical, Save } from "lucide-react"
import { useRouter } from "next/navigation"
import { useToast } from "@/hooks/use-toast"

interface FormBuilderProps {
  existingForm?: Form
}

export function FormBuilder({ existingForm }: FormBuilderProps) {
  const { addForm, updateForm } = useForms()
  const router = useRouter()
  const { toast } = useToast()

  const [title, setTitle] = useState(existingForm?.title || "")
  const [description, setDescription] = useState(existingForm?.description || "")
  const [isActive, setIsActive] = useState(existingForm?.isActive ?? true)
  const [fields, setFields] = useState<FormField[]>(existingForm?.fields || [])

  const addField = () => {
    const newField: FormField = {
      id: `field-${Date.now()}`,
      type: "text",
      label: "New Field",
      placeholder: "",
      required: false,
    }
    setFields([...fields, newField])
  }

  const updateField = (id: string, updates: Partial<FormField>) => {
    setFields(fields.map((field) => (field.id === id ? { ...field, ...updates } : field)))
  }

  const deleteField = (id: string) => {
    setFields(fields.filter((field) => field.id !== id))
  }

  const moveField = (index: number, direction: "up" | "down") => {
    const newFields = [...fields]
    const targetIndex = direction === "up" ? index - 1 : index + 1
    if (targetIndex < 0 || targetIndex >= newFields.length) return
    ;[newFields[index], newFields[targetIndex]] = [newFields[targetIndex], newFields[index]]
    setFields(newFields)
  }

  const handleSave = async () => {
    if (!title.trim()) {
      toast({
        title: "Error",
        description: "Please enter a form title",
        variant: "destructive",
      })
      return
    }

    if (fields.length === 0) {
      toast({
        title: "Error",
        description: "Please add at least one field",
        variant: "destructive",
      })
      return
    }

    try {
      let savedForm
      if (existingForm) {
        // Update existing form (assuming you have an update API or keep existing logic)
              const response = await fetch(`/api/forms/${existingForm.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, description, fields, isActive }),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || "Failed to update form")
      }

      savedForm = await response.json()

      toast({
        title: "Form updated",
        description: "Your form has been successfully updated.",
      })
      } else {
        // Create new form via API
        const response = await fetch("/api/forms", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            title,
            description,
            fields,
            isActive,
          }),
        })

        if (!response.ok) {
          const errorData = await response.json()
          throw new Error(errorData.error || "Failed to create form")
        }

        const newForm = await response.json()
        // Optionally update local state/context with the new form
        addForm({
          id: newForm.id,
          title: newForm.title,
          description: newForm.description,
          fields: newForm.fields,
          isActive: newForm.isActive,
          createdAt: newForm.createdAt,
          updatedAt: newForm.updatedAt,
        })

        toast({
          title: "Form created",
          description: "Your form has been successfully created.",
        })
      }

      router.push("/admin/forms")
    } catch (error) {
      console.error("Error saving form:", error)
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "An unexpected error occurred",
        variant: "destructive",
      })
    }
  }

  // Rest of the component remains unchanged
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* Form Settings */}
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Form Settings</CardTitle>
            <CardDescription>Configure your form details</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="title">Form Title</Label>
              <Input id="title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Contact Form" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description (Optional)</Label>
              <Textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Brief description of your form"
                rows={3}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="active">Active Status</Label>
                <p className="text-sm text-muted-foreground">Make this form available to users</p>
              </div>
              <Switch id="active" checked={isActive} onCheckedChange={setIsActive} />
            </div>
          </CardContent>
        </Card>

        {/* Form Fields */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Form Fields</CardTitle>
                <CardDescription>Add and configure form fields</CardDescription>
              </div>
              <Button onClick={addField} size="sm">
                <Plus className="mr-2 h-4 w-4" />
                Add Field
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {fields.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-8">
                No fields added yet. Click "Add Field" to start building your form.
              </p>
            ) : (
              <div className="space-y-4">
                {fields.map((field, index) => (
                  <Card key={field.id}>
                    <CardContent className="pt-6 space-y-4">
                      <div className="flex items-start gap-2">
                        <div className="flex flex-col gap-1 mt-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-6 w-6 p-0"
                            onClick={() => moveField(index, "up")}
                            disabled={index === 0}
                          >
                            <GripVertical className="h-4 w-4" />
                          </Button>
                        </div>
                        <div className="flex-1 space-y-3">
                          <div className="grid grid-cols-2 gap-3">
                            <div className="space-y-2">
                              <Label>Field Type</Label>
                              <Select
                                value={field.type}
                                onValueChange={(value: FormFieldType) => updateField(field.id, { type: value })}
                              >
                                <SelectTrigger>
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="text">Text</SelectItem>
                                  <SelectItem value="email">Email</SelectItem>
                                  <SelectItem value="tel">Phone</SelectItem>
                                  <SelectItem value="number">Number</SelectItem>
                                  <SelectItem value="date">Date</SelectItem>
                                  <SelectItem value="textarea">Textarea</SelectItem>
                                  <SelectItem value="select">Select</SelectItem>
                                  <SelectItem value="checkbox">Checkbox</SelectItem>
                                  <SelectItem value="radio">Radio</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                            <div className="space-y-2">
                              <Label>Label</Label>
                              <Input
                                value={field.label}
                                onChange={(e) => updateField(field.id, { label: e.target.value })}
                                placeholder="Field label"
                              />
                            </div>
                          </div>

                          <div className="space-y-2">
                            <Label>Placeholder (Optional)</Label>
                            <Input
                              value={field.placeholder || ""}
                              onChange={(e) => updateField(field.id, { placeholder: e.target.value })}
                              placeholder="Enter placeholder text"
                            />
                          </div>

                          {(field.type === "select" || field.type === "radio" || field.type === "checkbox") && (
                            <div className="space-y-2">
                              <Label>Options (comma-separated)</Label>
                              <Input
                                value={field.options?.join(", ") || ""}
                                onChange={(e) =>
                                  updateField(field.id, {
                                    options: e.target.value.split(",").map((o) => o.trim()),
                                  })
                                }
                                placeholder="Option 1, Option 2, Option 3"
                              />
                            </div>
                          )}

                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <Switch
                                id={`required-${field.id}`}
                                checked={field.required}
                                onCheckedChange={(checked) => updateField(field.id, { required: checked })}
                              />
                              <Label htmlFor={`required-${field.id}`} className="text-sm">
                                Required field
                              </Label>
                            </div>
                            <Button variant="ghost" size="sm" onClick={() => deleteField(field.id)}>
                              <Trash2 className="h-4 w-4 text-destructive" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <div className="flex gap-3">
          <Button onClick={handleSave} className="flex-1">
            <Save className="mr-2 h-4 w-4" />
            {existingForm ? "Update Form" : "Create Form"}
          </Button>
          <Button variant="outline" onClick={() => router.push("/admin/forms")}>
            Cancel
          </Button>
        </div>
      </div>

      {/* Preview */}
      <div className="lg:sticky lg:top-6 lg:h-fit">
        <Card>
          <CardHeader>
            <CardTitle>Preview</CardTitle>
            <CardDescription>How your form will look to users</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4 p-4 border rounded-lg bg-muted/50">
              <div>
                <h3 className="text-xl font-semibold">{title || "Form Title"}</h3>
                {description && <p className="text-sm text-muted-foreground mt-1">{description}</p>}
              </div>

              {fields.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-8">Add fields to see preview</p>
              ) : (
                <div className="space-y-4">
                  {fields.map((field) => (
                    <div key={field.id} className="space-y-2">
                      <Label>
                        {field.label}
                        {field.required && <span className="text-destructive ml-1">*</span>}
                      </Label>
                      {field.type === "textarea" ? (
                        <Textarea placeholder={field.placeholder} disabled />
                      ) : field.type === "select" ? (
                        <Select disabled>
                          <SelectTrigger>
                            <SelectValue placeholder={field.placeholder || "Select an option"} />
                          </SelectTrigger>
                        </Select>
                      ) : field.type === "checkbox" || field.type === "radio" ? (
                        <div className="space-y-2">
                          {field.options?.map((option, i) => (
                            <div key={i} className="flex items-center gap-2">
                              <input type={field.type} disabled />
                              <Label className="font-normal">{option}</Label>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <Input type={field.type} placeholder={field.placeholder} disabled />
                      )}
                    </div>
                  ))}
                  <Button className="w-full" disabled>
                    Submit
                  </Button>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
