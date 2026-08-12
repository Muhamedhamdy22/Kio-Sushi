import { SectionHeading } from "@/components/section-heading";
import { contactDetails } from "@/data/site";

export function ContactSection() {
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(contactDetails.mapQuery)}&output=embed`;

  return (
    <section id="contact" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-10 lg:py-32">
      <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
        <div className="space-y-8">
          <SectionHeading
            eyebrow="Contact"
            title="Find us, call us, or book from anywhere."
            description="The location panel keeps the practical details visible without breaking the restaurant's visual atmosphere."
          />

          <div className="glass-panel rounded-[1.75rem] p-6 space-y-5">
            <ContactDetail label="Address" value={contactDetails.address} />
            <ContactDetail label="Phone" value={contactDetails.phone} />
            <ContactDetail label="Email" value={contactDetails.email} />
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-white/48">Opening Hours</p>
              <div className="mt-3 space-y-2 text-sm text-white/72">
                {contactDetails.hours.map((hour) => (
                  <p key={hour}>{hour}</p>
                ))}
              </div>
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              {contactDetails.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/75 transition hover:border-gold/30 hover:text-gold"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="glass-panel overflow-hidden rounded-[1.75rem] p-3">
          <iframe
            title="Koi Sushi location map"
            src={mapSrc}
            loading="lazy"
            className="h-[30rem] w-full rounded-[1.25rem] border-0 grayscale-[0.2]"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}

function ContactDetail({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs uppercase tracking-[0.3em] text-white/48">{label}</p>
      <p className="mt-2 text-sm text-white/78">{value}</p>
    </div>
  );
}