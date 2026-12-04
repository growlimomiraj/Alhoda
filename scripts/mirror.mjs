// Mirrors the live WordPress site (https://alhudatutors.com) into this Next.js project so the
// front end is byte-for-byte the original: same HTML, CSS, JS, fonts, images, animations.
//
//   node scripts/mirror.mjs
//
// Pages are written to public/<path>/index.html, assets to public/wp-content/... and
// public/wp-includes/... (same paths as WordPress). Only server-side WordPress features are
// replaced (see app/wp-admin/admin-ajax.php and app/wp-comments-post.php).
import fs from "node:fs/promises";
import path from "node:path";

const ORIGIN = "https://alhudatutors.com";
const ROOT = path.resolve(import.meta.dirname, "..");
const PUBLIC = path.join(ROOT, "public");
const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36";

// Loaded at runtime by Elementor's webpack loader / WordPress, so they never appear in the HTML.
const RUNTIME_ASSETS = [
  "/wp-content/plugins/elementor/assets/js/chunks/accordion.min.js",
  "/wp-content/plugins/elementor/assets/js/chunks/background-slideshow.min.js",
  "/wp-content/plugins/elementor/assets/js/chunks/background-video.min.js",
  "/wp-content/plugins/elementor/assets/js/chunks/text-editor.min.js",
  "/wp-content/plugins/elementor/assets/js/chunks/video.min.js",
  "/wp-includes/js/comment-reply.min.js",
  "/wp-includes/js/wp-emoji-release.min.js",
];

// The 86 MB QuickTime video is replaced with a web-optimised MP4 of the same footage.
const VIDEO_SWAPS = { "/wp-content/uploads/2026/07/Alhuda.mov": "/wp-content/uploads/2026/07/Alhuda.mp4" };

const SKIP_LINK = /^\/(wp-admin|wp-json|wp-login|xmlrpc|cdn-cgi|feed|comments\/feed)|\/feed\/?$|\/embed\/?$|\?|\.[a-z0-9]{2,5}$/i;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function get(url, attempt = 1) {
  const res = await fetch(url, { headers: { "User-Agent": UA }, redirect: "follow" });
  if (res.status >= 500 && attempt < 4) {
    await sleep(1000 * attempt);
    return get(url, attempt + 1);
  }
  return res;
}

// ---------- Cloudflare email obfuscation (the decoder script only exists behind Cloudflare) ----------
function cfDecode(hex) {
  const key = parseInt(hex.slice(0, 2), 16);
  let out = "";
  for (let i = 2; i < hex.length; i += 2) out += String.fromCharCode(parseInt(hex.slice(i, i + 2), 16) ^ key);
  return out;
}

// ---------- URL rewriting ----------
const ABS = /https?:(?:\\?\/){2}(?:www\.)?alhudatutors\.com/g;
const toLocal = (s) => s.replace(ABS, "");

// String-level edits only (no DOM round-trip), so everything else in the page stays byte-identical.
const ASSET_ABS = /https?:(?:\\?\/){2}(?:www\.)?alhudatutors\.com(?=\\?\/(?:wp-content|wp-includes|wp-admin|wp-comments-post))/g;

