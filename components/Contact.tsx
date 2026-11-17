"use client";

import { useState, type FormEvent } from "react";

import { site } from "@/data/site";

const CONTACT_EMAIL = site.email; // Ändras i data/site.ts

export function Contact() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // TODO: skicka formuläret, t.ex. till Formspree eller en Cloudflare-funktion med Resend
    setSent(true);
  }

  return (
    <section id="kontakt" style={{ paddingTop: 0 }}>
      <div className="contact">
        <div className="intro">
          <span className="eyebrow">Kontakt</span>
          <h2>Berätta om ert företag</h2>
          <p>Skicka några rader så hör vi av oss inom ett par dagar. Ni kan också mejla oss direkt.</p>
          <a className="mail" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </div>
        <form onSubmit={handleSubmit}>
          <label htmlFor="namn">Namn<input id="namn" name="namn" required autoComplete="name" /></label>
          <label htmlFor="epost">E-post<input id="epost" name="epost" type="email" required autoComplete="email" /></label>
          <label htmlFor="typ">
            Vad gäller det?
            <select id="typ" name="typ">
              <option>Ny hemsida</option>
              <option>Göra om befintlig sida</option>
              <option>Funktioner eller support</option>
              <option>Vet inte än</option>
            </select>
          </label>
          <label htmlFor="msg">
            Meddelande
            <textarea id="msg" name="meddelande" placeholder="T.ex. vi är en elfirma i Kungälv och vår sida är från 2014." />
          </label>
          <button className="btn" type="submit">Skicka</button>
          <p className="form-note">
            Vi använder bara dina uppgifter för att svara dig. Läs mer i vår <a href="/integritetspolicy/">integritetspolicy</a>.
          </p>
          {sent && <p className="ok">Tack! Formuläret är inte kopplat än, så inget har skickats.</p>}
        </form>
      </div>
    </section>
  );
}
