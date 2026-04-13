"use client"

import { Star } from "lucide-react"
import { useIntersectionAnimation } from "@/hooks/use-intersection-animation"
import { cn } from "@/lib/utils"

const testimonials = [
  {
    name: "Carolina Méndez",
    role: "Diseñadora UX",
    content: "La calidad de los productos es impresionante. Mi funda de MacBook llegó en tiempo récord y el acabado es premium. 100% recomendado.",
    rating: 5,
  },
  {
    name: "Andrés García",
    role: "Desarrollador",
    content: "Increíble experiencia de compra. La plataforma es súper intuitiva y el servicio al cliente respondió todas mis dudas al instante.",
    rating: 5,
  },
  {
    name: "María José Torres",
    role: "Arquitecta",
    content: "Las correas de Apple Watch que compré son idénticas a las originales pero a un precio mucho mejor. La garantía me da mucha tranquilidad.",
    rating: 5,
  },
]

export function Testimonials() {
  const { ref, isVisible } = useIntersectionAnimation<HTMLElement>()

  return (
    <section ref={ref} className="py-20 md:py-32 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div 
          className={cn(
            "text-center mb-16 transition-all duration-700 ease-out",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          )}
        >
          <span className="text-primary text-sm font-semibold tracking-wider uppercase">
            Testimonios
          </span>
          <h2 className="mt-3 text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight text-foreground text-balance">
            Lo que dicen nuestros clientes
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Miles de usuarios Apple confían en nosotros para sus accesorios premium.
          </p>
        </div>

        {/* Testimonials grid */}
        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.name}
              className={cn(
                "group flex flex-col p-8 rounded-2xl bg-card border border-border",
                "hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-2",
                "transition-all duration-500 ease-out",
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
              )}
              style={{ transitionDelay: isVisible ? `${index * 150}ms` : "0ms" }}
            >
              {/* Stars */}
              <div className="flex gap-1">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star 
                    key={i} 
                    className={cn(
                      "h-5 w-5 fill-primary text-primary transition-transform duration-300",
                      "group-hover:scale-110"
                    )}
                    style={{ transitionDelay: `${i * 50}ms` }}
                  />
                ))}
              </div>

              {/* Content */}
              <p className="mt-6 text-foreground leading-relaxed flex-grow">
                {`"${testimonial.content}"`}
              </p>

              {/* Author */}
              <div className="mt-6 pt-6 border-t border-border">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                    <span className="text-lg font-semibold text-primary group-hover:text-primary-foreground transition-colors duration-300">
                      {testimonial.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">
                      {testimonial.name}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {testimonial.role}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
