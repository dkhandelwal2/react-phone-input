import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "..");

const sourceArgIndex = process.argv.indexOf("--source");
const sourceRoot = path.resolve(
  sourceArgIndex !== -1 && process.argv[sourceArgIndex + 1]
    ? process.argv[sourceArgIndex + 1]
    : process.env.INTENSE_UI_DIR || path.resolve(repoRoot, "../intense-ui")
);

const webSrc = path.join(sourceRoot, "apps/web/src");
const phoneInputSrc = path.join(webSrc, "components/ui/phone-input");
const svgSrc = path.join(webSrc, "assets/svg");
const utilsSrc = path.join(webSrc, "lib/utils.ts");
const testSrc = path.join(
  sourceRoot,
  "packages/registry/__tests__/components/phone-input.test.tsx"
);

if (!fs.existsSync(phoneInputSrc)) {
  console.error(`Source not found: ${phoneInputSrc}`);
  console.error(
    "Set INTENSE_UI_DIR=/path/to/intense-ui or pass --source /path/to/intense-ui"
  );
  process.exit(1);
}

const phoneInputDest = path.join(repoRoot, "src/components/ui/phone-input");
const svgDest = path.join(repoRoot, "src/assets/svg");
const utilsDest = path.join(repoRoot, "src/lib/utils.ts");
const testDest = path.join(phoneInputDest, "phone-input.test.tsx");

fs.mkdirSync(phoneInputDest, { recursive: true });
fs.mkdirSync(svgDest, { recursive: true });
fs.mkdirSync(path.dirname(utilsDest), { recursive: true });

// 1. Sync phone-input component files
for (const entry of fs.readdirSync(phoneInputDest)) {
  if (/\.(ts|tsx)$/.test(entry)) {
    fs.unlinkSync(path.join(phoneInputDest, entry));
  }
}

let copiedComponents = 0;
for (const entry of fs.readdirSync(phoneInputSrc)) {
  if (/\.(ts|tsx)$/.test(entry) && !entry.includes(".test.")) {
    fs.copyFileSync(
      path.join(phoneInputSrc, entry),
      path.join(phoneInputDest, entry)
    );
    copiedComponents += 1;
  }
}

// 2. Sync phone-input test and rewrite import path to local barrel
if (fs.existsSync(testSrc)) {
  const testContent = fs
    .readFileSync(testSrc, "utf8")
    .replace(
      /from\s+["']\.\.\/\.\.\/src\/components\/phone-input["']/g,
      'from "./index"'
    )
    .replace(
      /getByRole\("option",\s*\{\s*name:\s*\/India\/i\s*\}\)/g,
      'getByRole("option", { name: /Ind\\s*ia/i })'
    );
  fs.writeFileSync(testDest, testContent);
}

// 3. Sync phone-flag SVG files and write minimal barrel index.ts
for (const entry of fs.readdirSync(svgDest)) {
  if (/\.(ts|tsx)$/.test(entry)) {
    fs.unlinkSync(path.join(svgDest, entry));
  }
}

let copiedSvgs = 0;
for (const entry of fs.readdirSync(svgSrc)) {
  if (/^phone-flag-.*\.(ts|tsx)$/.test(entry)) {
    fs.copyFileSync(path.join(svgSrc, entry), path.join(svgDest, entry));
    copiedSvgs += 1;
  }
}

fs.writeFileSync(
  path.join(svgDest, "index.ts"),
  [
    'export { PhoneFlagIcon, WavingFlagOutlineIcon } from "./phone-flag-icon";',
    'export type { FlagCountryCode, PhoneFlagIconProps } from "./phone-flag-icon";',
    "",
  ].join("\n")
);

// 4. Sync cn utility
if (fs.existsSync(utilsSrc)) {
  fs.copyFileSync(utilsSrc, utilsDest);
}

console.log(
  `Synced ${copiedComponents} component files, ${copiedSvgs} SVG files, utils.ts, and phone-input.test.tsx from ${sourceRoot}`
);
