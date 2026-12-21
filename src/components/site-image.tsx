import Image from "next/image";
import type { ProjectImage } from "@/data/projects";

export function SiteImage({ image, sizes, priority = false, className = "" }: {image: ProjectImage; sizes: string; priority?: boolean; className?: string}) {
  return <Image src={image.src} alt={image.alt} width={image.width} height={image.height} sizes={sizes} loading={priority ? "eager" : undefined} fetchPriority={priority ? "high" : undefined} quality={85} className={className} />;
}
