const fs = require('fs');
const sharp = require('sharp');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');
const rawSvg = fs.readFileSync(path.join(rootDir, 'logo-velto.svg'), 'utf8');

const pathMatch = rawSvg.match(/<path[^>]+>/);
if (!pathMatch) {
  console.error('Path not found!');
  process.exit(1);
}

const pathTag = pathMatch[0];

// Create favicon SVG with square viewBox centered on the mark
const faviconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="32 48 336 336" width="100%" height="100%" fill="none">
${pathTag}
</svg>`;

const publicDir = path.join(rootDir, 'public');

fs.writeFileSync(path.join(publicDir, 'favicon.svg'), faviconSvg, 'utf8');

async function generateIcons() {
  const svgBuffer = Buffer.from(faviconSvg);

  await sharp(svgBuffer)
    .resize(32, 32)
    .png()
    .toFile(path.join(publicDir, 'favicon.png'));

  await sharp(svgBuffer)
    .resize(48, 48)
    .png()
    .toFile(path.join(publicDir, 'favicon-48x48.png'));

  await sharp(svgBuffer)
    .resize(180, 180)
    .png()
    .toFile(path.join(publicDir, 'apple-touch-icon.png'));

  await sharp(svgBuffer)
    .resize(192, 192)
    .png()
    .toFile(path.join(publicDir, 'icon-192.png'));

  await sharp(svgBuffer)
    .resize(512, 512)
    .png()
    .toFile(path.join(publicDir, 'icon-512.png'));

  console.log('Successfully generated all favicon assets!');
}

generateIcons().catch(err => {
  console.error('Error generating icons:', err);
  process.exit(1);
});
