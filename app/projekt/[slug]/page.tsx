import type { Metadata, ResolvingMetadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, getProject } from "@/data/projects";
import { BrowserFrame, Mock } from "@/components/Mock";
import { Fill } from "@/components/Fill";

type Props = { params: Promise<{ slug: string }> };

// Skapar en statisk sida per projekt vid bygget
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props, parent: ResolvingMetadata): Promise<Metadata> {
  const p = getProject((await params).slug);
  const images = (await parent).openGraph?.images ?? [];
  return p
    ? {
        title: p.title,
        description: p.short,
        // Rätt rubrik när en projektsida delas, med samma delningsbild som startsidan
        openGraph: { type: "article", locale: "sv_SE", siteName: "LuLo", title: `${p.title} | LuLo`, description: p.short, images },
      }
    : {};
}


export default async function ProjectPage({ params }: Props) {
  const p = getProject((await params).slug);
  if (!p) notFound();

  const i = projects.indexOf(p);
  const prev = projects[(i - 1 + projects.length) % projects.length];
  const next = projects[(i + 1) % projects.length];
  const themeVars = { "--p-bg": p.theme.bg, "--p-fg": p.theme.fg, "--p-acc": p.theme.accent } as React.CSSProperties;

  return (
    <article>
      <div className="c-hero" style={themeVars}>
        <div className="c-hero-in">
          <Link className="back" href="/#projekt" style={{ color: "inherit", opacity: 0.7 }}>
            ← Alla projekt
          </Link>
          <span className="eyebrow">
            {p.status} · {p.industry}
          </span>
          <h1>{p.title}</h1>
          <p className="lead">{p.short}</p>
          <BrowserFrame slug={p.slug} url={p.url} image={p.images.desktop} />
        </div>
      </div>

      <dl className="facts">
        <div><dt>Kund</dt><dd>{p.client}</dd></div>
        <div><dt>Bransch</dt><dd>{p.industry}</dd></div>
        <div><dt>Vår roll</dt><dd>{p.role}</dd></div>
        <div><dt>År</dt><dd><Fill value={p.year} what="år" /></dd></div>
        <div><dt>Webbplats</dt><dd>{p.url}</dd></div>
      </dl>

      <div className="c-block two">
        <div>
          <span className="eyebrow">Utmaningen</span>
          <h2 style={{ marginTop: 8 }}>Vad kunden behövde</h2>
          <p>{p.challenge}</p>
        </div>
        <div>
          <span className="eyebrow">Lösningen</span>
          <h2 style={{ marginTop: 8 }}>Vad vi byggde</h2>
          <p>{p.solution}</p>
        </div>
      </div>

      <div className="c-block">
        <span className="eyebrow">Funktioner</span>
        <h2 style={{ marginTop: 8 }}>Det sidan kan</h2>
        <div className="features">
          {p.features.map((f) => (
            <div className="feat" key={f.title}>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="c-block">
        <span className="eyebrow">Bilder</span>
        <h2 style={{ marginTop: 8 }}>Så ser den ut</h2>
        <div className="gallery">
          {p.images.desktop ? (
            <img className="shot" src={p.images.desktop} alt={`${p.title} på dator`} />
          ) : (
            <div className="ph"><div><b>Skärmdump: startsidan på dator</b>Lägg in en bild i 16:10-format</div></div>
          )}
          <figure style={{ margin: 0 }}>
            <div className="phone">
              {p.images.mobile ? (
                <div className="screen"><img src={p.images.mobile} alt={`${p.title} i mobilen`} style={{ width: "100%", height: "100%", objectFit: "cover" }} /></div>
              ) : (
                <Mock slug={p.slug} />
              )}
            </div>
            <figcaption className="figcap">Mobilvy</figcaption>
          </figure>
          {p.images.detail ? (
            <img className="shot wide" src={p.images.detail} alt={`Detalj från ${p.title}`} />
          ) : (
            <div className="ph wide"><div><b>Skärmdump: en undersida eller funktion</b>T.ex. sökresultat, bokning eller produktsida</div></div>
          )}
        </div>
      </div>

      <div className="c-block">
        <div className="quote">
          <span className="eyebrow">Kunden berättar</span>
          <blockquote><Fill value={p.quote?.text} what="citat från kunden om samarbetet eller resultatet" /></blockquote>
          <span style={{ color: "var(--muted)" }}><Fill value={p.quote?.name} what="namn och roll" /></span>
        </div>
      </div>

      <div className="c-block two">
        <div>
          <span className="eyebrow">Passar för</span>
          <h2 style={{ marginTop: 8 }}>Inspiration till ert företag</h2>
          <p>{p.goodFor}</p>
        </div>
        <div style={{ alignSelf: "end" }}>
          <a className="btn" href="#kontakt">Jag vill ha något liknande</a>
        </div>
      </div>

      <div className="pager" aria-label="Fler projekt">
        <Link href={`/projekt/${prev.slug}/`}><span>← Föregående</span><strong>{prev.title}</strong></Link>
        <Link href={`/projekt/${next.slug}/`}><span>Nästa →</span><strong>{next.title}</strong></Link>
      </div>
    </article>
  );
}
