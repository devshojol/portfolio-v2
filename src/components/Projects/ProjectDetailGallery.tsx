import Image from "next/image";
import type { DetailImage, ProjectDetail } from "@/data/projectDetails";
import { cn } from "@/utils/cn";

/** One captioned image, sized from its own dimensions so nothing shifts as it loads. */
const Shot = ({ image, sizes, className }: { image: DetailImage; sizes: string; className?: string }) => {
  return (
    <figure>
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        sizes={sizes}
        className={cn("h-auto w-full border border-white/10", className)}
      />
      {image.caption ? <figcaption className="mt-3 text-xs text-white/50">{image.caption}</figcaption> : null}
    </figure>
  );
};

/** The picture section of a case study: a staggered row of phone screens, or stacked landscape captures. */
const ProjectDetailGallery = ({ gallery }: { gallery: ProjectDetail["gallery"] }) => {
  if (gallery.kind === "wide") {
    return (
      <section className="grid gap-x-6 gap-y-10 md:grid-cols-2">
        {gallery.images.map((image) => (
          <Shot key={image.src} image={image} sizes="(max-width: 768px) 100vw, 640px" className="rounded-2xl" />
        ))}
      </section>
    );
  }

  return (
    <section className="rounded-2xl border border-white/10 bg-white/[0.035] py-8 md:px-10 md:pt-12 md:pb-20">
      {/* A swipeable strip on a phone; from `md` up the row fits, and every
          second screen drops a little so it reads as a set rather than a grid. */}
      <ul className="flex snap-x snap-mandatory [scrollbar-width:none] gap-5 overflow-x-auto px-6 md:grid md:grid-cols-4 md:gap-6 md:overflow-visible md:px-0 [&::-webkit-scrollbar]:hidden">
        {gallery.images.map((image) => (
          <li
            key={image.src}
            className="w-[62vw] max-w-64 shrink-0 snap-center md:w-auto md:max-w-none md:even:translate-y-10">
            <Shot image={image} sizes="(max-width: 768px) 62vw, 280px" className="rounded-[1.6rem]" />
          </li>
        ))}
      </ul>
    </section>
  );
};

export default ProjectDetailGallery;
