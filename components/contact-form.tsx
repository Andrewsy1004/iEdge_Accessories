"use client"

import { useState } from "react"
import { Send, User, Mail, MessageSquare, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { useIntersectionAnimation } from "@/hooks/use-intersection-animation"
import { cn } from "@/lib/utils"

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const { ref: sectionRef, isVisible } = useIntersectionAnimation<HTMLElement>()

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500))
    
    setIsSubmitting(false)
    setIsSubmitted(true)
    
    // Reset after showing success
    setTimeout(() => setIsSubmitted(false), 3000)
  }

  return (
    <section 
      ref={sectionRef}
      id="contacto" 
      className="py-20 md:py-32 bg-background relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-50">
        <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-gradient-to-bl from-primary/5 to-transparent" />
        <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-gradient-to-tr from-primary/5 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content side */}
          <div 
            className={cn(
              "transition-all duration-700 ease-out",
              isVisible 
                ? "opacity-100 translate-x-0" 
                : "opacity-0 -translate-x-12"
            )}
          >
            <span className="text-primary text-sm font-semibold tracking-wider uppercase">
              Contacto
            </span>
            <h2 className="mt-3 text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight text-foreground text-balance leading-tight">
              ¿Quieres saber más sobre nosotros?
            </h2>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              Estamos aquí para ayudarte. Déjanos tus datos y un miembro de nuestro equipo se pondrá en contacto contigo lo antes posible.
            </p>
            
            {/* Contact info cards */}
            <div className="mt-10 space-y-4">
              <div 
                className={cn(
                  "flex items-center gap-4 p-4 rounded-xl bg-card border border-border",
                  "transition-all duration-500 delay-200",
                  "hover:border-primary/30 hover:shadow-md hover:shadow-primary/5",
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                )}
              >
                <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 text-primary">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-medium text-foreground">Email</div>
                  <div className="text-sm text-muted-foreground">contacto@iedge.co</div>
                </div>
              </div>
              
              <div 
                className={cn(
                  "flex items-center gap-4 p-4 rounded-xl bg-card border border-border",
                  "transition-all duration-500 delay-300",
                  "hover:border-primary/30 hover:shadow-md hover:shadow-primary/5",
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                )}
              >
                <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 text-primary">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-medium text-foreground">Teléfono</div>
                  <div className="text-sm text-muted-foreground">+57 300 123 4567</div>
                </div>
              </div>
            </div>
          </div>

          {/* Form side */}
          <div 
            className={cn(
              "transition-all duration-700 delay-200 ease-out",
              isVisible 
                ? "opacity-100 translate-x-0" 
                : "opacity-0 translate-x-12"
            )}
          >
            <div className="bg-card border border-border rounded-3xl p-8 md:p-10 shadow-xl shadow-black/5">
              {isSubmitted ? (
                <div className="text-center py-12 animate-in fade-in zoom-in duration-300">
                  <div className="flex items-center justify-center w-16 h-16 mx-auto rounded-full bg-primary/10 text-primary mb-6">
                    <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">¡Mensaje enviado!</h3>
                  <p className="mt-2 text-muted-foreground">Nos pondremos en contacto contigo pronto.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-medium text-foreground">
                      Nombre completo
                    </label>
                    <div className="relative group">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground transition-colors group-focus-within:text-primary" />
                      <Input
                        id="name"
                        name="name"
                        placeholder="Tu nombre"
                        required
                        className="pl-12 h-12 bg-background border-border focus:border-primary focus:ring-primary/20 transition-all duration-200"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium text-foreground">
                      Correo electrónico
                    </label>
                    <div className="relative group">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground transition-colors group-focus-within:text-primary" />
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="tu@email.com"
                        required
                        className="pl-12 h-12 bg-background border-border focus:border-primary focus:ring-primary/20 transition-all duration-200"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="phone" className="text-sm font-medium text-foreground">
                      Teléfono (opcional)
                    </label>
                    <div className="relative group">
                      <Phone className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground transition-colors group-focus-within:text-primary" />
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        placeholder="+57 300 123 4567"
                        className="pl-12 h-12 bg-background border-border focus:border-primary focus:ring-primary/20 transition-all duration-200"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="message" className="text-sm font-medium text-foreground">
                      Mensaje
                    </label>
                    <div className="relative group">
                      <MessageSquare className="absolute left-4 top-4 h-5 w-5 text-muted-foreground transition-colors group-focus-within:text-primary" />
                      <Textarea
                        id="message"
                        name="message"
                        placeholder="¿En qué podemos ayudarte?"
                        required
                        rows={4}
                        className="pl-12 pt-3 bg-background border-border focus:border-primary focus:ring-primary/20 transition-all duration-200 resize-none"
                      />
                    </div>
                  </div>

                  <Button 
                    type="submit" 
                    size="lg" 
                    className="w-full h-12 gap-2 text-base group"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        Enviando...
                      </>
                    ) : (
                      <>
                        Enviar mensaje
                        <Send className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </>
                    )}
                  </Button>

                  <p className="text-xs text-center text-muted-foreground">
                    Al enviar este formulario, aceptas nuestra{" "}
                    <a href="#" className="text-primary hover:underline">política de privacidad</a>.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
