"use client"

import { Shield, Truck, CreditCard, Headphones, RefreshCw, Sparkles } from "lucide-react"
import { useIntersectionAnimation } from "@/hooks/use-intersection-animation"
import { cn } from "@/lib/utils"

const features = [
  {
    icon: Shield,
    title: "Garantía sin complicaciones",
    description: "Todos nuestros productos incluyen garantía completa. Si algo sale mal, lo resolvemos.",
  },
  {
    icon: Truck,
    title: "Envío express",
    description: "Entrega en 24-48 horas en las principales ciudades de Colombia.",
  },
  {
    icon: CreditCard,
    title: "Opciones de pago flexibles",
    description: "Paga con tarjeta, PSE, Nequi o hasta en 36 cuotas con nuestros aliados financieros.",
  },
  {
    icon: Headphones,
    title: "Soporte dedicado",
    description: "Equipo disponible para resolver cualquier duda antes y después de tu compra.",
  },
  {
    icon: RefreshCw,
    title: "Recibe tu iPhone usado",
    description: "Trae tu iPhone anterior y recíbelo como parte de pago en tu nueva compra.",
  },
  {
    icon: Sparkles,
    title: "Productos premium",
    description: "Solo trabajamos con las mejores marcas, compatibles 100% con Apple.",
  },
]

export function Features() {
  const { ref, isVisible } = useIntersectionAnimation<HTMLElement>()

  return (
    <section ref={ref} id="garantia" className="py-20 md:py-32 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div 
          className={cn(
            "text-center mb-16 transition-all duration-700 ease-out",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          )}
        >
          <span className="text-primary text-sm font-semibold tracking-wider uppercase">
            Por qué elegirnos
          </span>
          <h2 className="mt-3 text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight text-foreground text-balance">
            La experiencia iEdge
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            No solo vendemos productos, creamos experiencias memorables para usuarios Apple exigentes.
          </p>
        </div>

        {/* Features grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className={cn(
                "group relative flex flex-col p-8 rounded-2xl bg-card border border-border",
                "hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1",
                "transition-all duration-500 ease-out",
                isVisible 
                  ? "opacity-100 translate-y-0" 
                  : "opacity-0 translate-y-12"
              )}
              style={{ transitionDelay: isVisible ? `${index * 100}ms` : "0ms" }}
            >
              <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground group-hover:scale-110 transition-all duration-300">
                <feature.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-6 text-lg font-semibold text-foreground group-hover:text-primary transition-colors duration-300">
                {feature.title}
              </h3>
              <p className="mt-2 text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
