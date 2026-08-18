"use client";

import { useEffect, useState } from "react";

type Locale = "de" | "en";

export default function LatestVideo({ locale }: { locale: Locale }) {
  const [videoId, setVideoId] = useState<string | null>(null);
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

  const safeVideoId = videoId && /^[a-zA-Z0-9_-]{11}$/.test(videoId) ? videoId : null;

  if (safeVideoId && !failed) {
    const embedUrl = `https://www.youtube-nocookie.com/embed/${safeVideoId}?autoplay=1&amp;rel=0`;
    const frameTitle = locale === "de" ? "Neuestes Video von MAXXIMUM Voice" : "Latest MAXXIMUM Voice video";
    const buttonText = locale === "de" ? "Neuestes Video laden" : "Load latest video";
    const privacyText = locale === "de"
      ? "Beim Laden gelten die Datenschutzbestimmungen von YouTube."
      : "YouTube’s privacy terms apply when the video is loaded.";
    const facade = `<!doctype html><html lang="${locale}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>*{box-sizing:border-box}html,body{height:100%;margin:0}body{background:#1498a9;color:#fff;font-family:Arial,sans-serif}a{align-items:center;border:1px solid rgba(255,255,255,.3);color:#fff;display:flex;flex-direction:column;height:calc(100% - 44px);justify-content:center;margin:22px;padding:28px;text-align:center;text-decoration:none}.play{align-items:center;background:#fff;border-radius:50%;color:#1498a9;display:flex;font-size:24px;height:72px;justify-content:center;margin-bottom:24px;padding-left:4px;width:72px}strong{background:#fff;color:#111315;font-size:14px;letter-spacing:.09em;padding:18px 28px;text-transform:uppercase}small{bottom:34px;font-size:12px;opacity:.82;position:absolute}@media(max-width:600px){a{height:calc(100% - 24px);margin:12px}.play{height:62px;width:62px}strong{font-size:12px;padding:15px 20px}small{bottom:22px}}</style></head><body><a href="${embedUrl}" aria-label="${frameTitle}"><span class="play" aria-hidden="true">▶</span><strong>${buttonText}</strong><small>${privacyText}</small></a></body></html>`;

    return (
      <div className="video-frame">
        <iframe
          srcDoc={facade}
          title={frameTitle}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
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
      <a className="button button-light" href="https://www.youtube.com/@maxximumvoice" target="_blank" rel="noreferrer">
        {locale === "de" ? "Zum YouTube-Kanal" : "Visit YouTube channel"}
      </a>
      <small>{locale === "de" ? "Beim Laden gelten die Datenschutzbestimmungen von YouTube." : "YouTube’s privacy terms apply when the video is loaded."}</small>
    </div>
  );
}
