import sharp from 'sharp';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const sizes = [72, 96, 128, 144, 152, 192, 384, 512];
const publicDir = path.join(__dirname, '..', 'public');

const svgBuffer = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#0a0a0f"/>
      <stop offset="100%" style="stop-color:#1a1a2e"/>
    </linearGradient>
    <linearGradient id="glow" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#00d4ff"/>
      <stop offset="100%" style="stop-color:#7b2ff7"/>
    </linearGradient>
  </defs>
  <rect width="512" height="512" fill="url(#bg)" rx="80"/>
  <rect x="40" y="120" width="380" height="60" fill="url(#glow)" rx="30" opacity="0.9"/>
  <rect x="40" y="220" width="280" height="60" fill="url(#glow)" rx="30" opacity="0.6"/>
  <rect x="40" y="320" width="340" height="60" fill="url(#glow)" rx="30" opacity="0.4"/>
  <circle cx="430" cy="150" r="35" fill="#00f5a0"/>
  <circle cx="330" cy="250" r="35" fill="#ffa502"/>
  <circle cx="390" cy="350" r="35" fill="#ff4757"/>
</svg>`;

async function generateIcons() {
  for (const size of sizes) {
    const outputPath = path.join(publicDir, `icon-${size}x${size}.png`);
    await sharp(Buffer.from(svgBuffer))
      .resize(size, size)
      .png()
      .toFile(outputPath);
    console.log(`Generated: icon-${size}x${size}.png`);
  }
  console.log('All icons generated successfully!');
}

generateIcons().catch(console.error);
