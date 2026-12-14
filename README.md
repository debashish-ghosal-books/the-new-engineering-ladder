# The New Engineering Ladder

*What Every Software Engineer Owns When AI Writes the Code, from Junior to Principal*

<img src="https://raw.githubusercontent.com/debashish-ghosal-books/.github/main/profile/covers/the-new-engineering-ladder.jpg" alt="Cover of The New Engineering Ladder" width="200" align="right">

Companion repository for the book by Debashish Ghosal. This repository is for the files a reader can put to work: templates, policies, CI gates, tests, and checklists, copied from the book's master appendix. The chapters aren't here.

## About the Book

The New Engineering Ladder sets out what each engineer owns once an agent writes the code, at every level of the individual contributor ladder from Junior to Principal. Senior engineers write a task spec before the agent starts and audit the diff with a six-point check. Staff engineers turn the review comments they keep repeating into agent rules and CI checks that refuse a merge when a rule breaks. Senior Staff engineers own model routing, per-session spending caps, an agent eval set, and the data boundaries that decide what an agent may read or send. Principal engineers delete code before generating more, and draw domains so a change doesn't cross a public interface. Each role chapter sets your old week beside a reworked one. QA, AppSec, and platform engineers get their own chapters, and engineering leaders get a scorecard, promotion rubric rows, and a 90-day rollout plan. A master appendix has templates, policies, CI workflows, and checklists to commit to your own repository.

- Formats: Kindle e-book and paperback (6 x 9 in, 137 pages)
- E-book ASIN: B0HTVQW8DC
- Paperback ISBN: 9798149236824
- Published: December 2026
- Amazon: [amazon.com/dp/B0HTVQW8DC](https://www.amazon.com/dp/B0HTVQW8DC)

<br clear="right">

## What's in This Repository

| Folder | What it holds | From the book |
|---|---|---|
| [`templates/`](templates/) | The Explain-Before-Merge block, the task spec, and the Delete-Before-Generate RFC | A.1, A.2, A.5 |
| [`agents/`](agents/) | A starter AGENTS file, the model routing policy, limits for remediation loops, and the agent eval set | A.3, A.4, A.13, A.15 |
| [`ci/`](ci/) | Dependency boundaries, the ESLint `fetch` ban, CODEOWNERS, the secret scanner, and the size, verification, and mutation workflows | A.6, A.9 to A.12 |
| [`tests/`](tests/) | The tenant isolation fitness test and the property-based invariant test | A.7, A.8 |
| [`checklists/`](checklists/) | The diff audit, production readiness, Test Theater, threat model, and rollback readiness checklists | A.14 |

The four document templates (A.1, A.2, A.3, and A.5) are generic, with placeholders in brackets; the chapters show the same templates filled in for their examples. Some short blocks stay only in their chapters, such as Chapter 6's `pipelines/AGENTS.md` override, Chapter 10's two triage workflows, and the Scenario snippets. Every workflow here passes actionlint.

A.6, A.7, A.8, A.9, and A.12 have also run against a test repository; A.7 ran with a stub model registry, and A.9 passed on both the BSD grep that ships with macOS and GNU grep on Ubuntu. A.4, A.13, and A.15 are illustrative policy formats to map onto your own tools. Change the package names, paths, and thresholds to fit your codebase, and test each gate on a branch that should fail before you rely on it. Pin each third-party action to a full commit SHA with the version in a comment, as the pnpm steps do (Chapter 10).

## About the Author

<img src="https://raw.githubusercontent.com/debashish-ghosal-books/.github/main/profile/author.jpg" alt="Debashish Ghosal" width="160" align="right">

Debashish Ghosal is an engineering executive and technical author with more than two decades of building cloud infrastructure and high-traffic consumer systems at Microsoft and Warner Bros. He has led engineering organizations responsible for mission-critical cloud platforms, global consumer applications, and the internal tooling that keeps hundreds of developers productive. Inside his organization, he leads AI-native transformation as a player-coach, building AI context registries, DORA and AI ROI telemetry, and developer platforms that serve roughly a thousand engineers. He also publishes open-source tools for the trust, verification, and governance of AI agents, including deterministic policy engines and dual-LLM plan verification. He is the author of four books for engineering leaders. He believes great engineering leadership is equal parts technical depth and empathy for the people who build the software.

[Amazon author page](https://www.amazon.com/author/debashish.ghosal) · [LinkedIn](https://www.linkedin.com/in/deghosal)

<br clear="right">

## Other Books by the Author

- [The AI-Native Engineering Manager's Field Manual](https://www.amazon.com/dp/B0HTYDWN6H): *Leading the Shift from Traditional Software Teams to Reliable AI-Native Delivery*
- [The Agentic Delivery Playbook](https://www.amazon.com/dp/B0HTK7ZGN3): *An Operating Manual for Leaders of Engineering Organizations*
- [Leading Through the Cuts](https://www.amazon.com/dp/B0HV3CL76F): *A Technology Leader's Guide to Layoffs, Reorgs, and Shifting Priorities*
- [The AI Value Stream Handbook](https://www.amazon.com/dp/B0HVYR4M87): *A Guide for IT Leaders and Process Owners to Map Workflows, Find Where Work Waits, and Apply AI*
- [AI Agent Patterns for Software Delivery](https://www.amazon.com/dp/B0HTKD3K5B): *10 Patterns and 20 Workflows That Remove the Waits Across Product, Engineering, Security, and SRE*

All the books and their companion repositories: [github.com/debashish-ghosal-books](https://github.com/debashish-ghosal-books)

## License and Copyright

Copyright © 2026 Debashish Ghosal. All rights reserved. You can copy and adapt the templates, checklists, and code samples in this repository for use in your own organization. Don't republish or sell them. The full terms are in [LICENSE](LICENSE).
