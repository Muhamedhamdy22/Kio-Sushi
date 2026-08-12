type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  return (
    <div className="max-w-3xl space-y-4">
      <p className="text-xs uppercase tracking-[0.45em] text-gold/80">{eyebrow}</p>
      <h2 className="font-serif text-4xl text-balance text-[var(--foreground)] sm:text-5xl">
        {title}
      </h2>
      <p className="max-w-2xl text-sm leading-7 text-white/68 sm:text-base">{description}</p>
    </div>
  );
}