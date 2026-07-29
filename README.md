# Agent Team Examples

![Agent Team Examples](docs/social-preview.png)

Reviewed multi-agent workflow examples with explicit responsibilities,
handoffs, tools, approvals, model routes, and eval contracts. Every example has
a deterministic preview that runs without an account, model key, or connector.

| Example | Outcome | Visual flow |
| --- | --- | --- |
| [release-proof](examples/release-proof) | Review release evidence, stop at approval, and produce an owner-ready delivery receipt. | [Open flow](https://codelit.io/agents/autonomous-release-team?sample=1&source=github&utm_source=github&utm_medium=repository&utm_campaign=github_open_source&utm_content=agent-team-examples_release-proof) |
| [incident-response](examples/incident-response) | Coordinate triage, investigation, containment, and recovery evidence. | [Open flow](https://codelit.io/agents/incident-response-team?sample=1&source=github&utm_source=github&utm_medium=repository&utm_campaign=github_open_source&utm_content=agent-team-examples_incident-response) |
| [refund-resolution](examples/refund-resolution) | Ground a refund recommendation in policy and hold the financial action for approval. | [Open flow](https://codelit.io/agents/refund-resolution-team?sample=1&source=github&utm_source=github&utm_medium=repository&utm_campaign=github_open_source&utm_content=agent-team-examples_refund-resolution) |
| [lead-qualification](examples/lead-qualification) | Produce an explainable fit score, confidence, owner, and reviewed next action. | [Open flow](https://codelit.io/agents/leadflow-inbound-lead-qualification-team?sample=1&source=github&utm_source=github&utm_medium=repository&utm_campaign=github_open_source&utm_content=agent-team-examples_lead-qualification) |
| [knowledge-research](examples/knowledge-research) | Turn approved sources into a cited answer with uncertainty and reusable evidence. | [Open flow](https://codelit.io/agents/knowledge-operations-team?sample=1&source=github&utm_source=github&utm_medium=repository&utm_campaign=github_open_source&utm_content=agent-team-examples_knowledge-research) |

## Preview one

```bash
npm install
npm run preview -- release-proof
npm test
```

## Use an example

Each example contains an importable `agent-workflow/workflow.json`, runbook,
approval policy, simulation, model routing, and MCP configuration. Open its
visual flow in Codelit to adapt roles and connections, then export a runnable
TypeScript pack when the design is ready.

[Browse all Agent Teams](https://codelit.io/agents?utm_source=github&utm_medium=repository&utm_campaign=github_open_source&utm_content=agent-team-examples) |
[Read the quick start](https://codelit.io/docs/quick-start?utm_source=github&utm_medium=repository&utm_campaign=github_open_source&utm_content=agent-team-examples)

## Safety boundary

These previews never invent live execution. Connected-app reads and writes
remain unavailable until the user explicitly supplies credentials and approves
the action in a runtime that supports that connector.

## License

MIT
