"use client"

import { Clock, Sparkles, Heart, Leaf } from "lucide-react"
import { Card } from "@/components/ui/card"

export function ChapatiFeatures() {
  const features = [
    {
      icon: Clock,
      title: "Made to Order",
      description: "Subscribe for fresh chapatis — made just for you, only after you order.",
    },
    {
      icon: Sparkles,
      title: "Specialized Flavors",
      description: "Unique and delicious flavored chapatis to suit every taste",
    },
    {
      icon: Heart,
      title: "Highly Nutritious",
      description: "Packed with essential nutrients for a healthy lifestyle",
    },
    {
      icon: Leaf,
      title: "Diabetic Friendly & Keto varieties",
      description: "Specially crafted options suitable for diabetic diets & high protein diets",
    },
  ]

  return (
    <section className="py-8 lg:py-12 bg-gradient-to-b from-primary/5 to-transparent">
      <div className=" px-4">
        <div className="text-center mb-8">
          {/* <h2 className="text-2xl lg:text-3xl font-bold mb-3 text-balance">Chapatis/Wraps- the Good Food Way</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-pretty">
      Wrap it, roll it, fry it, bake it — or simply have it as a chapati. One base, endless possibilities.
          </p> */}

          <section className="px-4 sm:px-6 lg:px-8 py-4 sm:py-4 lg:py-2">
            {/* Load Quicksand font inline */}
            <style jsx>{`
    @import url('https://fonts.googleapis.com/css2?family=Quicksand:wght@300;400;500;600;700&display=swap');
    
    .font-quicksand {
      font-family: 'Quicksand', sans-serif;
    }
  `}</style>

            <h1 className="text-center text-2xl sm:text-3xl lg:text-4xl font-bold text-[#3D3129] leading-tight font-quicksand">
              <span className="block">Chapatis/Wraps- the Good Food Way</span>
            </h1>
            <p className="text-center text-lg pt-5 sm:text-lg lg:text-lg font-semibold text-[#3D3129] leading-tight" >
              Wrap it, roll it, fry it, bake it — or simply have it as a chapati. One base, endless possibilities.
            </p>
          </section>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 pt-6">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Card key={index} className="p-6 text-center hover:shadow-lg transition-shadow border-primary/20">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#EFA4C8] mb-4">
                  <Icon className="h-6 w-6 text-secondary-foreground" />
                </div>
                <h3 className="font-semibold mb-2 text-balance">{feature.title}</h3>
                <p className="text-sm text-muted-foreground text-pretty">{feature.description}</p>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
