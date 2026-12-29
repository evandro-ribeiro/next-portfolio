import Image from "next/image";
import { ArrowUpRight, LockKeyhole } from "lucide-react";
import { Project } from "@/types";

export default function ProjectCard({
  project,
  index,
  count,
}: {
  project: Project;
  index: number;
  count: number;
}) {
  const site = new URL(project.link);
  return (
    <a
      href={project.link}
      className="project"
      target="_blank"
      rel="noopener noreferrer"
    >
      <div className="project-info">
        <div className="project-number">
          {String(index + 1).padStart(2, "0")}
          <span>/ {String(count).padStart(2, "0")}</span>
        </div>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="tools">
          {project.icons.map((Icon, i) => (
            <Icon key={i} />
          ))}
        </div>
        <span className="visit">
          Visitar projeto <ArrowUpRight size={18} />
        </span>
      </div>
      <div className="browser-frame">
        <div className="browser-bar" aria-hidden>
          <i />
          <LockKeyhole size={12} />
          {site.host}
        </div>
        <div className="preview">
          <Image
            src={project.imgPath}
            alt=""
            fill
            sizes="(max-width: 760px) 90vw, (max-width: 1440px) 50vw, 700px"
          />
        </div>
      </div>
    </a>
  );
}
