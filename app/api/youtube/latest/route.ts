const CHANNEL_URL = "https://www.youtube.com/@maxximumvoice/videos";

function extractChannelId(html: string) {
  return html.match(/"channelId":"(UC[a-zA-Z0-9_-]{22})"/)?.[1] ??
    html.match(/channel_id=(UC[a-zA-Z0-9_-]{22})/)?.[1] ?? null;
}

function extractVideoId(source: string) {
  return source.match(/<yt:videoId>([a-zA-Z0-9_-]{11})<\/yt:videoId>/)?.[1] ??
    source.match(/"videoId":"([a-zA-Z0-9_-]{11})"/)?.[1] ?? null;
}

export async function GET() {
  try {
    const pageResponse = await fetch(CHANNEL_URL, {
      headers: { "User-Agent": "Mozilla/5.0 (compatible; MAXXIMUMVoiceSite/1.0)" },
      next: { revalidate: 3600 },
    });
    if (!pageResponse.ok) throw new Error("Channel request failed");
    const page = await pageResponse.text();
    const channelId = extractChannelId(page);

    if (channelId) {
      const feedResponse = await fetch(`https://www.youtube.com/feeds/videos.xml?channel_id=${channelId}`, { next: { revalidate: 3600 } });
      if (feedResponse.ok) {
        const videoId = extractVideoId(await feedResponse.text());
        if (videoId) return Response.json({ videoId }, { headers: { "Cache-Control": "public, max-age=900, s-maxage=3600" } });
      }
    }

    const fallbackVideoId = extractVideoId(page);
    if (!fallbackVideoId) throw new Error("No video found");
    return Response.json({ videoId: fallbackVideoId }, { headers: { "Cache-Control": "public, max-age=900, s-maxage=3600" } });
  } catch {
    return Response.json({ error: "Latest video unavailable" }, { status: 503 });
  }
}
