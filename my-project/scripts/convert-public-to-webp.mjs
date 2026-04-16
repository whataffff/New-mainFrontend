import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const PUBLIC_DIR = path.resolve(process.cwd(), "public");
const INPUT_EXTENSIONS = new Set([".jpg", ".jpeg", ".png"]);
const QUALITY = Number.parseInt(process.env.WEBP_QUALITY ?? "82", 10);
const OVERWRITE = process.argv.includes("--overwrite");

const formatBytes = (bytes) => {
  if (bytes < 1024) return `${bytes} B`;
  const units = ["KB", "MB", "GB"];
  let size = bytes;
  let idx = -1;
  do {
    size /= 1024;
    idx += 1;
  } while (size >= 1024 && idx < units.length - 1);
  return `${size.toFixed(2)} ${units[idx]}`;
};

const walkFiles = async (dir) => {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await walkFiles(fullPath)));
      continue;
    }
    files.push(fullPath);
  }
  return files;
};

const getWebpPath = (inputPath) => {
  const parsed = path.parse(inputPath);
  return path.join(parsed.dir, `${parsed.name}.webp`);
};

const convertFile = async (inputPath) => {
  const outputPath = getWebpPath(inputPath);
  if (!OVERWRITE) {
    try {
      await fs.access(outputPath);
      return { status: "skipped", inputPath, outputPath };
    } catch {
      // Not found, continue conversion.
    }
  }

  const before = (await fs.stat(inputPath)).size;
  await sharp(inputPath).webp({ quality: QUALITY }).toFile(outputPath);
  const after = (await fs.stat(outputPath)).size;
  return { status: "converted", inputPath, outputPath, before, after };
};

const main = async () => {
  console.log(`Scanning: ${PUBLIC_DIR}`);
  const files = await walkFiles(PUBLIC_DIR);
  const candidates = files.filter((file) =>
    INPUT_EXTENSIONS.has(path.extname(file).toLowerCase())
  );

  if (candidates.length === 0) {
    console.log("No jpg/jpeg/png files found in public.");
    return;
  }

  let converted = 0;
  let skipped = 0;
  let totalBefore = 0;
  let totalAfter = 0;

  for (const filePath of candidates) {
    try {
      const result = await convertFile(filePath);
      const relativeIn = path.relative(PUBLIC_DIR, filePath);
      const relativeOut = path.relative(PUBLIC_DIR, result.outputPath);
      if (result.status === "skipped") {
        skipped += 1;
        console.log(`SKIP  ${relativeIn} -> ${relativeOut}`);
        continue;
      }

      converted += 1;
      totalBefore += result.before;
      totalAfter += result.after;
      const savings = result.before - result.after;
      console.log(
        `DONE  ${relativeIn} -> ${relativeOut} (${formatBytes(result.before)} -> ${formatBytes(result.after)}, saved ${formatBytes(savings)})`
      );
    } catch (error) {
      console.error(`FAIL  ${path.relative(PUBLIC_DIR, filePath)}`, error);
    }
  }

  const totalSaved = totalBefore - totalAfter;
  const savedPercent =
    totalBefore > 0 ? ((totalSaved / totalBefore) * 100).toFixed(1) : "0.0";

  console.log("\nSummary:");
  console.log(`- Converted: ${converted}`);
  console.log(`- Skipped: ${skipped}`);
  console.log(`- Original: ${formatBytes(totalBefore)}`);
  console.log(`- WebP: ${formatBytes(totalAfter)}`);
  console.log(`- Saved: ${formatBytes(totalSaved)} (${savedPercent}%)`);
  console.log(
    `\nTip: set WEBP_QUALITY (default ${QUALITY}) or run with --overwrite to regenerate existing .webp files.`
  );
};

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
