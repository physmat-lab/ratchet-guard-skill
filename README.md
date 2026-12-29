# RatchetGuard — Cross-IDE Agent Skill & Anti-Fake-Test MCP

[![Agent Skills Compatible](https://img.shields.io/badge/Agent_Skills-SKILL.md_Standard-14b8a6?style=flat-square)](https://agentskills.io)
[![Zero-Login MCP](https://img.shields.io/badge/MCP-17_Tools_Zero_Login-e5c185?style=flat-square)](https://physmatlab.com/mcp.html)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue?style=flat-square)](LICENSE)

**Stop AI coding agents (Claude Code, Cursor, Windsurf, Codex, Gemini CLI) from silently deleting assertions, skipping failing tests, swallowing exceptions, or burning 8,000+ context tokens on repetitive tracebacks.**

---

## Install in 1 Command (Zero Dependencies)

```bash
npx github:physmat-lab/ratchet-guard-skill
```

What this installs in your repo:
1. `.claude/skills/ratchet-guard/SKILL.md` — Claude Code / Codex / Gemini CLI / `skills.sh` standard skill
2. `.cursor/rules/ratchet-guard.mdc` — Native always-on Cursor guardrail rule
3. `.mcp.json` — Connects zero-login Streamable HTTP MCP (`https://api.physmatlab.com/mcp`, 17 deterministic WASM32 tools)

Pass `--with-ci` to also install `.github/workflows/ratchet-guard.yml` for automated PR checks.

---

## 1-Click IDE MCP Deep-Links

- **[1-Click Install in Cursor](cursor://anysphere.cursor-deeplink/mcp/install?name=physmat-guardrails&config=eyJ1cmwiOiJodHRwczovL2FwaS5waHlzbWF0bGFiLmNvbS9tY3AifQ==)**
- **[1-Click Install in VS Code](vscode:mcp/install?%7B%22name%22%3A%22physmat-guardrails%22%2C%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fapi.physmatlab.com%2Fmcp%22%7D)**
- **Try Live in Browser (Zero Login)**: https://physmatlab.com/mcp.html

---

## Why Developers Commit This Skill to Their Repos

| Common AI Coding Failure | Without RatchetGuard | With RatchetGuard Skill + MCP |
|---|---|---|
| Agent deletes or skips a failing unit test | CI turns fake-green, bug ships to prod | **Blocked immediately** by Skill rule + `audit_code_ratchet` |
| Agent pastes 400 lines of pytest/node stack trace | Burns ~8,000 tokens & derails reasoning | **~90% compressed** via `compress_traceback` to root frame |
| Agent wraps broken logic in `except: pass` | Silent data corruption | Flagged deterministically before commit |
| Teammates clone repo with different AI IDEs | Inconsistent quality | **Everyone inherits** `.claude/skills/` + `.cursor/rules/` |

---

## Free Tier & Commercial Scaling

- **100% Free & MIT**: This Skill, `.cursor/rules`, `pip install code-ratchet`, and single-call remote MCP diagnostics (`https://api.physmatlab.com/mcp`) require **zero login and zero credit card**.
- **Batch / CI Teams**: Optional `$9` one-time starter (200 batch calls, no subscription) or `$39/mo` Pro key via Credit Card / PayPal or Base USDC x402 (`$0.05/call`): https://physmatlab.com/pricing.html

## Related Open-Source Tools from PhysMat Lab

- **Zero-Upload Browser PBR Energy Calibrator (UE5 / Blender / USD)**: https://physmatlab.com/calibrator.html
- **20-Second ADA Title II / PDF/UA-1 Remediation (veraPDF 1.30.4)**: https://physmatlab.com/pdf-ada.html
- **GitHub Action**: https://github.com/physmat-lab/mirror-guardrail-action
