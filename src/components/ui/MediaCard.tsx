type MediaCardProps = {
  badge: string;
  title: string;
  image: string;
};

export default function MediaCard({ badge, title, image }: MediaCardProps) {
  return (
    <article className="flex h-full flex-col gap-4 rounded-xl border bg-white p-3 shadow-sm sm:flex-row">
      <div
        className="h-44 shrink-0 rounded-lg bg-slate-300 bg-cover bg-center sm:w-1/2"
        style={{ backgroundImage: `url('${image}')` }}
      />
      <div className="flex flex-col items-start">
        <span className="rounded-full bg-accent px-3 py-1 text-xs text-white">{badge}</span>
        <h3 className="mt-3 text-sm font-semibold">{title}</h3>
        <a href="#" className="mt-auto pt-3 text-xs text-slate-500">
          Read more →
        </a>
      </div>
    </article>
  );
}