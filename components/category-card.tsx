import Link from "next/link"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight } from "lucide-react"

interface CategoryCardProps {
  id: string
  name: string
  description: string
  image: string
  productCount: number
}

export function CategoryCard({ id, name, description, image, productCount }: CategoryCardProps) {
  return (
    <Link href={`/products/${id}`}>
      <Card className="overflow-hidden hover:shadow-lg transition-all hover:scale-[1.02] duration-300">
        <div className="aspect-[2/1] relative overflow-hidden bg-muted">
          <Image src={image || "/placeholder.svg"} alt={name} fill className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-4 lg:p-6 text-white">
            <h3 className="font-bold text-xl lg:text-2xl mb-1 text-balance">{name}</h3>
            <p className="text-sm lg:text-base text-white/90 text-pretty">{description}</p>
          </div>
        </div>
        <CardContent className="p-4 lg:p-6">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">{productCount} products available</span>
            <ArrowRight className="h-5 w-5 text-primary" />
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
