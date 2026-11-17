import Link from "next/link";

export const metadata = { title: "Sidan hittades inte" };

export default function NotFound() {
  return (
    <section className="notfound">
      <span className="eyebrow">404</span>
      <h1>Den här sidan finns inte</h1>
      <p>Länken kan vara gammal eller felstavad. Börja om från startsidan eller titta på våra projekt.</p>
      <div className="ctas">
        <Link className="btn" href="/">Till startsidan</Link>
        <Link className="link" href="/#projekt">Se våra projekt</Link>
      </div>
    </section>
  );
}
