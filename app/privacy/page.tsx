import type { Metadata } from "next";

export const metadata: Metadata = { title: "Datenschutz / Privacy", robots: { index: true, follow: true } };

export default function Privacy() {
  return (
    <main className="legal-page">
      <a className="back-link" href="/de">← Zurück zu MAXXIMUM Voice</a>
      <p className="eyebrow">Datenschutz · Privacy</p><h1>Datenschutzhinweise</h1>
      <section><h2>Verantwortliche Stelle</h2><p>SCHWEBI.COM UG (haftungsbeschränkt)<br />Wilhelm-Stolze-Str. 25<br />10249 Berlin<br /><a href="mailto:maxximumvoice@schwebi.com">maxximumvoice@schwebi.com</a></p></section>
      <section><h2>Kontaktformular</h2><p>Wenn du das Kontaktformular nutzt, werden die von dir eingegebenen Angaben zur Bearbeitung deiner Anfrage verarbeitet. Die Übermittlung erfolgt über den Formulardienst FormSubmit an maxximumvoice@schwebi.com. Bitte sende keine sensiblen Gesundheitsdaten über das Formular.</p></section>
      <section><h2>YouTube</h2><p>Das aktuelle Video wird erst nach deinem Klick über die datenschutzfreundliche YouTube-No-Cookie-Domain geladen. Dabei kann eine Verbindung zu Google/YouTube hergestellt und deine IP-Adresse übertragen werden.</p></section>
      <section><h2>Serverdaten</h2><p>Beim Aufruf der Website können technisch notwendige Verbindungsdaten wie IP-Adresse, Zeitpunkt, aufgerufene Seite und Browserinformationen in Serverprotokollen verarbeitet werden, um die Website sicher bereitzustellen.</p></section>
      <section><h2>Deine Rechte</h2><p>Du kannst Auskunft, Berichtigung, Löschung, Einschränkung oder Übertragung deiner personenbezogenen Daten verlangen und einer Verarbeitung widersprechen. Wende dich dazu an die oben genannte E-Mail-Adresse. Außerdem besteht ein Beschwerderecht bei einer Datenschutzaufsichtsbehörde.</p></section>
      <hr />
      <h1>Privacy notice</h1>
      <section><h2>Controller</h2><p>SCHWEBI.COM UG (haftungsbeschränkt), Wilhelm-Stolze-Str. 25, 10249 Berlin, Germany · <a href="mailto:maxximumvoice@schwebi.com">maxximumvoice@schwebi.com</a></p></section>
      <section><h2>Contact form & YouTube</h2><p>Your form details are processed to respond to your enquiry and are transmitted via FormSubmit. The latest YouTube video is only loaded after you click; this may transmit your IP address and related connection data to Google/YouTube.</p></section>
      <section><h2>Your rights</h2><p>You may request access, rectification, deletion, restriction or portability of your personal data and object to processing. Please contact the email address above.</p></section>
      <p className="legal-note">Stand: August 2026. Dieser Text ist eine sachliche Basis und ersetzt keine individuelle Rechtsberatung.</p>
    </main>
  );
}
