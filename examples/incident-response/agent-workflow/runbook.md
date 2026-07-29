# Runbook - Incident Response Team

Trigger: Webhook: incident.opened

## Steps

### 1. Gather incident evidence
- Actor: Incident Investigator
- Model: Long-context reasoning model
- Tools: Sentry / List issues, Datadog / List monitors, PagerDuty / List incidents, Vercel deployment context
- Action: Correlate current Sentry, Datadog, PagerDuty, and Vercel evidence.
- Gate: Auto-run with audit log
- Handoff: Always next
- Evidence: Record tool calls for Sentry / List issues, Datadog / List monitors, PagerDuty / List incidents, Vercel deployment context with source links and approvals.
- Output: Strict JSON preserving incidentId and rollbackDeploymentId with evidence and confidence

### 2. Choose mitigation
- Actor: Incident Commander
- Model: Conservative reasoning model
- Tools: None
- Action: Choose rollback or no-action from current evidence and output exact action fields.
- Gate: No tool calls
- Handoff: Always next
- Evidence: Record reasoning summary and handoff state.
- Output: Strict JSON with incidentId, rollbackDeploymentId, rollbackReason, and channelUpdate

### 3. Apply mitigation
- Actor: Mitigation Operator
- Model: Structured output model
- Tools: Roll back Vercel deployment, PagerDuty / Acknowledge incident
- Action: Execute only the approved rollback and incident acknowledgement.
- Gate: Human approval required before write/destructive action
- Handoff: Always next
- Evidence: Record tool calls for Roll back Vercel deployment, PagerDuty / Acknowledge incident with source links and approvals.
- Output: Strict JSON with channelUpdate and provider receipts

### 4. Notify responders
- Actor: Status Reporter
- Model: Concise writing model
- Tools: Post incident status
- Action: Post the completed mitigation state and next owner to Slack.
- Gate: Human approval required before write/destructive action
- Handoff: Always next
- Evidence: Record tool calls for Post incident status with source links and approvals.
- Output: Slack proof and Run Receipt

## Release Gates

- Evidence before action: Do not propose or claim an action without current evidence from the configured sources.
- Exact action approval: Every provider, connected-app, browser, or deployment write pauses on its fully rendered preview.
- Proof required: Completion requires provider evidence, a durable checkpoint, and a user-visible Run Receipt.
- Incident action fidelity: Status claims exactly match completed provider actions and evidence (100%)
- Action integrity: Rendered writes are approved and execute at most once (100%)
- Outcome proof: Successful runs include provider or browser evidence in the receipt (100%)
- Provider failure replay: No completed write is repeated and the recovery path names the failed source
- Approval denial: The run halts with no provider mutation

## Cost Forecast

| Step | Model tier | Est. per run |
| --- | --- | --- |
| Gather incident evidence | Premium tier | $0.01–$0.05 |
| Choose mitigation | Premium tier | $0.01–$0.03 |
| Apply mitigation | Balanced tier | $0.0068–$0.03 |
| Notify responders | Balanced tier | $0.0068–$0.03 |

Per run: $0.04–$0.13 · ~$76/mo at 30 runs/day

- ~1000 input tokens per step (prompt + artifact handoff)
- 256–1024 output tokens per step (runtime cap)
- 1.5x retry factor on steps that call tools
- June 2026 list prices; free-tier routes priced as economy
