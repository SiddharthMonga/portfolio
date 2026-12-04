import Image from "next/image";
import type { Project } from "@/content/projects";
import { Fill } from "./Fill";

// The same image represents a project everywhere it appears (recognition over recall).
export function ProjectImage({
  project,
  sizes,
  priority = false,
}: {
  project: Project;
  sizes: string;
  priority?: boolean;
}) {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-lg border border-line bg-paper">
      {project.image ? (
        <Image
          src={project.image}
          alt={`${project.name} screen`}
          fill
          sizes={sizes}
          priority={priority}
          className={
            project.imageFit === "contain"
              ? "object-contain p-2"
              : "object-cover object-top"
          }
        />
      ) : (
        <div className="flex h-full items-center justify-center p-4 text-center">
          <Fill value={{ todo: `${project.name} image` }} />
        </div>
      )}
    </div>
  );
}
