import Image from "next/image";
import ContactForm from "./ContactForm";
import LatestVideo from "./LatestVideo";

type Locale = "de" | "en";

const content = {
  de: {
    nav: [["Coaching", "#coaching"], ["Für wen", "#fuer-wen"], ["Über mich", "#ueber-mich"], ["Videos", "#videos"], ["Kontakt", "#kontakt"]],
    eyebrow: "Individuelles Vocal Coaching · Berlin & Brandenburg",
    heroTitle: "Sing, wie du bist.",
    heroCopy: "Deine Stimme darf kraftvoll, frei und unverwechselbar klingen. Gemeinsam verbinden wir fundierte Technik mit deinem Gefühl, deinem Ausdruck und deinem Mut.",
    primary: "Probestunde anfragen",
    secondary: "Coaching entdecken",
    quote: "Singen ist kein Geheimnis, sondern Technik, Gefühl und Mut.",
    intro: "Ich hole dich genau da ab, wo du gerade stehst – egal, ob du das Singen gerade erst für dich entdeckst oder den nächsten Schritt auf die Bühne planst. Zusammen feilen wir an Atemtechnik, Ausdruck und einer Stimme, die wirklich nach dir klingt.",
    coachingEyebrow: "Was wir trainieren",
    coachingTitle: "Deine Stimme. Dein nächstes Level.",
    coachingCopy: "Kein starres Programm, sondern ein Coaching, das sich an deiner Stimme, deinem Repertoire und deinen Zielen orientiert.",
    services: [
      ["01", "Atemtechnik", "Stütze, Flow und Ausdauer für einen verlässlichen Klang."],
      ["02", "Belting & Mixed Voice", "Kraftvolle Höhen ohne Druck und mit gesundem Stimmgefühl."],
      ["03", "Songinterpretation", "Text, Dynamik und Emotion so verbinden, dass du berührst."],
      ["04", "Bühnenpräsenz", "Sicher auftreten, Raum einnehmen und authentisch bleiben."],
      ["05", "Songwriting", "Aus deiner Idee einen Song machen, der deine Sprache spricht."],
      ["06", "Auftrittsvorbereitung", "Gezielter Feinschliff für Auditions, Gigs und Studio-Sessions."],
    ],
    whoEyebrow: "Für wen?",
    whoTitle: "Für alle, die ihrer Stimme mehr zutrauen.",
    groups: ["Anfänger:innen", "Fortgeschrittene", "Singer-Songwriter:innen", "Bühnenkünstler:innen"],
    aboutEyebrow: "Dein Vocal Coach",
    aboutTitle: "Technik ist die Basis. Persönlichkeit macht den Unterschied.",
    aboutCopy1: "Im Coaching geht es nicht darum, wie jemand anderes zu klingen. Es geht darum, deine Stimme kennenzulernen, sie gesund zu entwickeln und ihr den Raum zu geben, den sie verdient.",
    aboutCopy2: "Du bekommst ehrliches, präzises Feedback, konkrete Übungen und einen geschützten Raum zum Ausprobieren. Mit Humor, Klarheit und ohne unnötigen Leistungsdruck.",
    videoEyebrow: "Sing wie du bist",
    videoTitle: "Impulse für deine Stimme",
    videoCopy: "Übungen, Technik-Tipps und Gedanken rund ums Singen – im neuesten Video auf dem MAXXIMUM-Voice-YouTube-Kanal.",
    contactEyebrow: "Lust loszulegen?",
    contactTitle: "Erzähl mir von deiner Stimme.",
    contactCopy: "Schick mir ein paar Zeilen zu dir und deinem Ziel. Ich melde mich persönlich bei dir und wir schauen, welches Coaching zu dir passt.",
    faqTitle: "Vocal Coaching in Berlin – häufige Fragen",
    faqs: [
      ["Brauche ich Vorerfahrung?", "Nein. Das Coaching ist für Anfänger:innen genauso geeignet wie für erfahrene Sänger:innen und Bühnenprofis."],
      ["Welche Stilrichtungen sind möglich?", "Pop, Rock, Soul, Musical und Singer-Songwriter-Repertoire sind willkommen. Im Mittelpunkt stehen deine Stimme und dein musikalisches Ziel."],
      ["Ist auch gezielte Auftrittsvorbereitung möglich?", "Ja. Wir können an Songs, Bühnenpräsenz, Auditions, Studio-Sessions und dem Umgang mit Nervosität arbeiten."],
      ["Wo findet das Coaching statt?", "Das Angebot richtet sich an Sänger:innen aus Berlin und Brandenburg. Details zu Ort und Termin klären wir persönlich in deiner Anfrage."],
    ],
    footerClaim: "Schluss mit leise!",
    footerSub: "Sing, wie du bist.",
  },
  en: {
    nav: [["Coaching", "#coaching"], ["For whom", "#fuer-wen"], ["About", "#ueber-mich"], ["Videos", "#videos"], ["Contact", "#kontakt"]],
    eyebrow: "Personal vocal coaching · Berlin & Brandenburg",
    heroTitle: "Sing like yourself.",
    heroCopy: "Your voice can sound powerful, free and unmistakably yours. Together, we connect solid technique with your emotion, expression and courage.",
    primary: "Request a trial lesson",
    secondary: "Explore coaching",
    quote: "Singing isn’t a secret. It’s technique, emotion and courage.",
    intro: "We start exactly where you are – whether you are just discovering your voice or preparing for your next step on stage. Together, we work on breath, expression and a voice that truly sounds like you.",
    coachingEyebrow: "What we train",
    coachingTitle: "Your voice. Your next level.",
    coachingCopy: "No rigid programme: your coaching is shaped around your voice, your repertoire and your goals.",
    services: [
      ["01", "Breath technique", "Support, flow and stamina for a reliable sound."],
      ["02", "Belting & mixed voice", "Powerful high notes without pressure and with a healthy vocal feel."],
      ["03", "Song interpretation", "Connect lyrics, dynamics and emotion so your performance resonates."],
      ["04", "Stage presence", "Perform with confidence, own the room and stay authentic."],
      ["05", "Songwriting", "Turn your idea into a song that speaks in your own language."],
      ["06", "Performance prep", "Focused finishing touches for auditions, gigs and studio sessions."],
    ],
    whoEyebrow: "Who is it for?",
    whoTitle: "For anyone ready to trust their voice more.",
    groups: ["Beginners", "Advanced singers", "Singer-songwriters", "Stage performers"],
    aboutEyebrow: "Your vocal coach",
    aboutTitle: "Technique is the foundation. Personality makes the difference.",
    aboutCopy1: "Coaching isn’t about sounding like somebody else. It’s about understanding your voice, developing it in a healthy way and giving it the space it deserves.",
    aboutCopy2: "You’ll get honest, precise feedback, practical exercises and a safe space to experiment – with humour, clarity and no unnecessary pressure.",
    videoEyebrow: "Sing like yourself",
    videoTitle: "Fresh ideas for your voice",
    videoCopy: "Exercises, technique tips and thoughts about singing – in the latest video on the MAXXIMUM Voice YouTube channel.",
    contactEyebrow: "Ready to start?",
    contactTitle: "Tell me about your voice.",
    contactCopy: "Send me a few lines about yourself and your goals. I’ll get back to you personally so we can find the coaching that fits you.",
    faqTitle: "Vocal coaching in Berlin – frequently asked questions",
    faqs: [
      ["Do I need previous experience?", "No. Coaching is suitable for complete beginners as well as experienced singers and professional performers."],
      ["Which musical styles can we work on?", "Pop, rock, soul, musical theatre and singer-songwriter repertoire are all welcome. The focus is your voice and your musical goal."],
      ["Can we prepare for a specific performance?", "Yes. We can work on songs, stage presence, auditions, studio sessions and handling performance nerves."],
      ["Where does coaching take place?", "The offer is aimed at singers from Berlin and Brandenburg. We’ll discuss the location and available times personally after your enquiry."],
    ],
    footerClaim: "No more holding back!",
    footerSub: "Sing like yourself.",
  },
} as const;

