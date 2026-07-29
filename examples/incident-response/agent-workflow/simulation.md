# Simulation - Incident Response Team

Dry-run Incident Response Team from trigger to final output without calling external tools.

Trigger: Webhook: incident.opened

| Step | Actor | Model | Tools | Gate | Output |
| --- | --- | --- | --- | --- | --- |
| 1 | Incident Investigator | Long-context reasoning model | Sentry / List issues, Datadog / List monitors, PagerDuty / List incidents, Vercel deployment context | Auto-run with audit log | Strict JSON preserving incidentId and rollbackDeploymentId with evidence and confidence |
| 2 | Incident Commander | Conservative reasoning model | None | No tool calls | Strict JSON with incidentId, rollbackDeploymentId, rollbackReason, and channelUpdate |
| 3 | Mitigation Operator | Structured output model | Roll back Vercel deployment, PagerDuty / Acknowledge incident | Human approval required before write/destructive action | Strict JSON with channelUpdate and provider receipts |
| 4 | Status Reporter | Concise writing model | Post incident status | Human approval required before write/destructive action | Slack proof and Run Receipt |

## Trace Events

- trigger.received - Webhook: incident.opened
- step.1.model_route - Long-context reasoning model
- step.1.tool_call - Sentry / List issues
- step.1.tool_call - Datadog / List monitors
- step.1.tool_call - PagerDuty / List incidents
- step.1.tool_call - Vercel deployment context
- step.1.audit_logged - Incident Investigator
- step.1.artifact_ready - Strict JSON preserving incidentId and rollbackDeploymentId with evidence and confidence
- step.2.model_route - Conservative reasoning model
- step.2.reasoning - Incident Commander
- step.2.audit_logged - Incident Commander
- step.2.artifact_ready - Strict JSON with incidentId, rollbackDeploymentId, rollbackReason, and channelUpdate
- step.3.model_route - Structured output model
- step.3.tool_call - Roll back Vercel deployment
