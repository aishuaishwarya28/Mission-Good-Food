// import type React from "react"
// import type { Metadata } from "next"
// import { Inter } from "next/font/google"
// import "./globals.css"
// import { CartProvider } from "@/lib/cart-context"
// import { AuthProvider } from "@/lib/auth-context"
// import { Header } from "@/components/header"
// import { Footer } from "@/components/footer"
// import ClientLayout from "./client-layout"
// import { AnalyticsProvider } from "@/lib/analytics-context"

// const inter = Inter({
//   subsets: ["latin"],
//   variable: "--font-inter",
// })

// export const metadata: Metadata = {
//   title: "Mission Good Food - Fresh Rotis & Premium Flours",
//   description: "Premium quality rotis and flours delivered fresh to your doorstep",

// }

// export default function RootLayout({
//   children,
// }: {
//   children: React.ReactNode
// }) {
//   return (
//     <html lang="en" className={`${inter.variable} antialiased`}>

//       <body>
//         <AuthProvider>

//           <CartProvider>
//             <div className="min-h-screen flex flex-col">
//               {/* <Header /> */}
//               <AnalyticsProvider>
//               <ClientLayout>
//               <main className="flex-1 font-quicksand">{children}</main>
//               </ClientLayout>
//               </AnalyticsProvider>
//               {/* <Footer /> */}
//             </div>
//           </CartProvider>
//         </AuthProvider>
//       </body>
//     </html>
//   )
// }



// app/layout.tsx
import type React from "react"
import type { Metadata } from "next"
import { Inter, Quicksand } from "next/font/google"
import "./globals.css"
import { CartProvider } from "@/lib/cart-context"
import { AuthProvider } from "@/lib/auth-context"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import ClientLayout from "./client-layout"
import { AnalyticsProvider } from "@/lib/analytics-context"
import FacebookPixel from "../components/facebook-pixel"   // <-- NEW
import { SubscriptionProvider } from "@/lib/subscription-context"
import { Suspense } from 'react';
import { WhatsAppIcon } from "@/components/wats-app-icon"
import { ProductSubscriptionProvider } from "@/lib/product-subscription-context"
import { WalletProvider } from "@/lib/wallet-context"
import { Toaster } from "@/components/ui/toaster";


const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

const quicksand = Quicksand({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-quicksand",
  display: "swap",        // ← Add this
  preload: true,
});

export const metadata: Metadata = {
  title: "Mission Good Food - Fresh Rotis & Healthy Atta Online",
  description: "Order fresh rotis and healthy atta online. Premium quality, nutritious flours and wraps delivered fresh to your doorstep.",
  icons: {
    icon: '/favicon.png', // Path relative to public folder
    // Optional: Add more sizes or types
    // apple: '/apple-touch-icon.png',
    // shortcut: '/favicon.ico',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${quicksand.variable} antialiased`}>
      <head />
      <body >
        <AuthProvider>
          <CartProvider>
            <div className="min-h-screen flex flex-col">
              {/* <Header /> */}

              <ProductSubscriptionProvider>
                <AnalyticsProvider>
                  <WalletProvider>
                    <SubscriptionProvider>
                      <ClientLayout>
                        <Suspense fallback={null}>
                          {/* Pixel lives here – once per page */}
                          <FacebookPixel />
                        </Suspense>
                        <Toaster />
                        <main className="flex-1 font-quicksand">{children}
                          <WhatsAppIcon phoneNumber={"+917675874343"} />
                        </main>

                      </ClientLayout>
                    </SubscriptionProvider>
                  </WalletProvider>
                </AnalyticsProvider>
              </ProductSubscriptionProvider>
              {/* <Footer /> */}
            </div>
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  )
}



