import type { Metadata } from "next";

export const metadata: Metadata = { title: "Impressum", robots: { index: true, follow: true } };

export default function Impressum() {
  return (
    <main className="legal-page">
      <a className="back-link" href="/de">← Zurück zu MAXXIMUM Voice</a>
      <p className="eyebrow">Rechtliches</p><h1>Impressum</h1>
      <section><h2>Seitenverwaltung</h2><p><strong>SCHWEBI.COM UG</strong><br />Wilhelm-Stolze-Str. 25<br />10249 Berlin<br />Deutschland</p></section>
      <section><h2>Kontakt</h2><p>E-Mail: <a href="mailto:maxximumvoice@schwebi.com">maxximumvoice@schwebi.com</a></p></section>
      <section><h2>Externe Links</h2><p>Diese Website enthält Links zu externen Websites. Für deren Inhalte sind ausschließlich die jeweiligen Betreiber verantwortlich.</p></section>
      <p className="legal-note">Bitte ergänze – soweit für die Gesellschaft zutreffend – Vertretungsberechtigte, Registergericht, Registernummer und Umsatzsteuer-ID.</p>
    </main>
  );
}
