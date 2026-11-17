# LuLo – hemsida

Next.js (App Router) + TypeScript. Sidan exporteras som statiska filer och kan ligga gratis på Cloudflare Pages.

## Kom igång

```bash
npm install
npm run dev
```

Öppna http://localhost:3000

## Struktur

```
app/
  layout.tsx              Meny, kontaktformulär och sidfot (finns på alla sidor)
  page.tsx                Startsidan
  projekt/[slug]/page.tsx Projektsidan (en per projekt, t.ex. /projekt/safari/)
  globals.css             All styling
components/               Nav, ProjectGrid, Contact, Footer, Mock (platshållarbilder)
data/projects.ts          ALLA projekt – här fyller du i text och bilder
public/projekt/           Lägg skärmdumpar här
```

## Lägga till eller ändra ett projekt

Allt om projekten finns i `data/projects.ts`. Ett nytt projekt = ett nytt objekt i listan, så skapas en ny sida automatiskt.

**Bilder:** lägg filerna i `public/projekt/<slug>/` och fyll i sökvägarna:

```ts
images: {
  desktop: "/projekt/safari/desktop.jpg", // 16:10, minst 1600px bred
  mobile:  "/projekt/safari/mobil.jpg",   // stående mobilskärmdump
  detail:  "/projekt/safari/detalj.jpg",  // valfri undersida eller funktion
},
quote: { text: "…", name: "Namn, roll" },
```

Fält som är tomma visas som streckade "Fyll i"-rutor på sidan, så du ser vad som saknas.

## Innan lansering

- [ ] Byt e-postadress, och fyll i från-pris och org.nr, i `data/site.ts`
- [ ] Koppla kontaktformuläret (se `TODO` i `components/Contact.tsx`) – t.ex. Formspree eller en Cloudflare Pages Function med Resend
- [ ] Lägg in skärmdumpar, årtal och kundcitat i `data/projects.ts`
- [ ] Kontrollera webbadresserna för Villa Liljan och Melorie

## Publicera på Cloudflare Pages

1. Pusha projektet till ett GitHub-repo.
2. Cloudflare → Workers & Pages → Create → Pages → Connect to Git → välj repot.
3. Inställningar:
   - Framework preset: **Next.js (Static HTML Export)**
   - Build command: `npm run build`
   - Build output directory: `out`
4. Spara. Varje push till `main` publicerar en ny version.
5. Egen domän: projektet → Custom domains → lägg till t.ex. `lulo.se`.
