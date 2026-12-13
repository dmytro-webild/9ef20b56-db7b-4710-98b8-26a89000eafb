import TiltPathProjects, { type TiltPathProject } from "@/components/showcase/TiltPathProjects";

type Photo = {
  imageSrc: string;
  imageAlt?: string;
  title?: string;
  description?: string;
  meta?: string;
  videoSrc?: string;
  href?: string;
};

type GalleryRadialArcProps = {
  title: string;
  items: Photo[];
  ariaLabel?: string;
  className?: string;
};

const GalleryRadialArc = ({ title, items, ariaLabel, className }: GalleryRadialArcProps) => {
  const prismItems: TiltPathProject[] = items.map((item) => ({
    title: item.title,
    imageSrc: item.imageSrc,
    imageAlt: item.imageAlt,
    description: item.description,
    meta: item.meta,
    videoSrc: item.videoSrc,
    href: item.href,
  }));

  return (
    <TiltPathProjects
      title={title}
      items={prismItems}
      ariaLabel={ariaLabel}
      className={className}
    />
  );
};

export default GalleryRadialArc;
