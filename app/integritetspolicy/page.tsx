import type { Metadata } from "next";
import { Fill } from "@/components/Fill";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Integritetspolicy",
  description: "Hur LuLo hanterar personuppgifter som skickas via kontaktformuläret eller mejl.",
};

// UTKAST – läs igenom och fyll i rutorna innan sidan publiceras
export default function Integritetspolicy() {
  return (
    <article className="legal">
      <span className="eyebrow">Integritetspolicy</span>
      <h1>Så hanterar vi dina uppgifter</h1>
      <p className="lead">
        Vi samlar bara in det vi behöver för att kunna svara dig. Vi säljer aldrig uppgifter vidare och använder dem inte till reklam.
      </p>

      <h2>Vem ansvarar?</h2>
      <p>
        LuLo (Mira Olsson och Kristoffer Lu){site.orgNr && <>, org.nr {site.orgNr}</>} ansvarar för personuppgifterna.
        Har du frågor, mejla <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>

      <h2>Vilka uppgifter samlar vi in?</h2>
      <p>
        När du använder kontaktformuläret eller mejlar oss får vi ditt namn, din e-postadress och det du skriver i meddelandet.
        Om du skriver om ditt företag kan det också finnas uppgifter om det.
      </p>

      <h2>Varför?</h2>
      <p>
        Vi använder uppgifterna för att svara på din förfrågan och, om vi börjar samarbeta, för att genomföra uppdraget.
        Den rättsliga grunden är vårt berättigade intresse av att kunna svara på frågor, och vid ett uppdrag att fullgöra avtalet.
      </p>

      <h2>Hur länge sparar vi dem?</h2>
      <p>
        Blir det inget samarbete raderar vi uppgifterna efter <Fill value="" what="t.ex. 12 månader" />.
        Blir du kund sparar vi dem så länge uppdraget pågår, och därefter så länge bokföringslagen kräver för fakturor och avtal.
      </p>

      <h2>Vem mer får del av uppgifterna?</h2>
      <p>
        Formuläret skickas via <Fill value="" what="formulärtjänst, t.ex. Formspree eller Resend" />, som tar emot meddelandet åt oss.
        Vi lämnar inte ut uppgifterna till någon annan, om vi inte måste enligt lag.
      </p>

      <h2>Cookies och statistik</h2>
      <p>
        Sidan använder inga cookies för spårning eller reklam. Typsnitten ligger på vår egen server, så ingen information skickas till Google när du besöker sidan.
      </p>

      <h2>Dina rättigheter</h2>
      <p>
        Du har rätt att få veta vilka uppgifter vi har om dig, få dem rättade eller raderade och invända mot hur vi använder dem.
        Mejla oss så hjälper vi dig. Tycker du att vi hanterar dina uppgifter fel kan du klaga hos Integritetsskyddsmyndigheten (IMY), imy.se.
      </p>

      <p className="updated">Senast uppdaterad: <Fill value="" what="datum" /></p>
    </article>
  );
}
