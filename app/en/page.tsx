import type { Metadata } from "next";
import SitePage from "../../components/SitePage";

export const metadata: Metadata = {
  title: "Vocal Coaching & Singing Lessons in Berlin",
  description: "Personal vocal coaching in Berlin and Brandenburg for beginners, advanced singers, singer-songwriters and performers. Request your trial lesson.",
  alternates: { canonical: "/en", languages: { "de-DE": "/de", "en-GB": "/en", "x-default": "/de" } },
};

export default function EnglishPage() {
  return <SitePage locale="en" />;
}
