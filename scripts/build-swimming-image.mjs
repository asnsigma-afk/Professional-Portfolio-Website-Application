import fs from "node:fs";
import path from "node:path";

const assetsDir = path.join(process.cwd(), "assets");
const parts = fs
  .readdirSync(assetsDir)
  .filter((name) => name.startsWith("swimming.b64.part-"))
  .sort();

const base64 = parts
  .map((name) => fs.readFileSync(path.join(assetsDir, name), "utf8").trim())
  .join("");

fs.writeFileSync(
  path.join(process.cwd(), "public", "swimming.webp"),
  Buffer.from(base64, "base64")
);

console.log(`Built public/swimming.webp from ${parts.length} parts`);
