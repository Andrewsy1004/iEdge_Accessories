"use client"

import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useIntersectionAnimation } from "@/hooks/use-intersection-animation"
import { cn } from "@/lib/utils"

const highlights = [
  "Especialización exclusiva en ecosistema Apple",
  "Plataforma digital intuitiva y fácil de usar",
  "Recomendaciones personalizadas con IA",
  "Precios competitivos con opciones de financiamiento",
  "Acompañamiento postventa garantizado",
]

export function About() {
  const { ref, isVisible } = useIntersectionAnimation<HTMLElement>()

  return (
    <section ref={ref} id="nosotros" className="py-20 md:py-32 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <div 
            className={cn(
              "transition-all duration-700 ease-out",
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"
            )}
          >
            <span className="text-primary text-sm font-semibold tracking-wider uppercase">
              Sobre nosotros
            </span>
            <h2 className="mt-3 text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight text-foreground text-balance leading-tight">
              La referencia en accesorios Apple en Latinoamérica
            </h2>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              En iEdge Accessories nos especializamos en ofrecer accesorios premium para usuarios exigentes que valoran el diseño, la exclusividad y el detalle. Generamos valor a través de una experiencia de compra digital intuitiva, ágil y personalizada.
            </p>
            
            <ul className="mt-8 space-y-4">
              {highlights.map((item, index) => (
                <li 
                  key={item} 
                  className={cn(
                    "flex items-start gap-3 transition-all duration-500 ease-out",
                    isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
                  )}
                  style={{ transitionDelay: isVisible ? `${300 + index * 100}ms` : "0ms" }}
                >
                  <span className="flex-shrink-0 flex items-center justify-center w-6 h-6 rounded-full bg-primary/10 text-primary">
                    <Check className="h-4 w-4" />
                  </span>
                  <span className="text-foreground">{item}</span>
                </li>
              ))}
            </ul>

            <div 
              className={cn(
                "mt-10 transition-all duration-500 delay-700 ease-out",
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              )}
            >
              <Button 
                size="lg" 
                className="px-8 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-primary/25"
              >
                Conoce nuestra historia
              </Button>
            </div>
          </div>

          {/* Visual element */}
          <div 
            className={cn(
              "relative transition-all duration-700 delay-200 ease-out",
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"
            )}
          >
            <div className="relative aspect-square max-w-lg mx-auto">
              {/* Background decoration */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-primary/5 to-transparent rounded-3xl" />
              
              {/* Stats cards */}
              <div 
                className={cn(
                  "absolute top-8 left-8 bg-card border border-border rounded-2xl p-6 shadow-lg",
                  "transition-all duration-500 hover:-translate-y-1 hover:shadow-xl hover:border-primary/30",
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"
                )}
                style={{ transitionDelay: isVisible ? "400ms" : "0ms" }}
              >
                <div className="text-3xl font-bold text-foreground">5000+</div>
                <div className="text-sm text-muted-foreground">Clientes satisfechos</div>
              </div>
              
              <div 
                className={cn(
                  "absolute top-1/3 right-4 bg-card border border-border rounded-2xl p-6 shadow-lg",
                  "transition-all duration-500 hover:-translate-y-1 hover:shadow-xl hover:border-primary/30",
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"
                )}
                style={{ transitionDelay: isVisible ? "500ms" : "0ms" }}
              >
                <div className="text-3xl font-bold text-primary">98%</div>
                <div className="text-sm text-muted-foreground">Satisfacción</div>
              </div>
              
              <div 
                className={cn(
                  "absolute bottom-16 left-12 bg-card border border-border rounded-2xl p-6 shadow-lg",
                  "transition-all duration-500 hover:-translate-y-1 hover:shadow-xl hover:border-primary/30",
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                )}
                style={{ transitionDelay: isVisible ? "600ms" : "0ms" }}
              >
                <div className="text-3xl font-bold text-foreground">500+</div>
                <div className="text-sm text-muted-foreground">Productos premium</div>
              </div>
              
              <div 
                className={cn(
                  "absolute bottom-8 right-16 bg-primary rounded-2xl p-6 shadow-lg",
                  "transition-all duration-500 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/30",
                  isVisible ? "opacity-100 scale-100" : "opacity-0 scale-90"
                )}
                style={{ transitionDelay: isVisible ? "700ms" : "0ms" }}
              >
                <div className="text-3xl font-bold text-primary-foreground">24/7</div>
                <div className="text-sm text-primary-foreground/80">Soporte</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
