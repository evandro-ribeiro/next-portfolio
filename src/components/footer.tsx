import { SOCIAL_LINKS } from "@/data/portfolioData";
import { ArrowUp } from "lucide-react";

export default function Footer() {
  return (
    <footer className="wrap">
      <span>© {new Date().getFullYear()} Evandro Machado</span>
      {SOCIAL_LINKS.map(({ href, id, label, icon: Icon }) => (
        <a
          key={id}
          id={id}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
        >
          <Icon size={21} />
        </a>
      ))}
      <a href="#inicio" className="circle" aria-label="Voltar ao início">
        <ArrowUp size={19} />
      </a>
    </footer>
  );
}
