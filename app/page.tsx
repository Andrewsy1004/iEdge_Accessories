import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Categories } from "@/components/categories"
import { Features } from "@/components/features"
import { About } from "@/components/about"
import { Testimonials } from "@/components/testimonials"
import { ContactForm } from "@/components/contact-form"
import { CTA } from "@/components/cta"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <Categories />
      <Features />
      <About />
      <Testimonials />
      <ContactForm />
      <CTA />
      <Footer />
    </main>
  )
}
