import fs from "node:fs";
import path from "node:path";

const images = [
  { partsPrefix: "portrait.b64.part-", output: "arham-portrait.webp" },
  { partsPrefix: "swimming.b64.part-", output: "swimming.webp" },
];

const root = process.cwd();
const assetsDir = path.join(root, "assets");
const assetNames = fs.readdirSync(assetsDir);

for (const { partsPrefix, output } of images) {
  const parts = assetNames.filter((name) => name.startsWith(partsPrefix)).sort();

  if (parts.length === 0) {
    throw new Error(`No image parts found for ${partsPrefix}`);
  }

  const base64 = parts
    .map((name) => fs.readFileSync(path.join(assetsDir, name), "utf8").trim())
    .join("");

  fs.writeFileSync(
    path.join(root, "public", output),
    Buffer.from(base64, "base64")
  );

  console.log(`Built public/${output} from ${parts.length} parts`);
}
