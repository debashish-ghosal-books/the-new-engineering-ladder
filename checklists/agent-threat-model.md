# Agent Threat Model (AppSec, Chapter 10)

From *The New Engineering Ladder*, Appendix A.14.

- [ ] Prompt injection entry points: every source of outside text the agent reads is listed, including tool and MCP responses and repository files a pull request branch can change, such as AGENTS.md.
- [ ] Tool and credential blast radius: the agent has short-lived, least-privilege credentials and no ambient admin or production write tokens.
- [ ] Human approval points: merges, deploys, schema changes, and secret access need explicit human confirmation. IAM changes are always blocked, and agent output leaves the company only through a fixed, filtered channel, or after a human reads it.
- [ ] Tenant isolation: every new query, endpoint, and background job scopes by tenant and checks authorization.
- [ ] Package supply chain: packages an agent suggests are checked against an allowlist and vulnerability data before install, including invented package names that attackers register.
- [ ] Agent supply chain: third-party skills, plugins, rules files, and MCP servers come from a pinned internal allowlist. Each MCP server has its own scoped credential and a `tools/list` hash taken at approval, with the harness or an MCP proxy blocking any change. The harness version is pinned with auto-update off and each tier routes to a dated model version. Rules files and agent configuration (`.claude/`, `.cursor/`, `.mcp.json`) are under CODEOWNERS with a CI step you add that fails on hidden Unicode.
- [ ] Secret and data egress: agent sandboxes have a default-deny egress allowlist, and keys, tokens, and regulated PII are blocked or redacted before they reach prompts, logs, or model endpoints. Agent output that loads remote images is never rendered.
