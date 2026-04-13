"use client"

import { Smartphone, Laptop, Headphones, Watch, Cable, Battery, Tablet } from "lucide-react"
import { useIntersectionAnimation } from "@/hooks/use-intersection-animation"
import { cn } from "@/lib/utils"

const categories = [
  {
    icon: Smartphone,
    name: "iPhone",
    description: "Fundas, protectores y más",
    count: 120,
  },
  {
    icon: Laptop,
    name: "MacBook",
    description: "Accesorios profesionales",
    count: 85,
  },
  {
    icon: Tablet ,
    name: "iPad",
    description: "Tablets y accesorios",
    count: 45,
  },
  {
    icon: Watch,
    name: "Apple Watch",
    description: "Correas y protectores",
    count: 95,
  },
  // {
  //   icon: Cable,
  //   name: "Cables",
  //   description: "Carga y conectividad",
  //   count: 60,
  // },
  // {
  //   icon: Battery,
  //   name: "Power",
  //   description: "Baterías y cargadores",
  //   count: 40,
  // },
]

export function Categories() {
  const { ref, isVisible } = useIntersectionAnimation<HTMLElement>()

  return (
    <section ref={ref} id="productos" className="py-20 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div 
          className={cn(
            "text-center mb-16 transition-all duration-700 ease-out",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          )}
        >
          <span className="text-primary text-sm font-semibold tracking-wider uppercase">
            Categorías
          </span>
          <h2 className="mt-3 text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight text-foreground text-balance">
            Todo para tu ecosistema Apple
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Descubre nuestra selección de accesorios premium diseñados para complementar perfectamente tus dispositivos Apple.
          </p>
        </div>

        {/* Categories grid */}
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {categories.map((category, index) => (
            <button
              key={category.name}
              className={cn(
                "group relative flex flex-col items-center p-6 md:p-8 rounded-2xl bg-card border border-border",
                "hover:border-primary/50 hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-2",
                "transition-all duration-500 ease-out",
                isVisible 
                  ? "opacity-100 translate-y-0" 
                  : "opacity-0 translate-y-12"
              )}
              style={{ transitionDelay: isVisible ? `${index * 100}ms` : "0ms" }}
            >
              <div className="flex items-center justify-center w-14 h-14 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground group-hover:scale-110 transition-all duration-300">
                <category.icon className="h-7 w-7" />
              </div>
              <h3 className="mt-4 text-base font-semibold text-foreground">
                {category.name}
              </h3>
              <p className="mt-1 text-xs text-muted-foreground text-center">
                {category.description}
              </p>
              <span className="mt-3 text-xs font-medium text-primary group-hover:scale-110 transition-transform duration-300">
                {category.count} productos
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
