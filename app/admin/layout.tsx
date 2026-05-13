"use client"

import type React from "react"
import { useEffect, useState } from "react"
import { useRouter, usePathname } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  Settings,
  FileText,
  MenuIcon,
  Palette,
  LogOut,
  User,
  Bell,
  Search,
  Plus,
  RefreshCw,
  BarChart3,
  Laptop,
  X,
  BookOpen
} from "lucide-react"
import { Input } from "@/components/ui/input"
import { Suspense } from "react"
import styles from './styles/admin.module.css'

const sidebarItems = [
  {
    title: "Dashboard",
    href: "/admin",
    icon: LayoutDashboard,
  },
  // {
  //   title: "Layout Designer",
  //   href: "/admin/layout-designer",
  //   icon: Palette,
  // },
  // {
  //   title: "Pages",
  //   href: "/admin/pages",
  //   icon: FileText,
  // },
  // {
  //   title: "Products",
  //   href: "/admin/products",
  //   icon: Package,
  // },
  {
    title: "Orders",
    href: "/admin/orders",
    icon: ShoppingCart,
  },
  {
    title: "Forms",
    href: "/admin/forms",
    icon: FileText,
  },
  {
    title: "Submissions",
    href: "/admin/submissions",
    icon: Package,
  },
  // {
  //   title: "Menu Management",
  //   href: "/admin/menus",
  //   icon: MenuIcon,
  // },
  // {
  //   title: "Sync Monitor",
  //   href: "/admin/sync-monitor",
  //   icon: RefreshCw,
  // },
  // {
  //   title: "Settings",
  //   href: "/admin/settings",
  //   icon: Settings,
  // },
  {
    title: "Gated Community",
    href: "/admin/gated-community",
    icon: Users,
  },
  {
    title: "Analytics",
    href: "/admin/analytics",
    icon: BarChart3,
  },
  {
    title: "Subscription Plans",
    href: "/admin/subscriptions",
    icon: Laptop,
  },
  {
    title: "Subscribers",
    href: "/admin/subscribers",
    icon: Users,
  },
  {
    title: "Products",
    href: "/admin/products",
    icon: Users,
  },
  {
    title: "Blogs",
    href: "/admin/blog",
    icon: BookOpen,
  },
]

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const router = useRouter()
  const pathname = usePathname()

  // Toggle sidebar for small screens
  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen)
  }

  useEffect(() => {
    const loggedIn = localStorage.getItem("isAdminLoggedIn")
    if (!loggedIn && pathname !== "/admin/login") {
      router.push("/admin/login")
    } else if (loggedIn) {
      setIsLoggedIn(true)
    }
  }, [router, pathname])

  const handleLogout = () => {
    localStorage.removeItem("isAdminLoggedIn")
    localStorage.removeItem("adminUser")
    router.push("/admin/login")
  }

  const isLoginPage = pathname === "/admin/login"

  if (isLoginPage) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <Suspense>{children}</Suspense>
      </div>
    )
  }


  if (!isLoggedIn && pathname !== "/admin/login") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600 mx-auto mb-4"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-white border-r transform transition-transform duration-300 ease-in-out md:static md:flex md:flex-col ${isSidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
          }`}
      >
        <div className="flex flex-col flex-grow pt-5 overflow-y-auto">
          <div className="flex items-center justify-between px-4">
            <div className="flex items-center hover:cursor-pointer" onClick={() => router.push("/")}>
              <img src="/logocompressed.webp" alt="mission good food" className="h-10 w-auto" />
            </div>
            <Button variant="ghost" size="icon" className="md:hidden" onClick={toggleSidebar}>
              <X className="h-5 w-5" />
            </Button>
          </div>
          <div className="mt-8 flex-grow flex flex-col">
            <ScrollArea className="flex-1 px-3">
              <nav className="space-y-1">
                {sidebarItems.map((item) => {
                  const isActive = pathname === item.href
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`group flex items-center px-2 py-2 text-sm font-medium rounded-md transition-colors ${isActive ? "bg-green-100 text-green-900" : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"} ${styles.productDescription}`}
                      onClick={() => setIsSidebarOpen(false)} // Close sidebar on link click
                    >
                      <item.icon
                        className={`mr-2 sm:mr-3 h-4 w-4 sm:h-5 sm:w-5 ${isActive ? "text-green-500" : "text-gray-400"} ${styles.productDescription}`}
                      />
                      <span className={`${styles.navTitle} text-xs sm:text-sm`}>{item.title}</span>
                    </Link>
                  )
                })}
              </nav>
            </ScrollArea>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="flex flex-col flex-1 overflow-hidden">
        {/* Top navigation */}
        <header className="bg-white shadow-sm border-b">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between px-4 sm:px-6 py-4 gap-3">
            <div className="flex items-center justify-between w-full sm:w-auto">
              <div className="flex items-center space-x-2">
                <Button variant="ghost" size="icon" className="md:hidden" onClick={toggleSidebar}>
                  <MenuIcon className="h-5 w-5" />
                </Button>
                <h1 className="text-lg sm:text-xl font-semibold text-gray-900">MGF Admin</h1>
              </div>
            </div>
            <div className="flex items-center space-x-2 sm:space-x-4 flex-wrap gap-2">
              <div className="relative w-full sm:w-48">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input placeholder="Search..." className="pl-10 text-sm sm:text-base w-full" />
              </div>
              <Button variant="outline" size="sm" className="text-xs sm:text-sm px-2 sm:px-3">
                <Plus className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                Quick Add
              </Button>
              <Button variant="outline" size="icon" className="h-8 w-8 sm:h-9 sm:w-9">
                <Bell className="h-4 w-4" />
              </Button>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="icon" className="h-8 w-8 sm:h-9 sm:w-9">
                    <User className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="bg-gray-50">
                  <DropdownMenuLabel>Admin Account</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>
                    <User className="mr-2 h-4 w-4" />
                    Profile
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Settings className="mr-2 h-4 w-4" />
                    Settings
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout}>
                    <LogOut className="mr-2 h-4 w-4" />
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto bg-gray-50">
          <div>
            <Suspense fallback={<div>Loading...</div>}>{children}</Suspense>
          </div>
        </main>
      </div>
    </div>
  )
}

