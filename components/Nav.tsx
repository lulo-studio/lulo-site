"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const links = [
  { href: "/#tjanster", label: "Tjänster" },
  { href: "/#projekt", label: "Projekt" },
  { href: "/#process", label: "Så jobbar vi" },
  { href: "/#om", label: "Om oss" },
];

export function Nav() {
  const [open, setOpen] = useState(false);

  // Stäng menyn med Esc och lås scroll medan den är öppen
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <nav className={open ? "is-open" : undefined}>
      <div className="wrap">
        <Link className="logo" href="/" onClick={close}>
          Lu<span>Lo</span>
        </Link>
        <ul id="meny">
          {links.map((l) => (
            <li key={l.href}><Link href={l.href} onClick={close}>{l.label}</Link></li>
          ))}
          <li className="menu-cta"><a className="btn" href="#kontakt" onClick={close}>Kontakta oss</a></li>
        </ul>
        <a className="btn nav-cta" href="#kontakt">Kontakta oss</a>
        <button
          className="burger"
          type="button"
          aria-expanded={open}
          aria-controls="meny"
          aria-label={open ? "Stäng meny" : "Öppna meny"}
          onClick={() => setOpen((o) => !o)}
        >
          <span /><span /><span />
        </button>
      </div>
    </nav>
  );
}