export default function SitePage({ locale }: { locale: Locale }) {
  const t = content[locale];
  const otherLocale = locale === "de" ? "en" : "de";
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "MAXXIMUM Voice",
    description: locale === "de" ? "Individuelles Vocal Coaching und Gesangsunterricht in Berlin und Brandenburg." : "Personal vocal coaching and singing lessons in Berlin and Brandenburg.",
    url: `https://www.maxximumvoice.com/${locale}`,
    email: "maxximumvoice@schwebi.com",
    areaServed: [{ "@type": "City", name: "Berlin" }, { "@type": "State", name: "Brandenburg" }],
    sameAs: ["https://www.youtube.com/@maxximumvoice"],
    knowsAbout: ["Vocal Coaching", "Gesangsunterricht", "Belting", "Mixed Voice", "Songinterpretation", "Bühnenpräsenz"],
  };
  const faqData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: t.faqs.map(([question, answer]) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqData) }} />
      <header className="site-header">
        <a className="mini-logo" href={`/${locale}`} aria-label="MAXXIMUM Voice – Home"><strong>MAXXIMUM</strong><span>Voice</span></a>
        <nav className="desktop-nav" aria-label={locale === "de" ? "Hauptnavigation" : "Main navigation"}>
          {t.nav.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
        </nav>
        <div className="header-actions">
          <a className="language-switch" href={`/${otherLocale}`} hrefLang={otherLocale} aria-label={locale === "de" ? "Switch to English" : "Zur deutschen Version"}>
            <span className={locale === "de" ? "active" : ""}>DE</span><i>/</i><span className={locale === "en" ? "active" : ""}>EN</span>
          </a>
          <a className="button button-small button-dark desktop-cta" href="#kontakt">{t.primary}</a>
          <details className="mobile-menu">
            <summary aria-label={locale === "de" ? "Menü öffnen" : "Open menu"}><span /><span /></summary>
            <nav>{t.nav.map(([label, href]) => <a key={href} href={href}>{label}</a>)}</nav>
          </details>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="hero-image-wrap">
            <Image src="/images/maxximum-voice-hero.jpg" alt={locale === "de" ? "Vocal Coach von MAXXIMUM Voice vor türkisem Hintergrund" : "MAXXIMUM Voice vocal coach against a turquoise background"} fill priority sizes="(max-width: 900px) 100vw, 52vw" className="hero-image" />
          </div>
          <div className="hero-content">
            <p className="eyebrow">{t.eyebrow}</p>
            <div className="brand-lockup" aria-label="MAXXIMUM Voice"><span className="brand-max">MAXXIMUM</span><span className="brand-voice">Voice</span></div>
            <h1>{t.heroTitle}</h1>
            <p className="hero-copy">{t.heroCopy}</p>
            <div className="button-row"><a className="button button-primary" href="#kontakt">{t.primary}</a><a className="text-link" href="#coaching">{t.secondary}<span aria-hidden="true">↘</span></a></div>
            <div className="hero-note"><span>✦</span><p>Vocal Coaching<br />Berlin · Brandenburg</p></div>
          </div>
        </section>

        <section className="statement section-pad"><div className="statement-mark" aria-hidden="true">“</div><div><h2>{t.quote}</h2><p>{t.intro}</p></div></section>

        <section className="coaching section-pad" id="coaching">
          <div className="section-heading"><div><p className="eyebrow">{t.coachingEyebrow}</p><h2>{t.coachingTitle}</h2></div><p>{t.coachingCopy}</p></div>
          <div className="service-grid">
            {t.services.map(([number, title, copy]) => <article className="service-card" key={number}><span>{number}</span><h3>{title}</h3><p>{copy}</p><i aria-hidden="true">↗</i></article>)}
          </div>
        </section>

        <section className="who section-pad" id="fuer-wen">
          <div className="who-copy"><p className="eyebrow eyebrow-light">{t.whoEyebrow}</p><h2>{t.whoTitle}</h2></div>
          <div className="who-list">{t.groups.map((group, index) => <div key={group}><span>0{index + 1}</span><strong>{group}</strong><i>✓</i></div>)}</div>
        </section>

        <section className="about section-pad" id="ueber-mich">
          <div className="about-photo"><div className="photo-brush" aria-hidden="true" /><Image src="/images/maxximum-voice-portrait.jpg" alt={locale === "de" ? "MAXXIMUM Voice Vocal Coach im grünen Blazer" : "MAXXIMUM Voice vocal coach in a green blazer"} fill sizes="(max-width: 800px) 90vw, 42vw" /><div className="roundel"><span>MAXXIMUM VOICE · BERLIN · </span><b>★</b></div></div>
          <div className="about-copy"><p className="eyebrow">{t.aboutEyebrow}</p><h2>{t.aboutTitle}</h2><p>{t.aboutCopy1}</p><p>{t.aboutCopy2}</p><a className="text-link" href="#kontakt">{t.primary}<span aria-hidden="true">↘</span></a></div>
        </section>

        <section className="video section-pad" id="videos">
          <div className="video-copy"><p className="eyebrow eyebrow-light">{t.videoEyebrow}</p><h2>{t.videoTitle}</h2><p>{t.videoCopy}</p><a className="channel-link" href="https://www.youtube.com/@maxximumvoice" target="_blank" rel="noreferrer">YouTube @maxximumvoice ↗</a></div>
          <LatestVideo locale={locale} />
        </section>

        <section className="faq section-pad"><h2>{t.faqTitle}</h2><div className="faq-list">{t.faqs.map(([question, answer]) => <details key={question}><summary>{question}<span>＋</span></summary><p>{answer}</p></details>)}</div></section>

        <section className="contact section-pad" id="kontakt">
          <div className="contact-copy"><p className="eyebrow">{t.contactEyebrow}</p><h2>{t.contactTitle}</h2><p>{t.contactCopy}</p><a href="mailto:maxximumvoice@schwebi.com">maxximumvoice@schwebi.com</a><p className="area-note">Berlin · Brandenburg · Online</p></div>
          <ContactForm locale={locale} />
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-brush"><strong>{t.footerClaim}</strong><span>{t.footerSub}</span></div>
        <div className="footer-bottom"><a className="mini-logo mini-logo-light" href={`/${locale}`}><strong>MAXXIMUM</strong><span>Voice</span></a><div><a href="https://www.youtube.com/@maxximumvoice" target="_blank" rel="noreferrer">YouTube</a><a href="/impressum">{locale === "de" ? "Impressum" : "Legal notice"}</a><a href="/privacy">{locale === "de" ? "Datenschutz" : "Privacy"}</a></div><small>© {new Date().getFullYear()} MAXXIMUM Voice</small></div>
      </footer>
    </>
  );
}
