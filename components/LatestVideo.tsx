"use client";

import { useEffect, useState } from "react";

type Locale = "de" | "en";

export default function LatestVideo({ locale }: { locale: Locale }) {
  const [videoId, setVideoId] = useState<string | null>(null);
  const [loadVideo, setLoadVideo] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const staticExport = process.env.NEXT_PUBLIC_STATIC_EXPORT === "true";
    const sources = staticExport
      ? ["/data/latest-video.json"]
      : ["/api/youtube/latest", "/data/latest-video.json"];

    async function loadLatestVideo() {
      for (const source of sources) {
        try {
          const response = await fetch(source, { cache: "no-store" });
          if (!response.ok) continue;
          const data = await response.json() as { videoId?: string };
          if (data.videoId) {
            setVideoId(data.videoId);
            return;
          }
        } catch {
          // Try the next source. Static hosting uses the generated JSON file.
        }
      }
      setFailed(true);
    }

    void loadLatestVideo();
  }, []);

  if (loadVideo && videoId) {
    return (
      <div className="video-frame">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
          title={locale === "de" ? "Neuestes Video von MAXXIMUM Voice" : "Latest MAXXIMUM Voice video"}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <div className="video-consent">
      <span className="play-button" aria-hidden="true">▶</span>
      <p>
        {failed
          ? locale === "de" ? "Das aktuelle Video ist direkt auf dem YouTube-Kanal verfügbar." : "The latest video is available directly on the YouTube channel."
          : locale === "de" ? "Lade das neueste Video direkt vom MAXXIMUM-Voice-Kanal." : "Load the latest video directly from the MAXXIMUM Voice channel."}
      </p>
      {videoId && !failed ? (
        <button type="button" className="button button-light" onClick={() => setLoadVideo(true)}>
          {locale === "de" ? "Neuestes Video laden" : "Load latest video"}
        </button>
      ) : (
        <a className="button button-light" href="https://www.youtube.com/@maxximumvoice" target="_blank" rel="noreferrer">
          {locale === "de" ? "Zum YouTube-Kanal" : "Visit YouTube channel"}
        </a>
      )}
      <small>{locale === "de" ? "Beim Laden gelten die Datenschutzbestimmungen von YouTube." : "YouTube’s privacy terms apply when the video is loaded."}</small>
    </div>
  );
}
