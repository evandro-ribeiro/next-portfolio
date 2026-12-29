"use client";

import * as Accordion from "@radix-ui/react-accordion";
import { Plus } from "lucide-react";
import CertificationCard from "./certificationCard";
import SectionHeading from "../ui/SectionHeading";
import { CERTIFICATIONS } from "@/data/portfolioData";

const years = Array.from(
  new Set(CERTIFICATIONS.map((item) => item.date.slice(-4))),
)
  .sort()
  .reverse();

export default function CertificationSection() {
  return (
    <section className="wrap block-section education" id="certificacoes">
      <div>
        <SectionHeading overline="Formação" title="Certificações" />
      </div>
      <Accordion.Root type="multiple" defaultValue={[years[0]]}>
        {years.map((year) => (
          <Accordion.Item key={year} value={year}>
            <Accordion.Header>
              <Accordion.Trigger className="year">
                {year}
                <Plus />
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Content className="courses">
              {CERTIFICATIONS.filter((item) => item.date.endsWith(year)).map(
                (item) => (
                  <CertificationCard key={item.id} item={item} />
                ),
              )}
            </Accordion.Content>
          </Accordion.Item>
        ))}
      </Accordion.Root>
    </section>
  );
}
