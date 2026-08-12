import { aboutStory, restaurantHighlights } from "@/data/site";
import { SectionHeading } from "@/components/section-heading";

export function AboutSection() {
  return (
    <section id="about" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-10 lg:py-32">
      <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
        <SectionHeading
          eyebrow="About Us"
          title={aboutStory.heading}
          description={aboutStory.description}
        />

        <div className="space-y-6">
          <div className="glass-panel rounded-[1.75rem] p-6 sm:p-8">
            <p className="text-xs uppercase tracking-[0.4em] text-gold/75">Chef Bio</p>
            <h3 className="mt-4 font-serif text-3xl text-white">{aboutStory.chef.name}</h3>
            <p className="mt-4 text-sm leading-7 text-white/72 sm:text-base">{aboutStory.chef.bio}</p>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {restaurantHighlights.map((item) => (
              <article key={item.label} className="glass-panel rounded-[1.5rem] p-5">
                <p className="font-serif text-2xl text-gold">{item.label}</p>
                <p className="mt-3 text-sm leading-6 text-white/68">{item.description}</p>
              </article>
            ))}
          </div>

          <div className="rounded-[1.5rem] border border-white/8 bg-white/[0.03] p-6">
            <p className="text-xs uppercase tracking-[0.35em] text-white/45">Philosophy</p>
            <p className="mt-3 text-base leading-8 text-white/78">{aboutStory.philosophy}</p>
          </div>
        </div>
      </div>
    </section>
  );
}