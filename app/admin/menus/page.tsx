"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import {
  Menu,
  Plus,
  Edit,
  Trash2,
  Link,
  FileText,
  Eye,
} from "lucide-react"

interface MenuItem {
  id: string
  label: string
  type: 'page' | 'link'
  url: string
  pageId?: string
}

interface Menu {
  id: string
  name: string
  type: 'header' | 'footer'
  items: MenuItem[]
}

interface Page {
  id: string
  title: string
  slug: string
}

export default function MenusPage() {
  const [menus, setMenus] = useState<Menu[]>([])
  const [pages, setPages] = useState<Page[]>([])
  const [selectedMenu, setSelectedMenu] = useState<Menu | null>(null)
  const [isCreateMenuOpen, setIsCreateMenuOpen] = useState(false)
  const [isEditItemOpen, setIsEditItemOpen] = useState(false)
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null)
  const [newMenuName, setNewMenuName] = useState('')
  const [newMenuType, setNewMenuType] = useState<'header' | 'footer'>('header')
  const [newItemLabel, setNewItemLabel] = useState('')
  const [newItemType, setNewItemType] = useState<'page' | 'link'>('page')
  const [newItemUrl, setNewItemUrl] = useState('')
  const [newItemPageId, setNewItemPageId] = useState('')

  useEffect(() => {
    // Load menus and pages
    loadMenus()
    loadPages()
  }, [])

  const loadMenus = async () => {
    try {
      const response = await fetch('/api/admin/menus')
      if (response.ok) {
        const data = await response.json()
        setMenus(data)
      }
    } catch (error) {
      console.error('Failed to load menus:', error)
    }
  }

  const loadPages = async () => {
    try {
      const response = await fetch('/api/admin/pages')
      if (response.ok) {
        const data = await response.json()
        setPages(data)
      }
    } catch (error) {
      console.error('Failed to load pages:', error)
    }
  }

  const handleCreateMenu = async () => {
    if (!newMenuName.trim()) return

    try {
      const response = await fetch('/api/admin/menus', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: newMenuName,
          type: newMenuType,
          items: []
        })
      })

      if (response.ok) {
        const newMenu = await response.json()
        setMenus(prev => [...prev, newMenu])
        setNewMenuName('')
        setIsCreateMenuOpen(false)
      }
    } catch (error) {
      console.error('Failed to create menu:', error)
    }
  }

  const handleAddItem = async (menuId: string) => {
    if (!newItemLabel.trim()) return

    let url = newItemUrl
    if (newItemType === 'page') {
      const selectedPage = pages.find(p => p.id === newItemPageId)
      if (!selectedPage) {
        alert('Please select a valid page')
        return
      }
      url = `/${selectedPage.slug}`
    }

    try {
      const response = await fetch(`/api/admin/menus/${menuId}/items`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          label: newItemLabel,
          type: newItemType,
          url,
          pageId: newItemType === 'page' ? newItemPageId : undefined
        })
      })

      if (response.ok) {
        const updatedMenu = await response.json()
        setMenus(prev => prev.map(m => m.id === menuId ? updatedMenu : m))
        setNewItemLabel('')
        setNewItemUrl('')
        setNewItemPageId('')
      } else {
        console.error('Failed to add item:', response.statusText)
      }
    } catch (error) {
      console.error('Failed to add item:', error)
    }
  }

  const handleDeleteMenu = async (menuId: string) => {
    try {
      await fetch(`/api/admin/menus/${menuId}`, { method: 'DELETE' })
      setMenus(prev => prev.filter(m => m.id !== menuId))
    } catch (error) {
      console.error('Failed to delete menu:', error)
    }
  }

  const handleDeleteItem = async (menuId: string, itemId: string) => {
    try {
      const response = await fetch(`/api/admin/menus/${menuId}/items/${itemId}`, { method: 'DELETE' })
      if (response.ok) {
        const updatedMenu = await response.json()
        setMenus(prev => prev.map(m => m.id === menuId ? updatedMenu : m))
      }
    } catch (error) {
      console.error('Failed to delete item:', error)
    }
  }

  const headerMenus = menus.filter(m => m.type === 'header')
  const footerMenus = menus.filter(m => m.type === 'footer')

  return (
    <div className="space-y-6 text-black">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Menu Management</h1>
          <p className="text-muted-foreground">Manage header and footer navigation menus</p>
        </div>
        <Button onClick={() => setIsCreateMenuOpen(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Create Menu
        </Button>
      </div>

      <Tabs defaultValue="header" className="space-y-6">
        <TabsList>
          <TabsTrigger value="header">Header Menus</TabsTrigger>
          <TabsTrigger value="footer">Footer Menus</TabsTrigger>
        </TabsList>

        <TabsContent value="header" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {headerMenus.map((menu) => (
              <Card key={menu.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{menu.name}</CardTitle>
                    <div className="flex space-x-2">
                      <Button variant="ghost" size="sm">
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => handleDeleteMenu(menu.id)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                  <CardDescription>{menu.items.length} items</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {menu.items.map((item) => (
                      <div key={item.id} className="flex items-center justify-between p-2 border rounded-md bg-gray-50">
                        <div className="flex items-center space-x-2">
                          {item.type === 'page' ? <FileText className="h-4 w-4" /> : <Link className="h-4 w-4" />}
                          <span className="text-sm">{item.label}</span>
                        </div>
                        <Button variant="ghost" size="sm" onClick={() => handleDeleteItem(menu.id, item.id)}>
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 space-y-2">
                    <Input
                      placeholder="Item label"
                      value={newItemLabel}
                      onChange={(e) => setNewItemLabel(e.target.value)}
                    />
                    <Select value={newItemType} onValueChange={(value: 'page' | 'link') => setNewItemType(value)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-gray-50">
                        <SelectItem value="page">Page</SelectItem>
                        <SelectItem value="link">Custom Link</SelectItem>
                      </SelectContent>
                    </Select>
                    {newItemType === 'page' ? (
                      <Select value={newItemPageId} onValueChange={setNewItemPageId}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select page" />
                        </SelectTrigger>
                        <SelectContent className="bg-gray-50">
                          {pages.map((page) => (
                            <SelectItem key={page.id} value={page.id}>
                              {page.title}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    ) : (
                      <Input
                        placeholder="URL"
                        value={newItemUrl}
                        onChange={(e) => setNewItemUrl(e.target.value)}
                      />
                    )}
                    <Button size="sm" onClick={() => handleAddItem(menu.id)}>
                      Add Item
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="footer" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {footerMenus.map((menu) => (
              <Card key={menu.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{menu.name}</CardTitle>
                    <div className="flex space-x-2">
                      <Button variant="ghost" size="sm">
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => handleDeleteMenu(menu.id)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                  <CardDescription>{menu.items.length} items</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {menu.items.map((item) => (
                      <div key={item.id} className="flex items-center justify-between p-2 border rounded-md bg-gray-50">
                        <div className="flex items-center space-x-2">
                          {item.type === 'page' ? <FileText className="h-4 w-4" /> : <Link className="h-4 w-4" />}
                          <span className="text-sm">{item.label}</span>
                        </div>
                        <Button variant="ghost" size="sm" onClick={() => handleDeleteItem(menu.id, item.id)}>
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 space-y-2">
                    <Input
                      placeholder="Item label"
                      value={newItemLabel}
                      onChange={(e) => setNewItemLabel(e.target.value)}
                    />
                    <Select value={newItemType} onValueChange={(value: 'page' | 'link') => setNewItemType(value)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-gray-50">
                        <SelectItem value="page">Page</SelectItem>
                        <SelectItem value="link">Custom Link</SelectItem>
                      </SelectContent>
                    </Select>
                    {newItemType === 'page' ? (
                      <Select  value={newItemPageId} onValueChange={setNewItemPageId}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select page" />
                        </SelectTrigger>
                        <SelectContent className="bg-gray-50" >
                          {pages.map((page) => (
                            <SelectItem  key={page.id} value={page.id}>
                              {page.title}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    ) : (
                      <Input
                        placeholder="URL"
                        value={newItemUrl}
                        onChange={(e) => setNewItemUrl(e.target.value)}
                      />
                    )}
                    <Button size="sm" onClick={() => handleAddItem(menu.id)}>
                      Add Item
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* Create Menu Dialog */}
      <Dialog open={isCreateMenuOpen} onOpenChange={setIsCreateMenuOpen}>
        <DialogContent  className="max-w-2xl bg-gray-50">
          <DialogHeader>
            <DialogTitle>Create New Menu</DialogTitle>
            <DialogDescription>
              Create a new navigation menu for header or footer
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="menu-name">Menu Name</Label>
              <Input
                id="menu-name"
                value={newMenuName}
                onChange={(e) => setNewMenuName(e.target.value)}
                placeholder="e.g., Main Navigation"
              />
            </div>
            <div>
              <Label htmlFor="menu-type">Menu Type</Label>
              <Select value={newMenuType} onValueChange={(value: 'header' | 'footer') => setNewMenuType(value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="header">Header Menu</SelectItem>
                  <SelectItem value="footer">Footer Menu</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsCreateMenuOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleCreateMenu}>Create Menu</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
