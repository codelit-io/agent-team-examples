# Simulation - LeadFlow: Inbound Lead Qualification Team

Dry-run LeadFlow: Inbound Lead Qualification Team from trigger to final output without calling external tools.

Trigger: Webhook: lead.created

| Step | Actor | Model | Tools | Gate | Output |
| --- | --- | --- | --- | --- | --- |
| 1 | Lead Intake | Fast classification model | None | No tool calls | Normalized lead profile and missing fields |
| 2 | ICP Qualifier | Balanced reasoning model | Notion | Auto-run with audit log | Fit score, evidence, confidence, and route |
| 3 | human | GPT mini class | None | No tool calls | Package the handoff. |
| 4 | Handoff Writer | Structured output model | None | No tool calls | Priority, owner, rationale, and next action |

## Trace Events

- trigger.received - Webhook: lead.created
- step.1.model_route - Fast classification model
- step.1.reasoning - Lead Intake
- step.1.audit_logged - Lead Intake
- step.1.artifact_ready - Normalized lead profile and missing fields
- step.2.model_route - Balanced reasoning model
- step.2.tool_call - Notion
- step.2.audit_logged - ICP Qualifier
- step.2.artifact_ready - Fit score, evidence, confidence, and route
- step.3.model_route - GPT mini class
- step.3.reasoning - human
- step.3.audit_logged - human
- step.3.artifact_ready - Package the handoff.
- step.4.model_route - Structured output model
