import { readdir, mkdir, rm } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const sourceRoot = path.join(projectRoot, 'public', 'images', 'portfolio');
const outputRoot = path.join(projectRoot, 'public', 'images', 'portfolio-optimized');
const supportedExtensions = new Set(['.jpg', '.jpeg', '.png', '.webp', '.tif', '.tiff', '.avif']);
const targetWidths = [960, 1920];

await rm(outputRoot, { recursive: true, force: true });
await mkdir(outputRoot, { recursive: true });

let processedImages = 0;
let generatedFiles = 0;

const categories = await readdir(sourceRoot, { withFileTypes: true });

for (const categoryEntry of categories) {
  if (!categoryEntry.isDirectory()) continue;

  const category = categoryEntry.name;
  const sourceCategory = path.join(sourceRoot, category);
  const outputCategory = path.join(outputRoot, category);
  await mkdir(outputCategory, { recursive: true });

  const files = await readdir(sourceCategory, { withFileTypes: true });

  for (const fileEntry of files) {
    if (!fileEntry.isFile()) continue;

    const extension = path.extname(fileEntry.name).toLowerCase();
    if (!supportedExtensions.has(extension)) continue;

    const sourcePath = path.join(sourceCategory, fileEntry.name);
    const metadata = await sharp(sourcePath).metadata();

    if (!metadata.width) {
      throw new Error(`Unable to read image dimensions: ${sourcePath}`);
    }

    for (const width of targetWidths) {
      const outputPath = path.join(outputCategory, `${fileEntry.name}-${width}.webp`);

      await sharp(sourcePath)
        .rotate()
        .resize({ width, withoutEnlargement: true, fit: 'inside' })
        .webp({ quality: 90, effort: 5, smartSubsample: true })
        .toFile(outputPath);

      generatedFiles += 1;
    }

    processedImages += 1;
  }
}

console.log(
  `Portfolio image optimization complete: ${processedImages} original images processed, ${generatedFiles} WebP files generated (960px and 1920px targets). Originals were not modified.`
);
