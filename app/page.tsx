import { projects } from "@/data/projects";
import { BrowserFrame } from "@/components/Mock";
import { ProjectGrid } from "@/components/ProjectGrid";
import { Quotes } from "@/components/Quotes";
import { Faq } from "@/components/Faq";
import { Fill } from "@/components/Fill";
import { site } from "@/data/site";

// Enkla linjeikoner till tjänstekorten
const icons = {
  ny: <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 9h18M12 12v5M9.5 14.5h5" /></>,
  om: <><path d="M20 11a8 8 0 0 0-14.3-4.9L4 8" /><path d="M4 4v4h4" /><path d="M4 13a8 8 0 0 0 14.3 4.9L20 16" /><path d="M20 20v-4h-4" /></>,
  fn: <><path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12" /><circle cx="16" cy="6" r="2" /><circle cx="10" cy="12" r="2" /><circle cx="18" cy="18" r="2" /></>,
};

const services = [
  { icon: icons.ny, title: "Ny hemsida", text: "Från idé till publicerad sida. Mobilanpassad, sökmotorvänlig och med kontaktformulär. Vi hjälper till med domän och hosting." },
  { icon: icons.om, title: "Göra om er sida", text: "Er sida finns redan men känns gammal eller långsam. Vi ger den ny design, snabbare laddning och tydligare vägar till kontakt." },
  { icon: icons.fn, title: "Funktioner och support", text: "Bokning, flera språk, besöksstatistik eller löpande ändringar när sidan behöver göra mer än att informera." },
];

const steps = [
  { title: "Samtal", text: "Vi pratar om ert företag och vad sidan ska åstadkomma. Kostnadsfritt." },
  { title: "Förslag och pris", text: "Ni får en skiss och ett fast pris innan vi börjar." },
  { title: "Bygge", text: "Vi designar och kodar. Ni ser sidan under arbetet och tycker till." },
  { title: "Lansering", text: "Sidan går live och ni får en genomgång av hur ni uppdaterar den." },
];

// Berättar för Google att LuLo är ett lokalt företag i Göteborg (syns inte på sidan)
const businessData = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "LuLo",
  description: "Webbstudio som bygger hemsidor åt små företag i Göteborg med omnejd.",
  url: site.url,
  email: site.email,
  address: { "@type": "PostalAddress", addressLocality: "Göteborg", addressCountry: "SE" },
  areaServed: { "@type": "City", name: "Göteborg" },
  founder: [
    { "@type": "Person", name: "Mira Olsson" },
    { "@type": "Person", name: "Kristoffer Lu" },
  ],
  ...(site.orgNr && { taxID: site.orgNr }),
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(businessData) }} />
      <header className="hero">
        <div className="hero-bg" aria-hidden="true">
          <div className="collage">
            {projects.map((p) => (
              <BrowserFrame key={p.slug} slug={p.slug} url={p.url} image={p.images.desktop} />
            ))}
          </div>
        </div>
        <div className="hero-inner">
          <span className="eyebrow">Webbstudio i Göteborg</span>
          <h1 style={{ marginTop: 14 }}>
            Hemsidor som ger små företag <em>fler kunder</em>.
          </h1>
          <p>Vi bygger snabba och tydliga hemsidor åt hantverkare, butiker och andra småföretag. Fast pris, fungerar i mobilen och ni äger allt.</p>
          <div className="ctas">
            <a className="btn" href="#kontakt">Boka ett kostnadsfritt samtal</a>
            <a className="link" href="#projekt">Se våra projekt</a>
          </div>
        </div>
      </header>

      <section id="tjanster">
        <div className="intro">
          <span className="eyebrow">Tjänster</span>
          <h2>Det vi hjälper till med</h2>
        </div>
        <div className="services">
          {services.map((s) => (
            <article className="svc" key={s.title}>
              <span className="svc-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{s.icon}</svg>
              </span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </article>
          ))}
        </div>
        <p className="price-note">
          Ny hemsida från <strong><Fill value={site.priceFrom} what="pris" /></strong>. Ni får alltid ett fast pris innan vi börjar.
        </p>
      </section>

      <ProjectGrid />
      <Quotes />

      <section id="process">
        <div className="intro">
          <span className="eyebrow">Så jobbar vi</span>
          <h2>Fyra steg till en ny sida</h2>
          <p>Ni behöver inte kunna något om webb. Vi ställer frågorna och ni säger vad som känns rätt.</p>
        </div>
        <ol className="steps">
          {steps.map((s) => (
            <li key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="om">
        <div className="about">
          <div className="intro">
            <span className="eyebrow">Om oss</span>
            <h2>Två utvecklare med fokus på småföretag</h2>
            <p>Vi startade LuLo för att många bra företag har hemsidor som inte gör dem rättvisa. Hos oss pratar ni direkt med de som bygger, från första samtalet till lansering.</p>
          </div>
          <div className="people">
            <div className="person">
              <div className="avatar">MO</div>
              <div>
                <h3>Mira Olsson</h3>
                <p className="role">Design och frontend</p>
                <p>Utbildad inom New Media Design. Designar i Figma och bygger med React, Next.js och TypeScript.</p>
              </div>
            </div>
            <div className="person">
              <div className="avatar">KL</div>
              <div>
                <h3>Kristoffer Lu</h3>
                <p className="role">Frontend och kundkontakt</p>
                <p>Frontendutvecklare med erfarenhet av interna system och API-integrationer.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Faq />
    </>
  );
}
