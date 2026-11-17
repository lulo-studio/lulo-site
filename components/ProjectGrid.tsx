"use client";

import Link from "next/link";
import { useState } from "react";
import { projects, type Category } from "@/data/projects";
import { BrowserFrame } from "./Mock";

const filters: { id: "alla" | Category; label: string }[] = [
  { id: "alla", label: "Alla" },
  { id: "kund", label: "Kunduppdrag" },
  { id: "butik", label: "Butik" },
  { id: "koncept", label: "Koncept" },
];

export function ProjectGrid() {
  const [active, setActive] = useState<"alla" | Category>("alla");
  const visible = projects.filter((p) => active === "alla" || p.categories.includes(active));

  return (
    <section id="projekt">
      <div className="projhead">
        <div className="intro">
          <span className="eyebrow">Projekt</span>
          <h2>Tidigare arbeten</h2>
          <p>Klicka på ett projekt för att läsa om uppdraget och få idéer till er egen sida.</p>
        </div>
        <div className="filters" role="group" aria-label="Filtrera projekt">
          {filters.map((f) => (
            <button key={f.id} className="chip" aria-pressed={active === f.id} onClick={() => setActive(f.id)}>
              {f.label}
            </button>
          ))}
        </div>
      </div>
      <div className="grid">
        {visible.map((p) => (
          <Link key={p.slug} className="proj" href={`/projekt/${p.slug}/`}>
            <BrowserFrame slug={p.slug} url={p.url} image={p.images.desktop} />
            <div className="meta">
              <h3>{p.title}</h3>
              <span className="status">{p.status}</span>
            </div>
            <p>{p.short}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
