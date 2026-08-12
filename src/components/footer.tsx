import { contactDetails, siteNavigation } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-white/8 bg-black/55">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:px-8 lg:grid-cols-[1fr_1fr_1fr] lg:px-10">
        <div>
          <p className="font-serif text-3xl tracking-[0.22em] text-gold">KOI SUSHI</p>
          <p className="mt-3 max-w-sm text-sm leading-7 text-white/64">
            High-end Japanese dining, seasonal tasting menus, and an AI assistant built for menu discovery and reservations.
          </p>
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-white/45">Navigate</p>
          <div className="mt-4 grid gap-3 text-sm text-white/68">
            {siteNavigation.map((item) => (
              <a key={item.label} href={item.href} className="transition hover:text-gold">
                {item.label}
              </a>
            ))}
          </div>
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-white/45">Newsletter</p>
          <form className="mt-4 flex gap-3">
            <input
              type="email"
              placeholder="Email address"
              className="min-w-0 flex-1 rounded-full border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/35"
            />
            <button className="rounded-full bg-gold px-5 py-3 text-sm font-semibold text-black" type="submit">
              Join
            </button>
          </form>
          <p className="mt-3 text-xs text-white/45">{contactDetails.address}</p>
        </div>
      </div>
    </footer>
  );
}