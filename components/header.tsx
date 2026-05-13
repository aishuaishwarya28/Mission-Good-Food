


"use client"

import Link from "next/link"
import { ShoppingCart, Menu, X, User, LogOut, Package, ChevronDown,Wallet } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useCart } from "@/lib/cart-context"
import { useAuth } from "@/lib/auth-context"
import { useState } from "react"
import Image from "next/image"

export function Header() {
  const { getCartCount } = useCart()
  const { user, isAuthenticated, logout } = useAuth()

  const cartCount = getCartCount()
  const [isOpen, setIsOpen] = useState(false)
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)

  const navLinks = [
    {
      href: "/good-food-club",
      label: "Good Food Club",
      dropdown: [
        // { href: "/good-food-club/become-a-member", label: "Become-a-Member" },
        { href: "/good-food-club/recipes", label: "Recipes" },
        { href: "/good-food-club/community-events", label: "Community Events" }
      ]
    },
    { href: "/products/flours", label: "Flours" },
    { href: "/products/chapati", label: "Chapatis/Wraps" },
    // { href: "/subscriptions", label: "Subscriptions" }
     { href: "/blog", label: "Blog" },
  ]

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-3">
            {/* Mobile Menu Button */}
            <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setIsOpen(!isOpen)}>
              <Menu className="h-6 w-6" />
              <span className="sr-only">Toggle menu</span>
            </Button>

            {/* Logo */}
            <Link href="/" className="flex items-center">
              <Image
                src="/logocompressed.webp"
                alt="Mission Good Food"
                width={140}
                height={40}
                className="h-8 w-auto lg:h-10"
                priority
              />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-6 ml-6">
              {navLinks.map((link) => (
                <div key={link.href} className="relative">
                  {link.dropdown ? (
                    <div
                      className="relative inline-block"
                      onMouseEnter={() => setIsDropdownOpen(true)}
                      onMouseLeave={() => {
                        setTimeout(() => {
                          setIsDropdownOpen(false);
                        }, 2000);
                      }}
                    >
                      <Button
                        variant="ghost"
                        className="text-sm font-medium hover:text-primary transition-colors flex items-center gap-1"
                      >
                        {link.label}
                        <ChevronDown className="h-4 w-4" />
                      </Button>
                      {isDropdownOpen && (
                        <div className="absolute left-0 mt-2 w-48 rounded-md shadow-lg bg-background border border-border z-10"
                          onMouseEnter={() => setIsDropdownOpen(true)}
                          onMouseLeave={() => setIsDropdownOpen(false)}
                        >
                          {link.dropdown.map((item) => (
                            <Link
                              key={item.href}
                              href={item.href}
                              className="block px-4 py-2 text-sm hover:bg-pink-300 hover:text-accent-foreground transition-colors"
                            >
                              {item.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <Link
                      href={link.href}
                      className="text-sm font-medium hover:text-primary transition-colors"
                    >
                      {link.label}
                    </Link>
                  )}
                </div>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-2">
            {/* User Account Button */}
            {isAuthenticated ? (
               <div className="flex items-center gap-2">
              <Link href="/wallet">
              <Button variant="outline" size="icon" className="bg-transparent">
                <Wallet className="h-5 w-5" />
                <span className="sr-only">Wallet</span>
              </Button>
            </Link>

            <Link href="/my-subscriptions">
              <Button variant="outline" size="sm" className="hidden sm:flex bg-transparent">
                <Package className="h-4 w-4 mr-2" />
                My Subscriptions
              </Button>
              <Button variant="outline" size="icon" className="sm:hidden bg-transparent">
                <Package className="h-5 w-5" />
                <span className="sr-only">My Subscriptions</span>
              </Button>
            </Link>
              <Link href="/account">
                <Button variant="outline" size="icon" className="bg-transparent">
                  <User className="h-5 w-5" />
                  <span className="sr-only">My Account</span>
                </Button>
              </Link>
              </div>
            ) : (
              <Link href="/login">
                <Button variant="outline" size="sm" className="hidden sm:flex bg-transparent">
                  <User className="h-4 w-4 mr-2" />
                  Login
                </Button>
                <Button variant="outline" size="icon" className="sm:hidden bg-transparent">
                  <User className="h-5 w-5" />
                  <span className="sr-only">Login</span>
                </Button>
              </Link>
            )}

            {/* Cart Button */}
            <Link href="/cart">
              <Button variant="outline" size="icon" className="relative bg-transparent">
                <ShoppingCart className="h-5 w-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 h-5 w-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center font-medium">
                    {cartCount}
                  </span>
                )}
                <span className="sr-only">Shopping cart</span>
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {isOpen && <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setIsOpen(false)} />}

      {/* Mobile Menu Sidebar */}
      <div
        className={`fixed top-0 left-0 h-full w-72 bg-background z-50 transform transition-transform duration-300 ease-in-out lg:hidden ${isOpen ? "translate-x-0" : "-translate-x-full"
          }`}
      >
        <div className="flex flex-col h-full">
          {/* Menu Header */}
          <div className="flex items-center justify-between p-4 border-b">
            <h2 className="text-lg font-semibold">Menu</h2>
            <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)}>
              <X className="h-5 w-5" />
              <span className="sr-only">Close menu</span>
            </Button>
          </div>

          {isAuthenticated && user && (
            <div className="p-4 border-b bg-muted/50">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-semibold">
                  {user?.name?.charAt(0)?.toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium truncate">{user.name}</p>
                  <p className="text-sm text-muted-foreground truncate">{user.phone}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1 bg-transparent"
                  asChild
                  onClick={() => setIsOpen(false)}
                >
                  <Link href="/account">
                    <Package className="h-4 w-4 mr-2" />
                    Orders
                  </Link>
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    logout()
                    setIsOpen(false)
                  }}
                >
                  <LogOut className="h-4 w-4" />
                </Button>
              </div>
            </div>
          )}

          {/* Navigation Links */}
          <nav className="flex flex-col p-4 gap-2">
            {navLinks.map((link) => (
              <div key={link.href}>
                {link.dropdown ? (
                  <div className="flex flex-col">
                    <Button
                      variant="ghost"
                      className="px-4 py-3 text-base font-medium hover:bg-accent hover:text-accent-foreground rounded-md transition-colors flex justify-between items-center"
                      onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                    >
                      {link.label}
                      <ChevronDown className={`h-5 w-5 transition-transform ${isDropdownOpen ? "rotate-180" : ""}`} />
                    </Button>
                    {isDropdownOpen && (
                      <div className="ml-4 flex flex-col gap-2">
                        {link.dropdown.map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => {
                              setIsOpen(false)
                              setIsDropdownOpen(false)
                            }}
                            className="px-4 py-2 text-sm hover:bg-accent hover:text-accent-foreground rounded-md transition-colors"
                          >
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="px-4 py-3 text-base font-medium hover:bg-accent hover:text-accent-foreground rounded-md transition-colors"
                  >
                    {link.label}
                  </Link>
                )}
              </div>
            ))}

            {!isAuthenticated && (
              <>
                <div className="my-2 border-t" />
                <Link
                  href="/login"
                  onClick={() => setIsOpen(false)}
                  className="px-4 py-3 text-base font-medium hover:bg-accent hover:text-accent-foreground rounded-md transition-colors flex items-center gap-2"
                >
                  <User className="h-5 w-5" />
                  Login / Sign Up
                </Link>
              </>
            )}
          </nav>
        </div>
      </div>
    </>
  )
}
