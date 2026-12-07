// Adds an album of lodge photos to the site.
//
//   node scripts/add-photos.mjs "<folder>" "<YYYY-MM-DD>" "<Title>" ["<caption>"] [--youtube <url>] [--video <url>]
//
// Every image in <folder> is turned upright, resized to 1600px, saved as a JPEG
// with all metadata removed (including phone GPS locations) and copied into
// public/img/gallery/<date>-<slug>/. A new album is added to content/data/gallery.json
// with empty alt text for each photo; fill those in before publishing.
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const args = process.argv.slice(2);
const flag = (name) => {
  const i = args.indexOf(name);
  if (i < 0) return undefined;
  const v = args[i + 1];
  args.splice(i, 2);
  return v;
};
const youtube = flag("--youtube");
const videoLink = flag("--video");
const [folder, date, title, caption] = args;
if (!folder || !/^\d{4}-\d{2}-\d{2}$/.test(date ?? "") || !title) {
  console.error('Usage: node scripts/add-photos.mjs "<folder>" YYYY-MM-DD "<Title>" ["<caption>"] [--youtube url] [--video url]');
  process.exit(1);
}

const slug = `${date}-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`;
const outDir = path.join("public", "img", "gallery", slug);
fs.mkdirSync(outDir, { recursive: true });

const files = fs
  .readdirSync(folder)
  .filter((f) => /\.(jpe?g|png|webp|heic|heif|tiff?)$/i.test(f))
  .sort();

const photos = [];
let n = 0;
for (const f of files) {
  n += 1;
  const name = `${String(n).padStart(2, "0")}.jpg`;
  await sharp(path.join(folder, f))
    .rotate()
    .resize({ width: 1600, height: 1600, fit: "inside", withoutEnlargement: true })
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(path.join(outDir, name));
  photos.push({ src: `/img/gallery/${slug}/${name}`, alt: "" });
  console.log(`${f} -> ${name}`);
}

const dataFile = path.join("content", "data", "gallery.json");
const gallery = JSON.parse(fs.readFileSync(dataFile, "utf8")).filter((a) => a.slug !== slug);
const album = { slug, date, title, ...(caption ? { caption } : {}), photos };
if (youtube) album.youtube = youtube;
if (videoLink) album.videoLink = videoLink;
gallery.push(album);
fs.writeFileSync(dataFile, JSON.stringify(gallery, null, 2) + "\n");
console.log(`Added album ${slug} with ${photos.length} photos. Fill in the alt text in ${dataFile}.`);
