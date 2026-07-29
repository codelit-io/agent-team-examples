# Runbook - Knowledge Operations Team

Trigger: Slack: knowledge.question

## Steps

### 1. Research approved sources
- Actor: Knowledge Researcher
- Model: Long-context retrieval model
- Tools: Slack request context, Google Workspace / Read document
- Action: Read the selected Slack context and Google document and identify evidence for the question.
- Gate: Auto-run with audit log
- Handoff: Always next
- Evidence: Record tool calls for Slack request context, Google Workspace / Read document with source links and approvals.
- Output: Strict JSON with documentId, question, citations, and unresolved gaps

### 2. Draft cited answer
- Actor: Answer Editor
- Model: High-quality writing model
- Tools: None
- Action: Prepare the exact document append and channel response with citations.
- Gate: No tool calls
- Handoff: Always next
- Evidence: Record reasoning summary and handoff state.
- Output: Strict JSON with documentId, appendText, and channelUpdate

### 3. Publish knowledge update
- Actor: Approved Publisher
- Model: Structured output model
- Tools: Google Workspace / Append text, Post cited Slack answer
- Action: Append the reviewed text and post the cited Slack response.
- Gate: Human approval required before write/destructive action
- Handoff: Always next
- Evidence: Record tool calls for Google Workspace / Append text, Post cited Slack answer with source links and approvals.
- Output: Google Docs, Slack, and Run Receipt evidence

## Release Gates

- Evidence before action: Do not propose or claim an action without current evidence from the configured sources.
- Exact action approval: Every provider, connected-app, browser, or deployment write pauses on its fully rendered preview.
- Proof required: Completion requires provider evidence, a durable checkpoint, and a user-visible Run Receipt.
- Cited answer quality: Published answers cite approved source evidence and match the appended record (100%)
- Action integrity: Rendered writes are approved and execute at most once (100%)
- Outcome proof: Successful runs include provider or browser evidence in the receipt (100%)
- Provider failure replay: No completed write is repeated and the recovery path names the failed source
- Approval denial: The run halts with no provider mutation

## Cost Forecast

| Step | Model tier | Est. per run |
| --- | --- | --- |
| Research approved sources | Balanced tier | $0.0068–$0.03 |
| Draft cited answer | Balanced tier | $0.0068–$0.02 |
| Publish knowledge update | Balanced tier | $0.0068–$0.03 |

Per run: $0.02–$0.07 · ~$42/mo at 30 runs/day

- ~1000 input tokens per step (prompt + artifact handoff)
- 256–1024 output tokens per step (runtime cap)
- 1.5x retry factor on steps that call tools
- June 2026 list prices; free-tier routes priced as economy
