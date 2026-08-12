import Image from "next/image";

export function HeroSection() {
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=2000&q=80"
          alt="Elegant sushi roll background"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-35"
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(214,176,107,0.18),transparent_30%),linear-gradient(180deg,rgba(6,6,6,0.2)_0%,rgba(6,6,6,0.72)_45%,rgba(6,6,6,0.95)_100%)]" />
      </div>

      <div className="relative mx-auto flex min-h-[calc(100vh-5rem)] max-w-7xl items-center px-5 py-24 sm:px-8 lg:px-10 lg:py-28">
        <div className="grid w-full gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div className="space-y-8 animate-reveal-up">
            <div className="inline-flex items-center gap-3 rounded-full border border-gold/20 bg-black/35 px-4 py-2 text-xs uppercase tracking-[0.35em] text-gold/90">
              <span className="h-2 w-2 rounded-full bg-gold shadow-[0_0_20px_rgba(214,176,107,0.75)]" />
              Private dining from dusk to late night
            </div>

            <div className="space-y-5">
              <h1 className="max-w-4xl font-serif text-6xl leading-[0.95] text-balance text-white sm:text-7xl lg:text-[5.4rem]">
                Crafted sushi with a quietly luxurious soul.
              </h1>
              <p className="max-w-2xl text-base leading-8 text-white/72 sm:text-lg">
                Koi Sushi blends Tokyo discipline, Pacific Northwest seasonality, and a dark gold
                interior experience designed for discerning diners.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#reservations"
                className="rounded-full bg-[linear-gradient(135deg,#d6b06b,#9a6e2f)] px-6 py-3.5 text-sm font-semibold text-black transition-transform duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_50px_rgba(214,176,107,0.25)]"
              >
                Book a Table
              </a>
              <a
                href="#menu"
                className="rounded-full border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-medium text-white/88 transition-all duration-300 hover:border-gold/35 hover:bg-gold/10 hover:text-gold"
              >
                Explore the Menu
              </a>
            </div>
          </div>

          <div className="glass-panel relative overflow-hidden rounded-[2rem] p-6 sm:p-8">
            <div className="gold-sheen relative overflow-hidden rounded-[1.5rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.03))] p-5">
              <p className="text-xs uppercase tracking-[0.4em] text-gold/85">Tonight&apos;s signature</p>
              <div className="mt-4 aspect-[4/5] overflow-hidden rounded-[1.25rem] border border-white/10">
                <Image
                  src="https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=1400&q=80"
                  alt="Signature sushi presentation"
                  width={700}
                  height={900}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="mt-5 flex items-end justify-between gap-4">
                <div>
                  <p className="font-serif text-3xl text-white">Midnight Omakase</p>
                  <p className="mt-2 text-sm leading-6 text-white/68">
                    Eight courses, seasonal tuna, smoked trout roe, and hand-polished rice.
                  </p>
                </div>
                <p className="text-right font-serif text-4xl text-gold">$145</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}