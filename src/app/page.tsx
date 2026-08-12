import { Footer } from "@/components/footer";
import { FloatingChat } from "@/components/floating-chat";
import { AboutSection } from "@/components/sections/about-section";
import { ContactSection } from "@/components/sections/contact-section";
import { GallerySection } from "@/components/sections/gallery-section";
import { HeroSection } from "@/components/sections/hero-section";
import { MenuSection } from "@/components/sections/menu-section";
import { ReservationsSection } from "@/components/sections/reservations-section";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { siteNavigation } from "@/data/site";

export default function Home() {
  return (
    <main className="premium-scrollbar relative isolate overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-70">
        <div className="animate-float-soft absolute left-[-6rem] top-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(214,176,107,0.2),transparent_68%)] blur-3xl" />
        <div className="animate-float-soft absolute right-[-3rem] top-[28rem] h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(127,34,31,0.18),transparent_68%)] blur-3xl [animation-delay:1.7s]" />
      </div>

      <header className="sticky top-0 z-40 border-b border-white/5 bg-black/50 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8 lg:px-10">
          <a href="#home" className="group flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/25 bg-gold/10 text-lg font-semibold text-gold transition-transform duration-300 group-hover:scale-105">
              琥
            </span>
            <div>
              <p className="font-serif text-xl tracking-[0.28em] text-gold">KOI SUSHI</p>
              <p className="text-xs uppercase tracking-[0.35em] text-white/50">Modern Japanese Dining</p>
            </div>
          </a>

          <nav className="hidden items-center gap-6 text-sm text-white/72 lg:flex">
            {siteNavigation.map((item) => (
              <a key={item.label} href={item.href} className="transition-colors duration-300 hover:text-gold">
                {item.label}
              </a>
            ))}
          </nav>

          <a
            href="#reservations"
            className="rounded-full border border-gold/30 bg-gold/12 px-4 py-2 text-sm font-medium text-gold transition-all duration-300 hover:-translate-y-0.5 hover:border-gold/50 hover:bg-gold/18"
          >
            Book a Table
          </a>
        </div>
      </header>

      <HeroSection />
      <AboutSection />
      <MenuSection />
      <GallerySection />
      <ReservationsSection />
      <TestimonialsSection />
      <ContactSection />
      <Footer />
      <FloatingChat />
    </main>
  );
}
