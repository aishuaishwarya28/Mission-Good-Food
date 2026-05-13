"use client"

import { Snowflake, Users, Leaf, Award } from "lucide-react"

export function FlourFeatures() {
  const features = [
    {
      icon: Snowflake,
      title: "Cold Pressed",
      description: "Traditional cold-pressing preserves nutrients and natural flavors",
    },
    {
      icon: Users,
      title: "Small Batches",
      description: "Each batch is freshly prepared in limited quantities for superior taste and quality",
    },
    {
      icon: Leaf,
      title: "100% Natural",
      description: "No additives, preservatives, or artificial ingredients",
    },
    {
      icon: Award,
      title: "Premium Quality",
      description: "Carefully selected grains for superior taste and nutrition",
    },
  ]

  return (
    <section className="py-8 lg:py-10 bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5">
      <div className="px-4">
        {/* <div className="text-center mb-8">
          <h2 className="text-2xl lg:text-3xl font-bold mb-3 text-balance">Naturally Better Flours</h2>
          <p className="text-muted-foreground text-pretty leading-relaxed max-w-2xl mx-auto">
          The secret behind our signature flours lies in our process — we use only high-quality grains, stone-grind them just the way our ancestors did, and pack them fresh in small batches to preserve their natural goodness.
          </p>
        </div> */}

        <section className="px-4 sm:px-6 lg:px-8 py-4 sm:py-4 lg:py-2">
          {/* Load Quicksand font inline */}
          <style jsx>{`
    @import url('https://fonts.googleapis.com/css2?family=Quicksand:wght@300;400;500;600;700&display=swap');
    
    .font-quicksand {
      font-family: 'Quicksand', sans-serif;
    }
  `}</style>

          <h1 className="text-center text-2xl sm:text-3xl lg:text-4xl font-bold text-[#3D3129] leading-tight font-quicksand">
            <span className="block">Naturally Better Flours</span>
          </h1>
          <p className="text-center text-lg pt-5 sm:text-lg lg:text-lg font-semibold text-[#3D3129] leading-tight font-inter" >
            The secret behind our signature flours lies in our process — we use only high-quality grains, stone-grind them just the way our ancestors did, and pack them fresh in small batches to preserve their natural goodness.
          </p>
        </section>

        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={index}
                className="bg-card rounded-lg p-6 shadow-sm border border-border/50 hover:shadow-md transition-shadow"
              >
                <div className="flex flex-col items-center text-center gap-3">
                  <div className="h-14 w-14 rounded-full bg-primary/10 flex items-center justify-center">
                    <Icon className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed text-pretty">{feature.description}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
