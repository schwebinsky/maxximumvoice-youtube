import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const channelUrl = "https://www.youtube.com/@maxximumvoice/videos";
const outputPath = path.resolve("public/data/latest-video.json");

function extractChannelId(html) {
  return html.match(/"channelId":"(UC[a-zA-Z0-9_-]{22})"/)?.[1]
    ?? html.match(/channel_id=(UC[a-zA-Z0-9_-]{22})/)?.[1]
    ?? null;
}

function extractVideoId(source) {
  return source.match(/<yt:videoId>([a-zA-Z0-9_-]{11})<\/yt:videoId>/)?.[1]
    ?? source.match(/"videoId":"([a-zA-Z0-9_-]{11})"/)?.[1]
    ?? null;
}

async function fetchText(url) {
  const response = await fetch(url, {
    headers: { "User-Agent": "Mozilla/5.0 (compatible; MAXXIMUMVoiceStaticUpdater/1.0)" },
  });
  if (!response.ok) throw new Error(`${url} returned ${response.status}`);
  return response.text();
}

async function currentData() {
  try {
    return JSON.parse(await readFile(outputPath, "utf8"));
  } catch {
    return {};
  }
}

try {
  const channelPage = await fetchText(channelUrl);
  const channelId = extractChannelId(channelPage);
  let videoId = null;

  if (channelId) {
    const feed = await fetchText(`https://www.youtube.com/feeds/videos.xml?channel_id=${channelId}`);
    videoId = extractVideoId(feed);
  }

  videoId ??= extractVideoId(channelPage);
  if (!videoId) throw new Error("No YouTube video ID found");

  await mkdir(path.dirname(outputPath), { recursive: true });
  await writeFile(outputPath, `${JSON.stringify({
    videoId,
    channel: "@maxximumvoice",
    channelId,
    updatedAt: new Date().toISOString(),
  }, null, 2)}\n`);
  console.log(`Latest YouTube video: ${videoId}`);
} catch (error) {
  const existing = await currentData();
  if (existing.videoId) {
    console.warn(`YouTube update unavailable; keeping ${existing.videoId}.`);
    console.warn(error instanceof Error ? error.message : String(error));
    process.exit(0);
  }
  throw error;
}
