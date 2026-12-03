import { mkdir, writeFile, access } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const sourceDir = path.join(root, '.source-assets');
const outputDir = path.join(root, 'public', 'images');
const baseUrl = 'https://baliyogshala.com/';

const assets = [
  { name: 'hero-1', source: 'assets/images/slider/1.webp', widths: [1440, 1920], mobileCrop: true },
  { name: 'hero-2', source: 'assets/images/slider/2.webp', widths: [1440, 1920], mobileCrop: true },
  { name: 'hero-3', source: 'assets/images/slider/3.webp', widths: [1440, 1920], mobileCrop: true },
  { name: 'about-1', source: 'assets/images/about-us01.webp', width: 900 },
  { name: 'about-2', source: 'assets/images/about-us02.webp', width: 900 },
  { name: 'about-3', source: 'assets/images/about-us03.webp', width: 900 },
  { name: 'course-100', source: 'assets/images/100-hour-yoga-bali.webp', width: 1000 },
  { name: 'course-200', source: 'assets/images/200-hour-yoga-bali.webp', width: 1000 },
  { name: 'course-300', source: 'assets/images/300-hour-yoga-bali.webp', width: 1000 },
  { name: 'teacher-sachin', source: 'assets/images/yoga-teachers/sachin-yogi-bali.jpg', width: 720 },
  { name: 'teacher-sunil', source: 'assets/images/yoga-teachers/sunil-yogi-bali.jpg', width: 720 },
  { name: 'teacher-ashish', source: 'assets/images/yoga-teachers/yogi-ashish-ji.jpeg', width: 720 },
  { name: 'retreat-5', source: 'assets/images/5-days-yoga-retreat-bali.webp', width: 1000 },
  { name: 'retreat-7', source: 'assets/images/7-days-yoga-retreat-bali.webp', width: 1000 },
  { name: 'practice-ashtanga', source: 'assets/images/our-classes/ashtanga-yoga-bali-yogshala.webp', width: 800 },
  { name: 'practice-asana', source: 'assets/images/our-classes/asana-practice-bali-yogshala.webp', width: 800 },
  { name: 'practice-meditation', source: 'assets/images/our-classes/meditation-bali-yogshala.webp', width: 800 },
  { name: 'practice-anatomy', source: 'assets/images/our-classes/anatomy-bali-yogshala.webp', width: 800 },
  { name: 'practice-pranayama', source: 'assets/images/our-classes/pranayama-bali-yogshala.webp', width: 800 },
  { name: 'practice-teaching', source: 'assets/images/our-classes/teaching-practice-bali-yogshala.webp', width: 800 },
  { name: 'gallery-1', source: 'assets/images/gallery-new/BAY02799_1000x600.jpg', width: 1000 },
  { name: 'gallery-2', source: 'assets/images/gallery-new/BAY02873_1000x600.webp', width: 1000 },
  { name: 'gallery-3', source: 'assets/images/gallery-new/BAY02945_1000x600.webp', width: 1000 },
  { name: 'gallery-4', source: 'assets/images/gallery-new/BAY02967_1000x600.webp', width: 1000 },
  { name: 'gallery-5', source: 'assets/images/gallery-new/BAY02981_1000x600.webp', width: 1000 },
  { name: 'gallery-6', source: 'assets/images/gallery-new/BAY03002_1000x600.webp', width: 1000 },
  { name: 'gallery-7', source: 'assets/images/gallery-new/BAY03011_1000x600.webp', width: 1000 },
  { name: 'gallery-8', source: 'assets/images/gallery-new/BAY03026_1000x600.webp', width: 1000 },
  { name: 'food-1', source: 'assets/images/food-accommodation/food1.webp', width: 900 },
  { name: 'food-2', source: 'assets/images/food-accommodation/food2.webp', width: 900 },
  { name: 'stay-1', source: 'assets/images/food-accommodation/accommodation1.webp', width: 900 },
  { name: 'stay-6', source: 'assets/images/food-accommodation/accommodation6.webp', width: 900 },
];

async function exists(file) {
  try {
    await access(file);
    return true;
  } catch {
    return false;
  }
}

async function download(asset) {
  const extension = path.extname(asset.source).split('?')[0];
  const original = path.join(sourceDir, `${asset.name}${extension}`);
  if (!(await exists(original))) {
    const response = await fetch(new URL(asset.source, baseUrl));
    if (!response.ok) throw new Error(`${response.status} ${asset.source}`);
    await writeFile(original, Buffer.from(await response.arrayBuffer()));
  }
  return original;
}

await mkdir(sourceDir, { recursive: true });
await mkdir(outputDir, { recursive: true });
await mkdir(path.join(root, 'data'), { recursive: true });

const manifest = {};
for (const asset of assets) {
  const original = await download(asset);
  const widths = asset.widths || [asset.width];
  const entries = [];
  for (const width of widths) {
    const suffix = asset.widths ? `-${width}` : '';
    const filename = `${asset.name}${suffix}.webp`;
    const destination = path.join(outputDir, filename);
    const info = await sharp(original)
      .rotate()
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: asset.widths ? 80 : 78, effort: 5 })
      .toFile(destination);
    entries.push({ path: `/images/${filename}`, width: info.width, height: info.height });
    console.log(`${filename}: ${Math.round(info.size / 1024)} KB`);
  }

  const defaultEntry = entries[0];
  manifest[asset.name] = {
    src: defaultEntry.path,
    width: defaultEntry.width,
    height: defaultEntry.height,
  };

  if (asset.mobileCrop) {
    const filename = `${asset.name}-mobile.webp`;
    const info = await sharp(original)
      .rotate()
      .resize({ width: 900, height: 1100, fit: 'cover', position: asset.name === 'hero-2' ? 'right' : 'attention' })
      .webp({ quality: 78, effort: 5 })
      .toFile(path.join(outputDir, filename));
    manifest[asset.name].sources = [
      { media: '(max-width: 700px)', src: `/images/${filename}` },
      { media: '(min-width: 1600px)', src: entries[1].path },
    ];
    console.log(`${filename}: ${Math.round(info.size / 1024)} KB`);
  }
}

await writeFile(
  path.join(root, 'data', 'images.json'),
  `${JSON.stringify(manifest, null, 2)}\n`,
);
console.log(`Optimised ${assets.length} original assets.`);
