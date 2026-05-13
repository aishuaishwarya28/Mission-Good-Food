"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Home,
  Package,
  ShoppingCart,
  CreditCard,
  FileText,
  Eye,
  Edit,
  Copy,
  Trash2,
  Plus,
  Settings,
  Palette,
  Layout,
  Smartphone,
  Monitor,
  Tablet,
} from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { LayoutIcon } from "./components/layout-icon"
import { Columns2Icon } from "./components/columns2-icon"
import { Checkbox } from "@/components/ui/checkbox"

interface Template {
  id: string;
  name: string;
  preview: string;
  pageType: string;
  layout: string;
  components: Array<{
    componentId: string;
    enabled: boolean;
    order: number;
  }>;
}

interface PageComponent {
  id: string;
  label: string;
  height: string;
}

interface PageComponents {
  [key: string]: PageComponent[];
}

const pageTypes = [
  {
    id: "home",
    name: "Home Page",
    icon: Home,
    description: "Main landing page with hero sections, featured products, and content blocks",
    templates: 5,
    status: "active",
  },
  {
    id: "product-list",
    name: "Product List",
    icon: Package,
    description: "Category and search result pages with filtering and sorting options",
    templates: 8,
    status: "active",
  },
  {
    id: "product-page",
    name: "Product Page",
    icon: Package,
    description: "Individual product details with images, descriptions, and purchase options",
    templates: 6,
    status: "active",
  },
  {
    id: "cart",
    name: "Cart Page",
    icon: ShoppingCart,
    description: "Shopping cart with item management and checkout initiation",
    templates: 4,
    status: "active",
  },
  {
    id: "checkout",
    name: "Checkout Page",
    icon: CreditCard,
    description: "Multi-step checkout process with payment and shipping options",
    templates: 3,
    status: "active",
  },
  {
    id: "custom",
    name: "Page Designer",
    icon: FileText,
    description: "Custom page builder for any other pages and content",
    templates: 12,
    status: "active",
  },
]

const pageComponents: PageComponents = {
  home: [
    { id: "header", label: "Header", height: "h-16" },
    { id: "hero", label: "Hero Section", height: "h-16" },
    { id: "feature", label: "Feature Section", height: "h-16" },
    { id: "customize", label: "Customize Section", height: "h-16" },
    { id: "explore", label: "explore Section", height: "h-16" },
    { id: "footer", label: "Footer", height: "h-16" },
  ],
  "product-list": [
    { id: "header", label: "Header", height: "h-16" },
    { id: "filters", label: "Filter Section", height: "h-full" },
    { id: "productGrid", label: "Product Grid", height: "h-full" },
    { id: "pagination", label: "Pagination", height: "h-12" },
    { id: "footer", label: "Footer", height: "h-32" },
  ],
  "product-page": [
    { id: "header", label: "Header", height: "h-16" },
    { id: "gallery", label: "Product Gallery", height: "h-96" },
    { id: "details", label: "Product Details", height: "h-64" },
    { id: "description", label: "Description", height: "h-48" },
    { id: "relatedProducts", label: "Related Products", height: "h-64" },
    { id: "footer", label: "Footer", height: "h-32" },
  ],
  cart: [
    { id: "header", label: "Header", height: "h-16" },
    { id: "cartItems", label: "Cart Items", height: "h-96" },
    { id: "summary", label: "Cart Summary", height: "h-64" },
    { id: "recommendations", label: "Recommendations", height: "h-48" },
    { id: "footer", label: "Footer", height: "h-32" },
  ],
  checkout: [
    { id: "header", label: "Header", height: "h-16" },
    { id: "progress", label: "Checkout Progress", height: "h-12" },
    { id: "forms", label: "Checkout Forms", height: "h-full" },
    { id: "orderSummary", label: "Order Summary", height: "h-64" },
    { id: "footer", label: "Footer", height: "h-32" },
  ],
  custom: [
    { id: "header", label: "Header", height: "h-16" },
    { id: "hero", label: "Hero Section", height: "h-96" },
    { id: "content", label: "Content Block", height: "h-full" },
    { id: "gallery", label: "Gallery", height: "h-64" },
    { id: "contact", label: "Contact Form", height: "h-64" },
    { id: "footer", label: "Footer", height: "h-32" },
  ],
}

