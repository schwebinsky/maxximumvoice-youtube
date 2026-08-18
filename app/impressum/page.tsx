import type { Metadata } from "next";

export const metadata: Metadata = { title: "Impressum", robots: { index: true, follow: true } };

export default function Impressum() {
  return (
    <main className="legal-page">
      <a className="back-link" href="/de">← Zurück zu MAXXIMUM Voice</a>
      <p className="eyebrow">Rechtliches</p><h1>Impressum</h1>
      <section><h2>Angaben gemäß § 5 DDG</h2><p><strong>SCHWEBI.COM UG (haftungsbeschränkt)</strong><br />Wilhelm-Stolze-Str. 25<br />10249 Berlin<br />Deutschland</p><p>Vertreten durch den Geschäftsführer:<br />Sebastian Schwebke</p></section>
      <section><h2>Kontakt</h2><p>E-Mail: <a href="mailto:maxximumvoice@schwebi.com">maxximumvoice@schwebi.com</a></p></section>
      <section><h2>Registereintrag</h2><p>Registergericht: Amtsgericht Charlottenburg (Berlin)<br />Registernummer: HRB 198219 B</p></section>
      <section><h2>Inhaltlich verantwortlich</h2><p>Verantwortlich für den Inhalt gemäß § 18 Abs. 2 MStV:<br />Sebastian Schwebke<br />Wilhelm-Stolze-Str. 25<br />10249 Berlin<br />Deutschland</p></section>
    </main>
  );
}
