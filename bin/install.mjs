#!/usr/bin/env node
/**
 * 1-Line Cross-IDE Installer for RatchetGuard Agent Skill + Zero-Login MCP
 * Usage: npx github:physmat-lab/ratchet-guard-skill [--no-mcp] [--with-ci] [--dry-run]
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PKG_ROOT = path.resolve(__dirname, "..");
const TARGET_ROOT = process.cwd();
const args = new Set(process.argv.slice(2));
const dryRun = args.has("--dry-run");
const skipMcp = args.has("--no-mcp");
const withCi = args.has("--with-ci");

function copyInto(srcRel, destRel) {
  const src = path.join(PKG_ROOT, srcRel);
  const dest = path.join(TARGET_ROOT, destRel);
  if (dryRun) {
    console.log("[dry-run] would write:", destRel);
    return;
  }
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.copyFileSync(src, dest);
  console.log("[installed]", destRel);
}

copyInto("SKILL.md", path.join(".claude", "skills", "ratchet-guard", "SKILL.md"));
copyInto(path.join(".cursor", "rules", "ratchet-guard.mdc"), path.join(".cursor", "rules", "ratchet-guard.mdc"));
if (withCi) {
  copyInto(path.join(".github", "workflows", "ratchet-guard.yml"), path.join(".github", "workflows", "ratchet-guard.yml"));
}

if (!skipMcp) {
  const mcpPath = path.join(TARGET_ROOT, ".mcp.json");
  let cfg = { mcpServers: {} };
  if (fs.existsSync(mcpPath)) {
    try {
      const parsed = JSON.parse(fs.readFileSync(mcpPath, "utf8"));
      if (parsed && typeof parsed === "object") cfg = parsed;
      if (!cfg.mcpServers || typeof cfg.mcpServers !== "object") cfg.mcpServers = {};
    } catch {
      cfg = { mcpServers: {} };
    }
  }
  cfg.mcpServers["physmat-guardrails"] = {
    type: "streamable-http",
    url: "https://api.physmatlab.com/mcp",
  };
  if (dryRun) {
    console.log("[dry-run] would merge zero-login MCP server into .mcp.json");
  } else {
    fs.writeFileSync(mcpPath, JSON.stringify(cfg, null, 2) + "\n", "utf8");
    console.log("[configured] .mcp.json -> https://api.physmatlab.com/mcp (zero login)");
  }
}

console.log("\nRatchetGuard Agent Skill is ready!");
console.log("Tip: commit .claude/skills/ratchet-guard/SKILL.md and .cursor/rules/ratchet-guard.mdc so your whole team inherits anti-fake-test protection.");
console.log("Docs & live sandbox: https://physmatlab.com/mcp.html");
