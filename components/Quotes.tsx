import Link from "next/link";
import { projects } from "@/data/projects";

// Kundcitat på startsidan. Hämtas från `quote` i data/projects.ts.
export function Quotes() {
  const withQuote = projects.filter((p) => p.quote?.text);

  return (
    <section id="omdomen" style={{ paddingBlock: 0 }}>
      <div className="quotes">
        {withQuote.length > 0 ? (
          withQuote.slice(0, 2).map((p) => (
            <figure className="quote" key={p.slug}>
              <blockquote>”{p.quote!.text}”</blockquote>
              <figcaption>
                {p.quote!.name} · <Link href={`/projekt/${p.slug}/`}>{p.title}</Link>
              </figcaption>
            </figure>
          ))
        ) : (
          <div className="ph">
            <div>
              <b>Fyll i: kundcitat</b>
              Lägg till <code>quote</code> för t.ex. Local Safari Finder eller Boppar &amp; ting i data/projects.ts, så visas citaten här.
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
