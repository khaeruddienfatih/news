// Render satu video dari berkas props. Contoh:
//   npm run render -- props/uji-9x16.json uji-9x16
//   npm run render -- props/video-2.json video-2 --public-dir=/folder/footage-saya
// Footage asli hanya dibaca (tidak diubah, tidak dipindah).
import { spawnSync } from "node:child_process";
import { existsSync, readdirSync } from "node:fs";
import { resolve } from "node:path";

const [propsFile, name = "video", ...rest] = process.argv.slice(2);
if (!propsFile) {
  console.error("Pemakaian: npm run render -- <props.json> [nama-keluaran] [--public-dir=<folder>]");
  process.exit(1);
}

const args = [
  "remotion", "render", "src/index.ts", "VideoHajiUmroh",
  `output/${name}.mp4`,
  `--props=${resolve(propsFile)}`,
  ...rest,
];

// Browser: di komputer biasa Remotion mengunduh browsernya sendiri. Bila Chrome/Chromium
// sudah ada, tentukan dengan REMOTION_BROWSER=/path/ke/chrome (mode chrome-for-testing).
let browser = process.env.REMOTION_BROWSER;
const pw = "/opt/pw-browsers"; // lingkungan cloud sesi ini
if (!browser && existsSync(pw)) {
  const dir = readdirSync(pw).find((d) => /^chromium-\d+$/.test(d));
  if (dir) browser = resolve(pw, dir, "chrome-linux64", "chrome");
}
if (browser && existsSync(browser)) {
  args.push(`--browser-executable=${browser}`, "--chrome-mode=chrome-for-testing");
}

const result = spawnSync("npx", args, { stdio: "inherit" });
process.exit(result.status ?? 1);
