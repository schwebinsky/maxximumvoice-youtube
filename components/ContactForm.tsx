"use client";

import { FormEvent, useState } from "react";

type Locale = "de" | "en";

export default function ContactForm({ locale }: { locale: Locale }) {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  async function submitForm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    const form = event.currentTarget;
    const data = new FormData(form);

    try {
      const response = await fetch("https://formsubmit.co/ajax/maxximumvoice@schwebi.com", {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (!response.ok) throw new Error("Request failed");
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <form className="contact-form" onSubmit={submitForm}>
      <input type="hidden" name="_subject" value="Neue Coaching-Anfrage über maxximumvoice.com" />
      <input type="hidden" name="_template" value="table" />
      <input type="hidden" name="_captcha" value="false" />
      <label className="honeypot" aria-hidden="true">Website<input type="text" name="_honey" tabIndex={-1} autoComplete="off" /></label>
      <div className="form-row">
        <label>Name<input name="name" type="text" autoComplete="name" required /></label>
        <label>{locale === "de" ? "E-Mail" : "Email"}<input name="email" type="email" autoComplete="email" required /></label>
      </div>
      <div className="form-row">
        <label>{locale === "de" ? "Telefon (optional)" : "Phone (optional)"}<input name="phone" type="tel" autoComplete="tel" /></label>
        <label>
          {locale === "de" ? "Erfahrung" : "Experience"}
          <select name="experience" defaultValue="">
            <option value="" disabled>{locale === "de" ? "Bitte auswählen" : "Please choose"}</option>
            <option value="Anfänger:in">{locale === "de" ? "Anfänger:in" : "Beginner"}</option>
            <option value="Fortgeschritten">{locale === "de" ? "Fortgeschritten" : "Advanced"}</option>
            <option value="Profi">{locale === "de" ? "Bühne / professionell" : "Stage / professional"}</option>
          </select>
        </label>
      </div>
      <label>
        {locale === "de" ? "Wobei kann ich dich unterstützen?" : "How can I support you?"}
        <textarea name="message" rows={5} required placeholder={locale === "de" ? "Erzähl mir kurz von dir, deiner Stimme und deinem Ziel …" : "Tell me a little about you, your voice and your goal …"} />
      </label>
      <label className="consent-check">
        <input name="privacy_consent" type="checkbox" required />
        <span>{locale === "de" ? "Ich stimme der Verarbeitung meiner Angaben zur Bearbeitung der Anfrage zu." : "I consent to my details being processed to respond to my enquiry."} <a href="/privacy">{locale === "de" ? "Datenschutz" : "Privacy"}</a></span>
      </label>
      <button className="button button-dark submit-button" type="submit" disabled={status === "sending"}>
        {status === "sending" ? locale === "de" ? "Wird gesendet …" : "Sending …" : locale === "de" ? "Coaching anfragen" : "Request coaching"}
      </button>
      <div className="form-status" aria-live="polite">
        {status === "success" && (locale === "de" ? "Danke! Deine Anfrage wurde verschickt." : "Thank you! Your enquiry has been sent.")}
        {status === "error" && <span>{locale === "de" ? "Das hat leider nicht geklappt. Schreib bitte direkt an " : "That didn’t work. Please email "}<a href="mailto:maxximumvoice@schwebi.com">maxximumvoice@schwebi.com</a>.</span>}
      </div>
    </form>
  );
}
