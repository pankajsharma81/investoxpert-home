import Image from "next/image";

type MediaCardProps = {
  badge: string;
  title: string;
  image: string;
  description?: string;
  logo?: string;
};

export default function MediaCard({ badge, title, image, description, logo }: MediaCardProps) {
  return (
    <article className="flex h-full flex-col gap-4 rounded-lg border border-slate-200 bg-white p-3 shadow-lg sm:flex-row sm:gap-6">
      <div className="relative aspect-[245/180] w-full shrink-0 self-start overflow-hidden rounded-md sm:w-[47%]">
        <Image src={image} alt="" fill sizes="(min-width: 1024px) 245px, (min-width: 640px) 40vw, 85vw" className="object-cover" />
      </div>
      <div className="flex min-w-0 flex-1 flex-col items-start">
        <span className="rounded bg-accent px-3 py-1.5 text-[11px] text-white">{badge}</span>
        <h3 className="mt-3 text-[15px] font-medium leading-snug text-[#111]">{title}</h3>
        {description && (
          <p className="mt-3 line-clamp-3 text-[11px] leading-4 text-slate-500">{description}</p>
        )}
        <div className="mt-auto flex w-full items-center justify-between gap-2 pt-3">
          <a href="#" className="text-[10px] text-slate-500">Read more...</a>
          {logo && (
            <span className="relative h-4 w-24">
              <Image src={logo} alt="" fill sizes="96px" className="object-contain object-right" />
            </span>
          )}
        </div>
      </div>
    </article>
  );
}