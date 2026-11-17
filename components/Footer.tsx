import Link from "next/link";
import { site } from "@/data/site";

export function Footer() {
  return (
    <footer>
      <div className="foot-brand">
        <Link className="logo" href="/">Lu<span>Lo</span></Link>
        <p>Hemsidor för små företag i Göteborg med omnejd.</p>
      </div>
      <div className="foot-links">
        <Link href="/#tjanster">Tjänster</Link>
        <Link href="/#projekt">Projekt</Link>
        <Link href="/#process">Så jobbar vi</Link>
        <Link href="/#om">Om oss</Link>
        <Link href="/#fragor">Vanliga frågor</Link>
      </div>
      <div className="foot-contact">
        <a href={`mailto:${site.email}`}>{site.email}</a>
        <a href="#kontakt">Kontaktformulär</a>
      </div>
      <div className="foot-bottom">
        <span>© {new Date().getFullYear()} LuLo</span>
        {site.orgNr && <span>Org.nr {site.orgNr}</span>}
        <Link href="/integritetspolicy/">Integritetspolicy</Link>
      </div>
    </footer>
  );
}
