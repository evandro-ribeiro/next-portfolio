import { useState } from "react";
import { Braces, Check, Copy, Layers3 } from "lucide-react";
import { SiTypescript } from "react-icons/si";

const layers = [
  { name: "Frontend", x: 486, y: 79, path: "M406 139h37l31-60h98" },
  { name: "Backend", x: 35, y: 213, path: "M183 247h-37l-28-34H25" },
  { name: "Database", x: 486, y: 366, path: "M423 354h28l15 12h108" },
];

function Diagram() {
  return (
    <svg
      className="diagram"
      viewBox="0 0 600 450"
      role="img"
      aria-label="Arquitetura em três camadas, frontend, backend e banco de dados"
    >
      <defs>
        <linearGradient id="surface" x2=".85" y2="1">
          <stop stopColor="#2a7667" stopOpacity=".85" />
          <stop offset=".5" stopColor="#102d2a" stopOpacity=".94" />
          <stop offset="1" stopColor="#14574b" stopOpacity=".74" />
        </linearGradient>
        <linearGradient id="edge">
          <stop stopColor="#60ffcc" />
          <stop offset=".1" stopColor="#146658" />
          <stop offset=".46" stopColor="#209c81" />
          <stop offset=".5" stopColor="#7bffdc" />
          <stop offset=".55" stopColor="#11584e" />
          <stop offset=".93" stopColor="#10332f" />
          <stop offset="1" stopColor="#55e7ba" />
        </linearGradient>
        <pattern id="mesh" width="20" height="20" patternUnits="userSpaceOnUse">
          <path
            d="M0 20V0h20"
            fill="none"
            stroke="#7affd2"
            strokeOpacity=".31"
            strokeWidth=".8"
          />
        </pattern>
        <g id="plate">
          <path
            d="M125 0v13q0 5 9 10l155 78q11 5 22 0l155-78q9-5 9-10V0"
            stroke="#55f8c2"
            fill="url(#edge)"
            strokeWidth="1"
          />
          <g transform="matrix(.9 .45 -.9 .45 300 0)">
            <rect
              x="-100"
              y="-100"
              width="200"
              height="200"
              rx="11"
              fill="url(#surface)"
              stroke="#93ffda"
              strokeWidth="2"
            />
            <rect
              x="-96"
              y="-96"
              width="192"
              height="192"
              rx="9"
              fill="url(#mesh)"
              stroke="#6dffcf"
              strokeOpacity=".45"
            />
            {[-80, 80].flatMap((x) =>
              [-80, 80].map((y) => (
                <circle key={x + ":" + y} cx={x} cy={y} r="3" fill="#a3ffdf" />
              )),
            )}
          </g>
          {[0, 1, 2].map((i) => (
            <circle
              key={i}
              cx={326 + i * 9}
              cy={83 - i * 4.5}
              r="2"
              fill="#bcffdf"
            />
          ))}
        </g>
      </defs>
      <g fill="none" stroke="#59deb5" strokeOpacity=".29">
        <path d="M0 305l135-68M35 320l101-51M429 232l170-85M482 181l78-39M354 406l83 42M150 353L0 428M90 54l98 49" />
        <path
          strokeDasharray="4 6"
          d="M300 0v443M125 64v326M475 62v328M0 171l600 300M600 185L20 475"
        />
      </g>
      {[2, 1, 0].map((index) => (
        <g key={index} transform={`translate(0 ${132 + index * 98})`}>
          <g className={`layer layer-${index}`}>
            <g className="slab">
              <use href="#plate" />
              {index === 0 ? (
                <path
                  d="M275-16l-32 16 32 16m50-32 32 16-32 16m-13-42-24 52"
                  stroke="#dffff5"
                  fill="none"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              ) : (
                <path
                  d="M215 16l85 42 85-42M245 15l55 28 55-28"
                  fill="none"
                  stroke="#62ffbc"
                  strokeWidth="2"
                />
              )}
            </g>
          </g>
        </g>
      ))}
      {layers.map(({ name, x, y, path }) => (
        <g key={name} className="callout">
          <path d={path} fill="none" stroke="#76e4c4" strokeOpacity=".78" />
          <path
            d={path}
            fill="none"
            stroke="#c7ffec"
            strokeWidth="4"
            strokeDasharray="1 500"
            strokeLinecap="round"
            className="signal"
          />
          <text x={x} y={y - 10} fill="#b7d6cd" fontSize="15">
            {name}
          </text>
        </g>
      ))}
    </svg>
  );
}

const profile = [
  "export const engineer = {",
  '  name: "Evandro Machado",',
  '  role: "Software Engineer",',
  "  stack: {",
  '    frontend: ["React", "Next.js"],',
  '    backend: ["Node.js", "NestJS"],',
  '    database: ["PostgreSQL", "MySQL"],',
  "  },",
  "  available: true,",
  "} as const;",
];

function ProfileCode() {
  const [message, setMessage] = useState("Copiar código");
  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.join("\n"));
      setMessage("Copiado");
    } catch {
      setMessage("Selecione o texto para copiar");
    }
  }
  return (
    <div className="editor">
      <div>
        <SiTypescript /> engineer.ts
        <button onClick={copy} aria-live="polite">
          {message}{" "}
          {message === "Copiado" ? <Check size={15} /> : <Copy size={15} />}
        </button>
      </div>
      <pre>
        <code>
          {profile.map((line, index) => (
            <span key={index}>
              {line
                .split(/("[^"]+"|\b(?:export|const|as|true)\b)/)
                .map((chunk, i) => (i % 2 ? <b key={i}>{chunk}</b> : chunk))}
              {"\n"}
            </span>
          ))}
        </code>
      </pre>
    </div>
  );
}

export default function Architecture() {
  const [code, setCode] = useState(false);
  return (
    <div className="architecture">
      <div className="stage">{code ? <ProfileCode /> : <Diagram />}</div>
      <div className="switch" role="group" aria-label="Visualização do perfil">
        <button aria-pressed={!code} onClick={() => setCode(false)}>
          <Layers3 size={15} />
          Arquitetura
        </button>
        <button aria-pressed={code} onClick={() => setCode(true)}>
          <Braces size={15} />
          Código
        </button>
      </div>
    </div>
  );
}
