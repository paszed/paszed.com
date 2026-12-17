/* eslint @typescript-eslint/no-require-imports: "off" -- Node.js asset generator */
const fs = require("node:fs/promises");
const path = require("node:path");

module.exports = async function createShareCard(root) {
  const mark = await fs.readFile(path.join(root, "src/brand/mark.svg"), "utf8");
  const place = (x, y, size) => mark.replace("<svg ", `<svg x="${x}" y="${y}" width="${size}" height="${size}" `);

  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
    <rect width="1200" height="630" fill="#050505"/>
    <rect x="28" y="28" width="1144" height="574" rx="12" fill="none" stroke="#302d29"/>
    ${place(70, 60, 56)}
    <text x="138" y="100" fill="#eeeae2" font-family="sans-serif" font-size="30" font-weight="800" letter-spacing="4">PASZED</text>
    <text x="1124" y="100" text-anchor="end" fill="#b5a078" font-family="monospace" font-size="16" letter-spacing="2">VIENNA, AUSTRIA</text>
    <path d="M76 145H1124" stroke="#302d29"/>
    <text x="70" y="281" fill="#eeeae2" font-family="Georgia, serif" font-size="112">Edvard</text>
    <text x="70" y="390" fill="#eeeae2" font-family="Georgia, serif" font-size="112">Pasz</text>
    <text x="76" y="453" fill="#a6a097" font-family="sans-serif" font-size="25">Software, entrepreneurship and</text>
    <text x="76" y="489" fill="#a6a097" font-family="sans-serif" font-size="25">the pursuit of understanding.</text>
    <text x="76" y="559" fill="#b5a078" font-family="monospace" font-size="19" letter-spacing="3">PASZED.COM</text>
    ${place(735, 180, 370)}
  </svg>`);
};
