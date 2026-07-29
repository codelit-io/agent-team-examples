# Approval Policy - LeadFlow: Inbound Lead Qualification Team

## High-Risk Tools

- No high-risk tools currently defined.

## Guardrails

- One-source scope (high): Read only the connected source selected for this run and never infer access to other systems.
- Human decision gate (high): Recommendations may be automated, but consequential routing, rejection, publishing, or customer action requires approval.
- Bounded result output (medium): Return a concise result without credentials or sensitive source excerpts; hosted delivery is signed by Codelit.

## Minimum Rule

Any tool call that writes customer, billing, production, security, or repository state must request approval and write an audit event before execution.