function processHtml(html) {
  let out = html;

  // Cloudflare-only scripts (email decoder, rocket loader, analytics beacon).
  out = out.replace(/<script\b[^>]*(?:\/cdn-cgi\/|cloudflareinsights|data-cf-beacon)[^>]*>[\s\S]*?<\/script>/gi, "");

  // Cloudflare email obfuscation -> plain emails (the decoder only exists behind Cloudflare).
  out = out.replace(/<(a|span)\b[^>]*data-cfemail="([0-9a-f]+)"[^>]*>[\s\S]*?<\/\1>/gi, (_, __, hex) => cfDecode(hex));
  out = out.replace(/(?:https?:\/\/(?:www\.)?alhudatutors\.com)?\/cdn-cgi\/l\/email-protection#([0-9a-f]+)/gi, (_, hex) => `mailto:${cfDecode(hex)}`);

  // WordPress API / feed discovery links that point to endpoints this site doesn't have.
  out = out.replace(/<link\b[^>]*>\n?/gi, (tag) =>
    /rel=["'](?:https:\/\/api\.w\.org\/|EditURI|pingback|shortlink)["']|type=["'](?:application\/json|application\/rss\+xml|application\/json\+oembed|text\/xml\+oembed)["']/i.test(tag)
      ? ""
      : tag,
  );

  // Rewrite https://alhudatutors.com/... to site-relative URLs:
  //  - tag attributes and <style>: all URLs (except canonical / og / twitter, which must stay absolute)
  //  - inline <script>: only asset + endpoint URLs (configs like home_url keep the real domain)
  //  - JSON-LD and visible text: untouched
  out = out.replace(/<script\b[^>]*>[\s\S]*?<\/script>|<style\b[^>]*>[\s\S]*?<\/style>|<[a-zA-Z][^>]*>/g, (chunk) => {
    if (chunk.startsWith("<script")) {
      const open = chunk.slice(0, chunk.indexOf(">") + 1);
      if (/ld\+json/i.test(open)) return chunk;
      const body = chunk.slice(open.length);
      return toLocal(open) + body.replace(ASSET_ABS, "");
    }
    if (chunk.startsWith("<style")) return toLocal(chunk);
    if (/^<link\b/i.test(chunk) && /rel=["'](?:canonical|alternate)/i.test(chunk)) return chunk;
    if (/^<meta\b/i.test(chunk) && /(?:property|name)=["'](?:og:|twitter:)/i.test(chunk)) return chunk;
    return toLocal(chunk);
  });

  for (const [from, to] of Object.entries(VIDEO_SWAPS)) {
    out = out.split(from).join(to).split(from.replace(/\//g, "\\/")).join(to.replace(/\//g, "\\/"));
  }
  return out;
}

// Collect /wp-content/... and /wp-includes/... references (also JSON-escaped ones).
function findAssets(text) {
  const found = new Set();
  const unescaped = text.replace(/\\\//g, "/");
  for (const m of unescaped.matchAll(/(?:https?:\/\/(?:www\.)?alhudatutors\.com)?(\/wp-(?:content|includes)\/[^\s"'()<>\\,]+)/g)) {
    const p = decodeURI(m[1].split(/[?#]/)[0]).replace(/&amp;$/, "");
    if (/\.[a-z0-9]{2,5}$/i.test(p)) found.add(p);
  }
  return found;
}

function pagePathToFile(p) {
  return path.join(PUBLIC, ...p.split("/").filter(Boolean), "index.html");
}

async function writeFile(file, data) {
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, data);
}

// ---------- Crawl pages ----------
async function crawl() {
  const seeds = new Set(["/"]);
  for (const sm of ["/page-sitemap.xml", "/post-sitemap.xml", "/category-sitemap.xml"]) {
    const xml = await (await get(ORIGIN + sm)).text();
    for (const m of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
      const u = new URL(m[1]);
      if (u.host.endsWith("alhudatutors.com") && !/\.(jpe?g|png|webp|gif|avif)$/i.test(u.pathname)) seeds.add(u.pathname);
    }
  }
  const queue = [...seeds];
  const seen = new Set(queue);
  const pages = new Map();
  const assets = new Set(RUNTIME_ASSETS);

  while (queue.length) {
    const p = queue.shift();
    const res = await get(ORIGIN + p);
    const finalPath = new URL(res.url).pathname;
    if (res.status !== 200 || finalPath !== p) {
      console.log(`skip ${p} (${res.status}${finalPath !== p ? ` -> ${finalPath}` : ""})`);
      continue;
    }
    const html = processHtml(await res.text());
    pages.set(p, html);
    findAssets(html).forEach((a) => assets.add(a));
    for (const m of html.matchAll(/<a\b[^>]*\shref=["']([^"']+)["']/gi)) {
      let href = m[1];
      if (!href.startsWith("/") || href.startsWith("//")) continue;
      href = href.split("#")[0];
      if (!href || SKIP_LINK.test(href) || !href.endsWith("/")) continue;
      if (!seen.has(href)) {
        seen.add(href);
        queue.push(href);
      }
    }
    console.log(`page ${p}`);
  }

  // The theme's 404 page (served with a 404 status by app/[...slug]/route.ts).
  const nf = await get(`${ORIGIN}/this-page-does-not-exist-mirror-404/`);
  const notFoundHtml = processHtml(await nf.text());
  findAssets(notFoundHtml).forEach((a) => assets.add(a));

  return { pages, assets, notFoundHtml };
}

// ---------- Download assets (CSS is scanned recursively for url()/@import) ----------
async function downloadAssets(initial) {
  const queue = [...initial];
  const seen = new Set(queue);
  const failed = [];
  let count = 0;
  while (queue.length) {
    const batch = queue.splice(0, 8);
    await Promise.all(
      batch.map(async (p) => {
        const file = path.join(PUBLIC, ...p.split("/").filter(Boolean));
        const swap = Object.entries(VIDEO_SWAPS).find(([, to]) => to === p);
        if (swap || VIDEO_SWAPS[p]) return; // provided separately
        const res = await get(ORIGIN + encodeURI(p));
        if (!res.ok) {
          failed.push(`${res.status} ${p}`);
          return;
        }
        if (p.endsWith(".css")) {
          let css = await res.text();
          css = toLocal(css);
          for (const m of css.matchAll(/url\(\s*['"]?([^'")]+)['"]?\s*\)|@import\s+['"]([^'"]+)['"]/g)) {
            const ref = (m[1] || m[2]).trim();
            if (/^(data:|#|https?:\/\/(?!(?:www\.)?alhudatutors\.com))/.test(ref)) continue;
            const abs = new URL(ref, ORIGIN + p).pathname;
            const dec = decodeURI(abs);
            if (!seen.has(dec) && /^\/wp-(content|includes)\//.test(dec)) {
              seen.add(dec);
              queue.push(dec);
            }
          }
          await writeFile(file, css);
        } else {
          await writeFile(file, Buffer.from(await res.arrayBuffer()));
        }
        count++;
      }),
    );
  }
  return { count, failed };
}

// ---------- Plain files served at the site root ----------
async function mirrorRootFiles() {
  const files = ["/robots.txt", "/sitemap_index.xml", "/page-sitemap.xml", "/post-sitemap.xml", "/category-sitemap.xml", "/main-sitemap.xsl"];
  for (const f of files) {
    const res = await get(ORIGIN + f);
    if (res.ok) await writeFile(path.join(PUBLIC, f.slice(1)), Buffer.from(await res.arrayBuffer()));
    else console.log(`root file ${f}: ${res.status}`);
  }
}

const { pages, assets, notFoundHtml } = await crawl();
for (const [p, html] of pages) await writeFile(pagePathToFile(p), html);
await writeFile(path.join(ROOT, "mirror-routes.json"), JSON.stringify([...pages.keys()].sort(), null, 2) + "\n");
await writeFile(path.join(ROOT, "lib", "not-found-html.ts"), `// Generated by scripts/mirror.mjs: the original theme's 404 page.\nconst html = ${JSON.stringify(notFoundHtml)};\nexport default html;\n`);
const { count, failed } = await downloadAssets(assets);
await mirrorRootFiles();
console.log(`\npages: ${pages.size}, assets downloaded: ${count}`);
if (failed.length) console.log(`failed:\n  ${failed.join("\n  ")}`);
