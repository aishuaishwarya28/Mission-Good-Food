
"use client"

import type React from "react"
import {Header} from "@/components/header"
import Footer from "@/components/footer"

import { usePathname } from "next/navigation"
import { CartProvider } from "@/lib/cart-context"
import { FormsProvider } from "@/lib/forms-context"

export default function ClientLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const pathname = usePathname()

    return (
        <CartProvider>
         <FormsProvider>
            {pathname?.startsWith('/admin') ? children : (
                <>
                    <Header />
                    {children}
                    <Footer />
                </>
            )}
        </FormsProvider>
        </CartProvider>
    )
}