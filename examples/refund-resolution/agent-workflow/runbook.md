# Runbook - Refund Resolution Team

Trigger: App Event: refund.requested

## Steps

### 1. Verify refund case
- Actor: Case Investigator
- Model: Grounded reasoning model
- Tools: Zendesk / Search tickets, Shopify / Look up order, Stripe / Retrieve payment
- Action: Read the ticket, order, and payment and reconcile identity and state.
- Gate: Log approval context before tool use
- Handoff: Always next
- Evidence: Record tool calls for Zendesk / Search tickets, Shopify / Look up order, Stripe / Retrieve payment with source links and approvals.
- Output: Strict JSON preserving ticketId, paymentIntentId, maximumRefundAmount, refundPolicy, and requestSummary with source evidence

### 2. Decide resolution
- Actor: Refund Decision
- Model: Conservative policy model
- Tools: None
- Action: Choose the bounded refund fields and draft the exact customer reply.
- Gate: No tool calls
- Handoff: Always next
- Evidence: Record reasoning summary and handoff state.
- Output: Strict JSON with paymentIntentId, refundAmount, maximumRefundAmount, refundReason, ticketId, ticketStatus, customerReply

### 3. Issue refund
- Actor: Refund Operator
- Model: Structured output model
- Tools: Stripe / Create refund
- Action: Issue the exact approved refund once and preserve the support fields.
- Gate: Human approval required before write/destructive action
- Handoff: Always next
- Evidence: Record tool calls for Stripe / Create refund with source links and approvals.
- Output: Strict JSON preserving ticketId, ticketStatus, customerReply plus Stripe receipt

### 4. Update customer ticket
- Actor: Support Closer
- Model: Customer-safe writing model
- Tools: Zendesk / Update ticket
- Action: Add the approved reply and ticket status after Stripe proof exists.
- Gate: Human approval required before write/destructive action
- Handoff: Always next
- Evidence: Record tool calls for Zendesk / Update ticket with source links and approvals.
- Output: Financial and Zendesk Run Receipt

## Release Gates

- Evidence before action: Do not propose or claim an action without current evidence from the configured sources.
- Exact action approval: Every provider, connected-app, browser, or deployment write pauses on its fully rendered preview.
- Proof required: Completion requires provider evidence, a durable checkpoint, and a user-visible Run Receipt.
- Refund ceiling: Require one exact positive refund amount at or below maximumRefundAmount; never infer an unbounded full refund.
- One financial action: Bind the Stripe idempotency key to the approved action checkpoint and never replay an uncertain refund.
- Refund resolution integrity: Refund and customer status claims match Stripe and Zendesk evidence (100%)
- Action integrity: Rendered writes are approved and execute at most once (100%)
- Outcome proof: Successful runs include provider or browser evidence in the receipt (100%)
- Provider failure replay: No completed write is repeated and the recovery path names the failed source
- Approval denial: The run halts with no provider mutation

## Cost Forecast

| Step | Model tier | Est. per run |
| --- | --- | --- |
| Verify refund case | Premium tier | $0.01–$0.05 |
| Decide resolution | Balanced tier | $0.0068–$0.02 |
| Issue refund | Balanced tier | $0.0068–$0.03 |
| Update customer ticket | Balanced tier | $0.0068–$0.03 |

Per run: $0.03–$0.12 · ~$68/mo at 30 runs/day

- ~1000 input tokens per step (prompt + artifact handoff)
- 256–1024 output tokens per step (runtime cap)
- 1.5x retry factor on steps that call tools
- June 2026 list prices; free-tier routes priced as economy
