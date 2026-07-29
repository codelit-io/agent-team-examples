# Approval Policy - Refund Resolution Team

## High-Risk Tools

- Stripe / Create refund: Create one exact refund at or below the run's approved ceiling.

## Guardrails

- Evidence before action (high): Do not propose or claim an action without current evidence from the configured sources.
- Exact action approval (high): Every provider, connected-app, browser, or deployment write pauses on its fully rendered preview.
- Proof required (high): Completion requires provider evidence, a durable checkpoint, and a user-visible Run Receipt.
- Refund ceiling (high): Require one exact positive refund amount at or below maximumRefundAmount; never infer an unbounded full refund.
- One financial action (high): Bind the Stripe idempotency key to the approved action checkpoint and never replay an uncertain refund.

## Minimum Rule

Any tool call that writes customer, billing, production, security, or repository state must request approval and write an audit event before execution.
