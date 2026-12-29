import { STACKS } from "@/data/portfolioData";

export default function Stack() {
  return (
    <div id="tecnologias" aria-label="Tecnologias" role="group">
      {[0, 1].map((copy) => (
        <ul key={copy} aria-hidden={copy === 1}>
          {STACKS.map(({ Icon, title }) => (
            <li key={title}>
              <Icon />
              {title}
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}
