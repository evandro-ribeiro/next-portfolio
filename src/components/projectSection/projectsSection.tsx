import { PROJECTS } from "@/data/portfolioData";
import SectionHeading from "../ui/SectionHeading";
import ProjectCard from "./ProjectCard";
import StackFrame from "./StackFrame";

function Circuit() {
  return (
    <svg className="circuit" viewBox="0 0 1000 180" fill="none" aria-hidden>
      {[-3, -2, -1, 0, 1, 2, 3].map((i) => {
        const x = 500 + i * 85;
        const y = 20 + Math.abs(i) * 12;
        const path = `M${x} 0 V${y} L${500 + i * 12} ${y + 65} V166`;
        return (
          <g key={i}>
            <path d={path} stroke="currentColor" opacity=".16" />
            <path
              className="trace"
              pathLength="1"
              d={path}
              stroke="currentColor"
            />
            <circle cx={500 + i * 12} cy="166" r="2.5" fill="currentColor" />
          </g>
        );
      })}
    </svg>
  );
}

export default function ProjectsSection() {
  return (
    <>
      <Circuit />
      <section id="portfolio" className="wrap block-section">
        <SectionHeading overline="Portfólio" title="Projetos selecionados" />
        <div className="gallery">
          {PROJECTS.map((project, index) => (
            <StackFrame key={project.id} last={index === PROJECTS.length - 1}>
              <ProjectCard
                project={project}
                index={index}
                count={PROJECTS.length}
              />
            </StackFrame>
          ))}
        </div>
      </section>
    </>
  );
}
