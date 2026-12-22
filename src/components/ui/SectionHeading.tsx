type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
};

export default function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  return (
    <div className="max-w-xl">
      <p className="text-sm font-medium uppercase text-accent">{eyebrow}</p>
      <h2 className="mt-1 text-2xl font-semibold md:text-3xl">{title}</h2>
      {description && <p className="mt-2 text-sm text-slate-500">{description}</p>}
    </div>
  );
}