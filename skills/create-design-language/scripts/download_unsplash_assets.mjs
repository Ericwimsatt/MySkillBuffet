import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const skillDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const imageDir = path.join(skillDir, 'assets', 'images');
const manifestPath = path.join(imageDir, 'manifest.json');
const manifest = JSON.parse(await readFile(manifestPath, 'utf8'));

await mkdir(imageDir, { recursive: true });
for (const asset of manifest) {
  const metadata = await fetch(`https://unsplash.com/napi/photos/${asset.source.split('-').at(-1)}`);
  if (!metadata.ok) throw new Error(`Could not read ${asset.source}: ${metadata.status}`);
  const photo = await metadata.json();
  const imageUrl = new URL(photo.urls.raw);
  imageUrl.searchParams.set('auto', 'format');
  imageUrl.searchParams.set('fit', 'crop');
  imageUrl.searchParams.set('w', '2400');
  imageUrl.searchParams.set('q', '84');
  const image = await fetch(imageUrl);
  if (!image.ok) throw new Error(`Could not download ${asset.file}: ${image.status}`);
  await writeFile(path.join(imageDir, asset.file), Buffer.from(await image.arrayBuffer()));
  console.log(`Downloaded ${asset.file}`);
}
