// myronera-meme-01: copies POST.json from the repository root to /output.
// The house reads the X post itself through FxTwitter; this program only
// hands over the post's link. Nothing else is written to /output.
import { copyFile, mkdir, readFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve every path from this file's own directory, never process.cwd().
const here = dirname(fileURLToPath(import.meta.url));
const botDir = process.env.MAKEFUN_BOT_DIR ?? here;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "output");

await mkdir(outDir, { recursive: true });
const outFile = join(outDir, "POST.json");
await copyFile(join(botDir, "POST.json"), outFile);

// Fail loudly on a broken post link instead of handing the house one:
// the copied file must parse as JSON and name an https:// post URL.
const post = JSON.parse(await readFile(outFile, "utf8"));
if (typeof post !== "object" || post === null || typeof post.url !== "string" || !post.url.startsWith("https://")) {
  throw new Error("POST.json must be a JSON object with a string url starting with https://");
}
console.log(`copied POST.json -> ${outFile}`);
