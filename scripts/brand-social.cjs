/* eslint @typescript-eslint/no-require-imports: "off" -- Node.js asset generator */
const fs = require("node:fs/promises");
const path = require("node:path");

module.exports = async function createShareCard(root) {
  const mark = await fs.readFile(path.join(root, "src/brand/mark.svg"), "utf8");

  const logo = mark.replace(
    "<svg ",
    `<svg x="425" y="115" width="82" height="82" `,
  );

  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
    <rect width="1200" height="630" fill="#eeeae2"/>
    <path d="M0 0H280L110 630H0Z" fill="#050505"/>
    <path d="M280 0L110 630" stroke="#b5a078" stroke-width="5"/>

    ${logo}

    <text x="523" y="166" fill="#050505" font-family="sans-serif" font-size="37" font-weight="800" letter-spacing="6">PASZED</text>

    <path d="M410 228H790" stroke="#b5a078" stroke-opacity=".55"/>

    <text x="600" y="332" text-anchor="middle" fill="#050505" font-family="Georgia, serif" font-size="76">Edvard Pasz</text>

    <text x="600" y="397" text-anchor="middle" fill="#665f55" font-family="sans-serif" font-size="23">Software · Entrepreneurship · Digital Products</text>

    <text x="600" y="477" text-anchor="middle" fill="#050505" font-family="monospace" font-size="22" letter-spacing="4">paszed.com</text>
  </svg>`);
};
