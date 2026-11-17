import { Fill } from "./Fill";
import { site } from "@/data/site";

// Vanliga frågor. Svaren bygger på det som redan står på sidan – läs igenom och justera.
const faqs: { q: string; a: React.ReactNode }[] = [
  {
    q: "Vad kostar en hemsida?",
    a: (
      <>
        En ny hemsida kostar från <Fill value={site.priceFrom} what="pris" />. Priset beror på hur många sidor och funktioner ni behöver.
        Efter ett första samtal får ni ett fast pris, så det blir inga överraskningar.
      </>
    ),
  },
  {
    q: "Hur lång tid tar det?",
    a: (
      <>
        En vanlig hemsida tar ungefär <Fill value="" what="t.ex. 3–6 veckor" /> från första samtal till lansering. Ni får en tidsplan tillsammans med prisförslaget.
      </>
    ),
  },
  {
    q: "Äger vi sidan när den är klar?",
    a: "Ja. Sidan, texterna och bilderna är era. Vill ni byta leverantör längre fram tar ni med er allt.",
  },
  {
    q: "Kan vi uppdatera sidan själva?",
    a: "Ja. Vid lanseringen får ni en genomgång av hur ni ändrar det ni behöver. Vill ni hellre slippa hjälper vi till med löpande ändringar.",
  },
  {
    q: "Hjälper ni till med domän och webbhotell?",
    a: "Ja. Vi hjälper er att registrera eller flytta domänen och sätter upp en snabb och säker hosting.",
  },
  {
    q: "Vi har redan en hemsida. Måste vi börja om från början?",
    a: "Nej. Vi kan bygga om er nuvarande sida, behålla det som fungerar och flytta över texter och bilder.",
  },
  {
    q: "Behöver vi kunna något om webb?",
    a: "Nej. Vi ställer frågorna och förklarar allt på vanlig svenska. Ni säger vad som känns rätt.",
  },
];

export function Faq() {
  return (
    <section id="fragor">
      <div className="faq-layout">
        <div className="intro">
          <span className="eyebrow">Vanliga frågor</span>
          <h2>Det här brukar folk undra</h2>
          <p>Hittar du inte svaret? Skriv till oss, så svarar vi.</p>
        </div>
        <div className="faq">
          {faqs.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
