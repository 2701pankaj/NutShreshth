type SectionTitleProps = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
};

export function SectionTitle({ eyebrow, title, subtitle }: SectionTitleProps) {
  return (
    <div className="space-y-2">
      {eyebrow ? <p className="text-sm font-medium uppercase tracking-[0.2em] text-brand-deep/70">{eyebrow}</p> : null}
      <h2 className="text-3xl font-semibold text-brand-dark">{title}</h2>
      {subtitle ? <p className="max-w-2xl text-brand-dark/70">{subtitle}</p> : null}
    </div>
  );
}
