"use client"

import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useIntersectionAnimation } from "@/hooks/use-intersection-animation"
import { cn } from "@/lib/utils"

export function CTA() {
  const { ref, isVisible } = useIntersectionAnimation<HTMLElement>()

  return (
    <section ref={ref} className="py-20 md:py-32 bg-foreground text-background overflow-hidden relative">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-1/2 -left-1/4 w-1/2 h-full bg-primary/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-1/2 -right-1/4 w-1/2 h-full bg-primary/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 
            className={cn(
              "text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight text-balance",
              "transition-all duration-700 ease-out",
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            )}
          >
            Eleva tu experiencia Apple hoy
          </h2>
          <p 
            className={cn(
              "mt-6 text-lg text-background/70 max-w-2xl mx-auto leading-relaxed",
              "transition-all duration-700 delay-150 ease-out",
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            )}
          >
            Únete a miles de usuarios satisfechos. Descubre accesorios premium con envío express y garantía completa.
          </p>
          <div 
            className={cn(
              "mt-10 flex flex-col sm:flex-row items-center justify-center gap-4",
              "transition-all duration-700 delay-300 ease-out",
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            )}
          >
            <Button 
              size="lg" 
              className="gap-2 px-8 h-12 text-base bg-primary hover:bg-primary/90 text-primary-foreground group transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-primary/30"
            >
              Comenzar a Comprar
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
            {/* <Button 
              variant="outline" 
              size="lg" 
              className="px-8 h-12 text-base border-background/30 text-background hover:bg-background/10 transition-all duration-300 hover:scale-105 hover:border-background/50"
            >
              Contactar Ventas
            </Button> */}
          </div>
        </div>
      </div>
    </section>
  )
}
