# Approval Policy - Incident Response Team

## High-Risk Tools

- Roll back Vercel deployment: Restore the exact reviewed last-known-good deployment.
- PagerDuty / Acknowledge incident: Acknowledge one reviewed incident as the connected user.

## Guardrails

- Evidence before action (high): Do not propose or claim an action without current evidence from the configured sources.
- Exact action approval (high): Every provider, connected-app, browser, or deployment write pauses on its fully rendered preview.
- Proof required (high): Completion requires provider evidence, a durable checkpoint, and a user-visible Run Receipt.

## Minimum Rule

Any tool call that writes customer, billing, production, security, or repository state must request approval and write an audit event before execution.
