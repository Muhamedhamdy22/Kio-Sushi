import { SectionHeading } from "@/components/section-heading";
import { testimonials } from "@/data/site";

export function TestimonialsSection() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-10 lg:py-32">
      <div className="space-y-10">
        <SectionHeading
          eyebrow="Testimonials"
          title="Guests remember the details long after the meal."
          description="A simple grid keeps the focus on the words, while the layout stays clean across every screen size."
        />

        <div className="grid gap-5 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <article key={testimonial.name} className="glass-panel rounded-[1.6rem] p-6">
              <p className="text-sm leading-7 text-white/74">“{testimonial.quote}”</p>
              <div className="mt-6 border-t border-white/8 pt-4">
                <p className="font-serif text-2xl text-white">{testimonial.name}</p>
                <p className="text-xs uppercase tracking-[0.3em] text-gold/70">{testimonial.role}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}