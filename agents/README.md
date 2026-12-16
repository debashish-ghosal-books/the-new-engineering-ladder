# Agent Configuration

The agent contract and agent policies from *The New Engineering Ladder*, Appendix A.

| File | From the book |
|---|---|
| [`AGENTS.template.md`](AGENTS.template.md) | A.3 AGENTS.md Root Contract (Staff Engineers, Chapter 6) |
| [`ai-gateway-routing.yaml`](ai-gateway-routing.yaml) | A.4 Model Routing Policy (Senior Staff Engineers, Chapter 7) |
| [`agent-remediation-policy.yaml`](agent-remediation-policy.yaml) | A.13 Limits for Agent Remediation Loops (Platform and SRE, Chapter 11) |
| [`agent-evals.yaml`](agent-evals.yaml) | A.15 Agent Eval Set (Senior Staff Engineers, Chapter 7) |

With the name `AGENTS.template.md`, agent tools working in this repository don't read the starter contract as this repository's rules. Rename it to `AGENTS.md` when you copy it into your own repository.

## A.3 AGENTS.md Root Contract (Staff Engineers)

Put AGENTS.md at the repository root, with scoped overrides in subdirectories where a package needs its own rules. Keep the root file short and prune it regularly, at least once a quarter (Chapter 6).

The contract is [`AGENTS.template.md`](AGENTS.template.md).

## A.4 Model Routing Policy (Senior Staff Engineers)

Map the settings onto your gateway's configuration. The tier names (Scout, Builder, Architect) each stand for a capability and a cost, so swapping a model means editing only its `model:` line. The caps are only starting values. Reset them from the P95 session cost and iteration count of sessions that ended in a merged change, and raise one when the share of spend on capped sessions steadily climbs (Chapter 7).

The policy is [`ai-gateway-routing.yaml`](ai-gateway-routing.yaml).

## A.13 Limits for Agent Remediation Loops (Platform and SRE)

Put the runtime and network limits in a self-hosted runner pool or container platform where the agent doesn't have root, and the rest in the agent harness. A GitHub-hosted runner can't enforce them, because any step can run sudo (Chapter 11).

The policy is [`agent-remediation-policy.yaml`](agent-remediation-policy.yaml).

## A.15 Agent Eval Set (Senior Staff Engineers)

Build it from 20 to 50 of your own merged tickets: the agent starts from the first parent of each merge commit with only the spec, and the tests merged with the fix run afterward as hidden checks. Clone at that commit without later history or git host access. Otherwise, an agent that runs `git log --all` finds the fix right away. Review rounds come from a Senior's six-point audit on sampled diffs. Run each task several times per configuration, change one setting per comparison, and run the set before every model, harness, or routing change (Chapter 7).

The eval set format is [`agent-evals.yaml`](agent-evals.yaml).
