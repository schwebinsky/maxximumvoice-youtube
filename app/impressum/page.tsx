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
      <section><h2>Umsatzsteuer-ID</h2><p>Umsatzsteuer-Identifikationsnummer gemäß § 27a Umsatzsteuergesetz:<br />DE304457814</p></section>
      <section><h2>Inhaltlich verantwortlich</h2><p>Verantwortlich für den Inhalt gemäß § 18 Abs. 2 MStV:<br />Sebastian Schwebke<br />Wilhelm-Stolze-Str. 25<br />10249 Berlin<br />Deutschland</p></section>
      <section><h2>Kontaktformular und Datenschutz</h2><p>Informationen zur Verarbeitung personenbezogener Daten, die über das Kontaktformular übermittelt werden, findest du in unserer <a href="/privacy">Datenschutzerklärung</a>.</p></section>
      <section><h2>Externe Links</h2><p>Diese Website enthält Links zu externen Websites Dritter, auf deren aktuelle und zukünftige Inhalte wir keinen Einfluss haben. Für diese Inhalte gelten die gesetzlichen Regelungen. Hinweise auf rechtswidrige Inhalte verlinkter Seiten prüfen wir; bei Kenntnis konkreter Rechtsverletzungen entfernen wir den betreffenden Link.</p></section>
    </main>
  );
}
