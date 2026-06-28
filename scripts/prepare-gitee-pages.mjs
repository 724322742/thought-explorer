#!/usr/bin/env node
/**
 * Prepares the `out/` folder for Gitee Pages (pages branch).
 * Run: npm run deploy:gitee
 */
import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const outDir = join(root, "out");
const pagesDir = join(root, ".gitee-pages");

if (!existsSync(outDir)) {
  console.error("❌ out/ not found. Run npm run build:gitee first.");
  process.exit(1);
}

rmSync(pagesDir, { recursive: true, force: true });
mkdirSync(pagesDir, { recursive: true });
cpSync(outDir, pagesDir, { recursive: true });

writeFileSync(
  join(pagesDir, ".gitignore"),
  "node_modules\n.DS_Store\n"
);

console.log("✅ Gitee Pages bundle ready at .gitee-pages/");
console.log("");
console.log("Next steps:");
console.log("  1. Register at https://gitee.com and create repo: thought-explorer");
console.log("  2. Enable Gitee Pages: 服务 → Gitee Pages → 启动");
console.log("  3. Push pages branch:");
console.log("     cd .gitee-pages");
console.log("     git init && git add . && git commit -m 'Deploy'");
console.log("     git remote add origin git@gitee.com:你的用户名/thought-explorer.git");
console.log("     git push -f origin master:pages");
