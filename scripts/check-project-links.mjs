import { projects } from "../lib/projects.ts";

const links = new Map();
for (const { slug, links: projectLinks = {} } of projects) {
  for (const url of Object.values(projectLinks)) {
    if (!url) continue;
    const cases = links.get(url) ?? [];
    cases.push(slug);
    links.set(url, cases);
  }
}

await Promise.all([...links].map(async ([url, cases]) => {
  try {
    const response = await fetch(url, {
      // A byte range confirms APK availability without downloading its full contents.
      headers: { Range: "bytes=0-0" },
      signal: AbortSignal.timeout(15_000),
    });
    await response.body?.cancel();
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    console.log(`OK ${cases.join(", ")} ${url}`);
  } catch (error) {
    console.error(`FAILED ${cases.join(", ")} ${url}: ${error.message}`);
    process.exitCode = 1;
  }
}));
