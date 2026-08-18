import type { Metadata } from "next";
import SitePage from "../../components/SitePage";

export const metadata: Metadata = {
  title: "Vocal Coaching & Gesangsunterricht in Berlin",
  description: "Individuelles Vocal Coaching in Berlin und Brandenburg für Anfänger:innen, Fortgeschrittene, Singer-Songwriter:innen und Bühnenkünstler:innen. Jetzt Probestunde anfragen.",
  alternates: { canonical: "/de", languages: { "de-DE": "/de", "en-GB": "/en", "x-default": "/de" } },
};

export default function GermanPage() {
  return <SitePage locale="de" />;
}