export default function LayoutDesigner() {
  const [selectedPageType, setSelectedPageType] = useState("home")
  const [viewMode, setViewMode] = useState("desktop")
  const [isCustomizing, setIsCustomizing] = useState(false)
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null)
  const [selectedComponents, setSelectedComponents] = useState<string[]>([])
  const [selectedLayout, setSelectedLayout] = useState<string>("one-column")
  const [isSaving, setIsSaving] = useState(false)
  const [savedTemplates, setSavedTemplates] = useState<Template[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [isNewTemplate, setIsNewTemplate] = useState(false)
  const [templateName, setTemplateName] = useState('');

  useEffect(() => {
    // Load saved templates when page type changes
    const loadTemplates = async () => {
      setLoading(true)
      setError(null)
      try {
        const response = await fetch(`/api/templates?pageType=${selectedPageType}`)
        if (!response.ok) {
          throw new Error('Failed to load templates')
        }
        const data = await response.json()
        setSavedTemplates(data)
      } catch (error) {
        console.error("Failed to load templates:", error)
        setError(error instanceof Error ? error.message : 'Failed to load templates')
        setSavedTemplates([])
      } finally {
        setLoading(false)
      }
    }
    loadTemplates()
  }, [selectedPageType])

  const handleTemplateEdit = (template: Template) => {
    setSelectedTemplate(template)
    setIsCustomizing(true)
    setSelectedLayout(template.layout || "one-column")
    setSelectedComponents(
      template.components?.filter(c => c.enabled).map(c => c.componentId) || ['header', 'footer']
    )
  }

  const handleCustomize = async (template: Template) => {
    setSelectedTemplate(template)
    setSelectedLayout(template.layout || "one-column")

    try {
      setSelectedComponents(
        template.components?.filter((c: { enabled: boolean }) => c.enabled)
          .map((c: { componentId: string }) => c.componentId) || ['header', 'footer']
      )
    } catch (error) {
      console.error("Failed to load template details:", error)
      setSelectedComponents(['header', 'footer'])
    }

    setIsCustomizing(true)
  }

  const handleSaveTemplate = async () => {
    if (!selectedTemplate) return

    setIsSaving(true)
    try {
      // Always use the canonical order from pageComponents
      const canonicalOrder = pageComponents[selectedPageType] || [];
      const templateData = {
        id: selectedTemplate.id,
        name: selectedTemplate.name,
        pageType: selectedPageType,
        layout: selectedLayout,
        preview: selectedTemplate.preview || " ",
        components: canonicalOrder
          .filter(component => selectedComponents.includes(component.id))
          .map((component, idx) => ({
            componentId: component.id,
            enabled: true,
            order: idx
          }))
      }

      const response = await fetch('/api/templates', {
        method: selectedTemplate.id ? "PATCH" : "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(templateData),
      })

      if (!response.ok) {
        throw new Error("Failed to save template")
      }

      const savedTemplate = await response.json()
      setSavedTemplates(prev => {
        const index = prev.findIndex(t => t.id === savedTemplate.id)
        if (index >= 0) {
          return [...prev.slice(0, index), savedTemplate, ...prev.slice(index + 1)]
        }
        return [...prev, savedTemplate]
      })
      setIsCustomizing(false)
    } catch (error) {
      console.error("Error saving template:", error)
      setError(error instanceof Error ? error.message : 'Failed to save template')
    } finally {
      setIsSaving(false)
    }
  }

  const handleCreateTemplate = async () => {
    if (!selectedComponents) return

    setIsSaving(true)
    try {
      // Always use the canonical order from pageComponents
      const canonicalOrder = pageComponents[selectedPageType] || [];
      const templateData = {
        name: templateName,
        pageType: selectedPageType,
        layout: selectedLayout,
        preview: " ",
        components: canonicalOrder
          .filter(component => selectedComponents.includes(component.id))
          .map((component, idx) => ({
            componentId: component.id,
            enabled: true,
            order: idx
          }))
      }

      const response = await fetch('/api/templates', {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(templateData),
      })

      if (!response.ok) {
        throw new Error("Failed to create template")
      }

      const savedTemplate = await response.json()
      setSavedTemplates(prev => {
        const index = prev.findIndex(t => t.id === savedTemplate.id)
        if (index >= 0) {
          return [...prev.slice(0, index), savedTemplate, ...prev.slice(index + 1)]
        }
        return [...prev, savedTemplate]
      })
      setTemplateName('')
      setSelectedTemplate(null)
      setSelectedComponents([])
      setIsNewTemplate(false)
    } catch (error) {
      console.error("Error creating template:", error)
      setError(error instanceof Error ? error.message : 'Failed to create template')
    } finally {
      setIsSaving(false)
    }
  }

  const handleComponentToggle = (componentId: string) => {
    setSelectedComponents(prev =>
      prev.includes(componentId)
        ? prev.filter(id => id !== componentId)
        : [...prev, componentId]
    )
  }

  if (loading) {
    return <div className="flex items-center justify-center h-96">
      <div className="text-lg">Loading templates...</div>
    </div>
  }

  if (error) {
    return <div className="flex items-center justify-center h-96">
      <div className="text-lg text-red-500">Error: {error}</div>
    </div>
  }

  // console.log(savedTemplates, "Saved Templates")

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Layout Designer</h1>
          <p className="text-muted-foreground">Design and customize your store pages</p>
        </div>
        <div className="flex space-x-2">
          <Select value={viewMode} onValueChange={setViewMode}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="desktop">
                <div className="flex items-center">
                  <Monitor className="h-4 w-4 mr-2" />
                  Desktop
                </div>
              </SelectItem>
              <SelectItem value="tablet">
                <div className="flex items-center">
                  <Tablet className="h-4 w-4 mr-2" />
                  Tablet
                </div>
              </SelectItem>
              <SelectItem value="mobile">
                <div className="flex items-center">
                  <Smartphone className="h-4 w-4 mr-2" />
                  Mobile
                </div>
              </SelectItem>
            </SelectContent>
          </Select>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Create New
          </Button>
        </div>
      </div>

      <Tabs value={selectedPageType} onValueChange={setSelectedPageType}>
        <TabsList className="grid w-full grid-cols-6">
          {pageTypes.map((type) => (
            <TabsTrigger key={type.id} value={type.id} className="flex items-center space-x-2">
              <type.icon className="h-4 w-4" />
              <span className="hidden sm:inline">{type.name}</span>
            </TabsTrigger>
          ))}
        </TabsList>

        {pageTypes.map((pageType) => (
          <TabsContent key={pageType.id} value={pageType.id} className="space-y-6">
            {/* Page Type Info */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-green-100 rounded-lg">
                      <pageType.icon className="h-6 w-6 text-green-600" />
                    </div>
                    <div>
                      <CardTitle>{pageType.name}</CardTitle>
                      <CardDescription>{pageType.description}</CardDescription>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge variant="secondary">{savedTemplates.length} Templates</Badge>
                    <Badge variant="default">{pageType.status}</Badge>
                  </div>
                </div>
              </CardHeader>
            </Card>

            {/* Templates Grid */}
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {savedTemplates.map((template) => (
                <Card key={template.id} className="group hover:shadow-lg transition-shadow">
                  <CardHeader className="p-0">
                    <div className="aspect-video bg-gray-100 rounded-t-lg overflow-hidden">
                      <img
                        src="/images/placeholder.svg"
                        alt={template.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      />
                    </div>
                  </CardHeader>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold">{template.name}</h3>
                      <div className="flex space-x-1">
                        <Button variant="ghost" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm" onClick={() => handleTemplateEdit(template)}>
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Copy className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                    <div className="mt-3 flex space-x-2">
                      <Button size="sm" className="flex-1" onClick={() => handleCustomize(template)}>
                        <Palette className="h-4 w-4 mr-2" />
                        Customize
                      </Button>
                      <Button variant="outline" size="sm">
                        <Settings className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}

              {/* Add New Template Card */}
              <Card className="border-dashed border-2 hover:border-green-500 transition-colors cursor-pointer">
                <CardContent className="flex flex-col items-center justify-center h-full p-6 text-center">
                  <div className="p-4 bg-gray-100 rounded-full mb-4">
                    <Plus className="h-8 w-8 text-gray-400" />
                  </div>
                  <h3 className="font-semibold mb-2">Create New Template</h3>
                  <p className="text-sm text-muted-foreground mb-4">Start from scratch or import existing design</p>
                  <Button onClick={() => setIsNewTemplate(true)} variant="outline">
                    <Layout className="h-4 w-4 mr-2" />
                    Create Template
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
                <CardDescription>Common tasks for {pageType.name.toLowerCase()}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  <Button variant="outline" size="sm">
                    <Eye className="h-4 w-4 mr-2" />
                    Preview All
                  </Button>
                  <Button variant="outline" size="sm">
                    <Copy className="h-4 w-4 mr-2" />
                    Duplicate Template
                  </Button>
                  <Button variant="outline" size="sm">
                    <Settings className="h-4 w-4 mr-2" />
                    Global Settings
                  </Button>
                  <Button variant="outline" size="sm">
                    <Trash2 className="h-4 w-4 mr-2" />
                    Bulk Delete
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        ))}
      </Tabs>

      {/* Customization Dialog */}
      <Dialog open={isCustomizing} onOpenChange={setIsCustomizing}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Customize Template: {selectedTemplate?.name}</DialogTitle>
            <DialogDescription>Modify the layout and styling of your template</DialogDescription>
          </DialogHeader>

          <div className="grid grid-cols-3 gap-4">
            <div className="col-span-1 space-y-4">
              <div className="space-y-2">
                <Label htmlFor="template-name">Template Name</Label>
                <Input
                  id="template-name"
                  value={selectedTemplate?.name || ''}
                  onChange={(e) => setSelectedTemplate(prev =>
                    prev ? { ...prev, name: e.target.value } : null
                  )}
                />
              </div>

              <div className="space-y-2">
                <Label>Layout</Label>
                <div className="grid grid-cols-2 gap-2">
                  <Button
                    variant={selectedLayout === "one-column" ? "default" : "outline"}
                    className="justify-start"
                    onClick={() => setSelectedLayout("one-column")}
                  >
                    <LayoutIcon className="h-4 w-4 mr-2" />
                    One Column
                  </Button>
                  <Button
                    variant={selectedLayout === "two-column" ? "default" : "outline"}
                    className="justify-start"
                    onClick={() => setSelectedLayout("two-column")}
                  >
                    <Columns2Icon className="h-4 w-4 mr-2" />
                    Two Columns
                  </Button>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Color Scheme</Label>
                <div className="flex flex-wrap gap-2">
                  <Button variant="outline" className="w-8 h-8 p-0 bg-green-500" />
                  <Button variant="outline" className="w-8 h-8 p-0 bg-green-500" />
                  <Button variant="outline" className="w-8 h-8 p-0 bg-green-500" />
                  <Button variant="outline" className="w-8 h-8 p-0 bg-green-500" />
                  <Button variant="outline" className="w-8 h-8 p-0 bg-gray-500" />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Components</Label>
                <div className="space-y-1">
                  {pageComponents[selectedPageType]?.map((component) => (
                    <div key={component.id} className="flex items-center space-x-2">
                      <Checkbox
                        id={component.id}
                        checked={selectedComponents.includes(component.id)}
                        onCheckedChange={() => handleComponentToggle(component.id)}
                      />
                      <Label htmlFor={component.id}>{component.label}</Label>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="col-span-2 border rounded-md p-4">
              <div className="aspect-video bg-gray-100 rounded-lg overflow-hidden mb-4">
                <img
                  src="/images/placeholder.svg"
                  alt={selectedTemplate?.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className={`space-y-4 ${selectedLayout === "two-column" ? "grid grid-cols-2 gap-4" : ""}`}>
                {pageComponents[selectedPageType]
                  ?.filter(component => selectedComponents.includes(component.id))
                  .map(component => (
                    <div
                      key={component.id}
                      className={`p-2 border border-dashed rounded-md bg-gray-50 flex items-center justify-center ${component.height}`}
                    >
                      <span className="text-sm text-gray-500">{component.label}</span>
                    </div>
                  ))}
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsCustomizing(false)}>
              Cancel
            </Button>
            <Button onClick={handleSaveTemplate} disabled={isSaving}>
              {isSaving ? "Saving..." : "Save Changes"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* create new Template Dialog */}
      <Dialog open={isNewTemplate} onOpenChange={setIsNewTemplate}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Create A New Template</DialogTitle>
            <DialogDescription>create the layout and styling of your template</DialogDescription>
          </DialogHeader>

          <div className="grid grid-cols-3 gap-4">
            <div className="col-span-1 space-y-4">
              <div className="space-y-2">
                <Label htmlFor="template-name">Template Name</Label>
                <Input
                  id="template-name"
                  value={templateName}
                  onChange={(e) => setTemplateName(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label>Layout</Label>
                <div className="grid grid-cols-2 gap-2">
                  <Button
                    variant={selectedLayout === "one-column" ? "default" : "outline"}
                    className="justify-start"
                    onClick={() => setSelectedLayout("one-column")}
                  >
                    <LayoutIcon className="h-4 w-4 mr-2" />
                    One Column
                  </Button>
                  <Button
                    variant={selectedLayout === "two-column" ? "default" : "outline"}
                    className="justify-start"
                    onClick={() => setSelectedLayout("two-column")}
                  >
                    <Columns2Icon className="h-4 w-4 mr-2" />
                    Two Columns
                  </Button>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Color Scheme</Label>
                <div className="flex flex-wrap gap-2">
                  <Button variant="outline" className="w-8 h-8 p-0 bg-green-500" />
                  <Button variant="outline" className="w-8 h-8 p-0 bg-green-500" />
                  <Button variant="outline" className="w-8 h-8 p-0 bg-green-500" />
                  <Button variant="outline" className="w-8 h-8 p-0 bg-green-500" />
                  <Button variant="outline" className="w-8 h-8 p-0 bg-gray-500" />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Components</Label>
                <div className="space-y-1">
                  {pageComponents[selectedPageType]?.map((component) => (
                    <div key={component.id} className="flex items-center space-x-2">
                      <Checkbox
                        id={component.id}
                        checked={selectedComponents.includes(component.id)}
                        onCheckedChange={() => handleComponentToggle(component.id)}
                      />
                      <Label htmlFor={component.id}>{component.label}</Label>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="col-span-2 border rounded-md p-4">
              <div className="aspect-video bg-gray-100 rounded-lg overflow-hidden mb-4">
                <img
                  src="/images/placeholder.svg"
                  alt={selectedTemplate?.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className={`space-y-4 ${selectedLayout === "two-column" ? "grid grid-cols-2 gap-4" : ""}`}>
                {pageComponents[selectedPageType]
                  ?.filter(component => selectedComponents.includes(component.id))
                  .map(component => (
                    <div
                      key={component.id}
                      className={`p-2 border border-dashed rounded-md bg-gray-50 flex items-center justify-center ${component.height}`}
                    >
                      <span className="text-sm text-gray-500">{component.label}</span>
                    </div>
                  ))}
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsNewTemplate(false)}>
              Cancel
            </Button>
            <Button onClick={handleCreateTemplate} disabled={isSaving}>
              {isSaving ? "Saving..." : "Save Changes"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
