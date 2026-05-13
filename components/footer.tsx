


'use client'
import React from "react";
import { useState, useEffect, useRef } from "react"
import { Facebook, Instagram, Mail } from "lucide-react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link"
import Image from "next/image"
import { Badge } from "@/components/ui/badge"
import { ShoppingCart, User,Menu, Search, Star, Check, ChevronLeft, ChevronRight,  Crown, ArrowRight, Leaf, Shield, Heart } from "lucide-react"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import goodlogo from '../public/logocompressed.webp'
import { Button } from "@/components/ui/button"

interface MenuItem {
  id: string
  label: string
  type: 'page' | 'link'
  url: string
}

interface Menu {
  id: string
  name: string
  type: 'header' | 'footer'
  items: MenuItem[]
  createdAt: string
}

export function Footer() {
  const router = useRouter()
  const [footerMenus, setFooterMenus] = useState<Menu[]>([])


  useEffect(() => {
    const loadFooterMenus = async () => {
      try {
        const response = await fetch('/api/admin/menus')
        if (response.ok) {
          const menus: Menu[] = await response.json()
          const footers = menus.filter(m => m.type === 'footer')
          footers.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime())
          setFooterMenus(footers)
        }
      } catch (error) {
        console.error('Failed to load footer menus:', error)
      }
    }

    loadFooterMenus()
  }, [])

  return(
      <>

      <div className="flex flex-col">
       {/* Footer */}
           <footer className="mt-3 bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5 dark:bg-gray-900 pt-12 pb-6">
               <div className="mx-6 px-4">
                   <div className={`grid grid-cols-1 md:grid-cols-4${footerMenus.length + 1} gap-8`}>
                       {/* Logo and Social */}
                       <div>
                          <Image src={goodlogo} alt="Mission Good Food brand logo" width={90} height={40} />
                           <div className="flex gap-4 mt-2">
     
     <a
     href="https://www.facebook.com/profile.php?id=61581563764510"
     target="_blank"
     rel="noopener noreferrer"
     >
     <Facebook className="w-5 h-5" />
     </a>


              {/* <Facebook className="w-5 h-5" /> */}
              {/* <Instagram className="w-5 h-5" /> */}
   <a
   href="https://www.instagram.com/mission.goodfood/?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw%3D%3D#"
   target="_blank"
   rel="noopener noreferrer"
     >
  <Instagram className="w-5 h-5" />
  </a>

       
     
           <Mail className="w-5 h-5" />
    
       </div>
                       </div>

                       {/* Dynamic Footer Links */}
                       {footerMenus.map((menu) => (
                         <div key={menu.id}>
                           {/* <h3 className="font-semibold mb-2">{menu.name}</h3> */}
                           <ul className="space-y-2 text-sm">
                             {menu?.items?.map((item) => (
                               <li onClick={() => router.push(`${item.url}`)} key={item.id} className="cursor-pointer">
                                 <span className="hover:text-[#3ca370]">
                                   {item.label}
                                 </span>
                               </li>
                             ))}
                           </ul>
                         </div>
                       ))}

                          {/* Copyright Section */}
        <div className="mt-8 text-center text-sm text-muted-foreground dark:text-gray-400">
          <p className="mb-2">© 2025 Mission Good Food. All rights reserved.</p>
           <p>Delivering quality and freshness to your table.</p>
         </div>
                   </div>
               </div>
           </footer>
       </div>
   </>
      )
}
export default Footer


