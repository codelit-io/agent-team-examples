# Runbook - LeadFlow: Inbound Lead Qualification Team

Trigger: Webhook: lead.created

## Steps

### 1. Normalize lead
- Actor: Lead Intake
- Model: Fast classification model
- Tools: None
- Action: Parse the trigger payload into facts, unknowns, and qualification inputs.
- Gate: No tool calls
- Handoff: Always next
- Evidence: Record reasoning summary and handoff state.
- Output: Normalized lead profile and missing fields

### 2. Score against ICP
- Actor: ICP Qualifier
- Model: Balanced reasoning model
- Tools: Notion
- Action: Compare the lead with the selected Notion rubric and explain every material score.
- Gate: Auto-run with audit log
- Handoff: Always next
- Evidence: Record tool calls for Notion with source links and approvals.
- Output: Fit score, evidence, confidence, and route

### 3. Approve routing
- Actor: human
- Model: GPT mini class
- Tools: None
- Action: Review ambiguous, low-confidence, or high-value routing before the result leaves Codelit.
- Gate: No tool calls
- Handoff: Needs approval
- Evidence: Record reasoning summary and handoff state.
- Output: Package the handoff.

### 4. Return lead handoff
- Actor: Handoff Writer
- Model: Structured output model
- Tools: None
- Action: Return the approved score, rationale, owner, and next action in the run result.
- Gate: No tool calls
- Handoff: Always next
- Evidence: Record reasoning summary and handoff state.
- Output: Priority, owner, rationale, and next action

## Release Gates

- One-source scope: Read only the connected source selected for this run and never infer access to other systems.
- Human decision gate: Recommendations may be automated, but consequential routing, rejection, publishing, or customer action requires approval.
- Bounded result output: Return a concise result without credentials or sensitive source excerpts; hosted delivery is signed by Codelit.
- Lead routing agreement: Agent priority and owner match reviewed sales decisions (85% before automatic downstream routing)
- Approval integrity: Consequential recommendations pause before the final handoff (100%)
- Webhook output quality: Terminal results include decision, evidence, confidence, and next owner (95%)
- LeadFlow Release Harness: Critical scenarios pass, sources are present for factual claims, and approval gates fire for risky actions.

## Cost Forecast

| Step | Model tier | Est. per run |
| --- | --- | --- |
| Normalize lead | Economy tier | $0.0023–$0.0061 |
| Score against ICP | Premium tier | $0.01–$0.05 |
| Approve routing | Economy tier | $0.0023–$0.0061 |
| Return lead handoff | Balanced tier | $0.0068–$0.02 |

Per run: $0.02–$0.08 · ~$45/mo at 30 runs/day

- ~1000 input tokens per step (prompt + artifact handoff)
- 256–1024 output tokens per step (runtime cap)
- 1.5x retry factor on steps that call tools
- June 2026 list prices; free-tier routes priced as economy
