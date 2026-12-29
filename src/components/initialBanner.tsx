"use client";

import { useState } from "react";
import Architecture from "./architecture";
import { ArrowDown, Pause, Play } from "lucide-react";

import Navbar from "./navbar";
import Stack from "./stacks";
import { SOCIAL_LINKS } from "@/data/portfolioData";

export default function InitialBanner() {
  const [paused, setPaused] = useState(false);
  return (
    <>
      <Navbar />
      <div className={paused ? "paused" : ""}>
        <section id="inicio">
          <div className="wrap hero-grid">
            <div className="intro">
              <p className="eyebrow">Engenheiro de Software</p>
              <h1>
                Evandro
                <br />
                Machado<span>.</span>
              </h1>
              <p className="summary">
                Desenvolvo aplicações web completas, de interfaces responsivas a
                APIs e bancos de dados.
              </p>
              <div className="actions">
                <a className="primary" href="#portfolio">
                  Ver projetos <ArrowDown size={19} />
                </a>
                {SOCIAL_LINKS.slice(0, 2)
                  .reverse()
                  .map(({ href, label, icon: Icon }) => (
                    <a
                      key={label}
                      className="circle"
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                    >
                      <Icon size={20} />
                    </a>
                  ))}
              </div>
              <span className="status">Disponível para projetos</span>
            </div>
            <Architecture />
          </div>
          <a className="scroll-hint" href="#tecnologias">
            Role para explorar <ArrowDown size={16} />
          </a>
          <button
            className="circle playback"
            aria-label={paused ? "Retomar animações" : "Pausar animações"}
            onClick={() => {
              setPaused(!paused);
            }}
          >
            {paused ? <Play size={16} /> : <Pause size={16} />}
          </button>
        </section>
        <Stack />
      </div>
    </>
  );
}
