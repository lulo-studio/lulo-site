export type Category = "kund" | "butik" | "koncept";

export type Project = {
  slug: string;
  title: string;
  url: string;
  categories: Category[];
  status: "Live" | "Pågående" | "Koncept";
  short: string;
  client: string;
  industry: string;
  role: string;
  /** Lämna tomt ("") så visas en "Fyll i"-ruta på projektsidan */
  year: string;
  challenge: string;
  solution: string;
  goodFor: string;
  stack: string[];
  features: { title: string; text: string }[];
  /** Färger för projektsidans toppsektion */
  theme: { bg: string; fg: string; accent: string };
  /** Lägg bilder i /public/projekt/<slug>/ och skriv sökvägen här, t.ex. "/projekt/safari/desktop.jpg" */
  images: { desktop?: string; mobile?: string; detail?: string };
  quote?: { text: string; name: string };
};

export const projects: Project[] = [
  {
    slug: "safari",
    title: "Local Safari Finder",
    url: "localsafarifinder.com",
    categories: ["kund"],
    status: "Live",
    short: "Sökbar plattform där resenärer hittar och kontaktar safaribolag i Tanzania.",
    client: "Local Safari Finder",
    industry: "Resor och upplevelser",
    role: "Design, utveckling och hosting",
    year: "2026",
    challenge:
      "Kunden hade en sida i GoHighLevel som inte var lanserad. Vi byggde om den i egen kod med en sökfunktion där resenärer filtrerar på destination, aktivitet och datum.",
    solution:
      "Sidan finns på engelska. När en resenär skickar en förfrågan får safaribolaget ett mejl automatiskt och båda parter får en bekräftelse. Besöksstatistiken visar vilka kanaler som ger trafik.",
    goodFor: "Passar alla som säljer upplevelser, resor eller bokningsbara tjänster.",
    stack: ["Cloudflare", "Resend", "Umami", "Svenska och engelska"],
    features: [
      { title: "Sökfilter", text: "Resenären filtrerar på destination, aktivitet och datum." },
      { title: "Flera språk", text: "Hela sidan går att läsa på engelska." },
      { title: "Automatiska mejl", text: "Förfrågningar går direkt till rätt safaribolag, med bekräftelse till båda parter." },
      { title: "Besöksstatistik", text: "Visar vilka kanaler som ger trafik och hur besökarna använder sidan." },
    ],
    theme: { bg: "#3F3127", fg: "#FFFFFF", accent: "#E4B77A" },
    images: {},
  },
  {
    slug: "boppar",
    title: "Boppar & ting",
    url: "bopparoting.se",
    categories: ["kund", "butik"],
    status: "Pågående",
    short: "Informationssida med produktbokning för ett hantverksföretag som gör lampor och vaser av återbrukat glas.",
    client: "Boppar & ting",
    industry: "Hantverk och inredning",
    role: "Design och utveckling",
    year: "2026",
    challenge: "Företaget säljer via Instagram och behövde en egen sida där kunder kan se och reservera produkter.",
    solution:
      "Kunden bokar en produkt och betalar med Swish vid upphämtning. Bekräftelser skickas automatiskt. Ägaren lägger själv upp produkter via en enkel adminsida.",
    goodFor: "Ett bra första steg för hantverkare och småbutiker som säljer på sociala medier.",
    stack: ["Produktbokning", "Swish vid upphämtning", "Adminpanel"],
    features: [
      { title: "Produktbokning", text: "Kunden reserverar en produkt direkt på sidan." },
      { title: "Swish vid upphämtning", text: "Ingen kassa behövs. Betalningen sker när varan hämtas." },
      { title: "Specialbeställningar", text: "Ett formulär för önskemål som inte finns i sortimentet." },
      { title: "Adminpanel", text: "Ägaren lägger själv upp och tar bort produkter." },
    ],
    theme: { bg: "#F1ECE6", fg: "#1B2420", accent: "#5B6B57" },
    images: {},
  },
  {
    slug: "villa-liljan",
    title: "Villa Liljan",
    url: "villaliljan.se",
    categories: ["koncept"],
    status: "Koncept",
    short: "Omgjord hemsida för en förskola, där föräldrar snabbt hittar det de letar efter.",
    client: "Eget projekt",
    industry: "Förskola",
    role: "UX och design",
    year: "",
    challenge: "Ett eget redesignprojekt av en förskolesida där informationen var svår att hitta.",
    solution: "Ny informationsstruktur, tydligare startsida och en varm visuell profil.",
    goodFor: "Visar hur en verksamhet med mycket information kan få en lugn och lättnavigerad sida.",
    stack: ["UX", "Figma", "Responsiv design"],
    features: [
      { title: "Ny struktur", text: "Informationen är sorterad efter vad föräldrar letar efter." },
      { title: "Tydligare startsida", text: "Det viktigaste nås med ett klick." },
      { title: "Visuell profil", text: "Varma färger och en lugn layout som passar verksamheten." },
    ],
    theme: { bg: "#E7F1EA", fg: "#1B2420", accent: "#3E7B57" },
    images: {},
  },
  {
    slug: "melorie",
    title: "Melorie",
    url: "melorie.se",
    categories: ["butik", "koncept"],
    status: "Koncept",
    short: "Webbshop för smycken, från design i Figma till fungerande kod.",
    client: "Grupprojekt",
    industry: "Smycken",
    role: "Design och frontend",
    year: "",
    challenge: "Grupprojekt där vi designade och kodade en webbshop för ett smyckesmärke.",
    solution: "Mörk, exklusiv profil där produktbilderna står i fokus, med en tydlig väg till kassan.",
    goodFor: "För varumärken som vill att sidan ska kännas lika genomarbetad som produkterna.",
    stack: ["Webbshop", "Figma", "Frontend"],
    features: [
      { title: "Produktsidor", text: "Stora bilder som låter smyckena stå i fokus." },
      { title: "Varukorg", text: "En kort och tydlig väg från produkt till kassa." },
      { title: "Visuell profil", text: "Mörk och exklusiv känsla som matchar varumärket." },
    ],
    theme: { bg: "#25211F", fg: "#FFFFFF", accent: "#CDB389" },
    images: {},
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
